// src/app/page.tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import SplashScreen from "@/components/ui/SplashScreen";

export default function EntrySplashPage() {
  const router = useRouter();

  return (
    <SplashScreen
      duration={2000}
      onComplete={() => router.replace("/home")}
    />
  );
}