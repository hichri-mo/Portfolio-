import { Icons } from "@/components/icons";
import { Docker } from "@/components/ui/svgs/docker";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Python } from "@/components/ui/svgs/python";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import type { Locale } from "@/i18n/routing";

/** A text field available in both languages. */
export type L = { en: string; fr: string };

/** Read a localized field in the active locale. */
export function t(field: L, locale: Locale | string): string {
  return locale === "fr" ? field.fr : field.en;
}

/**
 * Single source of truth for the portfolio content.
 * Anything marked [PLACEHOLDER] is waiting for real data: see README.md.
 * Dates use "YYYY-MM" and are formatted per locale in the UI.
 */
export const DATA = {
  name: "Mohamed Hichri",
  initials: "MH",
  // [PLACEHOLDER] set NEXT_PUBLIC_SITE_URL to the deployed URL (used for SEO + OG images)
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" } as L,
  role: {
    en: "AI Engineer · LLM, RAG & GenAI",
    fr: "Ingénieur IA · LLM, RAG & GenAI",
  } as L,
  description: {
    en: "AI Engineer · LLM, RAG & GenAI. I turn LLM use cases into secure systems running in production.",
    fr: "Ingénieur IA · LLM, RAG & GenAI. Je transforme des cas d'usage LLM en systèmes sécurisés déployés en production.",
  } as L,
  // [PLACEHOLDER: profile photo] drop a square image in /public (e.g. /me.jpg) and set its path here.
  avatarUrl: "",

  skills: [
    { name: "Python", icon: Python },
    { name: "LLM", icon: Icons.llm },
    { name: "RAG", icon: Icons.rag },
    { name: "LangChain", icon: Icons.langchain },
    { name: "Hugging Face", icon: Icons.huggingface },
    { name: "PyTorch", icon: Icons.pytorch },
    { name: "Ollama", icon: Icons.ollama },
    { name: "LLaMA 3", icon: Icons.llama },
    { name: "Qwen", icon: Icons.qwen },
    { name: "Fine-tuning", icon: Icons.finetuning },
    { name: "Prompt engineering", icon: Icons.promptengineering },
    { name: "Sentence Transformers", icon: Icons.sentenceTransformers },
    { name: "FastAPI", icon: Icons.fastapi },
    { name: "Celery", icon: Icons.celery },
    { name: "Redis", icon: Icons.redis },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Pydantic", icon: Icons.pydantic },
    { name: "React.js", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Streamlit", icon: Icons.streamlit },
    { name: "Gradio", icon: Icons.gradio },
    { name: "Docker", icon: Docker },
    { name: "CI/CD", icon: Icons.cicd },
    { name: "Keycloak", icon: Icons.keycloak },
    { name: "OAuth 2.0", icon: Icons.oauth },
    { name: "AWS", icon: Icons.aws },
    { name: "Azure", icon: Icons.azure },
    { name: "GCP", icon: Icons.gcp },
    { name: "Rust", icon: Icons.rust },
    { name: "FMI/FMU", icon: Icons.fmi },
    { name: "Claude Code", icon: Icons.claudecode },
  ] as { name: string; icon?: React.ComponentType<{ className?: string }> }[],

  contact: {
    email: "mo.hichri@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/hichri-mo",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/mohamed-hichri",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:mo.hichri@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Sherpa-Engineering MENA",
      location: "Tunis",
      title: { en: "AI Engineer", fr: "Ingénieur IA" } as L,
      start: "2026-01",
      end: null as string | null,
      client: {
        en: "Client: Solize (Japan), product design and digital engineering (3D CAD, CAE)",
        fr: "Client : Solize (Japon), conception produit et ingénierie numérique (CAO 3D, IAO)",
      } as L,
      logoUrl: "", // [PLACEHOLDER: logo]
      bullets: [
        {
          en: "PHIREQ: AI tool automating software-requirement verification on heterogeneous client deliverables (hybrid document extraction, embeddings search, LLM analysis).",
          fr: "PHIREQ : outil IA qui automatise la vérification des exigences logicielles sur des livrables clients hétérogènes (extraction documentaire hybride, recherche par embeddings, analyse LLM).",
        },
        {
          en: "Secured with centralized OAuth 2.0 / Keycloak auth and OTP two-factor; CI/CD with Docker; mentored interns; final engineer validation before submission.",
          fr: "Sécurisé par une authentification centralisée OAuth 2.0 / Keycloak et une double authentification OTP ; CI/CD avec Docker ; encadrement de stagiaires ; validation finale par un ingénieur avant soumission.",
        },
        {
          en: "FMU co-simulation platform (human-in-the-loop): 6×–20× real time after benchmarking 4 engines (JavaFMI, FMPy, FMI4C, Rust); distributed FastAPI, Celery, Redis architecture with Linux/Windows workers; fixed NaN, divergence and inconsistent results; live steering via interactive scenarios; contributed to React frontend, security and CI/CD.",
          fr: "Plateforme de co-simulation FMU (human-in-the-loop) : 6× à 20× le temps réel après benchmark de 4 moteurs (JavaFMI, FMPy, FMI4C, Rust) ; architecture distribuée FastAPI, Celery, Redis avec workers Linux/Windows ; correction des NaN, divergences et résultats incohérents ; pilotage en direct via des scénarios interactifs ; contribution au frontend React, à la sécurité et au CI/CD.",
        },
      ] as L[],
    },
    {
      company: "Capgemini Engineering",
      location: "Ariana",
      title: { en: "AI Engineer Intern", fr: "Stagiaire ingénieur IA" } as L,
      start: "2025-02",
      end: "2025-09" as string | null,
      client: { en: "Client: Safran (aerospace)", fr: "Client : Safran (aéronautique)" } as L,
      logoUrl: "", // [PLACEHOLDER: logo]
      bullets: [
        {
          en: "Compliance-verification prototype that validated feasibility.",
          fr: "Prototype de vérification de conformité qui a validé la faisabilité.",
        },
        {
          en: "DOCM and PDF extraction pipeline; semantic analysis with LLaMA 3 (Ollama), prompt engineering and vector search (RAG).",
          fr: "Pipeline d'extraction DOCM et PDF ; analyse sémantique avec LLaMA 3 (Ollama), prompt engineering et recherche vectorielle (RAG).",
        },
        {
          en: "Engineer validation before submission; Streamlit demo interface.",
          fr: "Validation par un ingénieur avant soumission ; interface de démonstration Streamlit.",
        },
      ] as L[],
    },
    {
      company: "Twensa Hosting AIHub",
      location: "Tunis",
      title: { en: "Data Scientist Intern", fr: "Stagiaire data scientist" } as L,
      start: "2024-07",
      end: "2024-09" as string | null,
      client: null as L | null,
      logoUrl: "", // [PLACEHOLDER: logo]
      bullets: [
        {
          en: "Information-retrieval chatbot about company services (Gradio), data collected with Selenium scraping.",
          fr: "Chatbot de recherche d'information sur les services de l'entreprise (Gradio), données collectées par scraping Selenium.",
        },
        {
          en: "Fine-tuned Qwen2.5-3B-Instruct on company data (Hugging Face Transformers).",
          fr: "Fine-tuning de Qwen2.5-3B-Instruct sur les données de l'entreprise (Hugging Face Transformers).",
        },
      ] as L[],
    },
  ],

  education: [
    {
      school: "EPI – École Pluridisciplinaire Internationale",
      location: "Sousse",
      degree: {
        en: "Engineering degree in Computer Science",
        fr: "Diplôme d'ingénieur en informatique",
      } as L,
      start: "2022-09",
      end: "2025-09",
      logoUrl: "", // [PLACEHOLDER: logo]
    },
    {
      school: "Faculté des Sciences Économiques et de Gestion",
      location: "Nabeul",
      degree: {
        en: "Bachelor in Business Computing",
        fr: "Licence en informatique de gestion",
      } as L,
      start: "2019-09",
      end: "2022-06",
      logoUrl: "", // [PLACEHOLDER: logo]
    },
  ],

  certifications: [
    // [PLACEHOLDER: credential links] fill href to make the chip clickable
    { name: "AWS Academy Cloud Architecting", issuer: "AWS", href: "" },
    { name: "AWS Academy Cloud Foundations", issuer: "AWS", href: "" },
    { name: "Microsoft Azure Fundamentals (AZ-900)", issuer: "Microsoft", href: "" },
    { name: "Introduction to LLMs", issuer: "Google Cloud", href: "" },
    { name: "Introduction to Generative AI", issuer: "Google Cloud", href: "" },
  ],

  languages: [
    { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Langue maternelle" } },
    { name: { en: "French", fr: "Français" }, level: { en: "Fluent", fr: "Courant" } },
    { name: { en: "English", fr: "Anglais" }, level: { en: "Professional", fr: "Professionnel" } },
  ] as { name: L; level: L }[],

  projects: [
    {
      title: { en: "PHIREQ: AI compliance checking", fr: "PHIREQ : vérification de conformité par IA" } as L,
      year: "2026",
      context: { en: "Sherpa-Engineering for Solize", fr: "Sherpa-Engineering pour Solize" } as L,
      keyFigure: "PHIREQ",
      technologies: ["LangChain", "FastAPI", "Next.js", "Keycloak", "Docker"],
      description: {
        en: "Automates requirement verification on heterogeneous deliverables with hybrid extraction, embeddings search and LLM analysis, secured by Keycloak and OTP.",
        fr: "Automatise la vérification des exigences sur des livrables hétérogènes grâce à l'extraction hybride, la recherche par embeddings et l'analyse LLM, sécurisé par Keycloak et OTP.",
      } as L,
      clientProject: true,
      image: "", // [PLACEHOLDER: screenshot]
      video: "", // [PLACEHOLDER: short video]
    },
    {
      title: { en: "FMU co-simulation platform", fr: "Plateforme de co-simulation FMU" } as L,
      year: "2026",
      context: { en: "Human-in-the-loop", fr: "Human-in-the-loop" } as L,
      keyFigure: "6×–20×",
      technologies: ["FastAPI", "Celery", "Redis", "React.js", "Rust"],
      description: {
        en: "Benchmarked 4 engines and reached 6× to 20× real time on a distributed Linux/Windows worker architecture with live steering.",
        fr: "Benchmark de 4 moteurs et 6× à 20× le temps réel sur une architecture distribuée de workers Linux/Windows, avec pilotage en direct.",
      } as L,
      clientProject: true,
      image: "",
      video: "",
    },
    {
      title: { en: "Requirement-verification prototype", fr: "Prototype de vérification des exigences" } as L,
      year: "2025",
      context: { en: "Capgemini Engineering, client Safran", fr: "Capgemini Engineering, client Safran" } as L,
      keyFigure: "LLaMA 3",
      technologies: ["Ollama", "LangChain", "PyTorch", "Streamlit"],
      description: {
        en: "Reads DOCM and PDF deliverables and checks them with LLaMA 3, RAG and prompt engineering, with a Streamlit demo.",
        fr: "Lit des livrables DOCM et PDF et les vérifie avec LLaMA 3, le RAG et le prompt engineering, avec une démo Streamlit.",
      } as L,
      clientProject: true,
      image: "",
      video: "",
    },
    {
      title: { en: "Company-services chatbot", fr: "Chatbot des services de l'entreprise" } as L,
      year: "2024",
      context: { en: "Twensa Hosting AIHub", fr: "Twensa Hosting AIHub" } as L,
      keyFigure: "Qwen2.5-3B",
      technologies: ["Hugging Face", "Gradio", "Selenium"],
      description: {
        en: "Information-retrieval chatbot on scraped company data, with Qwen2.5-3B-Instruct fine-tuned on that data.",
        fr: "Chatbot de recherche d'information sur des données d'entreprise collectées par scraping, avec Qwen2.5-3B-Instruct fine-tuné sur ces données.",
      } as L,
      clientProject: true,
      image: "",
      video: "",
    },
  ],

  /** "Current client work" section: Solize, through Sherpa-Engineering MENA. */
  currentClient: {
    client: "Solize",
    country: { en: "Japan", fr: "Japon" } as L,
    via: "Sherpa-Engineering MENA",
    since: "2026-01",
    domain: {
      en: "Product design and digital engineering (3D CAD, CAE)",
      fr: "Conception produit et ingénierie numérique (CAO 3D, IAO)",
    } as L,
    stats: [
      {
        value: 20,
        prefix: "6×–",
        suffix: "×",
        label: { en: "real-time speed-up", fr: "accélération vs temps réel" } as L,
      },
      {
        value: 4,
        prefix: "",
        suffix: "",
        label: { en: "simulation engines benchmarked", fr: "moteurs de simulation comparés" } as L,
      },
      {
        value: 2,
        prefix: "",
        suffix: "",
        label: { en: "production systems", fr: "systèmes en production" } as L,
      },
    ],
    projects: [
      {
        name: "PHIREQ",
        summary: {
          en: "AI tool that automates software-requirement verification on heterogeneous client deliverables.",
          fr: "Outil IA qui automatise la vérification des exigences logicielles sur des livrables clients hétérogènes.",
        } as L,
        highlights: [
          { en: "Hybrid document extraction + embeddings search", fr: "Extraction documentaire hybride + recherche par embeddings" },
          { en: "LLM analysis with final engineer validation", fr: "Analyse LLM avec validation finale par un ingénieur" },
          { en: "OAuth 2.0 / Keycloak + OTP two-factor", fr: "OAuth 2.0 / Keycloak + double authentification OTP" },
          { en: "Docker CI/CD, interns mentored", fr: "CI/CD Docker, stagiaires encadrés" },
        ] as L[],
        stack: ["LangChain", "FastAPI", "Next.js", "Keycloak", "Docker"],
      },
      {
        name: { en: "FMU co-simulation", fr: "Co-simulation FMU" },
        summary: {
          en: "Human-in-the-loop co-simulation platform with live steering through interactive scenarios.",
          fr: "Plateforme de co-simulation human-in-the-loop avec pilotage en direct via des scénarios interactifs.",
        } as L,
        highlights: [
          { en: "4 engines benchmarked: JavaFMI, FMPy, FMI4C, Rust", fr: "4 moteurs comparés : JavaFMI, FMPy, FMI4C, Rust" },
          { en: "Distributed FastAPI, Celery, Redis, Linux/Windows workers", fr: "FastAPI, Celery, Redis distribués, workers Linux/Windows" },
          { en: "Fixed NaN, divergence and inconsistent results", fr: "Correction des NaN, divergences et résultats incohérents" },
          { en: "React frontend, security and CI/CD", fr: "Frontend React, sécurité et CI/CD" },
        ] as L[],
        stack: ["FastAPI", "Celery", "Redis", "React.js", "Rust"],
      },
    ] as { name: string | L; summary: L; highlights: L[]; stack: string[] }[],
  },
};

export type ResumeData = typeof DATA;
