export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-400 via-indigo-500 to-violet-500">
      {/* Background circles like the reference image */}
      <div className="pointer-events-none absolute -left-40 -bottom-32 w-[28rem] h-[28rem] bg-white/20 rounded-full" />
      <div className="pointer-events-none absolute -left-4 bottom-40 w-56 h-56 bg-white/10 rounded-full" />
      <div className="pointer-events-none absolute -right-40 top-1/3 w-[26rem] h-[26rem] bg-white/15 rounded-full" />
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
