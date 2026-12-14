'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  logout,
  refreshContactsData,
  toggleContactReplied,
  deleteContactAction,
  deleteMultipleContactsAction,
  markMultipleContactsRepliedAction,
  createCouponAction,
  updateCouponAction,
  toggleCouponActiveAction,
  deleteCouponAction,
  toggleMeetingStatusAction,
  updateMultipleMeetingsStatusAction,
  deleteMeetingAction,
  deleteMultipleMeetingsAction,
} from './actions';
import { CouponItem } from '../../lib/coupons';
import styles from './admin.module.css';
import {
  LogOut,
  Users,
  MessageSquare,
  Briefcase,
  Mail,
  Home,
  CalendarDays,
  ExternalLink,
  Menu,
  X,
  Globe,
  Monitor,
  Smartphone,
  Tablet,
  Bot,
  Trash2,
  Check,
  CheckCheck,
  RotateCcw,
  Search,
  Tag,
  Plus,
  Edit2,
  Copy,
  Sparkles,
  Percent,
  Calendar,
  AlertCircle,
  Clock,
  Eye,
  MoreVertical,
  Video,
} from 'lucide-react';

type AdminView = 'dashboard' | 'messages' | 'meetings' | 'coupons' | 'visitors';

interface Booking {
  id?: string;
  bookedAt: string;
  name: string;
  email: string;
  phone?: string;
  businessCategory: string;
  businessName: string;
  serviceNeed: string;
  businessGoal: string;
  budgetRange: string;
  targetStart: string;
  topic: string;
  notes: string;
  start: string;
  end: string;
  localTime: string;
  timeZone: string;
  meetLink: string;
  calendarLink: string;
  paymentId?: string;
  paymentStatus?: string;
  paymentAmount?: string | number;
  status?: 'pending' | 'completed' | string;
}

interface Visitor {
  timestamp: string;
  ip: string;
  city: string;
  region: string;
  country: string;
  browser: string;
  os: string;
  device: string;
  page: string;
  referrer: string;
}

