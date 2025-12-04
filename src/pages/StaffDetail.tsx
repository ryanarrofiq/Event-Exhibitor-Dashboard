import { ArrowLeft, Edit, Trash2, Mail, Phone, Calendar, Shield } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { MOCK_STAFF_LIST } from '@/services/mockData';
import { usePageTitle } from '@/hooks/usePageTitle';
import { toast } from 'sonner';

const StaffDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const staff = MOCK_STAFF_LIST.find(s => s.id === Number(id));
  usePageTitle(staff ? `Detail Staff - ${staff.name}` : 'Detail Staff');

  if (!staff) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900">Staff tidak ditemukan</h2>
        <Link to="/staff" className="text-blue-600 hover:underline mt-2 inline-block">
          Kembali ke daftar staff
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus staff ini?')) {
      // Simulate API call
      console.log('Deleted staff:', staff.id);
      toast.success('Staff berhasil dihapus');
      navigate('/staff');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/staff" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Detail Staff</h1>
          <p className="text-gray-500">Informasi lengkap anggota tim</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Profile Header */}
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl font-bold">
              {staff.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{staff.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                  {staff.role}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  staff.status === 'Active' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-gray-50 text-gray-700 border border-gray-100'
                }`}>
                  {staff.status}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Link 
              to={`/staff/${id}/edit`}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              <Edit size={18} />
              Edit
            </Link>
            <button 
              onClick={handleDelete}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-100 rounded-lg text-red-600 font-medium hover:bg-red-100 transition-colors"
            >
              <Trash2 size={18} />
              Hapus
            </button>
          </div>
        </div>

        {/* Details Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <Mail size={16} /> Email
            </label>
            <p className="text-gray-900 font-medium">{staff.email}</p>
          </div>
          
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <Phone size={16} /> No. Telepon
            </label>
            <p className="text-gray-900 font-medium">{staff.phone || '-'}</p>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <Shield size={16} /> Role Akses
            </label>
            <p className="text-gray-900 font-medium">{staff.role}</p>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <Calendar size={16} /> Tanggal Bergabung
            </label>
            <p className="text-gray-900 font-medium">{staff.joinedDate || '-'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDetail;
