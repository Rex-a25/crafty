const SPAM_KEYWORDS = [
  'crypto', 'bitcoin', 'solana', 'dogecoin', 'forex', 'trading profit',
  'casino', 'viagra', 'cialis', 'cheap essay', 'backlink', 'seo optimization',
  'earn money', 'get rich', 'passive income'
];

/**
 * Validates whether the request is spam.
 * Checks the honeypot field and searches text fields for known spam phrases.
 */
export function detectSpam(data: any): { isSpam: boolean; reason: string | null } {
  // 1. Honeypot Check
  if (data.honeypot && data.honeypot.trim().length > 0) {
    return { isSpam: true, reason: 'Honeypot field triggered' };
  }

  // 2. Scan all string fields for spam keywords
  const textToScan = JSON.stringify(data).toLowerCase();
  for (const keyword of SPAM_KEYWORDS) {
    if (textToScan.includes(keyword)) {
      return { isSpam: true, reason: `Spam keyword detected: "${keyword}"` };
    }
  }

  // 3. Simple URL spam check for non-website fields
  // If the user name or phone contains 'http' or 'www', it's spam
  const name = String(data.contactPerson || '').toLowerCase();
  const phone = String(data.phone || '').toLowerCase();
  if (name.includes('http') || name.includes('www') || phone.includes('http') || phone.includes('www')) {
    return { isSpam: true, reason: 'URL detected in name or phone field' };
  }

  return { isSpam: false, reason: null };
}
