const CARD_PAN_REGEX = /\b(?:\d[ -]*?){13,19}\b/g;
const NATIONAL_ID_REGEX = /\b\d{12}\b/g;
const PHONE_REGEX = /\b(?:0|\+84)(?:3|5|7|8|9)\d{8}\b/g;

export function redactSensitiveText(input: string): string {
  if (!input) return '';
  return input
    .replace(CARD_PAN_REGEX, (match) => {
      const digits = match.replace(/\D/g, '');
      if (digits.length >= 13 && digits.length <= 19) {
        return `[ĐÃ CHE SỐ THẺ ****${digits.slice(-4)}]`;
      }
      return match;
    })
    .replace(NATIONAL_ID_REGEX, '[ĐÃ CHE CCCD/CMND]')
    .replace(PHONE_REGEX, '[ĐÃ CHE SĐT]');
}

export function detectSensitiveDataWarnings(input: string): string[] {
  const warnings: string[] = [];
  if (!input) return warnings;
  const digitsMatches = input.match(CARD_PAN_REGEX) || [];
  const hasCardLike = digitsMatches.some((m) => {
    const d = m.replace(/\D/g, '');
    return d.length >= 13 && d.length <= 19;
  });
  if (hasCardLike) {
    warnings.push('Phát hiện chuỗi số giống số thẻ đầy đủ (PAN). Vui lòng chỉ giữ 4 số cuối để đảm bảo bảo mật khách hàng.');
  }
  if (NATIONAL_ID_REGEX.test(input)) {
    warnings.push('Phát hiện chuỗi 12 chữ số giống số CCCD. Không lưu thông tin định danh khách hàng đầy đủ.');
  }
  return warnings;
}

export function sanitizeAttachmentName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._\-\u00C0-\u1EF9 ]/g, '_').slice(0, 120);
}
