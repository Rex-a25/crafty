import crypto from 'crypto';
import { Application } from '@/types';
import { GoogleSheetsRepository } from '@/lib/repositories/googleSheets.repository';
import { sanitizeInput } from '@/lib/security/sanitize';
import { detectSpam } from '@/lib/security/spam';

export class ApplicationService {
  private repository = new GoogleSheetsRepository();

  private generateWhatsAppUrl(app: Application): string {
    const whatsappNumber = '2349045663078';
    let text = '';

    if (app.type === 'vendor') {
      text = `*Event Craft — Partner Vendor Registration* 🏢🌟\n\n` +
             `• *Business Name:* ${app.businessName}\n` +
             `• *Contact Person:* ${app.contactPerson}\n` +
             `• *Email:* ${app.email}\n` +
             `• *Phone:* ${app.phone}\n` +
             `• *Business Address:* ${app.address}\n` +
             `• *Website:* ${app.website || 'None'}\n` +
             `• *Categories:* ${app.categories.join(', ')}\n` +
             `• *Years in Business:* ${app.yearsInBusiness}\n` +
             `• *Areas Served:* ${app.areasServed.join(', ')}\n` +
             `• *Portfolio Links:* ${app.portfolioLinks || 'None'}\n` +
             `• *Instagram:* ${app.instagram || 'None'}\n` +
             `• *Notable Previous Clients:* ${app.previousClients || 'None'}`;
    } else {
      const catering = [
        app.teaBreak ? 'Tea Break & Coffee' : null,
        app.lunch ? 'Lunch' : null,
        app.dinner ? 'Dinner' : null
      ].filter(Boolean).join(', ') || 'None';

      text = `*Event Craft — Client Consultation Booking* 📅✨\n\n` +
             `• *Company Name:* ${app.companyName}\n` +
             `• *Department:* ${app.department}\n` +
             `• *Contact Person:* ${app.contactPerson}\n` +
             `• *Phone:* ${app.phone}\n` +
             `• *Email:* ${app.email}\n` +
             `• *Event Title:* ${app.eventTitle}\n` +
             `• *Event Type:* ${app.eventType}\n` +
             `• *Preferred Date:* ${app.preferredDate}\n` +
             `• *Duration:* ${app.duration}\n` +
             `• *Expected Guests:* ${app.expectedGuests} pax\n` +
             `• *Venue Preference:* ${app.venuePreference}\n` +
             `• *Decor Style:* ${app.decorStyle}\n` +
             `• *Seating Arrangement:* ${app.seatingArrangement}\n` +
             `• *Catering Required:* ${catering}\n` +
             `• *Dietary Requirements:* ${app.dietaryRequirements || 'None'}\n` +
             `• *Technical Requirements:* ${app.techRequirements.join(', ') || 'None'}\n` +
             `• *Premium Services:* ${app.premiumServices.join(', ') || 'None'}\n` +
             `• *Selected Package:* ${app.selectedPackage}\n` +
             `• *Estimated Budget:* ${app.estimatedBudget || 'None'}\n` +
             `• *Additional Notes:* ${app.additionalNotes || 'None'}`;
    }

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  async processApplication(rawApplication: Omit<Application, 'id' | 'status' | 'createdAt'>): Promise<{ success: boolean; message: string; whatsappUrl?: string }> {
    // 1. Sanitize all incoming fields deeply
    const sanitized = sanitizeInput(rawApplication);

    // 2. Protect against spam & honeypot triggers
    const spamResult = detectSpam(sanitized);
    if (spamResult.isSpam) {
      console.warn(`[SPAM BLOCKED] Reason: ${spamResult.reason}`);
      // Silently return success to the bot to prevent it from cycling variations
      return {
        success: true,
        message: 'Application submitted successfully.',
        whatsappUrl: `https://wa.me/2349045663078` // Neutral fallback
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

    // 5. Generate WhatsApp redirect URL
    const whatsappUrl = this.generateWhatsAppUrl(application);

    return {
      success: true,
      message: 'Application processed successfully.',
      whatsappUrl
    };
  }
}
