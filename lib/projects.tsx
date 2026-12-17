import React from "react";
import {
  Users,
  HeartPulse,
  ShieldCheck,
  Baby,
  MapPinned,
  Network,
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
  stat: { value: string; label: string }; // headline number on the highlight card
  tint: string; // CSS background for the highlight card's visual panel
  content: React.ReactNode; // detail-page body
};

// ponytail: the Collaborative Editor repo link points at the GitHub
// profile as a placeholder. Replace with the exact repository URL when you have it.
const GH = "https://github.com/Drool3008";

// Detail-page building blocks, so each project reads as plain content.
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold mb-3">{title}</h2>
      <div className="text-[var(--muted-foreground)] leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc list-inside space-y-2">
      {items.map((it) => (
        <li key={it}>{it}</li>
      ))}
    </ul>
  );
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "vantari",
    icon: <HeartPulse className="h-5 w-5" />,
    title: "Vantari",
    tags: ["Agentic AI", "Guardrails", "Customer Discovery", "TypeScript"],
    blurb:
      "An AI agent that helps a family keep track of medicines, doctor visits and health records.",
    repo: "https://github.com/Drool3008/super-duper-engine",
    role: "Product and build",
    timeframe: "Agentic AI, 2026",
    stat: { value: "Top 2.5%", label: "of 6,500+ teams at The Ken Case Competition" },
    tint: "linear-gradient(135deg, #ff9a56 0%, #ff5f8f 55%, #9a6bff 100%)",
    content: (
      <div className="space-y-8">
        <Section title="What it does">
          <p>
            Vantari keeps track of a family&apos;s medicines and checkups. When a
            refill is due, it can order the medicine, pay through Pine Labs and
            book delivery with Delhivery. Everyone in the family stays in the loop.
          </p>
        </Section>
        <Section title="Keeping it safe">
          <p>
            The agent follows 23 rules. It asks a person before spending money or
            making a big decision. It never diagnoses, suggests a dose or swaps a
            medicine.
          </p>
        </Section>
        <Section title="What we learned">
          <p>
            We started with medicine refills, based on a survey of 10 families.
            Interviews showed the real problem was keeping everything organised, so
            we added a shared family health record and tracking for medicines and
            appointments.
          </p>
        </Section>
        <Section title="How we built it">
          <p>
            For the competition we built a live demo: the agent on one side and a
            phone screen for each family member on the other. React, TypeScript
            and Node.
          </p>
        </Section>
      </div>
    ),
  },
  {
    id: 2,
    slug: "validity-gate",
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Validity Gate",
    tags: ["Agent Governance", "Evaluation Design", "Kubernetes", "LoRA", "Python"],
    blurb:
      "An AI agent that fixes broken Kubernetes setups, and a careful test of which of its parts actually help.",
    repo: "https://github.com/abhinavborah/k8s-RemValGate",
    role: "Group project",
    timeframe: "LLM agents, 2026",
    stat: { value: "6 of 16", label: "faults fixed once we added retrieval, up from 2" },
    tint: "linear-gradient(135deg, #1c2540 0%, #2f4170 60%, #5d8fd0 100%)",
    content: (
      <div className="space-y-8">
        <Section title="What it is">
          <p>
            A small model (Qwen3.5-4B) looks at a broken cluster, finds similar
            past fixes and suggests one command. A safety check approves or blocks
            it. If the fix makes things worse, it gets rolled back.
          </p>
        </Section>
        <Section title="How we tested it">
          <p>
            Every fix ran on a live test cluster using AIOpsLab, which was reset
            after each run. We set our success rules before running anything.
          </p>
        </Section>
        <Section title="What we found">
          <p>
            Our first plan, a trained gate that picks the best fix, didn&apos;t pass
            its first check. A fine-tuned model also did worse than the plain one
            (5 vs 7 out of 16). What helped most was retrieval: looking up past
            fixes took the agent from 2 to 6 out of 16.
          </p>
          <p>
            <a
              href="https://youtu.be/mU9gRGTLko4"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[var(--foreground)]"
            >
              Watch the project video
            </a>
          </p>
        </Section>
      </div>
    ),
  },
  {
    id: 3,
    slug: "maayhealth",
    icon: <Baby className="h-5 w-5" />,
    title: "MaayHealth",
    tags: ["User Research", "Usability Testing", "Prototyping"],
    blurb: "An app for first-time mothers in India that works by voice.",
    repo: "https://github.com/Drool3008/UIUDP",
    demo: "https://uiudpmain.vercel.app",
    role: "UX research and design",
    timeframe: "UI/UX, 2026",
    stat: { value: "92%", label: "of tasks completed in user tests" },
    tint: "linear-gradient(135deg, #f7799a 0%, #e9577e 50%, #f08a5d 100%)",
    content: (
      <div className="space-y-8">
        <Section title="The problem">
          <p>
            New mothers often hear one thing from their doctor and another from
            elders at home. We talked to first-time mothers and designed an app
            that helps them with both.
          </p>
        </Section>
        <Section title="What it does">
          <List
            items={[
              "Compares family advice with what doctors say",
              "Tracks regional meals and nutrition",
              "Works by voice, in several languages",
              "Sends worrying symptoms to a doctor",
            ]}
          />
        </Section>
        <Section title="Testing">
          <p>
            We tested the prototype with urban, rural and high-risk mothers, and
            92% of tasks were completed. Next up: voice input for users who
            can&apos;t read easily, and more regional foods.
          </p>
        </Section>
      </div>
    ),
  },
  {
    id: 4,
    slug: "congestion-commander",
    icon: <MapPinned className="h-5 w-5" />,
    title: "Congestion Commander",
    tags: ["Decision Support", "Geospatial ML", "RAG", "FastAPI", "Next.js"],
    blurb:
      "Finds the parking hotspots that cause the most traffic, so police know where to patrol first.",
    repo: "https://github.com/abhinavborah/CongestionCommander",
    demo: "https://congestioncommander.up.railway.app/",
    role: "Team project",
    timeframe: "Geospatial ML, 2026",
    stat: { value: "802", label: "zones ranked by how much traffic they cause" },
    tint: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c7a7b 100%)",
    content: (
      <div className="space-y-8">
        <Section title="The problem">
          <p>
            Traffic police log a huge number of parking violations, but not all of
            them cause jams. We scored 802 zones on five factors to find the ones
            that matter most.
          </p>
        </Section>
        <Section title="What it does">
          <List
            items={[
              "A map of ranked zones, with forecasts for each",
              "Patrol routes that fit into one shift",
              "An assistant that answers questions about the data and says so when it doesn't know",
            ]}
          />
        </Section>
        <Section title="How zones are ranked">
          <p>
            The zone with the most tickets isn&apos;t always the worst. A zone ranks
            high when blocking it affects many routes across the city.
          </p>
        </Section>
      </div>
    ),
  },
  {
    id: 5,
    slug: "issue-graph",
    icon: <Network className="h-5 w-5" />,
    title: "issue-graph",
    tags: ["Claude Code Plugin", "GitHub GraphQL", "Python", "Cytoscape.js"],
    blurb:
      "A Claude Code plugin that shows which GitHub issues block each other and suggests what to work on next.",
    repo: "https://github.com/Drool3008/issue-graph",
    role: "Solo project",
    timeframe: "Dev tool, 2026",
    stat: { value: "2 min", label: "to sync a big repo like cli/cli" },
    tint: "linear-gradient(135deg, #9a6bff 0%, #6e8cf0 55%, #6ea3e0 100%)",
    content: (
      <div className="space-y-8">
        <Section title="What it does">
          <p>
            Run one command and it opens an interactive map of a repo&apos;s
            issues. It only reads from GitHub and never changes anything.
          </p>
          <List
            items={[
              "A graph of which issues block which",
              "A schedule of what's ready now and what comes next",
              "What changed since your last sync",
              "Up to five issues to pick up next",
            ]}
          />
        </Section>
        <Section title="Built with">
          <p>Python, the GitHub CLI and Cytoscape.js.</p>
        </Section>
      </div>
    ),
  },
  {
    id: 6,
    slug: "collaborative-code-editor",
    icon: <Users className="h-5 w-5" />,
    title: "Collaborative Code Editor",
    tags: ["Node.js", "Socket.io", "Express.js"],
    blurb: "A code editor where several people can work on the same project at once.",
    repo: GH,
    role: "Solo project",
    timeframe: "Realtime web",
    stat: { value: "Live", label: "edits show up for everyone right away" },
    tint: "linear-gradient(135deg, #2b2b30 0%, #45454d 60%, #6b6b75 100%)",
    content: (
      <div className="space-y-8">
        <Section title="Why">
          <p>
            Building parts of a project separately and merging them later is slow
            and messy. This editor lets a team work in one shared session and see
            each other&apos;s changes as they happen.
          </p>
        </Section>
        <Section title="Built with">
          <p>Node.js, Express and Socket.io.</p>
        </Section>
      </div>
    ),
  },
];
