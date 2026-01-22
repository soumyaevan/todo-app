"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { toast } from "sonner";
import React, { useState } from "react";
import { ResetPasswordFormData, ResetPasswordSchema } from "@/lib/schemas";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const PasswordResetForm = ({
  className,
  ...props
}: React.ComponentProps<"div">) => {
  const token = new URLSearchParams(window.location.search).get("token");
  const [errors, setErrors] = useState<
    Partial<Record<keyof ResetPasswordFormData, string>>
  >({});
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  if (!token) {
    toast.error("Invalid Token, Try again");
    return (
      <div className="px-2 flex  flex-col items-center justify-center gap-7">
        <Link href="/request-reset-password" className="text-sm">
          Reset Password 🔗
        </Link>
        <Link href="/" className="text-sm">
          Home Page🏠
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    setIsLoading(true);
    try {
      e.preventDefault();
      setErrors({});
      const formData = new FormData(e.currentTarget);
      const data = {
        password: formData.get("password") as string,
        confirmPassword: formData.get("confirm-password") as string,
      };
      const result = ResetPasswordSchema.safeParse(data);
      if (!result.success) {
        const fieldErrors: typeof errors = {};
        result.error.issues.forEach((issue) => {
          const field = issue.path[0] as keyof ResetPasswordFormData;
          if (field) {
            fieldErrors[field] = issue.message;
          }
        });
        setErrors(fieldErrors);
        return;
      }
      await authClient.resetPassword(
        {
          newPassword: data.password,
          token,
        },
        {
          onSuccess: (ctx) => {
            toast.success(
              "Password is reset successfully, Please login to continue",
            );
            router.push("/");
          },
          onError: (ctx) => {
            toast.error(ctx.error.message);
          },
        },
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Enter New Password</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input id="password" name="password" type="password" required />
                {errors.password && (
                  <p style={{ color: "red" }}>{errors.password}</p>
                )}
                <FieldDescription>
                  Must be at least 8 characters long.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="confirm-password">
                  Confirm Password
                </FieldLabel>
                <Input
                  id="confirm-password"
                  name="confirm-password"
                  type="password"
                  required
                />
                {errors.confirmPassword && (
                  <p style={{ color: "red" }}>{errors.confirmPassword}</p>
                )}
                <FieldDescription>
                  Please confirm your password.
                </FieldDescription>
              </Field>
              <FieldGroup>
                <Field>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? "Loading..." : "Reset Password"}
                  </Button>
                </Field>
              </FieldGroup>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default PasswordResetForm;
