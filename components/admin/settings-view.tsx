"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox, Field, Select, TextInput } from "@/components/ui/form-fields";
import { Card } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";
import { profileSchema, type ProfileFormValues } from "@/lib/schemas/admin";
import { useAdmin, type AdminPreferences } from "./admin-data-provider";
import { AdminPageHeader, DemoNote } from "./admin-ui";

export function SettingsView() {
  const { profile, preferences, update } = useAdmin();
  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormValues>({ resolver: zodResolver(profileSchema), defaultValues: profile });

  const saveProfile = (values: ProfileFormValues) => {
    update("profile", () => values);
    reset(values);
    toast({ title: "Profile saved", description: "Demo only — no account exists." });
  };

  const setPreference = <K extends keyof AdminPreferences>(key: K, value: AdminPreferences[K]) => {
    update("preferences", (current) => ({ ...current, [key]: value }));
    toast({ title: "Preference updated", description: "Demo only." });
  };

  return (
    <>
      <AdminPageHeader title="Settings" description="Your profile and general preferences." />
      <DemoNote>Settings are kept only in this browser tab.</DemoNote>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-4 sm:p-6">
          <h2 className="mb-4 text-lg font-bold">Admin profile</h2>
          <form noValidate onSubmit={handleSubmit(saveProfile)} className="space-y-5">
            <Field label="Full name" error={errors.name?.message}>
              {(a) => <TextInput id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("name")} />}
            </Field>
            <Field label="Designation" error={errors.designation?.message}>
              {(a) => <TextInput id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("designation")} />}
            </Field>
            <Field label="Email" error={errors.email?.message}>
              {(a) => <TextInput type="email" id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("email")} />}
            </Field>
            <Field label="Phone" error={errors.phone?.message}>
              {(a) => <TextInput type="tel" id={a.id} aria-describedby={a.describedBy} aria-invalid={a.invalid} {...register("phone")} />}
            </Field>
            <div className="flex justify-end">
              <Button type="submit">
                <Save aria-hidden="true" className="size-5" />
                Save profile
              </Button>
            </div>
          </form>
        </Card>

        <div className="space-y-6">
          <Card className="p-4 sm:p-6">
            <h2 className="mb-4 text-lg font-bold">General preferences</h2>
            <div className="space-y-5">
              <Field label="Default website language">
                {(a) => (
                  <Select
                    id={a.id}
                    value={preferences.defaultLanguage}
                    onChange={(event) => setPreference("defaultLanguage", event.target.value as AdminPreferences["defaultLanguage"])}
                  >
                    <option value="mr">मराठी (Marathi)</option>
                    <option value="en">English</option>
                  </Select>
                )}
              </Field>
              <Field label="Items per page in lists">
                {(a) => (
                  <Select id={a.id} value={preferences.itemsPerPage} onChange={(event) => setPreference("itemsPerPage", Number(event.target.value))}>
                    {[10, 20, 50].map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <fieldset>
                <legend className="font-semibold">Notifications for new applications</legend>
                <div className="mt-2 space-y-2">
                  <label className="flex items-start gap-3">
                    <Checkbox
                      checked={preferences.emailNotifications}
                      onChange={(event) => setPreference("emailNotifications", event.target.checked)}
                    />
                    <span>Email notifications</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <Checkbox checked={preferences.smsNotifications} onChange={(event) => setPreference("smsNotifications", event.target.checked)} />
                    <span>SMS notifications</span>
                  </label>
                </div>
              </fieldset>
            </div>
          </Card>

          <Card className="p-4 sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <ShieldCheck aria-hidden="true" className="size-5 text-brand-700" />
              Security
            </h2>
            <p className="mt-2 text-ink-muted">
              Password management, two-step verification and role-based access will be added with secure server-side
              authentication. The current demo has no accounts or passwords.
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
