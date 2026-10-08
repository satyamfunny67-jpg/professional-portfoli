import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import {
  syncCouponToSheet,
  deleteCouponFromSheet,
  incrementCouponUsageInSheet,
  bulkSyncCouponsToSheet,
  getCouponsFromSheet,
} from './google-sheets';

/**
 * Consultation Booking Coupon System
 * Supports percentage discounts, flat discounts, 100% free waivers,
 * usage limits, expiration dates, active/inactive toggles, persistence in data/coupons.json,
 * and live synchronization with Google Sheets ("Coupons" tab).
 */

export interface CouponItem {
  id: string;
  code: string;
  type: 'percent' | 'flat';
  value: number; // e.g. 100 for 100%, 500 for flat ₹500 off
  description?: string;
  isActive: boolean;
  expiresAt?: string | null; // ISO string or YYYY-MM-DD
  maxUses?: number | null; // null or undefined means unlimited
  usedCount: number;
  createdAt: string;
  updatedAt?: string;
}

export type CouponDefinition = CouponItem;

export interface CouponValidationResult {
  valid: boolean;
  code?: string;
  discountType?: 'percent' | 'flat';
  discountValue?: number;
  discountAmount: number;
  originalAmount: number;
  finalAmount: number;
  currency: string;
  message?: string;
  error?: string;
  expiresAt?: string | null;
  usedCount?: number;
  maxUses?: number | null;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const COUPONS_FILE = path.join(DATA_DIR, 'coupons.json');

const DEFAULT_SEEDS: Omit<CouponItem, 'id' | 'createdAt' | 'usedCount'>[] = [
  {
    code: 'UTTAM100',
    type: 'percent',
    value: 100,
    description: '100% OFF (Free 1:1 Consultation)',
    isActive: true,
    expiresAt: null,
    maxUses: null,
  },
  {
    code: 'FREE100',
    type: 'percent',
    value: 100,
    description: '100% OFF (Free 1:1 Consultation)',
    isActive: true,
    expiresAt: null,
    maxUses: null,
  },
  {
    code: 'UTTAM50',
    type: 'percent',
    value: 50,
    description: '50% OFF Consultation',
    isActive: true,
    expiresAt: null,
    maxUses: null,
  },
  {
    code: 'SPECIAL50',
    type: 'percent',
    value: 50,
    description: '50% OFF Consultation',
    isActive: true,
    expiresAt: null,
    maxUses: null,
  },
  {
    code: 'FLAT500',
    type: 'flat',
    value: 500,
    description: '₹500 OFF Consultation',
    isActive: true,
    expiresAt: null,
    maxUses: null,
  },
  {
    code: 'SAVE500',
    type: 'flat',
    value: 500,
    description: '₹500 OFF Consultation',
    isActive: true,
    expiresAt: null,
    maxUses: null,
  },
  {
    code: 'LAUNCH',
    type: 'flat',
    value: 400,
    description: '₹400 Launch Discount',
    isActive: true,
    expiresAt: null,
    maxUses: null,
  },
  {
    code: 'DISCOUNT20',
    type: 'percent',
    value: 20,
    description: '20% OFF Consultation',
    isActive: true,
    expiresAt: null,
    maxUses: null,
  },
];

function generateCouponId(code: string): string {
  const hash = crypto.createHash('sha256').update(code.toUpperCase() + Date.now().toString()).digest('hex').slice(0, 10);
  return `cpn_${hash}`;
}

export function ensureCouponsFile(): CouponItem[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(COUPONS_FILE)) {
      const initialCoupons: CouponItem[] = DEFAULT_SEEDS.map((seed, idx) => ({
        ...seed,
        id: `cpn_seed_${idx + 1}_${seed.code.toLowerCase()}`,
        usedCount: 0,
        createdAt: new Date().toISOString(),
      }));
      fs.writeFileSync(COUPONS_FILE, JSON.stringify(initialCoupons, null, 2), 'utf8');
      return initialCoupons;
    }

