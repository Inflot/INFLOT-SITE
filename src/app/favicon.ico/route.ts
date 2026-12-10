import { NextRequest, NextResponse } from 'next/server';
import { isChristmasIconSeason } from '../lib/christmas-icons';

export const dynamic = 'force-dynamic';

export function GET(request: NextRequest) {
  const iconPath = isChristmasIconSeason() ? '/icons/christmas' : '/icons';

  return NextResponse.redirect(new URL(`${iconPath}/favicon.ico`, request.url), {
    headers: { 'Cache-Control': 'no-store' },
  });
}
