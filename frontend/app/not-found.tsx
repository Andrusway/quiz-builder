import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[70vh] p-8 text-center">
      <h1 className="text-7xl font-extrabold text-blue-600 mb-4">404</h1>

      <h2 className="text-3xl font-bold text-gray-800 mb-4">Page not found</h2>

      <p className="text-gray-500 mb-8 max-w-md text-lg">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>

      <Link
        href="/"
        className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-sm"
      >
        Go back Home
      </Link>
    </main>
  );
}
