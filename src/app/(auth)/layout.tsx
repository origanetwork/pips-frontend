import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B3990] via-[#2f3fa6] to-[#2B3990]">
      {/* Background circles like the reference image */}
      <div className="pointer-events-none absolute -left-40 -bottom-32 w-[28rem] h-[28rem] bg-white/20 rounded-full" />
      <div className="pointer-events-none absolute -left-4 bottom-40 w-56 h-56 bg-white/10 rounded-full" />
      <div className="pointer-events-none absolute -right-40 top-1/3 w-[26rem] h-[26rem] bg-white/15 rounded-full" />
      {/* Back to home link */}
      <div className="absolute left-4 top-4 sm:left-6 sm:top-6 z-20">
        <Link href="/" className="group inline-flex items-center gap-2 text-white/90 hover:text-white text-sm">
          <ArrowLeft className="h-4 w-4 opacity-90 group-hover:opacity-100" />
          <span className="font-medium">Back to Home</span>
        </Link>
      </div>
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
