import React from "react";

export interface ExperienceItem {
  company: string;
  logo?: "google" | "meta";
  position: string;
  location: string;
  start: string;
  end: string;
  highlights: React.ReactNode[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  area: string;
  distinction?: string;
  start: string;
  end: string;
}

export interface ProjectItem {
  name: string;
  subtitle?: string;
  linkLabel: string;
  href: string;
  highlights: string[];
}

export interface TechnologyGroup {
  label: string;
  items: string[];
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  description: string;
}

const inlineLinkClass =
  "font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-[3px] transition-colors hover:decoration-zinc-950";

export const RESUME_DATA = {
  name: "Omer Kayabasi",
  role: "Senior Forward Deployed Engineer",
  location: "London, UK",
  website: {
    label: "kayabasi.co.uk",
    href: "https://kayabasi.co.uk/",
  },
  email: "omerkayabasi212@gmail.com",
  socials: [
    {
      name: "LinkedIn",
      label: "linkedin.com/in/omerkayabasi",
      href: "https://www.linkedin.com/in/omerkayabasi/",
    },
    {
      name: "GitHub",
      label: "github.com/amedumer",
      href: "https://github.com/amedumer",
    },
  ],
  experience: [
    {
      company: "Google",
      logo: "google",
      position: "Senior Forward Deployed Engineer",
      location: "London, UK",
      start: "2027",
      end: "Present",
      highlights: [
        "Driving end-to-end architecture and production deployment of enterprise Applied AI initiatives, transforming Gemini and Vertex AI prototypes into secure, scalable agentic workflows alongside customer engineering teams in the UK.",
      ],
    },
    {
      company: "Meta",
      logo: "meta",
      position: "Forward Deployed Engineer",
      location: "London, UK",
      start: "2024",
      end: "2026",
      highlights: [
        "Embedded technical lead for 10+ strategic UK partners across ecommerce, fintech, and retail, aligning engineering and executive stakeholders to drive adoption of Meta’s Ads and AI solutions.",
        "Owned end-to-end solution architecture, system design trade-offs, and production API delivery, partnering directly with client engineering teams and internal Sales, Product, and Engineering.",
      ],
    },
    {
      company: "Millicent Labs",
      position: "Software Engineer",
      location: "London, UK",
      start: "2022",
      end: "2024",
      highlights: [
        "Designed and implemented cloud-native payment and blockchain systems, including scalable microservices and mobile-first architectures.",
        <React.Fragment key="lofthub">
          Developed{" "}
          <a
            href="https://finance.yahoo.com/news/millicent-labs-takes-top-honors-124000481.html"
            target="_blank"
            rel="noopener noreferrer"
            className={inlineLinkClass}
          >
            LOFTHub
          </a>
          , a decentralized FX exchange enabling low-cost cross-border payments
          in EMDE currencies.
        </React.Fragment>,
        <React.Fragment key="techsprint">
          Contributed to LOFTHub being recognized as the{" "}
          <span className="font-medium text-zinc-950">
            top solution at the BIS / RBI G20 TechSprint 2023
          </span>
          , partnering with product and business stakeholders to translate
          regulatory requirements into production system designs.
        </React.Fragment>,
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      institution: "Imperial College London",
      degree: "MSc",
      area: "Computing (Software Engineering)",
      distinction: "Distinction",
      start: "2023",
      end: "2024",
    },
    {
      institution: "Sabanci University",
      degree: "BSc",
      area: "Computer Science",
      distinction: "3.9 GPA",
      start: "2019",
      end: "2023",
    },
  ] satisfies EducationItem[],
  projects: [
    {
      name: "LTVision",
      subtitle: "Meta Open Source",
      linkLabel: "github.com/facebookincubator/LTVision",
      href: "https://github.com/facebookincubator/LTVision",
      highlights: [
        "Contributed to Meta’s open-source Python library for predicted customer lifetime value (pLTV) modeling, helping businesses evaluate long-term user value and ROI.",
        "Improved architecture, integration patterns, and documentation to support adoption by startups and analytics teams.",
      ],
    },
    {
      name: "Muallim",
      linkLabel: "muallim.tech",
      href: "https://muallim-eight.vercel.app/shareLecture/1e3650a8-f76c-4abf-998b-68385ea1af2c",
      highlights: [
        "Built an AI-driven system to analyse lecturers’ delivery in real time using speech recognition and ML, generating actionable feedback on pace, clarity, and content.",
        "Designed evaluation logic to assess model outputs and personalize feedback grounded in educational psychology principles.",
      ],
    },
  ] satisfies ProjectItem[],
  technologies: [
    {
      label: "Programming",
      items: [
        "Python",
        "TypeScript",
        "JavaScript",
        "Go",
        "Dart",
        "C++",
        "C#",
        "LangChain",
        "SQL",
      ],
    },
    {
      label: "Languages",
      items: ["English (Proficient)", "Turkish (Native)"],
    },
  ] satisfies TechnologyGroup[],
  leadership: [
    {
      role: "Learning & Teaching Assistant",
      organization: "Sabanci University",
      period: "2020 — 2022",
      description:
        "Led labs for 350+ students across 5 computing and app development courses, mentoring students, managing schedules, and applying data-driven teaching methods.",
    },
    {
      role: "Board Member",
      organization: "suACM Computer Club, Sabanci University",
      period: "2021 — 2022",
      description:
        "Organized workshops with Tubitak and Peak Games, leading technical sessions on OpenCV, GitHub, and Selenium.",
    },
  ] satisfies LeadershipItem[],
} as const;
