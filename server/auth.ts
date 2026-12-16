import crypto from 'crypto';
import type { Request, Response, NextFunction } from 'express';
import type { Role, UserAccount } from '../shared/types.ts';
import { repo } from './repository.ts';

// Session signing secret: reads from env or generates an ephemeral 256-bit key in memory
const SESSION_SECRET =
  process.env.ONESUPPORT_SESSION_SECRET && process.env.ONESUPPORT_SESSION_SECRET.length >= 16
    ? process.env.ONESUPPORT_SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

interface TokenPayload {
  userId: string;
  role: Role;
  exp: number;
}

export function signSessionToken(userId: string, role: Role): string {
  const payload: TokenPayload = {
    userId,
    role,
    exp: Date.now() + 1000 * 60 * 60 * 12, // 12 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): TokenPayload | null {
  if (!token || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as TokenPayload;
    if (!payload.userId || !payload.exp || Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export interface AuthedRequest extends Request {
  user?: UserAccount;
}

export function attachOptionalUser(req: AuthedRequest, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    const payload = verifySessionToken(token);
    if (payload) {
      const store = repo.getSnapshot();
      const found = store.users.find((u) => u.userId === payload.userId && u.activeFlag);
      if (found) {
        req.user = repo.sanitizeUser(found);
      }
    }
  }
  next();
}

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction): void {
  attachOptionalUser(req, res, () => {
    if (!req.user) {
      res.status(401).json({
        error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập để tiếp tục.',
      });
      return;
    }
    next();
  });
}

export function requireRole(allowedRoles: Role[]) {
  return (req: AuthedRequest, res: Response, next: NextFunction): void => {
    requireAuth(req, res, () => {
      if (!req.user) return;
      if (!allowedRoles.includes(req.user.role)) {
        res.status(403).json({
          error: `Tài khoản với vai trò "${req.user.role}" không có quyền thực hiện thao tác này.`,
        });
        return;
      }
      next();
    });
  };
}
