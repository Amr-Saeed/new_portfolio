"use client";
import { useEffect, useState } from "react";

export default function Clock({ ms = false }: { ms?: boolean }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const tick = () => {
      const d = new Date();
      setT(f.format(d) + (ms ? "." + String(d.getMilliseconds()).padStart(3, "0") : ""));
    };
    tick();
    const id = setInterval(tick, ms ? 47 : 1000);
    return () => clearInterval(id);
  }, [ms]);
  return <span>{t}</span>;
}
