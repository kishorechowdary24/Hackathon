import { useState } from 'react';
import { toast } from 'react-toastify';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const AuthPage = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Viewer' });
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const path = isSignup ? '/auth/signup' : '/auth/login';
      const payload = isSignup ? form : { email: form.email, password: form.password };
      const { data } = await API.post(path, payload);
      login(data);
      toast.success(`${isSignup ? 'Signup' : 'Login'} successful`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Request failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h1 className="mb-6 bg-brand-gradient bg-clip-text text-3xl font-bold text-transparent">AI Player Tool</h1>
        {isSignup && (
          <input className="mb-3 w-full rounded bg-slate-800 p-3" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        )}
        <input className="mb-3 w-full rounded bg-slate-800 p-3" placeholder="Email" type="email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="mb-3 w-full rounded bg-slate-800 p-3" placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {isSignup && (
          <select className="mb-3 w-full rounded bg-slate-800 p-3" onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option>Viewer</option><option>Coach</option><option>Admin</option>
          </select>
        )}
        <button className="w-full rounded bg-brand-gradient p-3 font-semibold">{isSignup ? 'Sign up' : 'Login'}</button>
        <p className="mt-4 text-sm text-slate-400">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}
          <button type="button" onClick={() => setIsSignup((s) => !s)} className="ml-2 text-blue-400">{isSignup ? 'Login' : 'Sign up'}</button>
        </p>
      </form>
    </div>
  );
};

export default AuthPage;
