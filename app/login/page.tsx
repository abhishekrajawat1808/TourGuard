"use client";
import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent, Card, Input, Button, Badge } from "../(components)/ui";
import { useRouter } from "next/navigation";
import { getRole, setRole } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"user" | "admin">("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const current = getRole();
    if (current) router.replace(current === "admin" ? "/admin" : "/user");
  }, [router]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (tab === "user" && email === "user@test.com" && password === "1234") {
      setRole("user");
      router.replace("/user");
      return;
    }
    if (tab === "admin" && email === "admin@test.com" && password === "1234") {
      setRole("admin");
      router.replace("/admin");
      return;
    }
    setError("Invalid credentials. Try user@test.com / 1234 or admin@test.com / 1234.");
  }

  return (
    <div className="container min-h-[70vh] pt-24">
      <h1 className="text-3xl md:text-4xl font-bold">Login</h1>
      <p className="text-muted-foreground mt-2">Mock login for demonstration only.</p>
      <div className="mt-6">
        <Tabs defaultValue="user" value={tab} onValueChange={(v: any) => setTab(v)}>
          <TabsList>
            <TabsTrigger value="user">User</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>
          <TabsContent value="user" className="mt-4">
            <AuthForm roleLabel="User" onSubmit={submit} email={email} setEmail={setEmail} password={password} setPassword={setPassword} error={error} />
          </TabsContent>
          <TabsContent value="admin" className="mt-4">
            <AuthForm roleLabel="Admin" onSubmit={submit} email={email} setEmail={setEmail} password={password} setPassword={setPassword} error={error} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function AuthForm({ roleLabel, onSubmit, email, setEmail, password, setPassword, error }: any) {
  return (
    <Card>
      <form onSubmit={onSubmit} className="grid gap-3 max-w-md">
        <label className="text-sm" htmlFor="email">{roleLabel} Email</label>
        <Input id="email" name="email" type="email" required aria-label={`${roleLabel} email`} value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className="text-sm" htmlFor="password">Password</label>
        <Input id="password" name="password" type="password" required aria-label={`${roleLabel} password`} value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <div className="text-xs text-red-400">{error}</div>}
        <div className="flex items-center gap-2 pt-2">
          <Button type="submit" aria-label={`Login as ${roleLabel}`}>Login</Button>
          <Badge variant="info" className="text-xs">Demo: {roleLabel === "Admin" ? "admin@test.com" : "user@test.com"} / 1234</Badge>
        </div>
      </form>
    </Card>
  );
}


