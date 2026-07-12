import crypto from 'crypto';
import { Application } from '@/types';
import { GoogleSheetsRepository } from '@/lib/repositories/googleSheets.repository';
import { sendApplicationEmail } from '@/lib/email/resend';
import { sanitizeInput } from '@/lib/security/sanitize';
import { detectSpam } from '@/lib/security/spam';

export class ApplicationService {
  private repository = new GoogleSheetsRepository();

  async processApplication(rawApplication: Omit<Application, 'id' | 'status' | 'createdAt'>): Promise<{ success: boolean; message: string }> {
    // 1. Sanitize all incoming fields deeply
    const sanitized = sanitizeInput(rawApplication);

    // 2. Protect against spam & honeypot triggers
    const spamResult = detectSpam(sanitized);
    if (spamResult.isSpam) {
      console.warn(`[SPAM BLOCKED] Reason: ${spamResult.reason}`);
      // Silently return success to the bot to prevent it from cycling variations
      return {
        success: true,
        message: 'Application submitted successfully.'
      };
    }

    // 3. Populate server-side fields
    const application: Application = {
      ...sanitized,
      id: crypto.randomUUID(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    } as Application;

    // 4. Save to Backup Database (Google Sheets)
    await this.repository.save(application);

    // 5. Send Professional HTML Email to Website Owner
    await sendApplicationEmail(application);

    return {
      success: true,
      message: 'Application submitted successfully.'
    };
  }
}