    const raw = fs.readFileSync(COUPONS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map((item: any) => ({
        id: item.id || generateCouponId(item.code || 'coupon'),
        code: String(item.code || '').trim().toUpperCase(),
        type: item.type === 'flat' ? 'flat' : 'percent',
        value: typeof item.value === 'number' ? item.value : Number(item.value) || 0,
        description: item.description || '',
        isActive: item.isActive !== false,
        expiresAt: item.expiresAt || null,
        maxUses: item.maxUses !== undefined && item.maxUses !== null && item.maxUses !== '' ? Number(item.maxUses) : null,
        usedCount: typeof item.usedCount === 'number' ? item.usedCount : Number(item.usedCount) || 0,
        createdAt: item.createdAt || new Date().toISOString(),
        updatedAt: item.updatedAt || undefined,
      }));
    }

    if (Array.isArray(parsed) && parsed.length === 0) {
      const initialCoupons: CouponItem[] = DEFAULT_SEEDS.map((seed, idx) => ({
        ...seed,
        id: `cpn_seed_${idx + 1}_${seed.code.toLowerCase()}`,
        usedCount: 0,
        createdAt: new Date().toISOString(),
      }));
      fs.writeFileSync(COUPONS_FILE, JSON.stringify(initialCoupons, null, 2), 'utf8');
      return initialCoupons;
    }

    return [];
  } catch (err) {
    console.error('Error reading coupons.json:', err);
    return [];
  }
}

export function writeCouponsFile(coupons: CouponItem[]): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(COUPONS_FILE, JSON.stringify(coupons, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing coupons.json:', err);
    throw new Error('Failed to save coupons file.');
  }
}

export function getCouponsList(): CouponItem[] {
  const fileCoupons = ensureCouponsFile();
  const couponMap = new Map<string, CouponItem>();

  fileCoupons.forEach((c) => {
    couponMap.set(c.code.toUpperCase(), c);
  });

  // Also include any custom coupons from environment variable if not already present
  const customEnv = process.env.BOOKING_COUPONS;
  if (customEnv) {
    const pairs = customEnv.split(',');
    for (const pair of pairs) {
      const [rawCode, rawVal] = pair.split(':');
      if (rawCode && rawVal) {
        const cleanCode = rawCode.trim().toUpperCase();
        const trimmedVal = rawVal.trim();
        if (!couponMap.has(cleanCode)) {
          if (trimmedVal.endsWith('%')) {
            const percent = parseFloat(trimmedVal.slice(0, -1));
            if (!isNaN(percent) && percent > 0) {
              const item: CouponItem = {
                id: `cpn_env_${cleanCode.toLowerCase()}`,
                code: cleanCode,
                type: 'percent',
                value: Math.min(100, percent),
                description: `${percent}% OFF (Env variable)`,
                isActive: true,
                expiresAt: null,
                maxUses: null,
                usedCount: 0,
                createdAt: new Date().toISOString(),
              };
              couponMap.set(cleanCode, item);
            }
          } else {
            const flat = parseFloat(trimmedVal);
            if (!isNaN(flat) && flat > 0) {
              const item: CouponItem = {
                id: `cpn_env_${cleanCode.toLowerCase()}`,
                code: cleanCode,
                type: 'flat',
                value: flat,
                description: `₹${flat} OFF (Env variable)`,
                isActive: true,
                expiresAt: null,
                maxUses: null,
                usedCount: 0,
                createdAt: new Date().toISOString(),
              };
              couponMap.set(cleanCode, item);
            }
          }
        }
      }
    }
  }

  return Array.from(couponMap.values());
}

