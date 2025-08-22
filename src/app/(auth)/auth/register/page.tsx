import Link from 'next/link';
import { Mail, Lock, CheckCircle2, User, Phone } from 'lucide-react';
import AuthShell from '../../_components/AuthShell';

export const metadata = {
  title: 'Sign up | Pips Theory',
};

export default function Register() {
  return (
    <AuthShell mobileLeftOnly>
      {/* Header (desktop only) */}
      <div className="mb-8 sm:mb-10 hidden lg:block">
        <h1 className="text-3xl md:text-4xl font-bold text-[#2B3990]">Create your account</h1>
        <p className="text-sm md:text-base text-[#2B3990]/70 mt-2">Let’s get you set up in a minute.</p>
      </div>

      {/* Google button */}
      <button
        type="button"
        className="w-full flex items-center justify-center gap-3 bg-white hover:bg-white/95 text-[#2B3990] border border-purple-400/30 rounded-full py-3.5 shadow-sm transition-colors"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#4285F4] text-white text-[14px] font-poppins font-semibold">G</span>
        <span className="font-medium">Use Google account</span>
      </button>

      {/* Divider */}
      <div className="flex items-center gap-4 my-8">
        <div className="h-px flex-1 bg-purple-300/40" />
        <span className="text-xs text-white/70 lg:text-[#2B3990]/60">or</span>
        <div className="h-px flex-1 bg-purple-300/40" />
      </div>

      {/* Form */}
      <form className="space-y-5">
        <div>
          <label className="block text-xs font-medium text-white/80 lg:text-[#2B3990]/80 mb-1">Full Name</label>
          <div className="flex items-center gap-2 border-b-2 border-white/30 lg:border-purple-200 focus-within:border-white lg:focus-within:border-indigo-500 transition-colors">
            <User className="h-4 w-4 text-white/80 lg:text-[#2B3990]/60" />
            <input
              type="text"
              className="w-full bg-transparent outline-none py-3 text-white lg:text-gray-900 placeholder:text-white/70 lg:placeholder:text-[#2B3990]/50"
              placeholder="Your name"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-white/80 lg:text-[#2B3990]/80 mb-1">Email</label>
          <div className="flex items-center gap-2 border-b-2 border-white/30 lg:border-purple-200 focus-within:border-white lg:focus-within:border-indigo-500 transition-colors">
            <Mail className="h-4 w-4 text-white/80 lg:text-[#2B3990]/60" />
            <input
              type="email"
              className="w-full bg-transparent outline-none py-3 text-white lg:text-gray-900 placeholder:text-white/70 lg:placeholder:text-[#2B3990]/50"
              placeholder="you@example.com"
              required
            />
            <CheckCircle2 className="h-4 w-4 text-white/80 lg:text-indigo-500/80" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-white/80 lg:text-[#2B3990]/80 mb-1">Mobile No</label>
          <div className="flex items-center gap-2 border-b-2 border-white/30 lg:border-purple-200 focus-within:border-white lg:focus-within:border-indigo-500 transition-colors">
            <Phone className="h-4 w-4 text-white/80 lg:text-[#2B3990]/60" />
            <input
              type="tel"
              className="w-full bg-transparent outline-none py-3 text-white lg:text-gray-900 placeholder:text-white/70 lg:placeholder:text-[#2B3990]/50"
              placeholder="+91 98765 43210"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-white/80 lg:text-[#2B3990]/80 mb-1">Password</label>
          <div className="flex items-center gap-2 border-b-2 border-white/30 lg:border-purple-200 focus-within:border-white lg:focus-within:border-indigo-500 transition-colors">
            <Lock className="h-4 w-4 text-white/80 lg:text-[#2B3990]/60" />
            <input
              type="password"
              className="w-full bg-transparent outline-none py-3 text-white lg:text-gray-900 placeholder:text-white/70 lg:placeholder:text-[#2B3990]/50"
              placeholder="••••••••"
              required
            />
          </div>
        </div>

        <p className="text-xs text-white/80 lg:text-[#2B3990]/70">
          You are agreeing to the <span className="text-white lg:text-[#2B3990] font-medium">Terms of Services</span> and{' '}
          <span className="text-white lg:text-[#2B3990] font-medium">Privacy Policy</span>.
        </p>

        {/* CTA */}
        <button
          type="submit"
          className="w-full rounded-full bg-white/90 hover:bg-white text-gray-900 py-4 font-semibold shadow-lg transition-all lg:bg-gradient-to-r lg:from-[#2B3990] lg:to-[#2f3fa6] lg:text-white"
        >
          Get Started
        </button>
      </form>

      {/* Footer */}
      <p className="text-center text-sm text-white/80 lg:text-[#2B3990]/70 mt-6">
        Already a member?{' '}
        <Link href="/auth/login" className="font-semibold text-white lg:text-[#2B3990] hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
