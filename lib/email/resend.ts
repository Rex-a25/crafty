import { Resend } from 'resend';
import { Application } from '@/types';
import { config } from '@/config';

const resend = new Resend(config.resend.apiKey || 're_placeholder_key_for_build');

function getVendorHtml(app: Extract<Application, { type: 'vendor' }>): string {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 8px; background-color: #ffffff;">
      <div style="background-color: #0c2340; padding: 24px; text-align: center; border-radius: 6px 6px 0 0;">
        <h2 style="color: #c5a059; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: 1px;">EVENT CRAFT</h2>
        <p style="color: #ffffff; margin: 8px 0 0 0; font-size: 14px; text-transform: uppercase; letter-spacing: 2px;">New Partner Application</p>
      </div>
      <div style="padding: 24px;">
        <p style="font-size: 16px; color: #333333; line-height: 1.6;">A new vendor partner has submitted their registration request. Details are provided below:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340; width: 40%;">Submission ID</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555;">${app.id}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340;">Business Name</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555; font-size: 16px; font-weight: 600;">${app.businessName}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340;">Contact Person</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555;">${app.contactPerson}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340;">Email Address</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555;"><a href="mailto:${app.email}" style="color: #c5a059; text-decoration: none;">${app.email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340;">Phone Number</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555;"><a href="tel:${app.phone}" style="color: #c5a059; text-decoration: none;">${app.phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340;">Business Address</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555;">${app.address}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340;">Website</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555;">${app.website ? `<a href="${app.website}" target="_blank" style="color: #c5a059; text-decoration: none;">${app.website}</a>` : '—'}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340;">Categories</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555;">
              ${app.categories.map(cat => `<span style="background-color: #f0f4f8; color: #0c2340; padding: 4px 8px; border-radius: 4px; font-size: 12px; margin-right: 6px; display: inline-block; margin-top: 4px;">${cat}</span>`).join('')}
            </td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340;">Years in Business</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555;">${app.yearsInBusiness} Years</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340;">Instagram</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555;">${app.instagram ? `<a href="https://instagram.com/${app.instagram.replace('@', '')}" style="color: #c5a059; text-decoration: none;">${app.instagram}</a>` : '—'}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #0c2340;">Areas Served</td>
            <td style="padding: 10px; border-bottom: 1px solid #f0f0f0; color: #555555;">${app.areasServed.join(', ')}</td>
          </tr>
        </table>
        
        <div style="margin-top: 30px; padding: 15px; background-color: #fcfcfc; border-left: 4px solid #c5a059; border-radius: 4px;">
          <h4 style="margin: 0 0 8px 0; color: #0c2340;">Notable Previous Clients</h4>
          <p style="margin: 0; color: #666666; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${app.previousClients || 'None specified.'}</p>
        </div>

        <div style="margin-top: 20px; padding: 15px; background-color: #fcfcfc; border-left: 4px solid #c5a059; border-radius: 4px;">
          <h4 style="margin: 0 0 8px 0; color: #0c2340;">Portfolio Links</h4>
          <p style="margin: 0; color: #666666; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${app.portfolioLinks || 'None specified.'}</p>
        </div>
      </div>
      <div style="background-color: #f9f9f9; padding: 16px; text-align: center; font-size: 12px; color: #999999; border-radius: 0 0 8px 8px; border-top: 1px solid #f0f0f0;">
        This is an automated notification from Event Craft Portal.
      </div>
    </div>
  `;
}

function getClientHtml(app: Extract<Application, { type: 'client' }>): string {
  const catering = [];
  if (app.teaBreak) catering.push('Tea Break & Coffee');
  if (app.lunch) catering.push('Corporate Buffet Lunch');
  if (app.dinner) catering.push('Gala Dinner');

  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 8px; background-color: #ffffff;">
      <div style="background-color: #0c2340; padding: 24px; text-align: center; border-radius: 6px 6px 0 0;">
        <h2 style="color: #c5a059; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: 1px;">EVENT CRAFT</h2>
        <p style="color: #ffffff; margin: 8px 0 0 0; font-size: 14px; text-transform: uppercase; letter-spacing: 2px;">New Consultation Request</p>
      </div>
      <div style="padding: 24px;">
        <p style="font-size: 16px; color: #333333; line-height: 1.6;">A new client has requested a bespoke consultation brief. Details are provided below:</p>
        
        <h3 style="color: #0c2340; border-bottom: 2px solid #f0f0f0; padding-bottom: 8px; margin-top: 24px;">Company Profile</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340; width: 40%;">Company Name</td>
            <td style="padding: 8px 0; color: #555555; font-size: 16px; font-weight: 600;">${app.companyName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Department</td>
            <td style="padding: 8px 0; color: #555555;">${app.department}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Contact Person</td>
            <td style="padding: 8px 0; color: #555555;">${app.contactPerson}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Corporate Email</td>
            <td style="padding: 8px 0; color: #555555;"><a href="mailto:${app.email}" style="color: #c5a059; text-decoration: none;">${app.email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Phone Number</td>
            <td style="padding: 8px 0; color: #555555;"><a href="tel:${app.phone}" style="color: #c5a059; text-decoration: none;">${app.phone}</a></td>
          </tr>
        </table>

        <h3 style="color: #0c2340; border-bottom: 2px solid #f0f0f0; padding-bottom: 8px; margin-top: 24px;">Event Specifications</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340; width: 40%;">Event Title</td>
            <td style="padding: 8px 0; color: #555555;">${app.eventTitle}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Event Type</td>
            <td style="padding: 8px 0; color: #555555;">${app.eventType}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Preferred Date</td>
            <td style="padding: 8px 0; color: #555555;">${app.preferredDate}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Duration</td>
            <td style="padding: 8px 0; color: #555555;">${app.duration}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Expected Guests</td>
            <td style="padding: 8px 0; color: #555555;">${app.expectedGuests} pax</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Venue Preference</td>
            <td style="padding: 8px 0; color: #555555;">${app.venuePreference}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Decor Style</td>
            <td style="padding: 8px 0; color: #555555;">${app.decorStyle}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Seating Arrangement</td>
            <td style="padding: 8px 0; color: #555555;">${app.seatingArrangement}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Catering Requirements</td>
            <td style="padding: 8px 0; color: #555555;">${catering.join(', ') || 'None selected'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Dietary Restrictions</td>
            <td style="padding: 8px 0; color: #555555;">${app.dietaryRequirements || 'None'}</td>
          </tr>
        </table>

        <h3 style="color: #0c2340; border-bottom: 2px solid #f0f0f0; padding-bottom: 8px; margin-top: 24px;">Services & Budget</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340; width: 40%;">Technical Requirements</td>
            <td style="padding: 8px 0; color: #555555;">${app.techRequirements.join(', ') || 'None'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Premium Services</td>
            <td style="padding: 8px 0; color: #555555;">${app.premiumServices.join(', ') || 'None'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Selected Package</td>
            <td style="padding: 8px 0; color: #555555; font-weight: 600;">${app.selectedPackage}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #0c2340;">Estimated Budget</td>
            <td style="padding: 8px 0; color: #c5a059; font-weight: 600;">${app.estimatedBudget || 'Not specified'}</td>
          </tr>
        </table>

        <div style="margin-top: 30px; padding: 15px; background-color: #fcfcfc; border-left: 4px solid #c5a059; border-radius: 4px;">
          <h4 style="margin: 0 0 8px 0; color: #0c2340;">Additional Notes</h4>
          <p style="margin: 0; color: #666666; font-size: 14px; line-height: 1.5; white-space: pre-wrap;">${app.additionalNotes || 'No notes.'}</p>
        </div>
      </div>
      <div style="background-color: #f9f9f9; padding: 16px; text-align: center; font-size: 12px; color: #999999; border-radius: 0 0 8px 8px; border-top: 1px solid #f0f0f0;">
        This is an automated notification from Event Craft Portal.
      </div>
    </div>
  `;
}

export async function sendApplicationEmail(app: Application): Promise<void> {
  const isVendor = app.type === 'vendor';
  const html = isVendor 
    ? getVendorHtml(app as Extract<Application, { type: 'vendor' }>)
    : getClientHtml(app as Extract<Application, { type: 'client' }>);

  const subject = `[New Application] Event Craft: ${isVendor ? 'Vendor' : 'Client'} - ${app.contactPerson}`;

  try {
    const response = await resend.emails.send({
      from: config.resend.from,
      to: config.resend.to,
      subject,
      html,
    });

    if (response.error) {
      console.error('Resend service returned an error:', response.error);
      throw new Error(`Resend notification failed: ${response.error.message}`);
    }
  } catch (error) {
    console.error('Email Sending Error:', error);
    throw new Error('Failed to send notification email');
  }
}
