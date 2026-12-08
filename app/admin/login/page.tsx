import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldOff } from "lucide-react";
import { DemoLoginForm } from "@/components/admin/demo-login-form";
import { LogoMark } from "@/components/layout/logo-mark";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Card } from "@/components/ui/primitives";
import { village } from "@/lib/site";

export const metadata: Metadata = {
  title: "Demo Login",
};

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-dvh place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center gap-3">
          <LogoMark className="size-16" priority />
          <div className="min-w-0 flex-1">
            <p className="text-xl font-extrabold">{village.name.en} Gram Panchayat</p>
            <p className="text-ink-soft">
              Gramsevak admin panel · <span lang="mr">{village.name.mr} ग्रामपंचायत</span>
            </p>
          </div>
          <ThemeToggle label="Night theme" />
        </div>

        <Card className="p-6 sm:p-8">
          <h1 className="text-2xl font-bold">Demo login</h1>

          <div className="mt-4 flex gap-3 rounded-lg border border-notice-200 bg-notice-50 p-4">
            <ShieldOff aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-notice-700" />
            <div className="text-[0.95rem] text-ink-muted">
              <p className="font-semibold text-ink">This is not a real login.</p>
              <p className="mt-1">
                The admin panel is a frontend prototype. Any username and password open it, nothing is checked and no
                account exists. Secure server-side authentication and role-based access will be added before real use.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <DemoLoginForm />
          </div>
        </Card>

        <Link href="/" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-800 hover:underline">
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to the public website
        </Link>
      </div>
    </main>
  );
}
