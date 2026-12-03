import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  ListChecks,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";

export default function AboutPage() {
  const highlights = [
    {
      icon: <Terminal className="w-6 h-6" />,
      title: "Multi-Language Execution",
      description:
        "Write and run solutions in JavaScript, Python, and Java inside a Monaco code editor powered by Judge0 batch execution.",
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Curated DSA Problem Library",
      description:
        "Practice classic Easy and Medium data structures and algorithms problems complete with examples, constraints, hints, and hidden test cases.",
    },
    {
      icon: <ListChecks className="w-6 h-6" />,
      title: "Playlists & Progress Tracking",
      description:
        "Organize problems into custom study playlists, review submission history with runtime and memory metrics, and track solved streaks.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Admin Problem Studio",
      description:
        "Role-based admin workflow to author new coding challenges and validate reference solutions against test cases before publishing.",
    },
  ];

  const techStack = [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "shadcn/ui",
    "Prisma ORM",
    "PostgreSQL (Supabase)",
    "Clerk Auth",
    "Monaco Editor",
    "Judge0 API",
  ];

  return (
    <div className="min-h-screen mt-24 pb-20">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 pt-12 pb-16 text-center">
        <Badge
          variant="secondary"
          className="mb-6 bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          About AlgoForge
        </Badge>

        <h1 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-6">
          Built for Developers Who Love{" "}
          <span className="text-amber-500 dark:text-amber-400">
            Solving Algorithms
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
          AlgoForge is a full-stack coding practice and online judge platform
          designed to help programmers sharpen problem-solving skills, test code
          against real test suites, and track every milestone in one clean
          workspace.
        </p>
      </section>

      {/* What AlgoForge Offers */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
            What AlgoForge Offers
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Everything needed to practice, submit, and master algorithmic
            interviews.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {highlights.map((item, idx) => (
            <Card
              key={idx}
              className="border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${
                    idx % 2 === 0
                      ? "bg-amber-100 dark:bg-amber-900/60 text-amber-600 dark:text-amber-400"
                      : "bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400"
                  }`}
                >
                  {item.icon}
                </div>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600 dark:text-gray-300">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <Card className="border-gray-200 dark:border-gray-800">
          <CardHeader className="text-center">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-2">
              <Layers className="w-5 h-5" />
            </div>
            <CardTitle className="text-2xl">Architecture & Tech Stack</CardTitle>
            <CardDescription>
              Engineered with modern full-stack TypeScript tooling for speed and
              reliability.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap justify-center gap-2.5">
            {techStack.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="px-3 py-1.5 text-sm font-medium"
              >
                <Cpu className="w-3.5 h-3.5 mr-1.5 text-amber-500" />
                {tech}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Creator Section */}
      <section className="max-w-4xl mx-auto px-4">
        <Card className="border-2 border-amber-300/60 dark:border-amber-700/60 bg-gradient-to-br from-amber-50/70 via-background to-indigo-50/60 dark:from-amber-950/20 dark:via-background dark:to-indigo-950/20">
          <CardHeader className="text-center">
            <Badge className="w-fit mx-auto mb-3 bg-amber-500 hover:bg-amber-600 text-white">
              <Rocket className="w-3.5 h-3.5 mr-1.5" />
              Made by Rudra Yadav
            </Badge>
            <CardTitle className="text-2xl md:text-3xl">
              Crafted with Passion by Rudra Yadav
            </CardTitle>
            <CardDescription className="text-base max-w-2xl mx-auto">
              Designed and built by{" "}
              <span className="font-semibold text-foreground">Rudra Yadav</span>{" "}
              as a complete algorithmic coding platform—from real-time code
              execution and test-case judging to playlists and developer
              analytics.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href="https://github.com/Rudrayadav-007"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="gap-2">
                <ExternalLink className="w-4 h-4" />
                GitHub (@Rudrayadav-007)
              </Button>
            </a>
            <a
              href="https://github.com/Rudrayadav-007/AlgoForge"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="gap-2">
                <Code2 className="w-4 h-4" />
                View Source Code
              </Button>
            </a>
            <Link href="/problems">
              <Button className="bg-amber-500 hover:bg-amber-600 text-white gap-2">
                Start Solving
              </Button>
            </Link>
            <Link href="/">
              <Button variant="ghost">Back to Home</Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
