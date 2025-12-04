import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { useAppDispatch } from '@/store/hooks';
import { login } from '@/features/auth/authSlice';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { usePageTitle } from '@/hooks/usePageTitle';

const loginSchema = z.object({
  email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

type LoginForm = z.infer<typeof loginSchema>;

const Login = () => {
  usePageTitle('Login');
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    dispatch(login({ name: 'John Doe', email: data.email }));
    toast.success('Login berhasil!');
    navigate('/dashboard');
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Login Akses</h1>
        <p className="text-gray-500 mt-2">Masuk ke dashboard exhibitor Anda</p>
      </div>
      
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Email"
          type="email"
          placeholder="nama@perusahaan.com"
          error={errors.email?.message}
          icon={<Mail className="h-5 w-5" />}
          {...register('email')}
        />
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type={showPassword ? "text" : "password"}
              className={`block w-full pl-10 pr-10 py-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.password ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="••••••••"
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>
          )}
          <div className="flex justify-end mt-1">
            <a href="#" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              Lupa password?
            </a>
          </div>
        </div>
        
        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Masuk
        </Button>
      </form>
    </div>
  );
};

export default Login;
