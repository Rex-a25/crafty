export const config = {
  google: {
    spreadsheetId: process.env.GOOGLE_SPREADSHEET_ID || '',
    sheetName: process.env.GOOGLE_SHEET_NAME || 'Applications',
    clientEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || '',
    privateKey: process.env.GOOGLE_PRIVATE_KEY || '',
  },
};

// Validate that all required configuration properties are defined
export function validateConfig() {
  const missing: string[] = [];

  if (!config.google.spreadsheetId) missing.push('GOOGLE_SPREADSHEET_ID');
  if (!config.google.clientEmail) missing.push('GOOGLE_SERVICE_ACCOUNT_EMAIL');
  if (!config.google.privateKey) missing.push('GOOGLE_PRIVATE_KEY');

  if (missing.length > 0) {
    throw new Error(`Missing required configuration environment variables: ${missing.join(', ')}`);
  }
}
