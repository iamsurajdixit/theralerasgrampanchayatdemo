"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, TextInput } from "@/components/ui/form-fields";
import { useToast } from "@/components/ui/toast";
import { useAdmin } from "./admin-data-provider";

const schema = z.object({
  username: z.string().trim().min(1, "Enter a username"),
  password: z.string().min(1, "Enter a password"),
});

type LoginValues = z.infer<typeof schema>;

/**
 * DEMO ONLY. This form does not authenticate anyone: any non-empty values
 * open the prototype. Real sign-in must be implemented server-side
 * (e.g. Supabase Auth + a session check in proxy.ts and in every data call).
 */
export function DemoLoginForm() {
  const router = useRouter();
  const toast = useToast();
  const { update } = useAdmin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(schema),
    defaultValues: { username: "demo-gramsevak", password: "demo" },
  });

  const onSubmit = () => {
    update("demoSignedIn", () => true);
    toast({ title: "Opened demo admin panel", description: "No real sign-in took place.", tone: "info" });
    router.push("/admin/dashboard");
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Field label="Username" error={errors.username?.message}>
        {({ id, describedBy, invalid }) => (
          <TextInput id={id} autoComplete="off" aria-describedby={describedBy} aria-invalid={invalid} {...register("username")} />
        )}
      </Field>
      <Field label="Password" error={errors.password?.message}>
        {({ id, describedBy, invalid }) => (
          <TextInput
            id={id}
            type="password"
            autoComplete="off"
            aria-describedby={describedBy}
            aria-invalid={invalid}
            {...register("password")}
          />
        )}
      </Field>
      <Button type="submit" size="lg" className="w-full">
        <LogIn aria-hidden="true" className="size-5" />
        Open demo admin panel
      </Button>
    </form>
  );
}
