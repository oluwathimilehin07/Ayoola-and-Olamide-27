"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ADMIN_EMAIL } from "./seating-context";

export default function PortalIndexPage() {
  const router = useRouter();
  
  useEffect(() => {
    const email = localStorage.getItem("userEmail") || "";
    if (!email) {
      router.replace("/portal/login");
    } else if (email.toLowerCase() === ADMIN_EMAIL) {
      router.replace("/portal/seating");
    } else {
      router.replace("/portal/invitation");
    }
  }, [router]);

  return null;
}
