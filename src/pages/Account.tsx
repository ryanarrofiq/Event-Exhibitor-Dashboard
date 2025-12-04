import { User, Mail, Lock, Building, Phone, LogOut, Save } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { usePageTitle } from '@/hooks/usePageTitle';

// Schemas
const profileSchema = z.object({
  firstName: z.string().min(1, 'Nama depan wajib diisi'),
  lastName: z.string().min(1, 'Nama belakang wajib diisi'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().min(1, 'No. Telepon wajib diisi'),
  companyName: z.string().min(1, 'Nama perusahaan wajib diisi'),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Password saat ini wajib diisi'),
  newPassword: z.string().min(8, 'Password minimal 8 karakter'),
  confirmPassword: z.string().min(1, 'Konfirmasi password wajib diisi'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Password tidak cocok",
  path: ["confirmPassword"],
});

type ProfileForm = z.infer<typeof profileSchema>;
type PasswordForm = z.infer<typeof passwordSchema>;

const Account = () => {
  usePageTitle('Akun Saya');

  // Profile Form
  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: profileErrors, isSubmitting: isProfileSubmitting },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@company.com',
      phone: '+62 812 3456 7890',
      companyName: 'Tech Solutions Inc.',
    },
  });

  // Password Form
  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    reset: resetPassword,
    formState: { errors: passwordErrors, isSubmitting: isPasswordSubmitting },
  } = useForm<PasswordForm>({
    resolver: zodResolver(passwordSchema),
  });

  const onProfileSubmit = async (data: ProfileForm) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Profile updated:', data);
    toast.success('Profil berhasil diperbarui');
  };

  const onPasswordSubmit = async (data: PasswordForm) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Password updated:', data);
    toast.success('Password berhasil diubah');
    resetPassword();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Detail Akun</h1>
        <p className="text-gray-500">Kelola informasi profil dan keamanan akun Anda</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-3xl font-bold mx-auto mb-4">
              JD
            </div>
            <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
            <p className="text-gray-500 text-sm">Exhibitor Manager</p>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors">
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Details Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Form */}
          <form onSubmit={handleSubmitProfile(onProfileSubmit)} className="space-y-6">
            {/* Personal Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Informasi Pribadi</h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Nama Depan"
                    icon={<User className="h-5 w-5" />}
                    error={profileErrors.firstName?.message}
                    {...registerProfile('firstName')}
                  />
                  <Input
                    label="Nama Belakang"
                    icon={<User className="h-5 w-5" />}
                    error={profileErrors.lastName?.message}
                    {...registerProfile('lastName')}
                  />
                </div>

                <Input
                  label="Email"
                  type="email"
                  icon={<Mail className="h-5 w-5" />}
                  error={profileErrors.email?.message}
                  {...registerProfile('email')}
                />

                <Input
                  label="No. Telepon"
                  type="tel"
                  icon={<Phone className="h-5 w-5" />}
                  error={profileErrors.phone?.message}
                  {...registerProfile('phone')}
                />
              </div>
            </div>

            {/* Company Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Informasi Perusahaan</h3>
              </div>
              <div className="p-6 space-y-4">
                <Input
                  label="Nama Perusahaan"
                  icon={<Building className="h-5 w-5" />}
                  error={profileErrors.companyName?.message}
                  {...registerProfile('companyName')}
                />
              </div>
              <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
                <Button type="submit" isLoading={isProfileSubmitting}>
                  <Save size={18} />
                  Simpan Profil
                </Button>
              </div>
            </div>
          </form>

          {/* Security */}
          <form onSubmit={handleSubmitPassword(onPasswordSubmit)} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-bold text-gray-900">Keamanan</h3>
            </div>
            <div className="p-6 space-y-4">
              <Input
                label="Password Saat Ini"
                type="password"
                placeholder="••••••••"
                icon={<Lock className="h-5 w-5" />}
                error={passwordErrors.currentPassword?.message}
                {...registerPassword('currentPassword')}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Password Baru"
                  type="password"
                  placeholder="••••••••"
                  icon={<Lock className="h-5 w-5" />}
                  error={passwordErrors.newPassword?.message}
                  {...registerPassword('newPassword')}
                />
                <Input
                  label="Konfirmasi Password"
                  type="password"
                  placeholder="••••••••"
                  icon={<Lock className="h-5 w-5" />}
                  error={passwordErrors.confirmPassword?.message}
                  {...registerPassword('confirmPassword')}
                />
              </div>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
              <Button type="submit" isLoading={isPasswordSubmitting}>
                <Save size={18} />
                Ubah Password
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Account;
