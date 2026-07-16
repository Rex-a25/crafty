type Config = {
  google: {
    spreadsheetId: string;
    sheetName: string;
    clientEmail: string;
    privateKey: string;
  };
  resend: {
    apiKey: string;
    from: string;
    to: string;
  };
};

export const config: Config = {
  google: {
    spreadsheetId: process.env.GOOGLE_SPREADSHEET_ID || '',
    sheetName: process.env.GOOGLE_SHEET_NAME || 'Applications',
    clientEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || '',
    privateKey: process.env.GOOGLE_PRIVATE_KEY || '',
  },
  resend: {
    apiKey: process.env.RESEND_API_KEY || '',
    from: process.env.RESEND_FROM_EMAIL || '',
    to: process.env.RESEND_TO_EMAIL || '',
  },
};

// Validate that all required configuration properties are defined
export function validateConfig() {
  const missing: string[] = [];

  if (!config.google.spreadsheetId) missing.push('GOOGLE_SPREADSHEET_ID');
  if (!config.google.clientEmail) missing.push('GOOGLE_SERVICE_ACCOUNT_EMAIL');
  if (!config.google.privateKey) missing.push('GOOGLE_PRIVATE_KEY');

  // Resend config validation
  if (!config.resend.apiKey) missing.push('RESEND_API_KEY');
  if (!config.resend.from) missing.push('RESEND_FROM_EMAIL');
  if (!config.resend.to) missing.push('RESEND_TO_EMAIL');

  if (missing.length > 0) {
    throw new Error(`Missing required configuration environment variables: ${missing.join(', ')}`);
  }
}
