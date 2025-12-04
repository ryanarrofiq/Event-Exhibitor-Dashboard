import { Users, Ticket, DollarSign, TrendingUp, Calendar } from 'lucide-react';
import { MOCK_DASHBOARD_STATS, MOCK_RECENT_ACTIVITIES } from '@/services/mockData';
import { usePageTitle } from '@/hooks/usePageTitle';

const STAT_CONFIG = {
  visitors: { icon: Users, color: 'bg-blue-100 text-blue-600' },
  tickets: { icon: Ticket, color: 'bg-green-100 text-green-600' },
  revenue: { icon: DollarSign, color: 'bg-purple-100 text-purple-600' },
};

const Dashboard = () => {
  usePageTitle('Dashboard');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ringkasan Laporan</h1>
          <p className="text-gray-500">Overview performa booth Anda hari ini</p>
        </div>
        <div className="flex items-center gap-2 bg-white border rounded-lg p-2 shadow-sm">
          <Calendar size={18} className="text-gray-500" />
          <span className="text-sm font-medium text-gray-700">4 Des 2025</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MOCK_DASHBOARD_STATS.map((stat) => {
          const config = STAT_CONFIG[stat.id as keyof typeof STAT_CONFIG];
          const Icon = config.icon;
          return (
            <div key={stat.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${config.color}`}>
                  <Icon size={24} />
                </div>
                <div className="flex items-center gap-1 text-green-600 text-sm font-medium bg-green-50 px-2 py-1 rounded-full">
                  <TrendingUp size={14} />
                  {stat.change}
                </div>
              </div>
              <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart Placeholder */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Statistik Pengunjung</h3>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center border border-dashed border-gray-300">
            <p className="text-gray-400">Chart Area</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Aktivitas Terbaru</h3>
          <div className="space-y-4">
            {MOCK_RECENT_ACTIVITIES.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 pb-4 border-b last:border-0 last:pb-0">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold">
                  {activity.user.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.user} {activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
