import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen grid place-items-center p-8">
      <div className="max-w-xl rounded-3xl bg-white p-10 shadow-sm border">
        <h1 className="text-3xl font-bold">Academy Management</h1>
        <p className="mt-3 text-gray-600">
          Student, fee, payment-link and collection management for chess academies.
        </p>
        <Link className="inline-block mt-6 rounded-xl bg-black px-5 py-3 text-white" href="/dashboard">
          Open Dashboard
        </Link>
      </div>
    </main>
  );
}
