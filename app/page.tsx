import Headline from "@/components/Headline";
import Scr from "@/components/Scr";
import Ticker from "@/components/Ticker";

export default function Home() {
  return (
    <section className="relative flex min-h-svh flex-col justify-center py-28">
      <Headline as="h1" lines={["Full-stack products", "from database", "to interface."]} offsets={[0, 9, 3]}
        className="text-[clamp(34px,7vw,112px)]" />

      <div className="mt-12 grid items-end gap-8 sm:grid-cols-[1fr_1.4fr]">
        <div className="space-y-5">
          <p className="label"><Scr>Hold to breathe in, release</Scr></p>
          <Ticker />
        </div>
        <div className="space-y-4">
          <p className="label max-w-[26ch] sm:ml-auto sm:mr-8 sm:text-right">Ideas first,<br />frameworks as raw material.</p>
          <p className="max-w-[46ch] text-[15px] text-fg/90 [text-shadow:0_0_10px_#050505]">
            Computer engineer in Egypt. I build enterprise SaaS, APIs and interfaces with React, Next.js, Node.js and NestJS.
          </p>
        </div>
      </div>
    </section>
  );
}
