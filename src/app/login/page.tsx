import { LoginForm } from "@/components/login-form";
import { getSafeRedirectPath } from "@/lib/redirect";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const redirectTo = getSafeRedirectPath(resolvedSearchParams.redirect);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12">
      <LoginForm redirectTo={redirectTo} />
    </main>
  );
}
