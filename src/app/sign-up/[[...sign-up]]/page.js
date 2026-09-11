import Link from 'next/link';
import AuthForm from '@/components/AuthForm';
export default function SignUpPage() { return <main className="min-h-screen bg-slate-950 px-4 py-14 text-white"><div className="mx-auto max-w-xl"><h1 className="mb-4 text-3xl font-black">Create your member account</h1><p className="mb-8 text-slate-300">Create a Supabase Auth account to continue.</p><AuthForm mode="sign-up" /><Link className="mt-6 block text-cyan-300" href="/sign-in">Already have an account? Sign in</Link></div></main>; }
