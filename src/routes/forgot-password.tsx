import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout, FieldLabel, Input, PrimaryButton } from "@/components/auth/auth-layout";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — GrantPilot" }] }),
  component: ForgotPassword,
});

function ForgotPassword() {
  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="We'll send a reset link to your email."
      footer={<>Remembered it? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link></>}
    >
      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        <div>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" placeholder="you@company.com" required />
        </div>
        <PrimaryButton type="submit">Send reset link</PrimaryButton>
      </form>
    </AuthLayout>
  );
}
