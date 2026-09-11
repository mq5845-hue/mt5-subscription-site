import Link from 'next/link';
import AuthForm from '@/components/AuthForm';
export default function SignInPage() { return <main className="min-h-screen bg-slate-950 px-4 py-14 text-white"><div className="mx-auto max-w-xl"><h1 className="mb-4 text-3xl font-black">Sign in to your member account</h1><p className="mb-8 text-slate-300">Use your Supabase Auth account to continue.</p><AuthForm /><Link className="mt-6 block text-cyan-300" href="/sign-up">Create an account</Link></div></main>; }
