import Link from 'next/link';

export default function LoginPage() {
  // Demo stub: would be Google OAuth in a real app
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow border border-gray-100">
        <h1 className="text-xl font-semibold text-gray-900 text-center">Welcome to LegalFlow</h1>
        <p className="text-sm text-gray-600 text-center mt-1">Sign in with Google to continue</p>
        <button className="mt-6 w-full rounded-xl bg-gray-900 text-white px-4 py-2 font-medium hover:bg-black">Continue with Google</button>
        <div className="mt-6 text-center text-sm">
          <Link href="/" className="text-brand hover:underline">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
