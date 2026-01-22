"use client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { toast } from "sonner";

const NavBar = () => {
  const { data: session, isPending: loading } = authClient.useSession();
  const router = useRouter();
  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("You are logged out");
          router.push("/"); // redirect to login page
        },
      },
    });
  };
  return (
    <nav className="w-full h-16 bg-gray-800 flex items-center justify-center mx-auto gap-10">
      <h1 className="text-white text-lg font-semibold text-center">Todo App</h1>

      {session && (
        <div className="flex justify-between items-center gap-5">
          <p>{session.user.name}</p>
          <Button onClick={handleLogout}>Logout</Button>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
