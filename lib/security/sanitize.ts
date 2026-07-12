/**
 * Strips HTML tags and trims whitespace from a string to prevent XSS.
 */
export function sanitizeString(val: string): string {
  if (typeof val !== 'string') return val;
  // Strip tags using regex
  const clean = val.replace(/<[^>]*>/g, '');
  return clean.trim();
}

/**
 * Recursively sanitizes strings inside objects, arrays, or primitive values.
 */
export function sanitizeInput<T>(input: T): T {
  if (input === null || input === undefined) {
    return input;
  }

  if (typeof input === 'string') {
    return sanitizeString(input) as unknown as T;
  }

  if (Array.isArray(input)) {
    return input.map((item) => sanitizeInput(item)) as unknown as T;
  }

  if (typeof input === 'object') {
    const sanitizedObj = {} as any;
    for (const key in input) {
      if (Object.prototype.hasOwnProperty.call(input, key)) {
        sanitizedObj[key] = sanitizeInput((input as any)[key]);
      }
    }
    return sanitizedObj as T;
  }

  return input;
}
