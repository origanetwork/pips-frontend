import AuthShell from '../../_components/AuthShell';
import OTPInputs from './OTPInputs';

export const metadata = {
  title: 'OTP Verification | Pips Theory',
};

export default function Verify() {
  return (
    <AuthShell mobileLeftOnly>
      {/* Header (desktop only) */}
      <div className="mb-6 sm:mb-8 lg:block lg:ml-4">
        <h1 className="text-3xl md:text-4xl text-center sm:text-left font-bold text-white lg:text-[#2B3990]">OTP Verification</h1>
        <p className="text-sm md:text-base text-center sm:text-left text-white/70 lg:text-[#2B3990]/70 mt-2">
          Enter the OTP sent to <span className="font-semibold text-white lg:text-[#2B3990]">+00-1234-567-8912</span>
        </p>
      </div>

      {/* OTP Inputs */}
      <form className="space-y-6" action="#" method="post">
        <OTPInputs />

        {/* CTA */}
        <button
          type="submit"
          className="w-full rounded-full bg-white/90 hover:bg-white text-gray-900 py-4 font-semibold shadow-lg transition-all 
                     lg:bg-gradient-to-r lg:from-[#2B3990] lg:to-[#2f3fa6] lg:text-white"
        >
          Submit
        </button>
      </form>

      {/* Footer (helper) */}
      <p className="text-center text-xs sm:text-sm text-white/70 lg:text-[#2B3990]/60 mt-6">
        Didn’t receive the code? <span className="font-medium text-white lg:text-[#2B3990]">Resend</span>
      </p>
    </AuthShell>
  );
}