export function createCoupon(data: {
  code: string;
  type: 'percent' | 'flat';
  value: number;
  description?: string;
  isActive?: boolean;
  expiresAt?: string | null;
  maxUses?: number | null;
}): { success: boolean; coupon?: CouponItem; error?: string } {
  const code = (data.code || '').trim().toUpperCase();
  if (!code) {
    return { success: false, error: 'Coupon code cannot be empty.' };
  }

  if (!/^[A-Z0-9_\-]+$/.test(code)) {
    return { success: false, error: 'Coupon code must only contain letters, numbers, hyphens, or underscores.' };
  }

  const type = data.type === 'flat' ? 'flat' : 'percent';
  const numValue = Number(data.value);

  if (isNaN(numValue) || numValue <= 0) {
    return { success: false, error: 'Discount value must be greater than 0.' };
  }

  if (type === 'percent' && numValue > 100) {
    return { success: false, error: 'Percentage discount cannot exceed 100%.' };
  }

  const coupons = ensureCouponsFile();
  const existing = coupons.find((c) => c.code.toUpperCase() === code);
  if (existing) {
    return { success: false, error: `A coupon with code "${code}" already exists.` };
  }

  const newCoupon: CouponItem = {
    id: generateCouponId(code),
    code,
    type,
    value: type === 'percent' ? Math.min(100, Math.round(numValue)) : Math.round(numValue),
    description: (data.description || '').trim() || (type === 'percent' ? `${numValue}% OFF` : `₹${numValue} OFF`),
    isActive: data.isActive !== false,
    expiresAt: data.expiresAt ? data.expiresAt.trim() : null,
    maxUses: data.maxUses && Number(data.maxUses) > 0 ? Math.round(Number(data.maxUses)) : null,
    usedCount: 0,
    createdAt: new Date().toISOString(),
  };

  coupons.push(newCoupon);
  writeCouponsFile(coupons);

  // Sync to Google Sheets in background
  syncCouponToSheet(newCoupon).catch((err) =>
    console.error('Google Sheet coupon creation sync failed:', err)
  );

  return { success: true, coupon: newCoupon };
}

export function updateCoupon(
  id: string,
  updates: {
    code?: string;
    type?: 'percent' | 'flat';
    value?: number;
    description?: string;
    isActive?: boolean;
    expiresAt?: string | null;
    maxUses?: number | null;
  }
): { success: boolean; coupon?: CouponItem; error?: string } {
  const coupons = ensureCouponsFile();
  const index = coupons.findIndex((c) => c.id === id);

  if (index === -1) {
    return { success: false, error: 'Coupon not found.' };
  }

  const current = coupons[index];

  let newCode = current.code;
  if (updates.code !== undefined) {
    const cleaned = updates.code.trim().toUpperCase();
    if (!cleaned) {
      return { success: false, error: 'Coupon code cannot be empty.' };
    }
    if (!/^[A-Z0-9_\-]+$/.test(cleaned)) {
      return { success: false, error: 'Coupon code must only contain letters, numbers, hyphens, or underscores.' };
    }
    const duplicate = coupons.find((c) => c.id !== id && c.code.toUpperCase() === cleaned);
    if (duplicate) {
      return { success: false, error: `Another coupon with code "${cleaned}" already exists.` };
    }
    newCode = cleaned;
  }

  const newType = updates.type !== undefined ? (updates.type === 'flat' ? 'flat' : 'percent') : current.type;

  let newValue = current.value;
  if (updates.value !== undefined) {
    const num = Number(updates.value);
    if (isNaN(num) || num <= 0) {
      return { success: false, error: 'Discount value must be greater than 0.' };
    }
    if (newType === 'percent' && num > 100) {
      return { success: false, error: 'Percentage discount cannot exceed 100%.' };
    }
    newValue = newType === 'percent' ? Math.min(100, Math.round(num)) : Math.round(num);
  }

  const updatedItem: CouponItem = {
    ...current,
    code: newCode,
    type: newType,
    value: newValue,
    description: updates.description !== undefined ? updates.description.trim() : current.description,
    isActive: updates.isActive !== undefined ? updates.isActive : current.isActive,
    expiresAt: updates.expiresAt !== undefined ? (updates.expiresAt ? updates.expiresAt.trim() : null) : current.expiresAt,
    maxUses:
      updates.maxUses !== undefined
        ? updates.maxUses && Number(updates.maxUses) > 0
          ? Math.round(Number(updates.maxUses))
          : null
        : current.maxUses,
    updatedAt: new Date().toISOString(),
  };

  coupons[index] = updatedItem;
  writeCouponsFile(coupons);

  // Sync to Google Sheets in background
  syncCouponToSheet(updatedItem).catch((err) =>
    console.error('Google Sheet coupon update sync failed:', err)
  );

  return { success: true, coupon: updatedItem };
}

