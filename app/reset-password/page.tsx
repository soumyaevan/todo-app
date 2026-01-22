"use client";
import PasswordResetForm from "@/components/PasswordResetForm";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

const ResetPasswordPage = () => {
  const { data: session, isPending: loading } = authClient.useSession();
  const router = useRouter();
  useEffect(() => {
    if (!loading && session) {
      toast.error("You are already logged in");
      router.push("/dashboard");
    }
  }, [session, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading....
      </div>
    );
  }

  return (
    <div>
      <PasswordResetForm />
    </div>
  );
};

export default ResetPasswordPage;
