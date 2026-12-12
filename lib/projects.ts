export type Project = {
  slug: string;
  name: string;
  type: string;
  stack: string;
  summary: string;
  points: string[];
  repo?: string;
};

export const projects: Project[] = [
  {
    "slug": "erp",
    "name": "Enterprise ERP",
    "type": "Professional work at Bites, 2026 to now",
    "stack": "React, Next.js, TypeScript, NestJS, PostgreSQL, Prisma, Redis, BullMQ",
    "summary": "An enterprise platform covering HR, project management, accounting, courier, sales and fleet management.",
    "points": [
      "Backend services and REST APIs in NestJS over PostgreSQL with Prisma.",
      "Reusable UI components and dynamic form systems for complex business workflows.",
      "Task tracking, timesheets, Gantt charts, financial operations and employee management.",
      "Background jobs and asynchronous workflows with Redis and BullMQ."
    ]
  },
  {
    "slug": "maio",
    "name": "MAIO",
    "type": "Healthcare platform",
    "stack": "Next.js, Node.js, Express, MongoDB, React Query, Socket.IO, Tailwind",
    "summary": "Medical All-In-One: appointments, medical records, prescriptions and several user roles in one place.",
    "points": [
      "REST APIs with authentication, role-based access control and request validation.",
      "Real-time doctor-to-doctor chat and patient notifications with Socket.IO.",
      "CI/CD with GitHub Actions and Docker Compose."
    ],
    "repo": "https://github.com/Amr-Saeed/MAIO"
  },
  {
    "slug": "smart-cart",
    "name": "Smart Cart",
    "type": "IoT web and mobile app",
    "stack": "React, CapacitorJS, BLE, PWA, Framer Motion, Tailwind",
    "summary": "The web platform and mobile PWA for an IoT shopping cart. Graded Excellent with honours.",
    "points": [
      "Eight responsive pages across web and mobile.",
      "Bluetooth cart pairing with real-time sync, cutting manual checkout time by 40%.",
      "Offline and online data synchronization."
    ],
    "repo": "https://github.com/Amr-Saeed/Smart-Cart"
  },
  {
    "slug": "welady",
    "name": "Welady",
    "type": "Education SaaS",
    "stack": "React, React Native, Supabase, React Query, Recharts, Tailwind",
    "summary": "A multi-tenant platform connecting parents and teachers.",
    "points": [
      "Scheduling, attendance, homework and payments.",
      "Authentication, role-based workflows and real-time sync with Supabase.",
      "Group-based data architecture that keeps state management simple."
    ],
    "repo": "https://github.com/Amr-Saeed/welady"
  },
  {
    "slug": "agent-dashboard",
    "name": "Agent Dashboard",
    "type": "Admin dashboard",
    "stack": "Next.js 16, React 19, TypeScript, shadcn/ui, Tailwind 4",
    "summary": "A dashboard for setting up and managing agents.",
    "points": [
      "Dynamic forms, dropdowns and validation.",
      "Save and test-call workflows with clear feedback and error handling."
    ],
    "repo": "https://github.com/Amr-Saeed/olimi-task"
  },
  {
    "slug": "fast-react-pizza",
    "name": "Fast React Pizza",
    "type": "Ordering app",
    "stack": "React Router, Redux Toolkit, Thunks, Tailwind, Vercel",
    "summary": "A single-page app for ordering pizza.",
    "points": [
      "Central cart and order state with Redux Toolkit.",
      "Reusable state and UI logic that simplifies checkout."
    ],
    "repo": "https://github.com/Amr-Saeed/Fast-React-Pizza"
  }
];
