// src/app/page.tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import GuestGuard from "@/components/providers/GuestGuard";
import SplashScreen from "@/components/ui/SplashScreen";

export default function EntrySplashPage() {
  const router = useRouter();

  return (
    <GuestGuard>
      <SplashScreen duration={2000} onComplete={() => router.replace("/home")} />
    </GuestGuard>
  );
}
