import Link from 'next/link';
import { Mail, Lock, CheckCircle2 } from 'lucide-react';

export default function Login() {
  return (
    <section className="relative w-full px-4 sm:px-6 py-12 md:py-16">
      <div className="relative max-w-[980px] xl:max-w-[1100px] mx-auto w-full">
        {/* Outer glossy border wrapper (borrowed from Contact.tsx) */}
        <div className="relative bg-[#DCE1FF] rounded-3xl p-[2px] backdrop-blur-md border border-purple-400/30 shadow-2xl overflow-hidden">
          {/* Inner card */}
          <div className="relative bg-white rounded-3xl min-h-[520px] p-6 sm:p-8 lg:p-12">
            <div className="mx-auto w-full max-w-lg">
              {/* Header */}
              <div className="text-center mb-8 sm:mb-10">
                <h1 className="text-3xl md:text-4xl font-bold text-[#2B3990]">Sign in</h1>
                <p className="text-sm md:text-base text-[#2B3990]/70 mt-2">Join the community today!</p>
              </div>

              {/* Google button */}
              <button
                type="button"
                className="w-full flex items-center justify-center gap-3 bg-white hover:bg-white/95 text-[#2B3990] border border-purple-400/30 rounded-full py-4 shadow-sm transition-colors"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#4285F4] text-white font-bold">G</span>
                <span className="font-medium">Use Google account</span>
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4 my-8">
                <div className="h-px flex-1 bg-purple-300/40" />
                <span className="text-xs text-[#2B3990]/60">or</span>
                <div className="h-px flex-1 bg-purple-300/40" />
              </div>

              {/* Form */}
              <form className="space-y-5">
                <div>
                  <label className="block text-xs font-medium text-[#2B3990]/80 mb-1">Email</label>
                  <div className="flex items-center gap-2 border-b-2 border-purple-200 focus-within:border-indigo-500 transition-colors">
                    <Mail className="h-4 w-4 text-[#2B3990]/60" />
                    <input
                      type="email"
                      className="w-full bg-transparent outline-none py-3 text-gray-900 placeholder:text-[#2B3990]/50"
                      placeholder="you@example.com"
                      required
                    />
                    <CheckCircle2 className="h-4 w-4 text-indigo-500/80" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2B3990]/80 mb-1">Password</label>
                  <div className="flex items-center gap-2 border-b-2 border-purple-200 focus-within:border-indigo-500 transition-colors">
                    <Lock className="h-4 w-4 text-[#2B3990]/60" />
                    <input
                      type="password"
                      className="w-full bg-transparent outline-none py-3 text-gray-900 placeholder:text-[#2B3990]/50"
                      placeholder="••••••••"
                      required
                    />
                    <CheckCircle2 className="h-4 w-4 text-indigo-500/80" />
                  </div>
                </div>

                {/* CTA */}
                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-[#2B3990] to-[#2f3fa6] text-white py-4 font-semibold shadow-lg hover:shadow-xl transition-shadow"
                >
                  Sign in
                </button>
              </form>

              {/* Footer */}
              <p className="text-center text-sm text-[#2B3990]/70 mt-6">
                New here?{' '}
                <Link href="/auth/register" className="font-semibold text-[#2B3990] hover:underline">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
