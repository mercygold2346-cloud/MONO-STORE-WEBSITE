import { AuthForm } from "@/components/auth/auth-form";

export default function AuthPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-center text-3xl font-semibold">Account Access</h1>
      <AuthForm />
    </div>
  );
}
