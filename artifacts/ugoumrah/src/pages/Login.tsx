import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link } from "wouter";
import { SectionContainer } from "@/components/common/SectionContainer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

/**
 * B2B / pilgrim login placeholder. Form validation is fully wired with
 * react-hook-form + Zod; there is no backend call yet — submitting shows a
 * toast so the interaction pattern is demonstrable without a real API.
 */
export default function Login() {
  const { toast } = useToast();
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: LoginValues) {
    toast({
      title: "Authentication not yet connected",
      description: `This is a placeholder — no backend is wired up yet (${values.email}).`,
    });
  }

  return (
    <SectionContainer className="flex justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Sign in to UGOUmrah</CardTitle>
          <CardDescription>Access your bookings, wallet, and B2B portal.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" {...form.register("email")} />
              {form.formState.errors.email && (
                <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" {...form.register("password")} />
              {form.formState.errors.password && (
                <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
              )}
            </div>
            <Button type="submit" className="w-full">
              Sign in
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Looking for something else?{" "}
            <Link href="/dashboard" className="text-primary hover:underline">
              View dashboard preview
            </Link>
          </p>
        </CardContent>
      </Card>
    </SectionContainer>
  );
}
