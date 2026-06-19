"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAdminEmail } from "./seating-context";

export default function PortalIndexPage() {
  const router = useRouter();
  
  useEffect(() => {
    const email = localStorage.getItem("userEmail") || "";
    if (!email) {
      router.replace("/portal/login");
    } else if (isAdminEmail(email)) {
      router.replace("/portal/seating");
    } else {
      router.replace("/portal/invitation");
    }
  }, [router]);

  return null;
}
