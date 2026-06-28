import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout, PrimaryButton } from "@/components/auth/auth-layout";
import { Mail } from "lucide-react";

export const Route = createFileRoute("/verify-email")({
  head: () => ({ meta: [{ title: "Verify email — GrantPilot" }] }),
  component: VerifyEmail,
});

function VerifyEmail() {
  return (
    <AuthLayout title="Check your inbox" subtitle="We sent a verification link to your email." footer={<Link to="/login" className="font-semibold text-primary hover:underline">Back to sign in</Link>}>
      <div className="flex flex-col items-center gap-4 py-4 text-center">
        <div className="gradient-primary grid h-16 w-16 place-items-center rounded-2xl text-white shadow-glow">
          <Mail className="h-7 w-7" />
        </div>
        <p className="text-sm text-muted-foreground">Click the link in your email to activate your account. The link expires in 24 hours.</p>
        <PrimaryButton>Resend email</PrimaryButton>
      </div>
    </AuthLayout>
  );
}
