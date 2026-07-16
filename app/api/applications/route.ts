import { NextRequest } from 'next/server';
import { ApplicationSchema } from '@/lib/validation/application.schema';
import { ApplicationService } from '@/lib/services/application.service';
import { isRateLimited } from '@/lib/security/rateLimit';
import { errorResponse, successResponse } from '@/lib/utils/responses';
import { validateConfig } from '@/config';

const applicationService = new ApplicationService();

export async function POST(req: NextRequest) {
  try {
    // 1. Verify environment variables are configured correctly
    try {
      validateConfig();
    } catch (configError: any) {
      console.error('[CONFIG ERROR] Service is misconfigured:', configError.message);
      return errorResponse('Service temporarily unavailable due to configuration issues.', undefined, 503);
    }

    // 2. Perform Rate Limiting check based on client IP
    const ip = req.headers.get('x-forwarded-for') || (req as any).ip || '127.0.0.1';
    if (isRateLimited(ip)) {
      console.warn(`[RATE LIMITED] Blocked request from IP: ${ip}`);
      return errorResponse('Too many requests. Please try again in a minute.', undefined, 429);
    }

    // 3. Parse JSON request body
    let body;
    try {
      body = await req.json();
    } catch (parseError) {
      return errorResponse('Invalid JSON payload provided.');
    }

    // 4. Validate with Zod schema
    const validationResult = ApplicationSchema.safeParse(body);
    if (!validationResult.success) {
      // Map Zod errors to clean user facing messages
      const errors = validationResult.error.issues.map((err) => `${err.path.join('.')}: ${err.message}`);
      return errorResponse('Validation failed.', errors, 400);
    }

    // 5. Delegate request processing to ApplicationService
    const serviceResult = await applicationService.processApplication(validationResult.data);

    return successResponse(serviceResult.message, { whatsappUrl: serviceResult.whatsappUrl });
  } catch (error: any) {
    console.error('[API ERROR] Unhandled exception occurred:', error);
    // Hide internal system stack traces from client responses
    return errorResponse('An unexpected server error occurred. Please try again later.', undefined, 500);
  }
}
