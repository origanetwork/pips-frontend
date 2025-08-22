'use client';

export default function Error({ error, reset }: { error: Error; reset: () => void; }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Something went wrong! {error.message}</h2>
        <button 
          onClick={() => reset()}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Try again 
        </button>
      </div>
    </div>
  );
}
