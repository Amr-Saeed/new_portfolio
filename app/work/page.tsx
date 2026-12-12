import type { Metadata } from "next";
import WorkList from "@/components/WorkList";

export const metadata: Metadata = { title: "Work" };

export default function Work() {
  return <WorkList />;
}
