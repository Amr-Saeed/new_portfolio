import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Headline from "@/components/Headline";

export const metadata: Metadata = { title: "Get in touch" };

export default function Contact() {
  return (
    <section className="flex min-h-svh flex-col justify-center gap-12 py-28">
      <div>
        <p className="label mb-4">Open for contract and freelance work</p>
        <Headline as="h1" lines={["Have a product", "that needs", "building?"]} offsets={[0, 12, 4]} className="text-[clamp(34px,7vw,112px)]" />
      </div>
      <ContactForm />
    </section>
  );
}
