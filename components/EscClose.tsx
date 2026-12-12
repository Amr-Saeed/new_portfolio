"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function EscClose() {
  const router = useRouter();
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && router.push("/work");
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [router]);
  return (
    <button type="button" onClick={() => router.push("/work")} className="label cursor-pointer hover:text-fg">
      Esc · Close
    </button>
  );
}
