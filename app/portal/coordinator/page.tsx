"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CoordinatorRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/portal/seating");
  }, [router]);

  return null;
}
