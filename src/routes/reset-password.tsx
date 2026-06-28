import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout, FieldLabel, Input, PrimaryButton } from "@/components/auth/auth-layout";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Set new password — GrantPilot" }] }),
  component: ResetPassword,
});

function ResetPassword() {
  return (
    <AuthLayout title="Set a new password" subtitle="Make it strong and unique." footer={<Link to="/login" className="font-semibold text-primary hover:underline">Back to sign in</Link>}>
      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        <div>
          <FieldLabel>New password</FieldLabel>
          <Input type="password" required />
        </div>
        <div>
          <FieldLabel>Confirm password</FieldLabel>
          <Input type="password" required />
        </div>
        <PrimaryButton type="submit">Update password</PrimaryButton>
      </form>
    </AuthLayout>
  );
}
