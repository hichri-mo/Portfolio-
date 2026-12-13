import BlurFade from "@/components/magicui/blur-fade";
import ClientSection from "@/components/section/client-section";
import ContactSection from "@/components/section/contact-section";
import EducationSection from "@/components/section/education-section";
import HeroSection from "@/components/section/hero-section";
import ProjectsSection from "@/components/section/projects-section";
import SkillsSection from "@/components/section/skills-section";
import WorkSection from "@/components/section/work-section";
import { getTranslations, setRequestLocale } from "next-intl/server";

const BLUR_FADE_DELAY = 0.04;

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tr = await getTranslations("sections");

  return (
    <main id="main" tabIndex={-1} className="min-h-dvh flex flex-col gap-14 relative outline-none">
      <section id="hero" aria-labelledby="hero-title">
        <HeroSection />
      </section>

      <section id="work" aria-labelledby="work-title">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 id="work-title" className="text-xl font-bold">{tr("work")}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>

      <section id="skills" aria-labelledby="skills-title">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 7} inView>
            <h2 id="skills-title" className="text-xl font-bold">{tr("skills")}</h2>
          </BlurFade>
          <SkillsSection />
        </div>
      </section>

      <section id="education" aria-labelledby="education-title">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY} inView>
            <h2 id="education-title" className="text-xl font-bold">{tr("education")}</h2>
          </BlurFade>
          <EducationSection />
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <ProjectsSection />
      </section>

      <section id="client" aria-labelledby="client-title">
        <ClientSection />
      </section>

      <section id="contact" aria-labelledby="contact-title" className="pt-4">
        <BlurFade inView>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
