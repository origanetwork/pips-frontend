import Image from 'next/image';

export default function AuthShell({ children, leftOnly = false, mobileLeftOnly = false }: { children: React.ReactNode; leftOnly?: boolean; mobileLeftOnly?: boolean }) {
  return (
    <section className="relative w-full px-4 sm:px-6 py-16 md:py-16">
      <div className="relative max-w-[1100px] mx-auto w-full">
        {/* Outer glossy border wrapper (matches Contact.tsx) */}
        <div className="relative bg-[#DCE1FF] rounded-3xl p-[2px] backdrop-blur-md border border-purple-400/30 shadow-2xl overflow-hidden">
          {/* Inner grid card */}
          <div className="relative bg-white rounded-3xl min-h-[600px]">
            {/* Center divider for desktop */}
            {!leftOnly && (
              <div className="hidden lg:block absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-px bg-gray-200" />
            )}

            <div className={`grid ${leftOnly ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'} min-h-[inherit] p-2 gap-0`}>
              {/* Left: Branding + Illustration placeholder */}
              <div className="relative bg-gradient-to-br from-[#2B3990] to-[#2f3fa6] rounded-3xl p-2 py-10 sm:p-12 flex flex-col overflow-hidden">
                {/* Logo */}
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:top-0 sm:-left-3 z-10">
                  <Image
                    src="/images/auth/pips-logo.svg"
                    alt="Pips Theory"
                    width={200}
                    height={200}
                    // className="w-10 sm:w-12 md:w-70 h-auto"
                    priority
                  />
                </div>
                {leftOnly ? (
                  // Left-only mode across all sizes
                  <div className="relative p-2 sm:p-4 lg:p-8 flex flex-col justify-center flex-1">
                    <div className="w-full max-w-md mx-auto">{children}</div>
                  </div>
                ) : mobileLeftOnly ? (
                  // Mobile-left-only mode: children in left on mobile, show hero on desktop
                  <>
                    <div className="relative p-2 sm:p-4 lg:p-8 flex flex-col justify-center flex-1 z-10 lg:hidden">
                      <div className="w-full max-w-md mx-auto">{children}</div>
                    </div>
                    <div className="hidden lg:block">
                      {/* Message */}
                      <h2 className="mt-10 text-3xl sm:text-4xl font-bold text-white max-w-xs">
                        One click to go all digital.
                      </h2>
                      {/* Illustration */}
                      <div className="relative mt-10 mb-6 mx-auto w-full max-w-lg h-72 sm:h-80 md:h-96 rounded-2xl flex items-center justify-center z-10">
                        <Image src="/images/auth/login-illust.png" alt="Login" width={600} height={600} />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Message */}
                    <h2 className="mt-10 text-3xl sm:text-4xl font-bold text-white max-w-xs">
                      One click to go all digital.
                    </h2>
                    {/* Illustration */}
                    <div className="relative mt-10 mb-6 mx-auto w-full max-w-lg h-72 sm:h-80 md:h-96 rounded-2xl flex items-center justify-center">
                      <Image src="/images/auth/login-illust.png" alt="Login" width={600} height={600} />
                    </div>
                  </>
                )}

                {/* Decorative blobs */}
                <div className="block lg:hidden pointer-events-none absolute -bottom-16 -right-16 w-60 h-60 bg-white/15 rounded-full" />
                <div className="block lg:hidden pointer-events-none absolute -top-10 -left-10 w-44 h-44 bg-white/10 rounded-full" />
                {/* Contact-like background circles */}
                <div className="absolute -bottom-20 -right-20">
                  <div className="relative">
                    <div className="hidden lg:hidden w-52 h-52 absolute bottom-40 right-40 bg-purple-500/20 rounded-full z-1" />
                    <div className="block lg:hidden w-52 h-52 absolute bottom-40 right-40 bg-purple-500/20 rounded-full z-1" />
                    <div className="absolute -bottom-2 -right-2 w-72 h-72 bg-purple-400/15 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Right: dynamic content */}
              {!leftOnly && (
                <div className={`relative p-6 sm:p-8 lg:p-12 flex flex-col justify-center  ${mobileLeftOnly ? 'hidden lg:flex' : ''}`}>
                  <div className="w-full max-w-md mx-auto z-10">{children}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

