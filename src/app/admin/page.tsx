import Link from "next/link";
import { redirect } from "next/navigation";

import { logoutAction } from "@/app/actions/auth";
import { getSession } from "@/lib/auth";

export default async function AdminPage() {
  const user = await getSession();

  if (!user) {
    redirect("/login?redirect=/admin");
  }

  if (user.role !== "admin") {
    redirect("/unauthorized");
  }

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-12 text-slate-900">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-lg">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-600">
              Administration
            </p>
            <h1 className="mt-2 text-3xl font-bold">Admin area</h1>
          </div>
          <form action={logoutAction}>
            <button
              className="rounded-lg border border-slate-300 bg-slate-100 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-200"
              type="submit"
            >
              Log out
            </button>
          </form>
        </div>

        <div className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-6">
          <p className="text-lg font-semibold text-rose-900">Welcome, {user.name}</p>
          <p className="mt-2 text-slate-600">
            You have administrative access to this protected area.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            className="rounded-xl bg-indigo-600 px-4 py-2.5 font-medium text-white transition hover:bg-indigo-500"
            href="/dashboard"
          >
            Dashboard
          </Link>
          <Link
            className="rounded-xl border border-slate-300 px-4 py-2.5 font-medium"
            href="/"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
