import type { Staff, Activity } from '@/types';

export const MOCK_STAFF_LIST: Staff[] = [
  { id: 1, name: 'Budi Santoso', email: 'budi@example.com', role: 'Manager', status: 'Active', phone: '+62 812 3456 7890', joinedDate: '2024-01-15' },
  { id: 2, name: 'Siti Aminah', email: 'siti@example.com', role: 'Staff', status: 'Active', phone: '+62 812 9876 5432', joinedDate: '2024-02-01' },
  { id: 3, name: 'Rudi Hermawan', email: 'rudi@example.com', role: 'Staff', status: 'Inactive', phone: '+62 813 4567 8901', joinedDate: '2024-03-10' },
];

export const MOCK_DASHBOARD_STATS = [
  { id: 'visitors', label: 'Total Pengunjung', value: '1,234', change: '+12%' },
  { id: 'tickets', label: 'Tiket Terjual', value: '856', change: '+5%' },
  { id: 'revenue', label: 'Total Pendapatan', value: 'Rp 45.2jt', change: '+8%' },
];

export const MOCK_RECENT_ACTIVITIES: Activity[] = [
  { id: 1, user: 'John Doe', action: 'check-in ke booth', timestamp: '2 menit yang lalu' },
  { id: 2, user: 'Jane Smith', action: 'membeli tiket VIP', timestamp: '15 menit yang lalu' },
  { id: 3, user: 'Ahmad Rizki', action: 'mendaftar newsletter', timestamp: '30 menit yang lalu' },
  { id: 4, user: 'Sarah Wilson', action: 'mengunduh brosur', timestamp: '1 jam yang lalu' },
];
