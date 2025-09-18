"use client";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { getRole, Role } from "@/lib/auth";

export default function RequireRole({ allow, children }: { allow: Role; children: ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const r = getRole();
    if (!r) {
      router.replace("/login");
      return;
    }
    if (r !== allow) {
      router.replace(r === "admin" ? "/admin" : "/user");
      return;
    }
    setReady(true);
  }, [allow, router]);

  if (!ready) return null;
  return <>{children}</>;
}


