'use client';

import React, { useRef, useState } from 'react';

interface OTPInputsProps {
  length?: number;
  name?: string;
  className?: string;
}

export default function OTPInputs({ length = 4, name = 'otp', className = '' }: OTPInputsProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const [combined, setCombined] = useState('');

  const updateCombined = () => {
    const value = inputsRef.current.map((el) => (el?.value ?? '')).join('');
    setCombined(value);
  };

  const focusIndex = (idx: number) => {
    const el = inputsRef.current[idx];
    if (el) el.focus();
  };

  const handleChange = (idx: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = inputsRef.current[idx];
    if (!el) return;

    // keep only digits, keep last typed digit
    const digits = e.target.value.replace(/\D/g, '');
    el.value = digits.slice(-1);

    if (el.value && idx < length - 1) {
      focusIndex(idx + 1);
    }
    updateCombined();
  };

  const handleKeyDown = (idx: number) => (e: React.KeyboardEvent<HTMLInputElement>) => {
    const el = inputsRef.current[idx];
    if (!el) return;

    if (e.key === 'Backspace') {
      if (el.value === '' && idx > 0) {
        const prev = inputsRef.current[idx - 1];
        if (prev) {
          prev.value = '';
          prev.focus();
        }
      } else {
        // clear current and stay
        el.value = '';
      }
      e.preventDefault();
      updateCombined();
      return;
    }

    if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      focusIndex(idx - 1);
      return;
    }

    if (e.key === 'ArrowRight' && idx < length - 1) {
      e.preventDefault();
      focusIndex(idx + 1);
      return;
    }

    // prevent non-digit keys (except control/navigation)
    if (e.key.length === 1 && /\D/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handlePaste = (idx: number) => (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text').replace(/\D/g, '');
    if (!text) return;

    for (let i = 0; i < Math.min(text.length, length - idx); i++) {
      const el = inputsRef.current[idx + i];
      if (el) el.value = text[i];
    }

    const nextIndex = Math.min(idx + text.length, length - 1);
    focusIndex(nextIndex);
    updateCombined();
  };

  return (
    <div className={className}>
      <div className="grid grid-cols-4 gap-3 sm:gap-4 justify-items-center">
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]*"
            maxLength={1}
            aria-label={`OTP digit ${i + 1}`}
            onChange={handleChange(i)}
            onKeyDown={handleKeyDown(i)}
            onPaste={handlePaste(i)}
            className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl text-center text-2xl sm:text-3xl font-semibold tracking-widest 
                       bg-white/10 lg:bg-white border border-white/30 lg:border-purple-200 
                       text-white lg:text-gray-900 placeholder:text-white/30 outline-none 
                       focus:border-white lg:focus:border-indigo-500 transition-colors"
          />
        ))}
      </div>
      {/* Hidden combined value for form submission */}
      <input type="hidden" name={name} value={combined} />
    </div>
  );
}
