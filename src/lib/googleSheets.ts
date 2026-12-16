export class GoogleAuthExpiredError extends Error {
  constructor(message = 'Phiên kết nối Google Workspace đã hết hạn. Vui lòng đăng nhập lại.') {
    super(message);
    this.name = 'GoogleAuthExpiredError';
  }
}

export interface DriveSpreadsheetFile {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
  owners?: { displayName?: string; emailAddress?: string }[];
}

export interface SheetTabInfo {
  sheetId: number;
  title: string;
  index: number;
  rowCount?: number;
  columnCount?: number;
}

export interface SpreadsheetMetadata {
  spreadsheetId: string;
  title: string;
  spreadsheetUrl: string;
  sheets: SheetTabInfo[];
}

async function googleFetch<T>(url: string, accessToken: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {});
  headers.set('Authorization', `Bearer ${accessToken}`);
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(url, { ...options, headers });
  if (res.status === 401) {
    throw new GoogleAuthExpiredError();
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errMsg = data?.error?.message || `Lỗi Google API (${res.status})`;
    throw new Error(errMsg);
  }
  return data as T;
}

export async function listSpreadsheets(
  accessToken: string,
  searchQuery = '',
): Promise<DriveSpreadsheetFile[]> {
  const escaped = searchQuery.trim().replace(/'/g, "\\'");
  const qParts = [
    "mimeType='application/vnd.google-apps.spreadsheet'",
    'trashed=false',
  ];
  if (escaped) {
    qParts.push(`name contains '${escaped}'`);
  }
  const params = new URLSearchParams({
    q: qParts.join(' and '),
    pageSize: '25',
    orderBy: 'modifiedTime desc',
    fields: 'files(id,name,modifiedTime,webViewLink,owners(displayName,emailAddress))',
  });
  const data = await googleFetch<{ files?: DriveSpreadsheetFile[] }>(
    `https://www.googleapis.com/drive/v3/files?${params.toString()}`,
    accessToken,
  );
  return data.files || [];
}

export async function getSpreadsheetMetadata(
  accessToken: string,
  spreadsheetId: string,
): Promise<SpreadsheetMetadata> {
  const params = new URLSearchParams({
    fields:
      'spreadsheetId,properties.title,spreadsheetUrl,sheets.properties(sheetId,title,index,gridProperties(rowCount,columnCount))',
  });
  const data = await googleFetch<{
    spreadsheetId: string;
    properties?: { title?: string };
    spreadsheetUrl?: string;
    sheets?: {
      properties: {
        sheetId: number;
        title: string;
        index: number;
        gridProperties?: { rowCount?: number; columnCount?: number };
      };
    }[];
  }>(`https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?${params.toString()}`, accessToken);

  return {
    spreadsheetId: data.spreadsheetId,
    title: data.properties?.title || 'Bảng tính không tiêu đề',
    spreadsheetUrl: data.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${data.spreadsheetId}`,
    sheets: (data.sheets || []).map((s) => ({
      sheetId: s.properties.sheetId,
      title: s.properties.title,
      index: s.properties.index,
      rowCount: s.properties.gridProperties?.rowCount,
      columnCount: s.properties.gridProperties?.columnCount,
    })),
  };
}

export async function readSheetValues(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  rangeA1 = 'A1:Z100',
): Promise<string[][]> {
  const safeTitle = sheetTitle.replace(/'/g, "''");
  const range = encodeURIComponent(`'${safeTitle}'!${rangeA1}`);
  const data = await googleFetch<{ values?: string[][] }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${range}`,
    accessToken,
  );
  return data.values || [];
}

export async function createPilotSpreadsheet(
  accessToken: string,
  title: string,
): Promise<SpreadsheetMetadata> {
  const tabTitles = [
    'FAQ_MASTER',
    'ROUTING_MASTER',
    'ROUTING_RULES',
    'SUPPORT_REQUESTS',
    'REQUEST_HISTORY',
    'INCIDENT_MASTER',
  ];
  const data = await googleFetch<{
    spreadsheetId: string;
    properties?: { title?: string };
    spreadsheetUrl?: string;
    sheets?: { properties: { sheetId: number; title: string; index: number } }[];
  }>('https://sheets.googleapis.com/v4/spreadsheets', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      properties: { title, locale: 'vi_VN' },
      sheets: tabTitles.map((t, index) => ({
        properties: { title: t, index },
      })),
    }),
  });

  return {
    spreadsheetId: data.spreadsheetId,
    title: data.properties?.title || title,
    spreadsheetUrl: data.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${data.spreadsheetId}`,
    sheets: (data.sheets || []).map((s) => ({
      sheetId: s.properties.sheetId,
      title: s.properties.title,
      index: s.properties.index,
    })),
  };
}

export async function ensureSheetTab(
  accessToken: string,
  spreadsheetId: string,
  existingTabs: SheetTabInfo[],
  tabTitle: string,
): Promise<void> {
  if (existingTabs.some((t) => t.title === tabTitle)) return;
  await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}:batchUpdate`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        requests: [{ addSheet: { properties: { title: tabTitle } } }],
      }),
    },
  );
}

export async function replaceSheetValues(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  values: (string | number | boolean)[][],
): Promise<void> {
  const safeTitle = sheetTitle.replace(/'/g, "''");
  const clearRange = encodeURIComponent(`'${safeTitle}'!A:Z`);
  await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${clearRange}:clear`,
    accessToken,
    { method: 'POST', body: JSON.stringify({}) },
  );

  const writeRange = encodeURIComponent(`'${safeTitle}'!A1`);
  await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${writeRange}?valueInputOption=USER_ENTERED`,
    accessToken,
    {
      method: 'PUT',
      body: JSON.stringify({
        range: `'${safeTitle}'!A1`,
        majorDimension: 'ROWS',
        values,
      }),
    },
  );
}

export async function appendSheetRow(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  row: (string | number | boolean)[],
): Promise<void> {
  const safeTitle = sheetTitle.replace(/'/g, "''");
  const range = encodeURIComponent(`'${safeTitle}'!A1`);
  await googleFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${range}:append?valueInputOption=USER_ENTERED`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        values: [row],
      }),
    },
  );
}
