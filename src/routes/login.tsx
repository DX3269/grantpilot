import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthLayout, Divider, FieldLabel, Input, PrimaryButton, SocialButtons } from "@/components/auth/auth-layout";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — GrantPilot" }] }),
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue to GrantPilot"
      footer={<>Don't have an account? <Link to="/register" className="font-semibold text-primary hover:underline">Create one</Link></>}
    >
      <SocialButtons />
      <div className="my-5"><Divider /></div>
      <form onSubmit={(e) => { e.preventDefault(); navigate({ to: "/app" }); }} className="space-y-4">
        <div>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" placeholder="you@company.com" required defaultValue="founder@grantpilot.io" />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <FieldLabel>Password</FieldLabel>
            <Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">Forgot?</Link>
          </div>
          <Input type="password" placeholder="••••••••" required defaultValue="demoaccount" />
        </div>
        <PrimaryButton type="submit">Sign in</PrimaryButton>
      </form>
    </AuthLayout>
  );
}