export function toggleCouponActive(id: string, forceActive?: boolean): { success: boolean; coupon?: CouponItem; error?: string } {
  const coupons = ensureCouponsFile();
  const index = coupons.findIndex((c) => c.id === id);

  if (index === -1) {
    return { success: false, error: 'Coupon not found.' };
  }

  const current = coupons[index];
  const newActive = forceActive !== undefined ? forceActive : !current.isActive;

  const updatedItem: CouponItem = {
    ...current,
    isActive: newActive,
    updatedAt: new Date().toISOString(),
  };

  coupons[index] = updatedItem;
  writeCouponsFile(coupons);

  // Sync to Google Sheets in background
  syncCouponToSheet(updatedItem).catch((err) =>
    console.error('Google Sheet coupon toggle sync failed:', err)
  );

  return { success: true, coupon: updatedItem };
}

export function deleteCoupon(id: string): { success: boolean; error?: string } {
  const coupons = ensureCouponsFile();
  const target = coupons.find((c) => c.id === id);
  const filtered = coupons.filter((c) => c.id !== id);

  if (filtered.length === coupons.length) {
    return { success: false, error: 'Coupon not found.' };
  }

  writeCouponsFile(filtered);

  // Delete from Google Sheets in background
  if (target) {
    deleteCouponFromSheet(target.id, target.code).catch((err) =>
      console.error('Google Sheet coupon delete sync failed:', err)
    );
  }

  return { success: true };
}

export function incrementCouponUsage(code: string): boolean {
  if (!code) return false;
  try {
    const cleanCode = code.trim().toUpperCase();
    const coupons = ensureCouponsFile();
    const index = coupons.findIndex((c) => c.code.toUpperCase() === cleanCode);

    if (index !== -1) {
      coupons[index].usedCount = (coupons[index].usedCount || 0) + 1;
      coupons[index].updatedAt = new Date().toISOString();
      writeCouponsFile(coupons);

      // Increment in Google Sheets
      incrementCouponUsageInSheet(cleanCode).catch((err) =>
        console.error('Google Sheet coupon usage increment failed:', err)
      );

      return true;
    }
  } catch (err) {
    console.error('Error incrementing coupon usage count:', err);
  }
  return false;
}

export async function syncCouponsWithSheet(): Promise<{ success: boolean; count: number; error?: string }> {
  try {
    const localCoupons = ensureCouponsFile();
    const sheetCoupons = await getCouponsFromSheet();

    if (sheetCoupons.length === 0 && localCoupons.length > 0) {
      // Push local coupons to sheet
      await bulkSyncCouponsToSheet(localCoupons);
      return { success: true, count: localCoupons.length };
    }

    if (sheetCoupons.length > 0) {
      // Merge sheet coupons with local coupons (sheet is source of truth)
      const mergedMap = new Map<string, CouponItem>();

      localCoupons.forEach((c) => mergedMap.set(c.code.toUpperCase(), c));
      sheetCoupons.forEach((s) => {
        mergedMap.set(s.code.toUpperCase(), {
          id: s.id || generateCouponId(s.code),
          code: s.code.toUpperCase(),
          type: s.type,
          value: s.value,
          description: s.description || '',
          isActive: s.isActive !== false,
          expiresAt: s.expiresAt || null,
          maxUses: s.maxUses || null,
          usedCount: s.usedCount || 0,
          createdAt: s.createdAt || new Date().toISOString(),
          updatedAt: s.updatedAt || undefined,
        });
      });

      const mergedList = Array.from(mergedMap.values());
      writeCouponsFile(mergedList);
      return { success: true, count: mergedList.length };
    }

    return { success: true, count: localCoupons.length };
  } catch (err: any) {
    console.error('Error syncing coupons with Google Sheets:', err);
    return { success: false, count: 0, error: err.message || 'Failed to sync with Google Sheet' };
  }
}

