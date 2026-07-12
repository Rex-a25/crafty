import { NextResponse } from 'next/server';
import { ApiResponse } from '@/types';

export function successResponse(message: string, data?: any, status = 200): NextResponse<ApiResponse> {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status }
  );
}

export function errorResponse(message: string, errors?: string[], status = 400): NextResponse<ApiResponse> {
  return NextResponse.json(
    {
      success: false,
      message,
      errors,
    },
    { status }
  );
}
