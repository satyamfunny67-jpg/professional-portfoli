import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import {
  syncCouponToSheet,
  deleteCouponFromSheet,
  incrementCouponUsageInSheet,
  getCouponsFromSheet,
} from './google-sheets';

/**
 * Consultation Booking Coupon System (100% Google Sheets Driven)
 * All coupons are stored, managed, and validated directly from Google Sheets ("Coupons" tab).
 * No hardcoded coupons exist in the application codebase.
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
      fs.writeFileSync(COUPONS_FILE, JSON.stringify([], null, 2), 'utf8');
      return [];
    }

    const raw = fs.readFileSync(COUPONS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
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
  }
}

/**
 * Fetches all coupons from Google Sheets ("Coupons" tab) as the single source of truth.
 */
export async function getCouponsList(): Promise<CouponItem[]> {
  try {
    const sheetCoupons = await getCouponsFromSheet();
    if (sheetCoupons && sheetCoupons.length > 0) {
      writeCouponsFile(sheetCoupons);
      return sheetCoupons;
    }
  } catch (err) {
    console.warn('Could not fetch coupons directly from Google Sheets, checking local cache:', err);
  }
  return ensureCouponsFile();
}

/**
 * Creates a new coupon and persists it directly into Google Sheets.
 */
export async function createCoupon(data: {
  code: string;
  type: 'percent' | 'flat';
  value: number;
  description?: string;
  isActive?: boolean;
  expiresAt?: string | null;
  maxUses?: number | null;
}): Promise<{ success: boolean; coupon?: CouponItem; error?: string }> {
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

  const existingList = await getCouponsList();
  const existing = existingList.find((c) => c.code.toUpperCase() === code);
  if (existing) {
    return { success: false, error: `A coupon with code "${code}" already exists in Google Sheets.` };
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

  // Sync directly to Google Sheets
  try {
    await syncCouponToSheet(newCoupon);
  } catch (err: any) {
    console.error('Google Sheet coupon creation sync failed:', err);
  }

  const updatedCoupons = [newCoupon, ...existingList.filter((c) => c.code.toUpperCase() !== code)];
  writeCouponsFile(updatedCoupons);

  return { success: true, coupon: newCoupon };
}

/**
 * Updates an existing coupon in Google Sheets.
 */
export async function updateCoupon(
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
): Promise<{ success: boolean; coupon?: CouponItem; error?: string }> {
  const coupons = await getCouponsList();
  const index = coupons.findIndex((c) => c.id === id || c.code.toUpperCase() === (updates.code || '').trim().toUpperCase());

  if (index === -1) {
    return { success: false, error: 'Coupon not found in Google Sheets.' };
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
      return { success: false, error: `Another coupon with code "${cleaned}" already exists in Google Sheets.` };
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

  // Sync to Google Sheets
  try {
    await syncCouponToSheet(updatedItem);
  } catch (err) {
    console.error('Google Sheet coupon update sync failed:', err);
  }

  return { success: true, coupon: updatedItem };
}

/**
 * Toggles coupon activation status in Google Sheets.
 */
export async function toggleCouponActive(id: string, forceActive?: boolean): Promise<{ success: boolean; coupon?: CouponItem; error?: string }> {
  const coupons = await getCouponsList();
  const index = coupons.findIndex((c) => c.id === id);

  if (index === -1) {
    return { success: false, error: 'Coupon not found in Google Sheets.' };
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

  // Sync to Google Sheets
  try {
    await syncCouponToSheet(updatedItem);
  } catch (err) {
    console.error('Google Sheet coupon toggle sync failed:', err);
  }

  return { success: true, coupon: updatedItem };
}

/**
 * Deletes a coupon directly from Google Sheets.
 */
export async function deleteCoupon(id: string): Promise<{ success: boolean; error?: string }> {
  const coupons = await getCouponsList();
  const target = coupons.find((c) => c.id === id);
  const filtered = coupons.filter((c) => c.id !== id);

  if (filtered.length === coupons.length && !target) {
    return { success: false, error: 'Coupon not found in Google Sheets.' };
  }

  writeCouponsFile(filtered);

  // Delete from Google Sheets
  if (target) {
    try {
      await deleteCouponFromSheet(target.id, target.code);
    } catch (err) {
      console.error('Google Sheet coupon delete sync failed:', err);
    }
  }

  return { success: true };
}

/**
 * Increments coupon usage count in Google Sheets.
 */
export async function incrementCouponUsage(code: string): Promise<boolean> {
  if (!code) return false;
  try {
    const cleanCode = code.trim().toUpperCase();
    const coupons = await getCouponsList();
    const index = coupons.findIndex((c) => c.code.toUpperCase() === cleanCode);

    if (index !== -1) {
      coupons[index].usedCount = (coupons[index].usedCount || 0) + 1;
      coupons[index].updatedAt = new Date().toISOString();
      writeCouponsFile(coupons);

      // Increment in Google Sheets
      await incrementCouponUsageInSheet(cleanCode);
      return true;
    }
  } catch (err) {
    console.error('Error incrementing coupon usage count:', err);
  }
  return false;
}

/**
 * Syncs coupons from Google Sheets.
 */
export async function syncCouponsWithSheet(): Promise<{ success: boolean; count: number; error?: string }> {
  try {
    const sheetCoupons = await getCouponsFromSheet();
    writeCouponsFile(sheetCoupons);
    return { success: true, count: sheetCoupons.length };
  } catch (err: any) {
    console.error('Error syncing coupons with Google Sheets:', err);
    return { success: false, count: 0, error: err.message || 'Failed to sync with Google Sheet' };
  }
}

/**
 * Validates a coupon code dynamically against the Google Sheets ("Coupons" tab).
 */
export async function validateCoupon(
  rawCode: string | null | undefined,
  originalAmount: number,
  currency: string = 'INR'
): Promise<CouponValidationResult> {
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

  // Fetch live coupons directly from Google Sheets
  const couponsList = await getCouponsList();
  const coupon = couponsList.find((c) => c.code.toUpperCase() === code);

  if (!coupon) {
    return {
      valid: false,
      code,
      discountAmount: 0,
      originalAmount: baseAmount,
      finalAmount: baseAmount,
      currency,
      error: `Coupon "${code}" is invalid or does not exist in Google Sheets.`,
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
      error: `Coupon "${code}" is currently inactive.`,
    };
  }

  // Check Expiry Date
  if (coupon.expiresAt) {
    const expiryDate = new Date(coupon.expiresAt);
    if (!isNaN(expiryDate.getTime())) {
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
