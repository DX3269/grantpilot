import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthLayout, Divider, FieldLabel, Input, PrimaryButton, SocialButtons } from "@/components/auth/auth-layout";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — GrantPilot" }] }),
  component: Register,
});

function Register() {
  const navigate = useNavigate();
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start finding funding in minutes"
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link></>}
    >
      <SocialButtons />
      <div className="my-5"><Divider /></div>
      <form onSubmit={(e) => { e.preventDefault(); navigate({ to: "/app" }); }} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <FieldLabel>First name</FieldLabel>
            <Input placeholder="Ada" required />
          </div>
          <div>
            <FieldLabel>Last name</FieldLabel>
            <Input placeholder="Lovelace" required />
          </div>
        </div>
        <div>
          <FieldLabel>Work email</FieldLabel>
          <Input type="email" placeholder="you@company.com" required />
        </div>
        <div>
          <FieldLabel>Password</FieldLabel>
          <Input type="password" placeholder="At least 8 characters" required />
        </div>
        <PrimaryButton type="submit">Create account</PrimaryButton>
        <p className="text-center text-[11px] text-muted-foreground">
          By signing up you agree to our Terms and Privacy Policy.
        </p>
      </form>
    </AuthLayout>
  );
}