export default function AdminDashboard({
  initialContacts,
  initialVisitors,
  initialBookings,
  initialCoupons,
  error,
}: {
  initialContacts: any[];
  initialVisitors: Visitor[];
  initialBookings: Booking[];
  initialCoupons?: CouponItem[];
  error: string | null;
}) {
  const router = useRouter();
  const [activeView, setActiveView] = useState<AdminView>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Contact list state
  const [contacts, setContacts] = useState<any[]>(initialContacts);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'replied'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [meetingSearch, setMeetingSearch] = useState('');
  const [meetingStatusFilter, setMeetingStatusFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Meeting bookings state
  const [bookings, setBookings] = useState<Booking[]>(initialBookings || []);
  const [selectedMeetingIds, setSelectedMeetingIds] = useState<string[]>([]);
  const [viewMeetingModal, setViewMeetingModal] = useState<Booking | null>(null);
  const [activeMeetingMenuId, setActiveMeetingMenuId] = useState<string | null>(null);

  // Close three-dot action menu when clicking anywhere outside
  useEffect(() => {
    const handleGlobalClick = () => setActiveMeetingMenuId(null);
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  const [deleteMeetingModal, setDeleteMeetingModal] = useState<{
    open: boolean;
    ids: string[];
    names: string[];
    dates: string[];
    isDeleting: boolean;
    booking?: Booking;
  }>({
    open: false,
    ids: [],
    names: [],
    dates: [],
    isDeleting: false,
  });

  // Coupon management state
  const [coupons, setCoupons] = useState<CouponItem[]>(initialCoupons || []);
  const [couponFilter, setCouponFilter] = useState<'all' | 'active' | 'inactive' | 'free' | 'percent' | 'flat'>('all');
  const [couponSearch, setCouponSearch] = useState('');

  // Coupon Create / Edit Modal State
  const [couponModal, setCouponModal] = useState<{
    open: boolean;
    mode: 'create' | 'edit';
    id?: string;
    code: string;
    type: 'percent' | 'flat';
    value: string;
    description: string;
    isActive: boolean;
    expiresAt: string;
    maxUses: string;
    isSubmitting: boolean;
    error: string | null;
  }>({
    open: false,
    mode: 'create',
    code: '',
    type: 'percent',
    value: '',
    description: '',
    isActive: true,
    expiresAt: '',
    maxUses: '',
    isSubmitting: false,
    error: null,
  });

  // Delete Coupon Modal State
  const [deleteCouponModal, setDeleteCouponModal] = useState<{
    open: boolean;
    id: string;
    code: string;
    isDeleting: boolean;
  }>({
    open: false,
    id: '',
    code: '',
    isDeleting: false,
  });

  // Quick Coupon Creator State (Add discount in ₹ or in percentage %)
  const [quickCode, setQuickCode] = useState('');
  const [quickType, setQuickType] = useState<'percent' | 'flat'>('percent');
  const [quickValue, setQuickValue] = useState<string>('50');
  const [quickDesc, setQuickDesc] = useState('');
  const [isQuickCreating, setIsQuickCreating] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await refreshContactsData();
      router.refresh();
      showToast('Data refreshed from Google Sheets ✦');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to refresh data', 'error');
    } finally {
      setIsRefreshing(false);
    }
  };

  // Delete contact modal state
  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    ids: string[];
    names: string[];
  }>({
    open: false,
    ids: [],
    names: [],
  });

  // Toast feedback state
  const [toast, setToast] = useState<{ text: string; type?: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToast({ text, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  async function handleLogout() {
    await logout();
    router.refresh();
  }

  // Format date safely
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(date);
    } catch {
      return dateString;
    }
  };

  const formatMeetingDate = (booking: Booking) => {
    if (booking.localTime) return booking.localTime;
    return booking.start ? formatDate(booking.start) : '-';
  };

  const meetingDuration = (booking: Booking) => {
    if (!booking.start || !booking.end) return '';
    const minutes = Math.round((new Date(booking.end).getTime() - new Date(booking.start).getTime()) / 60_000);
    return Number.isFinite(minutes) && minutes > 0 ? `${minutes} min` : '';
  };

  // Device icon helper
  const getDeviceIcon = (device: string) => {
    switch (device.toLowerCase()) {
      case 'mobile':
        return <Smartphone size={14} />;
      case 'tablet':
        return <Tablet size={14} />;
      case 'bot':
        return <Bot size={14} />;
      default:
        return <Monitor size={14} />;
    }
  };

  // Count unique visitors by IP
  const uniqueIPs = new Set(initialVisitors.map((v) => v.ip)).size;

  // Count today's visitors
  const today = new Date().toISOString().split('T')[0];
  const todayVisitors = initialVisitors.filter((v) => v.timestamp.startsWith(today)).length;

  // Count unique countries
  const uniqueCountries = new Set(
    initialVisitors
      .filter((v) => v.country && v.country !== 'Local' && v.country !== 'Unknown')
      .map((v) => v.country)
  ).size;

  // Filtered & searched contacts for Contact Us Data section (newest first)
  const processedContacts = useMemo(() => {
    const list = [...contacts].reverse();
    return list.filter((c) => {
      const status = c.status || c[5] || 'pending';
      const name = (c.name || c[1] || '').toLowerCase();
      const email = (c.email || c[2] || '').toLowerCase();
      const subject = (c.subject || '').toLowerCase();
      const message = (c.message || c[4] || '').toLowerCase();

      if (filterStatus !== 'all' && status !== filterStatus) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return name.includes(q) || email.includes(q) || message.includes(q) || subject.includes(q);
      }
      return true;
    });
  }, [contacts, filterStatus, searchQuery]);

  const processedBookings = useMemo(() => {
    const query = meetingSearch.trim().toLowerCase();
    return [...bookings].reverse().filter((booking) => {
      const status = (booking.status || 'pending').toLowerCase();
      if (meetingStatusFilter === 'pending' && status !== 'pending') return false;
      if (meetingStatusFilter === 'completed' && status !== 'completed') return false;

      if (!query) return true;
      return [
        booking.name,
        booking.email,
        booking.businessCategory,
        booking.businessName,
        booking.serviceNeed,
        booking.businessGoal,
        booking.budgetRange,
        booking.targetStart,
        booking.topic,
        booking.notes,
        booking.localTime,
        status,
      ].some((value) => String(value || '').toLowerCase().includes(query));
    });
  }, [bookings, meetingSearch, meetingStatusFilter]);

  const pendingBookingsCount = bookings.filter((b) => (b.status || 'pending').toLowerCase() === 'pending').length;
  const completedBookingsCount = bookings.filter((b) => (b.status || '').toLowerCase() === 'completed').length;

  // Counts for contact tabs
  const pendingCount = contacts.filter((c) => (c.status || c[5] || 'pending') === 'pending').length;
  const repliedCount = contacts.filter((c) => (c.status || c[5]) === 'replied').length;

  // Coupon Filtered List
  const processedCoupons = useMemo(() => {
    return coupons.filter((c) => {
      if (couponFilter === 'active' && !c.isActive) return false;
      if (couponFilter === 'inactive' && c.isActive) return false;
      if (couponFilter === 'free' && !(c.type === 'percent' && c.value === 100)) return false;
      if (couponFilter === 'percent' && c.type !== 'percent') return false;
      if (couponFilter === 'flat' && c.type !== 'flat') return false;

      if (couponSearch.trim()) {
        const q = couponSearch.toLowerCase().trim();
        const codeMatch = c.code.toLowerCase().includes(q);
        const descMatch = (c.description || '').toLowerCase().includes(q);
        return codeMatch || descMatch;
      }
      return true;
    });
  }, [coupons, couponFilter, couponSearch]);

  // Coupon statistics
  const activeCouponsCount = coupons.filter((c) => c.isActive).length;
  const freeCouponsCount = coupons.filter((c) => c.type === 'percent' && c.value === 100).length;
  const totalCouponUses = coupons.reduce((acc, c) => acc + (c.usedCount || 0), 0);

  // Selection logic for messages
  const allVisibleSelected =
    processedContacts.length > 0 &&
    processedContacts.every((c) => selectedIds.includes(c.id || c[6]));

  const handleSelectAll = () => {
    if (allVisibleSelected) {
      const visibleIds = new Set(processedContacts.map((c) => c.id || c[6]));
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.has(id)));
    } else {
      const visibleIds = processedContacts.map((c) => c.id || c[6]);
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Selection logic for meetings
  const allMeetingsSelected =
    processedBookings.length > 0 &&
    processedBookings.every((b) => selectedMeetingIds.includes(b.id || `${b.email}-${b.start || b.bookedAt}`));

  const handleSelectAllMeetings = () => {
    if (allMeetingsSelected) {
      const visibleIds = new Set(processedBookings.map((b) => b.id || `${b.email}-${b.start || b.bookedAt}`));
      setSelectedMeetingIds((prev) => prev.filter((id) => !visibleIds.has(id)));
    } else {
      const visibleIds = processedBookings.map((b) => b.id || `${b.email}-${b.start || b.bookedAt}`);
      setSelectedMeetingIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const handleToggleSelectMeeting = (id: string) => {
    setSelectedMeetingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Toggle Replied / Pending for a single contact row
  const handleToggleReplied = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'replied' ? 'pending' : 'replied';

    setContacts((prev) =>
      prev.map((c) => {
        const cId = c.id || c[6];
        if (cId === id) {
          const copy: any = Array.isArray(c) ? [...c] : { ...c };
          copy[5] = newStatus;
          copy.status = newStatus;
          return copy;
        }
        return c;
      })
    );

    showToast(newStatus === 'replied' ? 'Marked as replied ✓' : 'Marked as pending');

    try {
      await toggleContactReplied(id, newStatus === 'replied');
    } catch (err) {
      showToast('Failed to update status', 'error');
      setContacts(initialContacts);
    }
  };

  // Trigger single contact delete modal
  const handleDeleteSingleClick = (contact: any) => {
    const id = contact.id || contact[6];
    const name = contact.name || contact[1] || contact.email || contact[2] || 'this sender';
    setDeleteModal({
      open: true,
      ids: [id],
      names: [name],
    });
  };

  // Trigger bulk contact delete modal
  const handleBulkDeleteClick = () => {
    if (selectedIds.length === 0) return;
    const names = contacts
      .filter((c) => selectedIds.includes(c.id || c[6]))
      .map((c) => c.name || c[1] || c.email || c[2] || 'Unknown sender');
    setDeleteModal({
      open: true,
      ids: selectedIds,
      names,
    });
  };

  // Confirm contact delete
  const handleConfirmDelete = async () => {
    const idsToDelete = deleteModal.ids;
    setDeleteModal({ open: false, ids: [], names: [] });

    setContacts((prev) => prev.filter((c) => !idsToDelete.includes(c.id || c[6])));
    setSelectedIds((prev) => prev.filter((id) => !idsToDelete.includes(id)));

    try {
      if (idsToDelete.length === 1) {
        const result = await deleteContactAction(idsToDelete[0]);
        if (!result.success) throw new Error(result.error);
      } else {
        const result = await deleteMultipleContactsAction(idsToDelete);
        if (!result.success) throw new Error(result.error);
      }
      showToast(
        idsToDelete.length === 1
          ? 'Contact message deleted from Google Sheets'
          : `${idsToDelete.length} messages deleted from Google Sheets`
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete messages', 'error');
      setContacts(initialContacts);
    }
  };

  // Bulk mark selected as replied
  const handleBulkMarkReplied = async () => {
    if (selectedIds.length === 0) return;
    const idsToMark = [...selectedIds];

    setContacts((prev) =>
      prev.map((c) => {
        const cId = c.id || c[6];
        if (idsToMark.includes(cId)) {
          const copy: any = Array.isArray(c) ? [...c] : { ...c };
          copy[5] = 'replied';
          copy.status = 'replied';
          return copy;
        }
        return c;
      })
    );

    setSelectedIds([]);
    showToast(`Marked ${idsToMark.length} message(s) as replied ✓`);

    try {
      await markMultipleContactsRepliedAction(idsToMark, true);
    } catch (err) {
      showToast('Failed to update messages', 'error');
      setContacts(initialContacts);
    }
  };

  /* ──────── Coupon Handlers ──────── */

  const handleOpenCreateCouponModal = () => {
    setCouponModal({
      open: true,
      mode: 'create',
      code: '',
      type: 'percent',
      value: '100',
      description: '',
      isActive: true,
      expiresAt: '',
      maxUses: '',
      isSubmitting: false,
      error: null,
    });
  };

  const handleOpenEditCouponModal = (c: CouponItem) => {
    setCouponModal({
      open: true,
      mode: 'edit',
      id: c.id,
      code: c.code,
      type: c.type,
      value: String(c.value),
      description: c.description || '',
      isActive: c.isActive,
      expiresAt: c.expiresAt ? c.expiresAt.split('T')[0] : '',
      maxUses: c.maxUses ? String(c.maxUses) : '',
      isSubmitting: false,
      error: null,
    });
  };

  const handleSaveCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = couponModal.code.trim().toUpperCase();
    const numValue = Number(couponModal.value);

    if (!cleanCode) {
      setCouponModal((prev) => ({ ...prev, error: 'Please enter a coupon code.' }));
      return;
    }
    if (isNaN(numValue) || numValue <= 0) {
      setCouponModal((prev) => ({ ...prev, error: 'Discount value must be greater than 0.' }));
      return;
    }
    if (couponModal.type === 'percent' && numValue > 100) {
      setCouponModal((prev) => ({ ...prev, error: 'Percentage discount cannot exceed 100%.' }));
      return;
    }

    setCouponModal((prev) => ({ ...prev, isSubmitting: true, error: null }));

    try {
      if (couponModal.mode === 'create') {
        const res = await createCouponAction({
          code: cleanCode,
          type: couponModal.type,
          value: numValue,
          description: couponModal.description.trim(),
          isActive: couponModal.isActive,
          expiresAt: couponModal.expiresAt ? couponModal.expiresAt : null,
          maxUses: couponModal.maxUses ? Number(couponModal.maxUses) : null,
        });

        if (!res.success || !res.coupon) {
          throw new Error(res.error || 'Failed to create coupon');
        }

        setCoupons((prev) => [res.coupon!, ...prev]);
        setCouponModal((prev) => ({ ...prev, open: false, isSubmitting: false }));
        showToast(`Coupon "${cleanCode}" created successfully ✦`);
      } else {
        const res = await updateCouponAction(couponModal.id!, {
          code: cleanCode,
          type: couponModal.type,
          value: numValue,
          description: couponModal.description.trim(),
          isActive: couponModal.isActive,
          expiresAt: couponModal.expiresAt ? couponModal.expiresAt : null,
          maxUses: couponModal.maxUses ? Number(couponModal.maxUses) : null,
        });

        if (!res.success || !res.coupon) {
          throw new Error(res.error || 'Failed to update coupon');
        }

        setCoupons((prev) => prev.map((c) => (c.id === couponModal.id ? res.coupon! : c)));
        setCouponModal((prev) => ({ ...prev, open: false, isSubmitting: false }));
        showToast(`Coupon "${cleanCode}" updated successfully ✦`);
      }
    } catch (err: any) {
      setCouponModal((prev) => ({
        ...prev,
        isSubmitting: false,
        error: err.message || 'Something went wrong',
      }));
    }
  };

  const handleToggleCouponActive = async (coupon: CouponItem) => {
    const newStatus = !coupon.isActive;

    // Optimistic update
    setCoupons((prev) =>
      prev.map((c) => (c.id === coupon.id ? { ...c, isActive: newStatus } : c))
    );

    showToast(newStatus ? `Coupon "${coupon.code}" activated ✓` : `Coupon "${coupon.code}" deactivated`);

    try {
      const res = await toggleCouponActiveAction(coupon.id, newStatus);
      if (!res.success) {
        throw new Error(res.error);
      }
    } catch (err) {
      showToast('Failed to update coupon status', 'error');
      setCoupons(initialCoupons || []);
    }
  };

  const handleOpenDeleteCouponModal = (c: CouponItem) => {
    setDeleteCouponModal({
      open: true,
      id: c.id,
      code: c.code,
      isDeleting: false,
    });
  };

  const handleConfirmDeleteCoupon = async () => {
    const idToDelete = deleteCouponModal.id;
    const codeToDelete = deleteCouponModal.code;
    setDeleteCouponModal((prev) => ({ ...prev, isDeleting: true }));

    try {
      const res = await deleteCouponAction(idToDelete);
      if (!res.success) throw new Error(res.error);

      setCoupons((prev) => prev.filter((c) => c.id !== idToDelete));
      setDeleteCouponModal({ open: false, id: '', code: '', isDeleting: false });
      showToast(`Coupon "${codeToDelete}" permanently deleted.`);
    } catch (err: any) {
      showToast(err.message || 'Failed to delete coupon', 'error');
      setDeleteCouponModal((prev) => ({ ...prev, isDeleting: false }));
    }
  };

  const handleCopyCouponCode = (code: string) => {
    try {
      navigator.clipboard.writeText(code);
      showToast(`Copied code "${code}" to clipboard! 📋`);
    } catch {
      showToast(`Code: ${code}`);
    }
  };

  // Quick Create Coupon Handler (Enter discount in ₹ or %)
  const handleQuickCreateCoupon = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanCode = quickCode.trim().toUpperCase();
    const numValue = Number(quickValue);

    if (!cleanCode) {
      showToast('Please enter a coupon code.', 'error');
      return;
    }
    if (isNaN(numValue) || numValue <= 0) {
      showToast('Discount value must be greater than 0.', 'error');
      return;
    }
    if (quickType === 'percent' && numValue > 100) {
      showToast('Percentage discount cannot exceed 100%.', 'error');
      return;
    }

    setIsQuickCreating(true);
    try {
      const res = await createCouponAction({
        code: cleanCode,
        type: quickType,
        value: numValue,
        description:
          quickDesc.trim() ||
          (quickType === 'percent'
            ? numValue === 100
              ? '100% Free Consultation Waiver'
              : `${numValue}% Discount`
            : `₹${numValue} Flat Discount`),
        isActive: true,
        expiresAt: null,
        maxUses: null,
      });

      if (!res.success || !res.coupon) {
        throw new Error(res.error || 'Failed to create coupon');
      }

      setCoupons((prev) => [res.coupon!, ...prev]);
      setQuickCode('');
      setQuickDesc('');
      showToast(`Coupon "${cleanCode}" created & saved successfully! ✦`);
    } catch (err: any) {
      showToast(err.message || 'Failed to create coupon', 'error');
    } finally {
      setIsQuickCreating(false);
    }
  };

  /* ──────── Meeting Booking Handlers ──────── */

  const handleSetMeetingStatus = async (booking: Booking, newStatus: 'pending' | 'completed') => {
    // Optimistic state update
    setBookings((prev) =>
      prev.map((b) => {
        const match =
          (b.id && booking.id && b.id === booking.id) ||
          (b.email === booking.email && b.start === booking.start);
        return match ? { ...b, status: newStatus } : b;
      })
    );

    showToast(newStatus === 'completed' ? 'Meeting marked as Done ✓' : 'Meeting marked as Pending ⏳');

    try {
      const res = await toggleMeetingStatusAction(booking.id || '', newStatus, {
        start: booking.start,
        email: booking.email,
        bookedAt: booking.bookedAt,
      });
      if (!res.success) throw new Error(res.error);
    } catch (err: any) {
      showToast(err.message || 'Failed to update meeting status', 'error');
      setBookings(initialBookings);
    }
  };

  const handleToggleMeetingStatus = async (booking: Booking) => {
    const currentStatus = (booking.status || 'pending').toLowerCase();
    const newStatus: 'pending' | 'completed' = currentStatus === 'completed' ? 'pending' : 'completed';
    return handleSetMeetingStatus(booking, newStatus);
  };

  const handleBulkMarkMeetingStatus = async (newStatus: 'pending' | 'completed') => {
    if (selectedMeetingIds.length === 0) return;
    const idsToUpdate = [...selectedMeetingIds];

    setBookings((prev) =>
      prev.map((b) => {
        const bId = b.id || `${b.email}-${b.start || b.bookedAt}`;
        return idsToUpdate.includes(bId) || (b.id && idsToUpdate.includes(b.id)) ? { ...b, status: newStatus } : b;
      })
    );

    setSelectedMeetingIds([]);
    showToast(`Marked ${idsToUpdate.length} meeting(s) as ${newStatus === 'completed' ? 'Done ✓' : 'Pending ⏳'}`);

    try {
      const res = await updateMultipleMeetingsStatusAction(idsToUpdate, newStatus);
      if (!res.success) throw new Error(res.error);
    } catch (err: any) {
      showToast(err.message || 'Failed to update meetings status', 'error');
      setBookings(initialBookings);
    }
  };

  const handleOpenDeleteMeetingModal = (booking: Booking) => {
    const bId = booking.id || `${booking.email}-${booking.start || booking.bookedAt}`;
    setDeleteMeetingModal({
      open: true,
      ids: [bId],
      names: [booking.name || booking.email || 'Unnamed attendee'],
      dates: [formatMeetingDate(booking)],
      isDeleting: false,
      booking,
    });
  };

  const handleBulkDeleteMeetingsClick = () => {
    if (selectedMeetingIds.length === 0) return;
    const selectedList = bookings.filter((b) => {
      const bId = b.id || `${b.email}-${b.start || b.bookedAt}`;
      return selectedMeetingIds.includes(bId) || (b.id && selectedMeetingIds.includes(b.id));
    });

    setDeleteMeetingModal({
      open: true,
      ids: selectedMeetingIds,
      names: selectedList.map((b) => b.name || b.email || 'Attendee'),
      dates: selectedList.map((b) => formatMeetingDate(b)),
      isDeleting: false,
    });
  };

  const handleConfirmDeleteMeeting = async () => {
    const idsToDelete = deleteMeetingModal.ids;
    const booking = deleteMeetingModal.booking;
    setDeleteMeetingModal((prev) => ({ ...prev, isDeleting: true }));

    // Optimistic state update
    setBookings((prev) =>
      prev.filter((b) => {
        const bId = b.id || `${b.email}-${b.start || b.bookedAt}`;
        if (idsToDelete.includes(bId) || (b.id && idsToDelete.includes(b.id))) return false;
        if (booking) {
          const match =
            (b.id && booking.id && b.id === booking.id) ||
            (b.email === booking.email && b.start === booking.start);
          if (match) return false;
        }
        return true;
      })
    );

    setSelectedMeetingIds((prev) => prev.filter((id) => !idsToDelete.includes(id)));

    try {
      if (idsToDelete.length === 1 && booking) {
        const res = await deleteMeetingAction(booking.id || idsToDelete[0], {
          start: booking.start,
          email: booking.email,
          bookedAt: booking.bookedAt,
        });
        if (!res.success) throw new Error(res.error);
      } else {
        const res = await deleteMultipleMeetingsAction(idsToDelete);
        if (!res.success) throw new Error(res.error);
      }

      setDeleteMeetingModal({ open: false, ids: [], names: [], dates: [], isDeleting: false });
      showToast(idsToDelete.length === 1 ? 'Meeting deleted from Google Sheets' : `${idsToDelete.length} meetings deleted from Google Sheets`);
    } catch (err: any) {
      showToast(err.message || 'Failed to delete meeting', 'error');
      setBookings(initialBookings);
      setDeleteMeetingModal((prev) => ({ ...prev, isDeleting: false }));
    }
  };

  const SectionButton = ({ view, icon: Icon, label }: { view: AdminView; icon: any; label: string }) => (
    <button
      onClick={() => {
        setActiveView(view);
        setSidebarOpen(false);
      }}
      style={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        borderRadius: '16px',
        fontSize: '14px',
        fontWeight: 600,
        transition: 'all 0.3s',
        background: activeView === view ? 'rgba(24,33,59,0.06)' : 'transparent',
        color: activeView === view ? '#18213b' : '#596278',
        border: activeView === view ? '1px solid rgba(24,33,59,0.1)' : '1px solid transparent',
        boxShadow: activeView === view ? '0 2px 5px rgba(24,33,59,0.05)' : 'none',
        cursor: 'pointer',
      }}
    >
      <Icon size={18} /> {label}
    </button>
  );

  return (
    <div className={styles.dashboard} style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: '280px',
          background: 'rgba(255, 253, 250, 0.5)',
          backdropFilter: 'blur(16px)',
          borderRight: '1px solid rgba(24,33,59, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          padding: '24px',
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(0)',
          transition: 'transform 0.3s',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
          <div className={styles.headerIcon}>
            <Briefcase size={24} strokeWidth={2.5} />
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: '20px',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              color: '#18213b',
              fontFamily: '"Baloo 2", cursive',
            }}
          >
            Mission Control
          </h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          <SectionButton view="dashboard" icon={Home} label="Dashboard" />
          <SectionButton view="messages" icon={MessageSquare} label="Contact Us Data" />
          <SectionButton view="meetings" icon={CalendarDays} label="Meetings" />
          <SectionButton view="coupons" icon={Tag} label="Coupons" />
          <SectionButton view="visitors" icon={Globe} label="Visitors" />
        </nav>

        <div style={{ marginTop: 'auto' }}>
          <button onClick={handleLogout} className={styles.logoutBtn} style={{ width: '100%', justifyContent: 'center' }}>
            <LogOut size={16} /> Disconnect
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header className={styles.header} style={{ borderBottom: '1px solid rgba(24,33,59, 0.1)', background: 'transparent' }}>
          <div>
            <h1 style={{ fontSize: '24px', margin: 0 }}>
              {activeView === 'dashboard'
                ? 'Overview'
                : activeView === 'visitors'
                ? 'Visitor Analytics'
                : activeView === 'meetings'
                ? 'Meetings'
                : activeView === 'coupons'
                ? 'Coupon Management'
                : 'Contact Us Data'}
            </h1>
            <p style={{ margin: '4px 0 0', color: '#596278', fontSize: '14px', fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
              {activeView === 'dashboard'
                ? 'Overview of contact form data and live visitor trends.'
                : activeView === 'visitors'
                ? 'Track who visits your portfolio — IP, location, device & more.'
                : activeView === 'meetings'
                ? 'Review booked calls, attendee details, business needs, and Google Meet links.'
                : activeView === 'coupons'
                ? 'Create, edit, toggle, and manage meeting consultation discount & 100% waiver coupons.'
                : 'Manage transmissions, mark as replied, or bulk delete submissions.'}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {activeView === 'coupons' && (
              <button
                type="button"
                onClick={handleOpenCreateCouponModal}
                className={styles.createBtn}
              >
                <Plus size={16} strokeWidth={3} />
                <span>Create Coupon</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className={styles.refreshBtn}
              title="Fetch latest data from Google Sheets"
            >
              <RotateCcw size={16} className={isRefreshing ? styles.spinning : ''} />
              <span>{isRefreshing ? 'Syncing…' : 'Sync Sheets'}</span>
            </button>
          </div>
        </header>

        <main className={styles.content} style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
          {error && (
            <div style={{ background: 'rgba(255, 109, 97, 0.1)', color: '#ff6d61', padding: '16px', borderRadius: '12px', marginBottom: '30px' }}>
              <strong>Error:</strong> {error}
            </div>
          )}

          {activeView === 'dashboard' && (
            <>
              <div className={styles.stats}>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <MessageSquare size={32} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{contacts.length}</h3>
                    <p>Total Transmissions</p>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <Globe size={32} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{initialVisitors.length}</h3>
                    <p>Total Page Views</p>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <Users size={32} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{uniqueIPs}</h3>
                    <p>Unique Visitors</p>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <CalendarDays size={32} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{initialBookings.length}</h3>
                    <p>Booked Meetings</p>
                  </div>
                </div>
              </div>

              <div className={styles.tableContainer}>
                <div className={styles.tableHeader}>
                  <h2>Recent Transmissions ✦</h2>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Message</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {contacts.length === 0 ? (
                        <tr>
                          <td colSpan={6}>
                            <div className={styles.emptyState}>
                              <Mail size={48} />
                              <p>No messages received yet.</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        contacts
                          .slice()
                          .reverse()
                          .slice(0, 5)
                          .map((contact, index) => {
                            const isReplied = (contact.status || contact[5]) === 'replied';
                            return (
                              <tr key={contact.id || contact[6] || index}>
                                <td style={{ whiteSpace: 'nowrap' }}>
                                  {contact[0] ? formatDate(contact[0]) : '-'}
                                </td>
                                <td>
                                  <strong>{contact[1] || '-'}</strong>
                                </td>
                                <td>
                                  <a
                                    href={`mailto:${contact[2]}`}
                                    style={{ color: '#4d78ff', textDecoration: 'none', fontWeight: 600 }}
                                  >
                                    {contact[2] || '-'}
                                  </a>
                                </td>
                                <td>{contact[3] || '-'}</td>
                                <td style={{ maxWidth: '400px', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                                  {contact[4] ? (
                                    contact[4].startsWith('[Project:') ? (
                                      <div>
                                        <span className={styles.badge} style={{ marginBottom: '8px' }}>
                                          {contact[4].split(']')[0].replace('[Project:', '').trim()}
                                        </span>
                                        <div>{contact[4].split(']').slice(1).join(']').trim()}</div>
                                      </div>
                                    ) : (
                                      contact[4]
                                    )
                                  ) : (
                                    '-'
                                  )}
                                </td>
                                <td style={{ verticalAlign: 'middle', whiteSpace: 'nowrap' }}>
                                  {isReplied ? (
                                    <span className={styles.statusBadgeReplied}>
                                      <Check size={12} strokeWidth={3} /> Replied
                                    </span>
                                  ) : (
                                    <span className={styles.statusBadgePending}>⏳ Pending</span>
                                  )}
                                </td>
                              </tr>
                            );
                          })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeView === 'messages' && (
            <div>
              {/* Filter Tabs and Search Bar */}
              <div className={styles.toolbar}>
                <div className={styles.filterTabs}>
                  <button
                    type="button"
                    className={`${styles.filterTab} ${filterStatus === 'all' ? styles.filterTabActive : ''}`}
                    onClick={() => setFilterStatus('all')}
                  >
                    All <span className={styles.filterCount}>{contacts.length}</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.filterTab} ${filterStatus === 'pending' ? styles.filterTabActive : ''}`}
                    onClick={() => setFilterStatus('pending')}
                  >
                    Pending <span className={styles.filterCount}>{pendingCount}</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.filterTab} ${filterStatus === 'replied' ? styles.filterTabActive : ''}`}
                    onClick={() => setFilterStatus('replied')}
                  >
                    Replied <span className={styles.filterCount}>{repliedCount}</span>
                  </button>
                </div>

                <div className={styles.searchBox}>
                  <Search size={16} color="#596278" />
                  <input
                    type="text"
                    placeholder="Search by name, email, or message..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
                    >
                      <X size={14} color="#596278" />
                    </button>
                  )}
                </div>
              </div>

              {/* Bulk Actions Bar */}
              {selectedIds.length > 0 && (
                <div className={styles.bulkBar}>
                  <div className={styles.bulkBarInfo}>
                    <span className={styles.bulkBarCount}>{selectedIds.length}</span>
                    <span>{selectedIds.length === 1 ? 'message selected' : 'messages selected'}</span>
                  </div>
                  <div className={styles.bulkActions}>
                    <button
                      type="button"
                      className={styles.bulkBtnReplied}
                      onClick={handleBulkMarkReplied}
                    >
                      <CheckCheck size={16} /> Mark as Replied
                    </button>
                    <button
                      type="button"
                      className={styles.bulkBtnDelete}
                      onClick={handleBulkDeleteClick}
                    >
                      <Trash2 size={16} /> Delete Selected
                    </button>
                    <button
                      type="button"
                      className={styles.bulkBtnCancel}
                      onClick={() => setSelectedIds([])}
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}

              {/* Messages Table */}
              <div className={styles.tableContainer}>
                <div className={styles.tableHeader}>
                  <h2>All Contact Us Data ✦</h2>
                  <span style={{ fontSize: '13px', color: '#596278', fontWeight: 600 }}>
                    {processedContacts.length} {processedContacts.length === 1 ? 'submission' : 'submissions'}
                  </span>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th style={{ width: '44px', textAlign: 'center' }}>
                          <input
                            type="checkbox"
                            className={styles.checkbox}
                            checked={allVisibleSelected}
                            onChange={handleSelectAll}
                            title={allVisibleSelected ? 'Deselect all visible' : 'Select all visible'}
                          />
                        </th>
                        <th>Date</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Message</th>
                        <th>Status</th>
                        <th style={{ textAlign: 'center' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {processedContacts.length === 0 ? (
                        <tr>
                          <td colSpan={8}>
                            <div className={styles.emptyState}>
                              <Mail size={48} />
                              <p>
                                {searchQuery || filterStatus !== 'all'
                                  ? 'No messages match your search or filter.'
                                  : 'No messages received yet.'}
                              </p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        processedContacts.map((contact, index) => {
                          const id = contact.id || contact[6] || `row_${index}`;
                          const isSelected = selectedIds.includes(id);
                          const status = contact.status || contact[5] || 'pending';
                          const isReplied = status === 'replied';

                          return (
                            <tr
                              key={id}
                              style={{
                                background: isSelected ? 'rgba(77, 120, 255, 0.08)' : undefined,
                              }}
                            >
                              <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                                <input
                                  type="checkbox"
                                  className={styles.checkbox}
                                  checked={isSelected}
                                  onChange={() => handleToggleSelect(id)}
                                />
                              </td>
                              <td style={{ whiteSpace: 'nowrap' }}>
                                {contact[0] ? formatDate(contact[0]) : '-'}
                              </td>
                              <td>
                                <strong>{contact[1] || '-'}</strong>
                              </td>
                              <td>
                                <a
                                  href={`mailto:${contact[2]}`}
                                  style={{ color: '#4d78ff', textDecoration: 'none', fontWeight: 600 }}
                                >
                                  {contact[2] || '-'}
                                </a>
                              </td>
                              <td>{contact[3] || '-'}</td>
                              <td style={{ maxWidth: '340px', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                                {contact.subject && contact.subject !== 'New Message from Portfolio NextJS' && (
                                  <div style={{ marginBottom: '6px' }}>
                                    <span className={styles.badge} style={{ fontSize: '11px', padding: '2px 8px' }}>
                                      {contact.subject}
                                    </span>
                                  </div>
                                )}
                                {contact[4] ? (
                                  contact[4].startsWith('[Subject:') ? (
                                    <div>
                                      <span className={styles.badge} style={{ marginBottom: '6px', fontSize: '11px', padding: '2px 8px' }}>
                                        {contact[4].split(']')[0].replace('[Subject:', '').trim()}
                                      </span>
                                      <div>{contact[4].split(']').slice(1).join(']').trim()}</div>
                                    </div>
                                  ) : contact[4].startsWith('[Project:') ? (
                                    <div>
                                      <span className={styles.badge} style={{ marginBottom: '6px', fontSize: '11px', padding: '2px 8px' }}>
                                        {contact[4].split(']')[0].replace('[Project:', '').trim()}
                                      </span>
                                      <div>{contact[4].split(']').slice(1).join(']').trim()}</div>
                                    </div>
                                  ) : (
                                    contact[4]
                                  )
                                ) : (
                                  '-'
                                )}
                              </td>
                              <td style={{ verticalAlign: 'middle', whiteSpace: 'nowrap' }}>
                                {isReplied ? (
                                  <span className={styles.statusBadgeReplied}>
                                    <Check size={12} strokeWidth={3} /> Replied
                                  </span>
                                ) : (
                                  <span className={styles.statusBadgePending}>⏳ Pending</span>
                                )}
                              </td>
                              <td className={styles.actionCell} style={{ verticalAlign: 'middle' }}>
                                <div className={styles.actionGroup}>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleReplied(id, status)}
                                    className={`${styles.actionBtnReply} ${
                                      isReplied ? styles.actionBtnRepliedActive : ''
                                    }`}
                                    title={isReplied ? 'Click to mark as pending' : 'Click to mark as replied'}
                                  >
                                    {isReplied ? (
                                      <>
                                        <RotateCcw size={12} /> Pending
                                      </>
                                    ) : (
                                      <>
                                        <Check size={13} strokeWidth={2.5} /> Mark Replied
                                      </>
                                    )}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteSingleClick(contact)}
                                    className={styles.actionBtnDelete}
                                    title="Delete message"
                                  >
                                    <Trash2 size={15} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeView === 'meetings' && (
            <div>
              {/* Bulk Action Bar for Meetings */}
              {selectedMeetingIds.length > 0 && (
                <div className={styles.bulkBar}>
                  <div className={styles.bulkBarInfo}>
                    <span className={styles.bulkBarCount}>{selectedMeetingIds.length}</span>
                    <span>meeting{selectedMeetingIds.length > 1 ? 's' : ''} selected</span>
                  </div>
                  <div className={styles.bulkActions}>
                    <button
                      type="button"
                      onClick={() => handleBulkMarkMeetingStatus('completed')}
                      className={styles.bulkBtnReplied}
                      title="Mark selected meetings as Done"
                    >
                      <Check size={14} strokeWidth={2.5} /> Mark Done
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBulkMarkMeetingStatus('pending')}
                      className={styles.bulkBtnPending}
                      title="Mark selected meetings as Pending"
                    >
                      <RotateCcw size={13} /> Mark Pending
                    </button>
                    <button
                      type="button"
                      onClick={handleBulkDeleteMeetingsClick}
                      className={styles.bulkBtnDelete}
                      title="Delete selected meetings"
                    >
                      <Trash2 size={14} /> Delete Selected
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedMeetingIds([])}
                      className={styles.bulkBtnCancel}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className={styles.toolbar}>
                <div className={styles.filterTabs}>
                  <button
                    type="button"
                    onClick={() => setMeetingStatusFilter('all')}
                    className={`${styles.filterTab} ${meetingStatusFilter === 'all' ? styles.filterTabActive : ''}`}
                  >
                    All meetings <span className={styles.filterCount}>{bookings.length}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMeetingStatusFilter('pending')}
                    className={`${styles.filterTab} ${meetingStatusFilter === 'pending' ? styles.filterTabActive : ''}`}
                  >
                    ⏳ Pending <span className={styles.filterCount}>{pendingBookingsCount}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMeetingStatusFilter('completed')}
                    className={`${styles.filterTab} ${meetingStatusFilter === 'completed' ? styles.filterTabActive : ''}`}
                  >
                    ✓ Done <span className={styles.filterCount}>{completedBookingsCount}</span>
                  </button>
                </div>

                <div className={styles.searchBox}>
                  <Search size={16} color="#596278" />
                  <input
                    type="text"
                    placeholder="Search name, email, or business details..."
                    value={meetingSearch}
                    onChange={(e) => setMeetingSearch(e.target.value)}
                  />
                  {meetingSearch && (
                    <button
                      type="button"
                      onClick={() => setMeetingSearch('')}
                      aria-label="Clear meeting search"
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
                    >
                      <X size={14} color="#596278" />
                    </button>
                  )}
                </div>
              </div>

              <div className={styles.tableContainer}>
                <div className={styles.tableHeader}>
                  <h2>Booked Meetings ✦</h2>
                  <span style={{ fontSize: '13px', color: '#596278', fontWeight: 600 }}>
                    {processedBookings.length} {processedBookings.length === 1 ? 'meeting' : 'meetings'}
                  </span>
                </div>

                <div className={styles.tableResponsiveNoScroll}>
                  <table className={styles.table} style={{ width: '100%', tableLayout: 'auto' }}>
                    <thead>
                      <tr>
                        <th style={{ width: '40px', textAlign: 'center' }}>
                          <input
                            type="checkbox"
                            checked={allMeetingsSelected}
                            onChange={handleSelectAllMeetings}
                            className={styles.checkbox}
                            aria-label="Select all meetings"
                          />
                        </th>
                        <th style={{ minWidth: '150px' }}>Date &amp; time</th>
                        <th style={{ minWidth: '180px' }}>Attendee</th>
                        <th style={{ minWidth: '150px' }}>Topic</th>
                        <th style={{ width: '100px', textAlign: 'center' }}>Status</th>
                        <th style={{ width: '140px', textAlign: 'center' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {processedBookings.length === 0 ? (
                        <tr>
                          <td colSpan={6}>
                            <div className={styles.emptyState}>
                              <CalendarDays size={48} />
                              <p>
                                {meetingSearch
                                  ? 'No meetings match your search.'
                                  : 'No meetings found for this filter.'}
                              </p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        processedBookings.map((booking, index) => {
                          const bookingId = booking.id || `${booking.email}-${booking.start || booking.bookedAt}`;
                          const isSelected = selectedMeetingIds.includes(bookingId) || (booking.id && selectedMeetingIds.includes(booking.id));
                          const isCompleted = (booking.status || '').toLowerCase() === 'completed' || (booking.status || '').toLowerCase() === 'done';
                          const isMenuOpen = activeMeetingMenuId === bookingId;

                          return (
                            <tr
                              key={`${booking.id || booking.email}-${booking.start || booking.bookedAt}-${index}`}
                              style={{ background: isSelected ? 'rgba(137, 96, 247, 0.06)' : undefined }}
                            >
                              <td style={{ textAlign: 'center', verticalAlign: 'middle' }}>
                                <input
                                  type="checkbox"
                                  checked={Boolean(isSelected)}
                                  onChange={() => handleToggleSelectMeeting(bookingId)}
                                  className={styles.checkbox}
                                  aria-label={`Select meeting with ${booking.name || 'attendee'}`}
                                />
                              </td>
                              <td style={{ verticalAlign: 'middle' }}>
                                <strong style={{ color: '#18213b', fontSize: '13px' }}>{formatMeetingDate(booking)}</strong>
                                {meetingDuration(booking) && (
                                  <div style={{ fontSize: '11px', color: '#596278', marginTop: '3px' }}>
                                    ⏱ {meetingDuration(booking)}
                                  </div>
                                )}
                                {booking.bookedAt && (
                                  <div style={{ fontSize: '10px', color: '#737b91', marginTop: '4px' }}>
                                    Booked {formatDate(booking.bookedAt)}
                                  </div>
                                )}
                              </td>
                              <td style={{ verticalAlign: 'middle' }}>
                                <strong style={{ fontSize: '13px', color: '#18213b' }}>{booking.name || 'Unnamed attendee'}</strong>
                                <div style={{ marginTop: '3px' }}>
                                  {booking.email ? (
                                    <a href={`mailto:${booking.email}`} style={{ color: '#4d78ff', textDecoration: 'none', fontWeight: 600, fontSize: '12px' }}>
                                      {booking.email}
                                    </a>
                                  ) : 'No email recorded'}
                                </div>
                                {booking.phone && (
                                  <div style={{ marginTop: '2px' }}>
                                    <a href={`tel:${booking.phone}`} style={{ color: '#596278', textDecoration: 'none', fontSize: '11px', fontFamily: '"DM Mono", monospace' }}>
                                      📞 {booking.phone}
                                    </a>
                                  </div>
                                )}
                                {booking.paymentStatus?.includes('PAID') ? (
                                  <div style={{ marginTop: '5px' }}>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', padding: '1px 7px', borderRadius: '4px', background: '#e6f4ea', color: '#137333', fontSize: '10px', fontWeight: 700 }}>
                                      ✓ Paid {booking.paymentAmount ? `₹${booking.paymentAmount}` : ''}
                                    </span>
                                  </div>
                                ) : booking.paymentStatus?.includes('FREE') ? (
                                  <div style={{ marginTop: '5px' }}>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', padding: '1px 7px', borderRadius: '4px', background: '#fdf2c2', color: '#8c6000', fontSize: '10px', fontWeight: 700 }}>
                                      ✨ Free Coupon
                                    </span>
                                  </div>
                                ) : null}
                              </td>
                              <td style={{ verticalAlign: 'middle' }}>
                                <div style={{ fontWeight: 600, fontSize: '13px', color: '#18213b' }}>
                                  {booking.serviceNeed || booking.topic || '-'}
                                </div>
                                {booking.businessName && (
                                  <div style={{ fontSize: '11px', color: '#596278', marginTop: '3px' }}>
                                    🏢 {booking.businessName}
                                  </div>
                                )}
                              </td>
                              <td style={{ verticalAlign: 'middle', textAlign: 'center' }}>
                                {isCompleted ? (
                                  <span className={styles.statusBadgeReplied}>
                                    <Check size={11} strokeWidth={3} /> Done
                                  </span>
                                ) : (
                                  <span className={styles.statusBadgePending}>⏳ Pending</span>
                                )}
                              </td>
                              <td className={styles.actionCell} style={{ verticalAlign: 'middle', textAlign: 'center' }}>
                                <div className={styles.actionGroup} style={{ justifyContent: 'center' }}>
                                  <button
                                    type="button"
                                    onClick={() => setViewMeetingModal(booking)}
                                    className={styles.actionBtnView}
                                    title="View complete meeting details"
                                  >
                                    <Eye size={13} /> View
                                  </button>

                                  <div className={styles.actionMenuWrapper}>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveMeetingMenuId(isMenuOpen ? null : bookingId);
                                      }}
                                      className={`${styles.actionBtnMore} ${isMenuOpen ? styles.actionBtnMoreActive : ''}`}
                                      title="More actions"
                                      aria-expanded={isMenuOpen}
                                    >
                                      <MoreVertical size={15} />
                                    </button>

                                    {isMenuOpen && (
                                      <div
                                        className={styles.actionDropdownMenu}
                                        onClick={(e) => e.stopPropagation()}
                                      >
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setActiveMeetingMenuId(null);
                                            setViewMeetingModal(booking);
                                          }}
                                          className={styles.dropdownMenuItem}
                                        >
                                          <Eye size={14} color="#4d78ff" /> View full details
                                        </button>

                                        <button
                                          type="button"
                                          onClick={() => {
                                            setActiveMeetingMenuId(null);
                                            handleToggleMeetingStatus(booking);
                                          }}
                                          className={styles.dropdownMenuItem}
                                        >
                                          {isCompleted ? (
                                            <>
                                              <RotateCcw size={14} color="#d88900" /> Mark as Pending
                                            </>
                                          ) : (
                                            <>
                                              <Check size={14} strokeWidth={2.5} color="#1d7e52" /> Mark as Done
                                            </>
                                          )}
                                        </button>

                                        {booking.meetLink && (
                                          <a
                                            href={booking.meetLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => setActiveMeetingMenuId(null)}
                                            className={styles.dropdownMenuItem}
                                          >
                                            <Video size={14} color="#4d78ff" /> Join Google Meet
                                          </a>
                                        )}

                                        {booking.calendarLink && (
                                          <a
                                            href={booking.calendarLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => setActiveMeetingMenuId(null)}
                                            className={styles.dropdownMenuItem}
                                          >
                                            <CalendarDays size={14} color="#596278" /> Open in Calendar
                                          </a>
                                        )}

                                        <div className={styles.dropdownMenuDivider} />

                                        <button
                                          type="button"
                                          onClick={() => {
                                            setActiveMeetingMenuId(null);
                                            handleOpenDeleteMeetingModal(booking);
                                          }}
                                          className={`${styles.dropdownMenuItem} ${styles.dropdownMenuItemDanger}`}
                                        >
                                          <Trash2 size={14} color="#ff4d4f" /> Delete meeting
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ──────── COUPONS SECTION ──────── */}
          {activeView === 'coupons' && (
            <div>
              {/* Coupon Quick Stats */}
              <div className={styles.stats}>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <Tag size={30} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{coupons.length}</h3>
                    <p>Total Coupons</p>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <Check size={30} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{activeCouponsCount}</h3>
                    <p>Active Coupons</p>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <Sparkles size={30} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{freeCouponsCount}</h3>
                    <p>100% Free Waivers</p>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <Users size={30} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{totalCouponUses}</h3>
                    <p>Total Redemptions</p>
                  </div>
                </div>
              </div>

              {/* Quick Coupon Creator & Discount Tool */}
              <div className={styles.simulatorCard}>
                <div className={styles.simulatorHeader}>
                  <h3>
                    <Tag size={20} color="#8960f7" /> Quick Coupon Creator &amp; Discount Tool
                  </h3>
                  <div className={styles.quickPresetRow}>
                    <span style={{ fontSize: '11px', color: '#596278', fontFamily: '"DM Mono", monospace', textTransform: 'uppercase' }}>
                      Presets:
                    </span>
                    <button
                      type="button"
                      className={styles.quickPresetBtn}
                      onClick={() => {
                        setQuickType('percent');
                        setQuickValue('100');
                        setQuickDesc('100% Free Consultation Waiver');
                      }}
                    >
                      🎁 100% Free
                    </button>
                    <button
                      type="button"
                      className={styles.quickPresetBtn}
                      onClick={() => {
                        setQuickType('percent');
                        setQuickValue('50');
                        setQuickDesc('50% Off Consultation Fee');
                      }}
                    >
                      ⚡ 50% Off
                    </button>
                    <button
                      type="button"
                      className={styles.quickPresetBtn}
                      onClick={() => {
                        setQuickType('flat');
                        setQuickValue('250');
                        setQuickDesc('₹250 Flat Discount');
                      }}
                    >
                      ₹250 Off
                    </button>
                    <button
                      type="button"
                      className={styles.quickPresetBtn}
                      onClick={() => {
                        setQuickType('flat');
                        setQuickValue('500');
                        setQuickDesc('₹500 Flat Discount');
                      }}
                    >
                      ₹500 Off
                    </button>
                  </div>
                </div>

                <form onSubmit={handleQuickCreateCoupon} className={styles.simRow}>
                  {/* Discount Type Toggle (% vs ₹) */}
                  <div className={styles.simField} style={{ maxWidth: '220px' }}>
                    <label>Discount In</label>
                    <div className={styles.discountTypeToggle}>
                      <button
                        type="button"
                        className={`${styles.discountTypeBtn} ${quickType === 'percent' ? styles.discountTypeBtnActive : ''}`}
                        onClick={() => {
                          setQuickType('percent');
                          if (Number(quickValue) > 100) setQuickValue('100');
                        }}
                      >
                        <Percent size={13} /> Percentage (%)
                      </button>
                      <button
                        type="button"
                        className={`${styles.discountTypeBtn} ${quickType === 'flat' ? styles.discountTypeBtnActive : ''}`}
                        onClick={() => setQuickType('flat')}
                      >
                        <span>₹ Rupees</span>
                      </button>
                    </div>
                  </div>

                  {/* Discount Value */}
                  <div className={styles.simField} style={{ maxWidth: '170px' }}>
                    <label>
                      {quickType === 'percent' ? 'Discount Percentage (%)' : 'Discount in Rupees (₹)'}
                    </label>
                    <div className={styles.inputWithAddon}>
                      <input
                        type="number"
                        min="1"
                        max={quickType === 'percent' ? 100 : undefined}
                        className={styles.formControl}
                        placeholder={quickType === 'percent' ? '50' : '250'}
                        value={quickValue}
                        onChange={(e) => setQuickValue(e.target.value)}
                        required
                      />
                      <span className={styles.inputAddon}>
                        {quickType === 'percent' ? '%' : '₹'}
                      </span>
                    </div>
                  </div>

                  {/* Coupon Code Input */}
                  <div className={styles.simField} style={{ minWidth: '180px' }}>
                    <label>Coupon Code</label>
                    <input
                      type="text"
                      className={styles.formControl}
                      placeholder="e.g. SUMMER50, FESTIVE100"
                      value={quickCode}
                      onChange={(e) => setQuickCode(e.target.value.replace(/\s+/g, '').toUpperCase())}
                      required
                    />
                  </div>

                  {/* Description (Optional) */}
                  <div className={styles.simField} style={{ minWidth: '200px' }}>
                    <label>Description / Note (Optional)</label>
                    <input
                      type="text"
                      className={styles.formControl}
                      placeholder="e.g. Community founder discount"
                      value={quickDesc}
                      onChange={(e) => setQuickDesc(e.target.value)}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className={styles.simBtn}
                    disabled={isQuickCreating}
                    style={{ background: '#8960f7', borderColor: '#18213b', whiteSpace: 'nowrap' }}
                  >
                    <Plus size={16} strokeWidth={3} />
                    {isQuickCreating ? 'Saving...' : 'Create Coupon'}
                  </button>
                </form>

                {/* Live Discount Calculation Preview Banner */}
                {Number(quickValue) > 0 && (
                  <div className={styles.quickPreviewBanner}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Sparkles size={16} color="#8960f7" />
                      <span>
                        {quickType === 'percent' && Number(quickValue) === 100 ? (
                          <>
                            <strong style={{ color: '#137333' }}>100% Free Consultation Waiver</strong> — Attendee pays <strong style={{ color: '#137333' }}>₹0</strong> on ₹2999 consultation fee.
                          </>
                        ) : quickType === 'percent' ? (
                          <>
                            <strong>{quickValue}% Discount</strong> — Attendee saves <strong style={{ color: '#137333' }}>-₹{Math.min(2999, Math.round((2999 * Number(quickValue)) / 100))}</strong> (Attendee pays ₹{Math.max(0, 2999 - Math.round((2999 * Number(quickValue)) / 100))} on ₹2999 fee).
                          </>
                        ) : Number(quickValue) >= 2999 ? (
                          <>
                            <strong style={{ color: '#137333' }}>Flat ₹{quickValue} Off</strong> — Covers entire ₹2999 fee, Attendee pays <strong style={{ color: '#137333' }}>₹0</strong>.
                          </>
                        ) : (
                          <>
                            <strong>Flat ₹{quickValue} Off</strong> — Attendee saves <strong style={{ color: '#137333' }}>-₹{quickValue}</strong> (Attendee pays ₹{Math.max(0, 2999 - Number(quickValue))} on ₹2999 fee).
                          </>
                        )}
                      </span>
                    </div>
                    <div style={{ fontFamily: '"DM Mono", monospace', fontSize: '12px', color: '#596278' }}>
                      Code: <strong style={{ color: '#18213b' }}>{quickCode.trim().toUpperCase() || '—'}</strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Filter Tabs & Search Bar */}
              <div className={styles.toolbar}>
                <div className={styles.filterTabs}>
                  <button
                    type="button"
                    className={`${styles.filterTab} ${couponFilter === 'all' ? styles.filterTabActive : ''}`}
                    onClick={() => setCouponFilter('all')}
                  >
                    All <span className={styles.filterCount}>{coupons.length}</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.filterTab} ${couponFilter === 'active' ? styles.filterTabActive : ''}`}
                    onClick={() => setCouponFilter('active')}
                  >
                    Active <span className={styles.filterCount}>{activeCouponsCount}</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.filterTab} ${couponFilter === 'free' ? styles.filterTabActive : ''}`}
                    onClick={() => setCouponFilter('free')}
                  >
                    100% Free <span className={styles.filterCount}>{freeCouponsCount}</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.filterTab} ${couponFilter === 'percent' ? styles.filterTabActive : ''}`}
                    onClick={() => setCouponFilter('percent')}
                  >
                    Percentage (%)
                  </button>
                  <button
                    type="button"
                    className={`${styles.filterTab} ${couponFilter === 'flat' ? styles.filterTabActive : ''}`}
                    onClick={() => setCouponFilter('flat')}
                  >
                    Flat (₹)
                  </button>
                  <button
                    type="button"
                    className={`${styles.filterTab} ${couponFilter === 'inactive' ? styles.filterTabActive : ''}`}
                    onClick={() => setCouponFilter('inactive')}
                  >
                    Inactive <span className={styles.filterCount}>{coupons.length - activeCouponsCount}</span>
                  </button>
                </div>

                <div className={styles.searchBox}>
                  <Search size={16} color="#596278" />
                  <input
                    type="text"
                    placeholder="Search by coupon code or notes..."
                    value={couponSearch}
                    onChange={(e) => setCouponSearch(e.target.value)}
                  />
                  {couponSearch && (
                    <button
                      type="button"
                      onClick={() => setCouponSearch('')}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
                    >
                      <X size={14} color="#596278" />
                    </button>
                  )}
                </div>
              </div>

              {/* Coupons Table */}
              <div className={styles.tableContainer}>
                <div className={styles.tableHeader}>
                  <h2>All Booking Coupons ✦</h2>
                  <span style={{ fontSize: '13px', color: '#596278', fontWeight: 600 }}>
                    {processedCoupons.length} {processedCoupons.length === 1 ? 'coupon' : 'coupons'}
                  </span>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Code</th>
                        <th>Discount Type &amp; Value</th>
                        <th>Description / Usage Note</th>
                        <th>Validity / Expiry</th>
                        <th>Redemptions</th>
                        <th>Status</th>
                        <th style={{ textAlign: 'center' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {processedCoupons.length === 0 ? (
                        <tr>
                          <td colSpan={7}>
                            <div className={styles.emptyState}>
                              <Tag size={48} />
                              <p>
                                {couponSearch || couponFilter !== 'all'
                                  ? 'No coupons match your current search or filter.'
                                  : 'No coupons found. Create your first coupon to get started!'}
                              </p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        processedCoupons.map((coupon) => {
                          const isFree = coupon.type === 'percent' && coupon.value === 100;
                          const isExpired =
                            coupon.expiresAt &&
                            new Date(coupon.expiresAt).getTime() < Date.now();

                          return (
                            <tr
                              key={coupon.id}
                              style={{
                                opacity: !coupon.isActive ? 0.7 : 1,
                              }}
                            >
                              {/* Code Column with Copy Button */}
                              <td style={{ whiteSpace: 'nowrap', verticalAlign: 'middle' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <span className={styles.couponCodeBadge}>
                                    {coupon.code}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyCouponCode(coupon.code)}
                                    className={styles.copyCodeBtn}
                                    title="Copy coupon code"
                                  >
                                    <Copy size={14} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setQuickType(coupon.type);
                                      setQuickValue(String(coupon.value));
                                      setQuickCode(coupon.code);
                                      setQuickDesc(coupon.description || '');
                                      showToast(`Loaded coupon "${coupon.code}" into Quick Tool`);
                                    }}
                                    className={styles.copyCodeBtn}
                                    title="Load coupon into Quick Tool"
                                    style={{ color: '#8960f7' }}
                                  >
                                    <Sparkles size={14} />
                                  </button>
                                </div>
                              </td>

                              {/* Discount Value */}
                              <td style={{ verticalAlign: 'middle' }}>
                                {isFree ? (
                                  <span className={styles.discountBadgeFree}>
                                    <Sparkles size={13} /> 100% OFF (FREE)
                                  </span>
                                ) : coupon.type === 'percent' ? (
                                  <span className={styles.discountBadgePercent}>
                                    <Percent size={13} /> {coupon.value}% OFF
                                  </span>
                                ) : (
                                  <span className={styles.discountBadgeFlat}>
                                    ₹{coupon.value} FLAT OFF
                                  </span>
                                )}
                              </td>

                              {/* Description */}
                              <td style={{ maxWidth: '280px', lineHeight: '1.5', verticalAlign: 'middle' }}>
                                <div style={{ color: '#18213b', fontWeight: 600 }}>
                                  {coupon.description || '-'}
                                </div>
                              </td>

                              {/* Expiry */}
                              <td style={{ whiteSpace: 'nowrap', verticalAlign: 'middle' }}>
                                {coupon.expiresAt ? (
                                  isExpired ? (
                                    <span className={styles.expiryBadgeExpired}>
                                      <AlertCircle size={12} /> Expired ({coupon.expiresAt.split('T')[0]})
                                    </span>
                                  ) : (
                                    <span className={styles.expiryBadgeValid}>
                                      <Calendar size={13} color="#596278" /> Until {coupon.expiresAt.split('T')[0]}
                                    </span>
                                  )
                                ) : (
                                  <span style={{ color: '#596278', fontSize: '13px' }}>Never expires</span>
                                )}
                              </td>

                              {/* Redemptions */}
                              <td style={{ whiteSpace: 'nowrap', verticalAlign: 'middle' }}>
                                <strong>{coupon.usedCount || 0}</strong>
                                {coupon.maxUses ? (
                                  <span style={{ color: '#596278', fontSize: '12px' }}>
                                    {' '}
                                    / {coupon.maxUses} max
                                  </span>
                                ) : (
                                  <span style={{ color: '#596278', fontSize: '12px' }}> uses</span>
                                )}
                              </td>

                              {/* Status Toggle */}
                              <td style={{ verticalAlign: 'middle', whiteSpace: 'nowrap' }}>
                                {coupon.isActive ? (
                                  <span className={styles.statusBadgeReplied}>
                                    <Check size={12} strokeWidth={3} /> Active
                                  </span>
                                ) : (
                                  <span className={styles.statusBadgeInactive}>
                                    Inactive
                                  </span>
                                )}
                              </td>

                              {/* Actions */}
                              <td className={styles.actionCell} style={{ verticalAlign: 'middle' }}>
                                <div className={styles.actionGroup}>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleCouponActive(coupon)}
                                    className={`${styles.actionBtnToggle} ${
                                      coupon.isActive
                                        ? styles.actionBtnToggleActive
                                        : styles.actionBtnToggleInactive
                                    }`}
                                    title={coupon.isActive ? 'Click to deactivate coupon' : 'Click to activate coupon'}
                                  >
                                    {coupon.isActive ? 'Deactivate' : 'Activate'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleOpenEditCouponModal(coupon)}
                                    className={styles.actionBtnEdit}
                                    title="Edit coupon"
                                  >
                                    <Edit2 size={14} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleOpenDeleteCouponModal(coupon)}
                                    className={styles.actionBtnDelete}
                                    title="Delete coupon"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeView === 'visitors' && (
            <>
              {/* Visitor Stats */}
              <div className={styles.stats}>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <Globe size={32} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{initialVisitors.length}</h3>
                    <p>Total Page Views</p>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <Users size={32} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{uniqueIPs}</h3>
                    <p>Unique Visitors</p>
                  </div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statIcon2}>
                    <Monitor size={32} strokeWidth={2.5} />
                  </div>
                  <div className={styles.statInfo}>
                    <h3>{todayVisitors}</h3>
                    <p>Today's Visits</p>
                  </div>
                </div>
              </div>

              {/* Visitor Table */}
              <div className={styles.tableContainer}>
                <div className={styles.tableHeader}>
                  <h2>All Visitors 🌍</h2>
                  <span
                    style={{
                      fontFamily: '"DM Mono", monospace',
                      fontSize: '11px',
                      color: '#596278',
                      fontWeight: 600,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {uniqueCountries} {uniqueCountries === 1 ? 'COUNTRY' : 'COUNTRIES'}
                  </span>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>IP</th>
                        <th>Location</th>
                        <th>Device</th>
                        <th>Browser / OS</th>
                        <th>Page</th>
                        <th>Referrer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {initialVisitors.length === 0 ? (
                        <tr>
                          <td colSpan={7}>
                            <div className={styles.emptyState}>
                              <Globe size={48} />
                              <p>No visitors tracked yet. Data will appear once site traffic is recorded.</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        initialVisitors
                          .slice()
                          .reverse()
                          .map((visitor, index) => (
                            <tr key={index}>
                              <td style={{ whiteSpace: 'nowrap' }}>
                                {visitor.timestamp ? formatDate(visitor.timestamp) : '-'}
                              </td>
                              <td>
                                <code
                                  style={{
                                    fontFamily: '"DM Mono", monospace',
                                    fontSize: '12px',
                                    background: 'rgba(24,33,59,0.05)',
                                    padding: '3px 8px',
                                    borderRadius: '6px',
                                  }}
                                >
                                  {visitor.ip || '-'}
                                </code>
                              </td>
                              <td>
                                {visitor.city && visitor.city !== 'Unknown' ? (
                                  <div>
                                    <strong>{visitor.city}</strong>
                                    <div style={{ fontSize: '12px', color: '#596278', marginTop: '2px' }}>
                                      {[visitor.region, visitor.country].filter(Boolean).join(', ')}
                                    </div>
                                  </div>
                                ) : (
                                  <span style={{ color: '#596278' }}>{visitor.country || '-'}</span>
                                )}
                              </td>
                              <td>
                                <span
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '4px 10px',
                                    borderRadius: '8px',
                                    fontSize: '12px',
                                    fontWeight: 600,
                                    background:
                                      visitor.device === 'Mobile'
                                        ? 'rgba(137,96,247,0.1)'
                                        : visitor.device === 'Tablet'
                                        ? 'rgba(77,120,255,0.1)'
                                        : visitor.device === 'Bot'
                                        ? 'rgba(255,109,97,0.1)'
                                        : 'rgba(59,201,141,0.1)',
                                    color:
                                      visitor.device === 'Mobile'
                                        ? '#8960f7'
                                        : visitor.device === 'Tablet'
                                        ? '#4d78ff'
                                        : visitor.device === 'Bot'
                                        ? '#ff6d61'
                                        : '#3bc98d',
                                  }}
                                >
                                  {getDeviceIcon(visitor.device)}
                                  {visitor.device || '-'}
                                </span>
                              </td>
                              <td>
                                <div>{visitor.browser || '-'}</div>
                                <div style={{ fontSize: '12px', color: '#596278', marginTop: '2px' }}>
                                  {visitor.os || '-'}
                                </div>
                              </td>
                              <td>
                                <code
                                  style={{
                                    fontFamily: '"DM Mono", monospace',
                                    fontSize: '12px',
                                  }}
                                >
                                  {visitor.page || '/'}
                                </code>
                              </td>
                              <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {visitor.referrer === 'Direct' ? (
                                  <span
                                    className={styles.badge}
                                    style={{
                                      background: 'rgba(59,201,141,0.15)',
                                      color: '#2a9d6a',
                                      borderColor: 'rgba(59,201,141,0.3)',
                                    }}
                                  >
                                    Direct
                                  </span>
                                ) : (
                                  <span style={{ fontSize: '13px', color: '#4d78ff' }} title={visitor.referrer}>
                                    {visitor.referrer || '-'}
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Create / Edit Coupon Modal */}
      {couponModal.open && (
        <div
          className={styles.modalOverlay}
          onClick={() => !couponModal.isSubmitting && setCouponModal((prev) => ({ ...prev, open: false }))}
        >
          <div
            className={`${styles.modalCard} ${styles.modalWide}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalIconDanger} style={{ background: '#f0ebff', color: '#8960f7' }}>
                <Tag size={22} strokeWidth={2.5} />
              </div>
              <div>
                <h3>{couponModal.mode === 'create' ? 'Create New Coupon' : 'Edit Coupon'}</h3>
              </div>
            </div>

            {couponModal.error && (
              <div className={styles.error} style={{ marginBottom: '16px' }}>
                {couponModal.error}
              </div>
            )}

            <form onSubmit={handleSaveCoupon}>
              <div className={styles.formGrid}>
                {/* Code Field */}
                <div className={styles.formGroup}>
                  <label>Coupon Code *</label>
                  <input
                    type="text"
                    required
                    className={styles.formControl}
                    placeholder="e.g. SUMMER50"
                    value={couponModal.code}
                    onChange={(e) =>
                      setCouponModal((prev) => ({
                        ...prev,
                        code: e.target.value.replace(/\s+/g, '').toUpperCase(),
                      }))
                    }
                  />
                  <div className={styles.formHelp}>Auto-formatted to UPPERCASE without spaces</div>
                </div>

                {/* Discount Type */}
                <div className={styles.formGroup}>
                  <label>Discount Type *</label>
                  <select
                    className={styles.formControl}
                    value={couponModal.type}
                    onChange={(e) =>
                      setCouponModal((prev) => ({
                        ...prev,
                        type: e.target.value as 'percent' | 'flat',
                        value: e.target.value === 'percent' && Number(prev.value) > 100 ? '100' : prev.value,
                      }))
                    }
                  >
                    <option value="percent">Percentage (%) Discount</option>
                    <option value="flat">Flat Amount (₹) Off</option>
                  </select>
                </div>

                {/* Discount Value */}
                <div className={styles.formGroup}>
                  <label>
                    {couponModal.type === 'percent' ? 'Discount Percentage (%) *' : 'Flat Discount (₹) *'}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    max={couponModal.type === 'percent' ? 100 : undefined}
                    className={styles.formControl}
                    placeholder={couponModal.type === 'percent' ? '100 for 100% Free' : '500 for ₹500 off'}
                    value={couponModal.value}
                    onChange={(e) =>
                      setCouponModal((prev) => ({ ...prev, value: e.target.value }))
                    }
                  />
                  <div className={styles.formHelp}>
                    {couponModal.type === 'percent'
                      ? 'Enter 100 for 100% free meeting waiver.'
                      : 'Amount deducted directly from booking fee in ₹.'}
                  </div>
                </div>

                {/* Max Uses */}
                <div className={styles.formGroup}>
                  <label>Usage Limit (Max Uses)</label>
                  <input
                    type="number"
                    min="1"
                    className={styles.formControl}
                    placeholder="Leave blank for Unlimited"
                    value={couponModal.maxUses}
                    onChange={(e) =>
                      setCouponModal((prev) => ({ ...prev, maxUses: e.target.value }))
                    }
                  />
                  <div className={styles.formHelp}>Optional maximum redemption count</div>
                </div>

                {/* Expiry Date */}
                <div className={styles.formGroupFull}>
                  <label>Expiration Date (Optional)</label>
                  <input
                    type="date"
                    className={styles.formControl}
                    value={couponModal.expiresAt}
                    onChange={(e) =>
                      setCouponModal((prev) => ({ ...prev, expiresAt: e.target.value }))
                    }
                  />
                  <div className={styles.formHelp}>
                    Coupon will automatically expire at 23:59:59 on this date.
                  </div>
                </div>

                {/* Description / Notes */}
                <div className={styles.formGroupFull}>
                  <label>Description / Internal Note</label>
                  <input
                    type="text"
                    className={styles.formControl}
                    placeholder="e.g. 50% discount for community founders"
                    value={couponModal.description}
                    onChange={(e) =>
                      setCouponModal((prev) => ({ ...prev, description: e.target.value }))
                    }
                  />
                </div>

                {/* Active Checkbox */}
                <div className={styles.formGroupFull}>
                  <label className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      className={styles.checkbox}
                      checked={couponModal.isActive}
                      onChange={(e) =>
                        setCouponModal((prev) => ({ ...prev, isActive: e.target.checked }))
                      }
                    />
                    <span>Coupon is Active &amp; Ready for Use</span>
                  </label>
                </div>
              </div>

              <div className={styles.modalActions} style={{ marginTop: '20px' }}>
                <button
                  type="button"
                  className={styles.modalBtnCancel}
                  disabled={couponModal.isSubmitting}
                  onClick={() => setCouponModal((prev) => ({ ...prev, open: false }))}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={styles.createBtn}
                  disabled={couponModal.isSubmitting}
                >
                  {couponModal.isSubmitting
                    ? 'Saving...'
                    : couponModal.mode === 'create'
                    ? 'Create Coupon ✦'
                    : 'Save Changes ✓'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Coupon Confirmation Modal */}
      {deleteCouponModal.open && (
        <div
          className={styles.modalOverlay}
          onClick={() => !deleteCouponModal.isDeleting && setDeleteCouponModal((prev) => ({ ...prev, open: false }))}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div className={styles.modalIconDanger}>
                <Trash2 size={22} strokeWidth={2.5} />
              </div>
              <div>
                <h3>Delete Coupon?</h3>
              </div>
            </div>
            <div className={styles.modalText}>
              Are you sure you want to permanently delete the coupon code{' '}
              <strong>"{deleteCouponModal.code}"</strong>? Attendees will no longer be able to apply this code during booking.
            </div>
            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.modalBtnCancel}
                disabled={deleteCouponModal.isDeleting}
                onClick={() => setDeleteCouponModal({ open: false, id: '', code: '', isDeleting: false })}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.modalBtnConfirm}
                disabled={deleteCouponModal.isDeleting}
                onClick={handleConfirmDeleteCoupon}
              >
                {deleteCouponModal.isDeleting ? 'Deleting...' : 'Yes, Delete Coupon'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Meeting Details Popup Modal */}
      {viewMeetingModal && (
        <div className={styles.modalOverlay} onClick={() => setViewMeetingModal(null)}>
          <div
            className={`${styles.modalCard} ${styles.meetingModalCard}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={styles.meetingModalHeader}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>Meeting Details ✦</h2>
                  {viewMeetingModal.status === 'completed' ? (
                    <span className={styles.statusBadgeReplied}>
                      <Check size={12} strokeWidth={3} /> Done
                    </span>
                  ) : (
                    <span className={styles.statusBadgePending}>⏳ Pending</span>
                  )}
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: '#596278' }}>
                  {viewMeetingModal.bookedAt ? `Booked on ${formatDate(viewMeetingModal.bookedAt)}` : 'Confirmed Booking'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewMeetingModal(null)}
                className={styles.actionBtnDelete}
                style={{ width: '36px', height: '36px', borderColor: 'transparent', color: '#596278' }}
                aria-label="Close details modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className={styles.meetingModalBody}>
              {/* Schedule & Meeting Links Card */}
              <div className={styles.meetingDetailCardPrimary}>
                <div className={styles.meetingDetailCardRow}>
                  <div className={styles.meetingScheduleIcon}>
                    <Calendar size={22} color="#8960f7" />
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: '#737b91', fontWeight: 700, textTransform: 'uppercase' }}>
                      Scheduled Time
                    </div>
                    <div style={{ fontSize: '17px', fontWeight: 800, color: '#18213b', marginTop: '2px' }}>
                      {formatMeetingDate(viewMeetingModal)}
                    </div>
                    <div style={{ fontSize: '13px', color: '#596278', marginTop: '4px' }}>
                      {meetingDuration(viewMeetingModal) ? `${meetingDuration(viewMeetingModal)} • ` : ''}
                      Timezone: {viewMeetingModal.timeZone || 'Asia/Kolkata'}
                    </div>
                  </div>
                </div>

                <div className={styles.meetingActionLinks}>
                  {viewMeetingModal.meetLink ? (
                    <a
                      href={viewMeetingModal.meetLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.joinMeetBtn}
                    >
                      <Video size={16} /> Join Google Meet <ExternalLink size={14} />
                    </a>
                  ) : null}
                  {viewMeetingModal.calendarLink ? (
                    <a
                      href={viewMeetingModal.calendarLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.calendarEventBtn}
                    >
                      <CalendarDays size={16} /> View in Calendar <ExternalLink size={14} />
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Attendee Info Grid */}
              <div className={styles.meetingDetailsGrid}>
                <div className={styles.meetingDetailBox}>
                  <label>Attendee Name</label>
                  <div style={{ fontWeight: 800, fontSize: '15px', color: '#18213b' }}>
                    {viewMeetingModal.name || 'Unnamed attendee'}
                  </div>
                </div>

                <div className={styles.meetingDetailBox}>
                  <label>Email Address</label>
                  <div>
                    {viewMeetingModal.email ? (
                      <a
                        href={`mailto:${viewMeetingModal.email}`}
                        style={{ color: '#4d78ff', fontWeight: 700, textDecoration: 'none' }}
                      >
                        {viewMeetingModal.email}
                      </a>
                    ) : '-'}
                  </div>
                </div>

                <div className={styles.meetingDetailBox}>
                  <label>Phone / WhatsApp</label>
                  <div>
                    {viewMeetingModal.phone ? (
                      <a
                        href={`tel:${viewMeetingModal.phone}`}
                        style={{ color: '#18213b', fontWeight: 700, textDecoration: 'none', fontFamily: 'monospace' }}
                      >
                        📞 {viewMeetingModal.phone}
                      </a>
                    ) : 'Not provided'}
                  </div>
                </div>

                <div className={styles.meetingDetailBox}>
                  <label>Payment / Consultation Fee</label>
                  <div>
                    {viewMeetingModal.paymentStatus?.includes('PAID') ? (
                      <span className={styles.paymentPaidPill}>
                        ✓ Paid {viewMeetingModal.paymentAmount ? `₹${viewMeetingModal.paymentAmount}` : ''}
                        {viewMeetingModal.paymentId ? ` (${viewMeetingModal.paymentId})` : ''}
                      </span>
                    ) : viewMeetingModal.paymentStatus?.includes('FREE') ? (
                      <span className={styles.paymentFreePill}>
                        ✨ 100% Free Consultation
                      </span>
                    ) : (
                      <span style={{ fontWeight: 700, color: '#18213b' }}>{viewMeetingModal.paymentStatus || 'Free'}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Business Requirements */}
              <div className={styles.meetingBusinessSection}>
                <h4 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 800, color: '#18213b' }}>
                  Business &amp; Project Requirements
                </h4>
                <div className={styles.meetingBusinessGrid}>
                  <div className={styles.businessDetailItem}>
                    <span>Business Category:</span>
                    <strong>{viewMeetingModal.businessCategory || '-'}</strong>
                  </div>
                  <div className={styles.businessDetailItem}>
                    <span>Business Name:</span>
                    <strong>{viewMeetingModal.businessName || '-'}</strong>
                  </div>
                  <div className={styles.businessDetailItem}>
                    <span>Topic / Service Need:</span>
                    <strong>{viewMeetingModal.serviceNeed || viewMeetingModal.topic || '-'}</strong>
                  </div>
                  <div className={styles.businessDetailItem}>
                    <span>Primary Goal / Outcome:</span>
                    <strong>{viewMeetingModal.businessGoal || '-'}</strong>
                  </div>
                  <div className={styles.businessDetailItem}>
                    <span>Budget Range:</span>
                    <strong>{viewMeetingModal.budgetRange || '-'}</strong>
                  </div>
                  <div className={styles.businessDetailItem}>
                    <span>Target Start Timeline:</span>
                    <strong>{viewMeetingModal.targetStart || '-'}</strong>
                  </div>
                </div>

                {viewMeetingModal.notes && (
                  <div style={{ marginTop: '14px' }}>
                    <span style={{ fontSize: '11px', color: '#737b91', fontWeight: 700, textTransform: 'uppercase' }}>
                      Additional Notes
                    </span>
                    <div className={styles.meetingNotesBox}>
                      {viewMeetingModal.notes}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className={styles.meetingModalFooter}>
              <button
                type="button"
                onClick={() => {
                  handleToggleMeetingStatus(viewMeetingModal);
                  setViewMeetingModal((prev) => prev ? {
                    ...prev,
                    status: (prev.status || '').toLowerCase() === 'completed' ? 'pending' : 'completed'
                  } : null);
                }}
                className={(viewMeetingModal.status || '').toLowerCase() === 'completed' ? styles.btnMarkPending : styles.btnMarkDone}
              >
                {(viewMeetingModal.status || '').toLowerCase() === 'completed' ? (
                  <>
                    <RotateCcw size={14} /> Mark as Pending
                  </>
                ) : (
                  <>
                    <Check size={14} strokeWidth={2.5} /> Mark as Done
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  const b = viewMeetingModal;
                  setViewMeetingModal(null);
                  handleOpenDeleteMeetingModal(b);
                }}
                className={styles.btnDeleteMeeting}
              >
                <Trash2 size={14} /> Delete Meeting
              </button>

              <button
                type="button"
                onClick={() => setViewMeetingModal(null)}
                className={styles.btnCloseModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Meeting Confirmation Modal */}
      {deleteMeetingModal.open && (
        <div
          className={styles.modalOverlay}
          onClick={() => !deleteMeetingModal.isDeleting && setDeleteMeetingModal({ open: false, ids: [], names: [], dates: [], isDeleting: false })}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div className={styles.modalIconDanger}>
                <Trash2 size={22} strokeWidth={2.5} />
              </div>
              <div>
                <h3>{deleteMeetingModal.ids.length === 1 ? 'Delete Meeting?' : 'Delete Multiple Meetings?'}</h3>
              </div>
            </div>
            <div className={styles.modalText}>
              {deleteMeetingModal.ids.length === 1 ? (
                <>
                  Are you sure you want to permanently delete the booked meeting with{' '}
                  <strong>"{deleteMeetingModal.names[0] || 'this attendee'}"</strong> scheduled for{' '}
                  <strong>"{deleteMeetingModal.dates[0] || 'scheduled date'}"</strong>? This will remove the record from your admin dashboard and Google Sheets.
                </>
              ) : (
                <>
                  Are you sure you want to permanently delete <strong>{deleteMeetingModal.ids.length} selected meetings</strong>? This will remove the records from your admin dashboard and Google Sheets.
                  <div className={styles.modalListPreview}>
                    {deleteMeetingModal.names.slice(0, 4).join(', ')}
                    {deleteMeetingModal.names.length > 4 ? ` and ${deleteMeetingModal.names.length - 4} more...` : ''}
                  </div>
                </>
              )}
            </div>
            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.modalBtnCancel}
                disabled={deleteMeetingModal.isDeleting}
                onClick={() => setDeleteMeetingModal({ open: false, ids: [], names: [], dates: [], isDeleting: false })}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.modalBtnConfirm}
                disabled={deleteMeetingModal.isDeleting}
                onClick={handleConfirmDeleteMeeting}
              >
                {deleteMeetingModal.isDeleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal for Delete Contacts */}
      {deleteModal.open && (
        <div className={styles.modalOverlay} onClick={() => setDeleteModal({ open: false, ids: [], names: [] })}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div className={styles.modalIconDanger}>
                <Trash2 size={22} strokeWidth={2.5} />
              </div>
              <div>
                <h3>{deleteModal.ids.length === 1 ? 'Delete Transmission?' : 'Delete Multiple Messages?'}</h3>
              </div>
            </div>
            <div className={styles.modalText}>
              {deleteModal.ids.length === 1 ? (
                <>
                  Are you sure you want to delete the message from <strong>{deleteModal.names[0] || 'this sender'}</strong>? This action cannot be undone.
                </>
              ) : (
                <>
                  Are you sure you want to permanently delete <strong>{deleteModal.ids.length} selected messages</strong>?
                  <div className={styles.modalListPreview}>
                    {deleteModal.names.slice(0, 4).join(', ')}
                    {deleteModal.names.length > 4 ? ` and ${deleteModal.names.length - 4} more...` : ''}
                  </div>
                </>
              )}
            </div>
            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.modalBtnCancel}
                onClick={() => setDeleteModal({ open: false, ids: [], names: [] })}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.modalBtnConfirm}
                onClick={handleConfirmDelete}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      {toast && (
        <div className={styles.toast}>
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
