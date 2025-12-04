export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Staff';
}

export interface Staff {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Staff';
  status: 'Active' | 'Inactive';
  phone?: string;
  joinedDate?: string;
}

export interface DashboardStats {
  label: string;
  value: string;
  change: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
}

export interface Activity {
  id: number;
  user: string;
  action: string;
  timestamp: string;
}
