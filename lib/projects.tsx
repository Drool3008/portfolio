import React from "react";
import {
  Clapperboard,
  Users,
  Database,
  HeartPulse,
  ShieldCheck,
  Baby,
  MapPinned,
} from "lucide-react";

export type Project = {
  id: number;
  slug: string;
  icon: React.ReactNode;
  title: string;
  tags: string[]; // tech stack
  blurb: string; // shown on card + detail hero
  repo?: string;
  demo?: string;
  role?: string;
  timeframe?: string;
  content: React.ReactNode; // detail-page body
};

// ponytail: Netflix and Collaborative Editor repo links point at the GitHub
// profile as placeholders. Replace with the exact repository URL when you have them.
const GH = "https://github.com/Drool3008";

export const projects: Project[] = [
  {
    id: 1,
    slug: "vantari",
    icon: <HeartPulse className="h-5 w-5" />,
    title: "Vantari — Family Health Agent",
    tags: ["Agentic AI", "Guardrails", "Customer Discovery", "TypeScript"],
    blurb:
      "An AI agent that runs a family's medicines, appointments and records as one workflow — top 2.5% of 6,500+ teams at The Ken Case Competition.",
    repo: "https://github.com/Drool3008/symphony_bolna",
    role: "Product & build",
    timeframe: "Agentic AI · 2026",
    content: (
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Overview</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            Vantari is an agent that manages one Indian family&apos;s health. It
            watches medicines and recurring tests, reaches the right person,
            assesses how urgent something is, acts — orders a refill, pays for
            it through Pine Labs, books Delhivery delivery — keeps the family
            informed and hands the record to the doctor. It placed in the top
            2.5% of 6,500+ teams at The Ken Case Competition 2026.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Guardrails and consent</h2>
          <ul className="list-disc list-inside text-[var(--muted-foreground)] leading-relaxed space-y-2">
            <li>Governed by 23 guardrail rules and human-consent checkpoints that decide when the agent acts alone and when it escalates to a person.</li>
            <li>It records and routes. It never names a condition, never suggests a dose and never substitutes a medicine — each of those goes to a human.</li>
            <li>Spending stays inside a limit the family sets; consent is taken from each adult in the household.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">What discovery changed</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            The first version was about automating chronic-medicine refills,
            scoped from a 10-family user survey. Family interviews reframed the
            problem from refills to the whole coordination job. The product now
            leads with a shared family health record and medicine and
            appointment tracking; the voice agent is optional, and contacting
            the clinic is left to the family.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Build</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            A working Wizard-of-Oz simulator (live agent, tool calls and phone
            simulators for each family member) was used for the competition
            demo. The repository is a backend-first TypeScript rebuild that
            ports its rules and agent loop into a client-agnostic server.
          </p>
        </section>
      </div>
    ),
  },
  {
    id: 2,
    slug: "validity-gate",
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Validity Gate for Autonomous Agent Actions",
    tags: ["Agent Governance", "Evaluation Design", "Kubernetes", "LoRA"],
    blurb:
      "A pre-execution gate that scores an LLM agent's candidate kubectl fixes before they reach a live cluster — remediation treated as an authorization problem.",
    role: "Research project",
    timeframe: "In progress",
    content: (
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Overview</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            Autonomous agents that fix production systems need a check between
            &quot;the model proposed a command&quot; and &quot;the command ran&quot;.
            This project builds that check: a gate, built on a LoRA-fine-tuned
            Qwen3.5-4B, that scores each candidate kubectl fix before it hits a
            live cluster.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Success measured by risk</h2>
          <ul className="list-disc list-inside text-[var(--muted-foreground)] leading-relaxed space-y-2">
            <li>Harmful action rate and Brier score alongside AUROC, not accuracy alone.</li>
            <li>McNemar tests against two baselines: a prompted LLM judge and a non-LM classifier.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Evaluation benchmark</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            An AIOpsLab fault-injection harness on the Social Network and Hotel
            Reservation microservices. Each fix runs on a live cluster, which is
            reset before the next one.
          </p>
        </section>
      </div>
    ),
  },
  {
    id: 3,
    slug: "maayhealth",
    icon: <Baby className="h-5 w-5" />,
    title: "MaayHealth — Maternal Health App",
    tags: ["User Research", "Usability Testing", "Prototyping"],
    blurb:
      "A voice-first, multilingual app for first-time Indian mothers, bridging doctors' advice and elders' traditions. 92% task success in usability tests.",
    repo: "https://github.com/Drool3008/UIUDP",
    demo: "https://uiudpmain.vercel.app",
    role: "UX research & design",
    timeframe: "UI/UX · 2026",
    content: (
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Overview</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            Research with first-time Indian mothers surfaced friction between
            what doctors advise and what elders at home insist on. That shaped
            a voice-first, multilingual design: a Dadi-vs-Doctor science
            bridge, regional food tracking and doctor-validated symptom
            escalation.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Key flows</h2>
          <ul className="list-disc list-inside text-[var(--muted-foreground)] leading-relaxed space-y-2">
            <li>One tap to notify the cook: the app scales a recipe&apos;s ingredients and sends them over WhatsApp.</li>
            <li>Voice symptom triage from an always-available voice button, with an emergency &quot;Call Doctor&quot; escape hatch and an alert to the doctor&apos;s dashboard.</li>
            <li>Meal photo audit: the AI identifies the dish and nutrition progress bars update on the home screen.</li>
            <li>Onboarding that curates a 7-day meal plan from a recipe library around food exclusions.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Usability testing</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            Tests of the deployed clickable prototype with urban, rural and
            high-risk mothers reached 92% task success. The errors observed
            pointed to the next refinements: voice-guided input for
            low-literacy users and a larger regional food library.
          </p>
        </section>
      </div>
    ),
  },
  {
    id: 4,
    slug: "congestion-commander",
    icon: <MapPinned className="h-5 w-5" />,
    title: "Congestion Commander",
    tags: ["Decision Support", "Geospatial ML", "RAG"],
    blurb:
      "Turns parking-violation records into 802 ranked enforcement zones so traffic police can patrol the hotspots that cause the most congestion.",
    role: "Team project",
    timeframe: "Geospatial ML · 2026",
    content: (
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Overview</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            Traffic police log hundreds of thousands of parking violations a
            year but have no way to tell which ones actually choke traffic.
            Congestion Commander scores 802 enforcement zones with a
            five-factor Parking Congestion Impact Score (PCIS) and ranks them
            for targeted patrol routing. The core idea: volume is not impact.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Two ways in</h2>
          <ul className="list-disc list-inside text-[var(--muted-foreground)] leading-relaxed space-y-2">
            <li>An interactive map of ranked zones, with violation forecasts shown as a range rather than a single number.</li>
            <li>A grounded RAG assistant that answers plain-English questions about the zones, cites its sources and declines questions the data can&apos;t support.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">How the score works</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            A zone ranks high because of where a blockage does the most damage,
            not because it has the most tickets. Road-network betweenness — the
            share of shortest paths through a segment — stands in as a proxy for
            disruption, and the factor weights are derived from the data rather
            than hand-tuned.
          </p>
        </section>
      </div>
    ),
  },
  {
    id: 5,
    slug: "netflix-recommendation",
    icon: <Clapperboard className="h-5 w-5" />,
    title: "Netflix Movie Recommendation",
    tags: ["R", "R Studio", "MySQL"],
    blurb:
      "Ranks shows by popularity from a dataset and recommends movies to a user based on their likes and ratings.",
    repo: GH,
    role: "Solo project",
    timeframe: "Data + R",
    content: (
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Overview</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            A recommendation project built in R Studio over a Netflix dataset. It
            compiles the data, ranks titles by how widely they are watched, and
            returns a recommended movie for a user based on their likes and
            ratings.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">What it does</h2>
          <ul className="list-disc list-inside text-[var(--muted-foreground)] leading-relaxed space-y-2">
            <li>Compiles a dataset in R Studio and ranks shows by most-watched.</li>
            <li>Surfaces most-watched statistics for quick exploration.</li>
            <li>Takes user input and returns a movie recommendation driven by likes and ratings.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Stack</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">R, R Studio, MySQL.</p>
        </section>
      </div>
    ),
  },
  {
    id: 6,
    slug: "collaborative-code-editor",
    icon: <Users className="h-5 w-5" />,
    title: "Collaborative Code Editor",
    tags: ["Node.js", "Socket.io", "Express.js"],
    blurb:
      "A real-time, multi-user code editor so a team can work in one project together and skip the painful post-hoc integration step.",
    repo: GH,
    role: "Solo project",
    timeframe: "Realtime web",
    content: (
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Overview</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            A real-time multi-user code editor where people edit the same project
            together and see each other&apos;s changes live — built with Node.js,
            Express, and Socket.io for the realtime sync.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">The problem it solves</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            When people build separate parts of a project alone, stitching those
            parts back together afterwards is slow and error-prone. Editing in one
            shared session removes that integration tax.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Stack</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">Node.js, Express.js, Socket.io.</p>
        </section>
      </div>
    ),
  },
  {
    id: 7,
    slug: "crud-rest-api",
    icon: <Database className="h-5 w-5" />,
    title: "CRUD REST API",
    tags: ["Node.js", "Express.js", "MongoDB", "REST"],
    blurb:
      "A REST API for CREATE / READ / UPDATE / DELETE over a school database, built with Node, Express, and MongoDB.",
    repo: "https://github.com/Drool3008/CRUD-REST-api",
    role: "Solo project",
    timeframe: "Backend",
    content: (
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-3">Overview</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            A REST API that fires the core CREATE, READ, UPDATE, and DELETE
            operations using Node.js and Express, with JSON payloads and MongoDB
            for storage.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Design</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">
            Modeled around running a school database online: student and record
            data is stored in MongoDB and exposed through clean REST endpoints for
            each CRUD operation.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-3">Stack</h2>
          <p className="text-[var(--muted-foreground)] leading-relaxed">Node.js, Express.js, MongoDB, JSON.</p>
        </section>
      </div>
    ),
  },
];
