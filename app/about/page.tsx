import type { Metadata } from "next";
import { Fragment } from "react";
import Headline from "@/components/Headline";
import Scr from "@/components/Scr";

export const metadata: Metadata = { title: "About" };

type Row = [string, string];
const shadow = "[text-shadow:0_0_10px_#050505,0_0_4px_#050505]";

function Table({ rows }: { rows: Row[] }) {
  return (
    <dl className="label grid grid-cols-[96px_1fr] gap-x-4 gap-y-1.5 border-t border-line pt-3 text-fg/80">
      <dt className="text-dim"><Scr>Key</Scr></dt><dd className="text-dim"><Scr>Value</Scr></dd>
      {rows.map(([k, v]) => (<Fragment key={k}><dt><Scr>{k}</Scr></dt><dd><Scr>{v}</Scr></dd></Fragment>))}
    </dl>
  );
}

function Block({ lines, rows, children, offsets }: { lines: string[]; rows?: Row[]; children: React.ReactNode; offsets?: number[] }) {
  return (
    <section className="flex min-h-[88svh] flex-col justify-center gap-10 py-24">
      <Headline lines={lines} offsets={offsets} className="text-[clamp(32px,6.2vw,100px)]" />
      <div className="grid items-end gap-10 md:grid-cols-2">
        {rows ? <Table rows={rows} /> : <span />}
        <div className={`max-w-[52ch] space-y-4 md:ml-auto ${shadow}`}>{children}</div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <h1 className="sr-only">About Amr Saeed</h1>
      <Block lines={["I start with", "the data model.", "Then I build what", "people use."]} offsets={[0, 12, 4, 14]}>
        <p>
          I&apos;m Amr Saeed, a full-stack developer from Egypt. I build and maintain enterprise web applications end to end:
          APIs, databases, authentication and the interface on top.
        </p>
        <p>Computer Engineering, Benha University, class of 2025.</p>
      </Block>

      <Block lines={["Products that", "keep running", "after launch."]} offsets={[0, 10, 3]}
        rows={[
          ["Now", "Associate Fullstack Developer"],
          ["At", "Bites, remote"],
          ["Since", "January 2026"],
          ["Modules", "HRM, projects, accounting, courier, sales, fleet"],
          ["Stack", "Next.js, NestJS, PostgreSQL, Prisma, Redis, BullMQ"],
        ]}>
        <p>
          I work on an enterprise ERP platform: backend services and REST APIs, reusable UI components and dynamic form
          systems, and database-driven workflows like timesheets, Gantt charts, financial operations and fleet management.
        </p>
        <p>Background jobs and asynchronous work run on Redis and BullMQ.</p>
      </Block>

      <Block lines={["Trained hard,", "then shipped", "real things."]} offsets={[0, 6, 12]}
        rows={[
          ["2025–26", "NTI, Digital Egypt Youth. 420 hours, full-stack track"],
          ["2024", "NTI frontend trainee. Top 5%, 98% score"],
          ["2020–25", "B.Sc. Computer Engineering, Benha University"],
        ]}>
        <p>
          The 420-hour program covered React, Next.js, Node.js, .NET, SQL and NoSQL databases, Docker, CI/CD, API security
          and real-time systems. I finished it with full-stack applications built on PostgreSQL and MongoDB.
        </p>
      </Block>

      <Block lines={["Tools I", "reach for."]} offsets={[0, 12]}
        rows={[
          ["Languages", "TypeScript, JavaScript, SQL, Python, C, C++"],
          ["Frontend", "React, Next.js, React Query, Redux Toolkit, Tailwind, shadcn/ui"],
          ["Backend", "Node.js, NestJS, Express, Socket.IO, JWT, RBAC, Swagger"],
          ["Data", "PostgreSQL, Prisma, MongoDB, MySQL, Supabase, Redis"],
          ["Delivery", "Docker, GitHub Actions, Vercel, Jest, Supertest"],
        ]}>
        <p>I care about clean architecture: layered code, SOLID principles and APIs that are documented and tested.</p>
      </Block>
    </>
  );
}
