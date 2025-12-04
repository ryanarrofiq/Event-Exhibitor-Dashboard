import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_STAFF_LIST } from '@/services/mockData';
import { usePageTitle } from '@/hooks/usePageTitle';

const Staff = () => {
  usePageTitle('Manajemen Staff');
  const staffList = MOCK_STAFF_LIST;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Staf</h1>
          <p className="text-gray-500">Kelola akses dan peran anggota tim</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          Tambah Staf
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Search Bar */}
        <div className="p-4 border-b border-gray-100">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm" 
              placeholder="Cari nama atau email..." 
            />
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Nama</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {staffList.map((staff) => (
                <tr key={staff.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{staff.name}</td>
                  <td className="px-6 py-4 text-gray-500">{staff.email}</td>
                  <td className="px-6 py-4 text-gray-500">{staff.role}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      staff.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {staff.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/staff/${staff.id}`} className="p-2 text-gray-400 hover:text-blue-600 rounded-full hover:bg-blue-50">
                        <Eye size={18} />
                      </Link>
                      <Link to={`/staff/${staff.id}/edit`} className="p-2 text-gray-400 hover:text-orange-600 rounded-full hover:bg-orange-50">
                        <Edit size={18} />
                      </Link>
                      <button className="p-2 text-gray-400 hover:text-red-600 rounded-full hover:bg-red-50">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile List */}
        <div className="md:hidden divide-y divide-gray-100">
          {staffList.map((staff) => (
            <div key={staff.id} className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-gray-900">{staff.name}</h3>
                  <p className="text-sm text-gray-500">{staff.email}</p>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  staff.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {staff.status}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{staff.role}</span>
                <div className="flex gap-2">
                  <Link to={`/staff/${staff.id}`} className="p-2 bg-gray-50 rounded-lg text-gray-600">
                    <Eye size={16} />
                  </Link>
                  <Link to={`/staff/${staff.id}/edit`} className="p-2 bg-gray-50 rounded-lg text-gray-600">
                    <Edit size={16} />
                  </Link>
                  <button className="p-2 bg-gray-50 rounded-lg text-red-600">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Staff;