export function getAllCoupons(): Record<string, CouponItem> {
  const list = getCouponsList();
  const map: Record<string, CouponItem> = {};
  list.forEach((c) => {
    map[c.code.toUpperCase()] = c;
  });
  return map;
}

export function validateCoupon(
  rawCode: string | null | undefined,
  originalAmount: number,
  currency: string = 'INR'
): CouponValidationResult {
  const code = (rawCode || '').trim().toUpperCase();
  const baseAmount = Math.max(0, originalAmount);

  if (!code) {
    return {
      valid: false,
      discountAmount: 0,
      originalAmount: baseAmount,
      finalAmount: baseAmount,
      currency,
      error: 'Please enter a coupon code.',
    };
  }

  const coupons = getAllCoupons();
  const coupon = coupons[code];

  if (!coupon) {
    return {
      valid: false,
      code,
      discountAmount: 0,
      originalAmount: baseAmount,
      finalAmount: baseAmount,
      currency,
      error: `Coupon "${code}" is invalid.`,
    };
  }

  if (coupon.isActive === false) {
    return {
      valid: false,
      code,
      discountAmount: 0,
      originalAmount: baseAmount,
      finalAmount: baseAmount,
      currency,
      error: `Coupon "${code}" is currently deactivated or inactive.`,
    };
  }

  // Check Expiry Date
  if (coupon.expiresAt) {
    const expiryDate = new Date(coupon.expiresAt);
    if (!isNaN(expiryDate.getTime())) {
      // If date only (e.g. YYYY-MM-DD), set to end of that day (23:59:59.999)
      if (coupon.expiresAt.length <= 10) {
        expiryDate.setHours(23, 59, 59, 999);
      }
      if (Date.now() > expiryDate.getTime()) {
        return {
          valid: false,
          code,
          discountAmount: 0,
          originalAmount: baseAmount,
          finalAmount: baseAmount,
          currency,
          error: `Coupon "${code}" expired on ${new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(expiryDate)}.`,
        };
      }
    }
  }

  // Check Max Usage Limit
  if (coupon.maxUses !== null && coupon.maxUses !== undefined && coupon.maxUses > 0) {
    if ((coupon.usedCount || 0) >= coupon.maxUses) {
      return {
        valid: false,
        code,
        discountAmount: 0,
        originalAmount: baseAmount,
        finalAmount: baseAmount,
        currency,
        error: `Coupon "${code}" has reached its maximum usage limit (${coupon.maxUses} uses).`,
      };
    }
  }

  let discountAmount = 0;
  if (coupon.type === 'percent') {
    discountAmount = Math.round((baseAmount * coupon.value) / 100);
  } else {
    discountAmount = Math.round(coupon.value);
  }

  // Ensure discount does not exceed original amount
  discountAmount = Math.min(baseAmount, Math.max(0, discountAmount));
  const finalAmount = Math.max(0, baseAmount - discountAmount);

  let message = '';
  if (finalAmount === 0) {
    message = `🎉 Coupon "${coupon.code}" applied! 100% discount (Free Consultation).`;
  } else if (coupon.type === 'percent') {
    message = `🎉 Coupon "${coupon.code}" applied! ${coupon.value}% discount (-₹${discountAmount}).`;
  } else {
    message = `🎉 Coupon "${coupon.code}" applied! Flat ₹${discountAmount} discount.`;
  }

  return {
    valid: true,
    code: coupon.code,
    discountType: coupon.type,
    discountValue: coupon.value,
    discountAmount,
    originalAmount: baseAmount,
    finalAmount,
    currency,
    message,
    expiresAt: coupon.expiresAt,
    usedCount: coupon.usedCount,
    maxUses: coupon.maxUses,
  };
}
