import { NextResponse } from 'next/server';
import { addVisitorToSheet, VisitorData } from '../../../lib/google-sheets';
import { checkRateLimit, getClientIp } from '../../../lib/rate-limiter';

// Strict IPv4 / IPv6 validation
const IP_REGEX = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$|^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;

function isPrivateOrReservedIp(ip: string): boolean {
  if (!ip || ip === 'unknown' || ip === '127.0.0.1' || ip === '::1') return true;
  if (ip.startsWith('10.') || ip.startsWith('192.168.') || ip.startsWith('127.')) return true;
  if (ip.startsWith('169.254.')) return true; // AWS / Cloud metadata address!
  if (/^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(ip)) return true;
  return false;
}

// Parse user-agent string to extract browser, OS, and device type
function parseUserAgent(ua: string): { browser: string; os: string; device: string } {
  let browser = 'Unknown';
  let os = 'Unknown';
  let device = 'Desktop';

  if (ua.includes('Edg/')) browser = 'Edge';
  else if (ua.includes('OPR/') || ua.includes('Opera')) browser = 'Opera';
  else if (ua.includes('Chrome/') && !ua.includes('Chromium')) browser = 'Chrome';
  else if (ua.includes('Firefox/')) browser = 'Firefox';
  else if (ua.includes('Safari/') && !ua.includes('Chrome')) browser = 'Safari';
  else if (ua.includes('MSIE') || ua.includes('Trident/')) browser = 'IE';

  if (ua.includes('Windows NT 10')) os = 'Windows 10/11';
  else if (ua.includes('Windows NT')) os = 'Windows';
  else if (ua.includes('Mac OS X')) os = 'macOS';
  else if (ua.includes('Android')) os = 'Android';
  else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';
  else if (ua.includes('Linux')) os = 'Linux';
  else if (ua.includes('CrOS')) os = 'ChromeOS';

  if (ua.includes('Mobile') || (ua.includes('Android') && !ua.includes('Tablet'))) device = 'Mobile';
  else if (ua.includes('iPad') || ua.includes('Tablet')) device = 'Tablet';
  else if (ua.includes('Bot') || ua.includes('bot') || ua.includes('Crawler') || ua.includes('Spider')) device = 'Bot';

  return { browser, os, device };
}

// Get geolocation from IP using ip-api.com
async function getGeoFromIP(ip: string): Promise<{ city: string; region: string; country: string }> {
  const fallback = { city: 'Unknown', region: 'Unknown', country: 'Unknown' };

  if (!ip || !IP_REGEX.test(ip) || isPrivateOrReservedIp(ip)) {
    return { city: 'Localhost', region: 'Local', country: 'Local' };
  }

  try {
    const encodedIp = encodeURIComponent(ip);
    const response = await fetch(`http://ip-api.com/json/${encodedIp}?fields=city,regionName,country`, {
      signal: AbortSignal.timeout(3000), // 3s timeout
    });

    if (!response.ok) return fallback;

    const data = await response.json();
    return {
      city: String(data.city || 'Unknown').slice(0, 50),
      region: String(data.regionName || 'Unknown').slice(0, 50),
      country: String(data.country || 'Unknown').slice(0, 50),
    };
  } catch {
    return fallback;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const page = String(body.page || '/').slice(0, 200);
    const referrer = String(body.referrer || 'Direct').slice(0, 300);

    const ip = getClientIp(req);

    // Rate limit: Max 20 tracking events per 5 minutes per IP
    const limit = checkRateLimit(`track:${ip}`, 20, 5 * 60_000);
    if (!limit.allowed) {
      return NextResponse.json({ success: true, limited: true });
    }

    // Extract User-Agent
    const userAgent = req.headers.get('user-agent') || '';
    const { browser, os, device } = parseUserAgent(userAgent);

    // Get geolocation from IP
    const geo = await getGeoFromIP(ip);

    const visitorData: VisitorData = {
      ip,
      city: geo.city,
      region: geo.region,
      country: geo.country,
      browser,
      os,
      device,
      page: page || '/',
      referrer: referrer || 'Direct',
    };

    // Fire and forget — don't block the response
    addVisitorToSheet(visitorData).catch((err) =>
      console.error('Failed to log visitor:', err)
    );

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error tracking visitor:', error);
    return NextResponse.json({ error: 'Tracking failed' }, { status: 500 });
  }
}
