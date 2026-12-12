"use client";
import { useState } from "react";
import Scr from "./Scr";

const EMAIL = "amrsaeed1899@gmail.com";
const what = ["Web app", "ERP or CRM", "API or backend", "Something else"];
const when = ["ASAP", "In 1–3 months", "Just exploring"];

function Chips({ title, options, value, onPick }: { title: string; options: string[]; value: string; onPick: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="label mb-2"><Scr>{title}</Scr></legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onPick(value === o ? "" : o)}
            className={`label fill cursor-pointer border px-3 py-2 ${value === o ? "border-fg bg-fg text-bg" : "border-line"}`}>
            <Scr>{o}</Scr>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function ContactForm() {
  const [w, setW] = useState("");
  const [t, setT] = useState("");
  const [copied, setCopied] = useState("Copy address");
  const body = `Hi Amr,\n\nI'd like to talk about: ${w || "a project"}.\nTiming: ${t || "not sure yet"}.\n`;
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project inquiry")}&body=${encodeURIComponent(body)}`;
  const box = "label fill flex cursor-pointer items-start justify-between gap-3 border border-line p-3 text-left text-fg";

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="space-y-6">
        <Chips title="What are we making" options={what} value={w} onPick={setW} />
        <Chips title="When" options={when} value={t} onPick={setT} />
      </div>
      <div className="space-y-4 md:ml-auto md:max-w-[52ch]">
        <a href={`mailto:${EMAIL}`} className="block text-[clamp(18px,3vw,34px)] font-semibold break-words [text-shadow:0_0_10px_#050505]">
          <Scr>{EMAIL}</Scr><span className="inline-block whitespace-nowrap">&nbsp;↗</span>
        </a>
        <p className="label"><Scr>Subject: Project inquiry</Scr></p>
        <div className="grid gap-3 sm:grid-cols-2">
          <a href={href} className={box}>
            <span><Scr>Write me</Scr><br /><Scr className="dim">Opens your mail, already filled in</Scr></span>
            <i className="arr">↗</i>
          </a>
          <button type="button" className={box}
            onClick={() => navigator.clipboard.writeText(EMAIL).then(() => setCopied("Copied"), () => setCopied("Select the address above"))}>
            <Scr intro={false}>{copied}</Scr>
            <i className="arr">→</i>
          </button>
        </div>
      </div>
    </div>
  );
}
