import { ArrowLeft, Save } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { usePageTitle } from '@/hooks/usePageTitle';
import { MOCK_STAFF_LIST } from '@/services/mockData';
import { useEffect } from 'react';

const staffSchema = z.object({
  name: z.string().min(1, 'Nama lengkap wajib diisi'),
  email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
  phone: z.string().min(1, 'No. Telepon wajib diisi'),
  role: z.enum(['Admin', 'Manager', 'Staff']),
  status: z.enum(['Active', 'Inactive']),
});

type StaffForm = z.infer<typeof staffSchema>;

const EditStaff = () => {
  usePageTitle('Edit Staff');
  const { id } = useParams();
  const navigate = useNavigate();

  const staff = MOCK_STAFF_LIST.find(s => s.id === Number(id));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<StaffForm>({
    resolver: zodResolver(staffSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      role: 'Staff',
      status: 'Active',
    },
  });

  useEffect(() => {
    if (staff) {
      reset({
        name: staff.name,
        email: staff.email,
        phone: staff.phone || '',
        role: staff.role,
        status: staff.status,
      });
    } else if (id) {
      toast.error('Staff tidak ditemukan');
      navigate('/staff');
    }
  }, [staff, reset, id, navigate]);

  const onSubmit = async (data: StaffForm) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Updated staff:', data);
    toast.success('Data staf berhasil diperbarui');
    navigate(`/staff/${id}`);
  };

  if (!staff) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to={`/staff/${id}`} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Staff</h1>
          <p className="text-gray-500">Perbarui informasi anggota tim</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <form className="p-6 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Nama Lengkap"
              error={errors.name?.message}
              {...register('name')}
            />

            <Input
              label="Email"
              type="email"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="No. Telepon"
              type="tel"
              error={errors.phone?.message}
              {...register('phone')}
            />

            <Select
              label="Role"
              error={errors.role?.message}
              {...register('role')}
            >
              <option value="Manager">Manager</option>
              <option value="Staff">Staff</option>
              <option value="Admin">Admin</option>
            </Select>

            <Select
              label="Status"
              error={errors.status?.message}
              {...register('status')}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </Select>
          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
            <Link 
              to={`/staff/${id}`}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Batal
            </Link>
            <Button 
              type="submit"
              isLoading={isSubmitting}
            >
              <Save size={18} />
              Simpan Perubahan
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditStaff;
