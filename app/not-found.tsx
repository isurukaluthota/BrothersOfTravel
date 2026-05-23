import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 px-4">
      <h1 className="text-8xl font-bold text-brand-600 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-earth-800 mb-2">Page Not Found</h2>
      <p className="text-earth-500 text-center max-w-md mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex gap-4">
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
        <Link href="/packages" className="btn-secondary">
          View Packages
        </Link>
      </div>
    </div>
  );
}
