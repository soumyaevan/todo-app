import { LoginForm } from "@/components/login-form";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <LoginForm className="max-w-md mx-auto mt-10 px-2" />
    </div>
  );
}
