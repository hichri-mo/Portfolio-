import BlurFade from "@/components/magicui/blur-fade";
import ProjectCarousel from "@/components/project-carousel";
import { SectionPill } from "@/components/section-pill";
import { getTranslations } from "next-intl/server";

export default async function ProjectsSection() {
  const tr = await getTranslations("projects");
  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <BlurFade inView className="flex flex-col gap-y-4 items-center justify-center">
        <SectionPill label={tr("pill")} />
        <div className="flex flex-col gap-y-3 items-center justify-center text-center">
          <h2 id="projects-title" className="text-3xl font-bold tracking-tighter sm:text-4xl">{tr("title")}</h2>
          <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance">
            {tr("subtitle")}
          </p>
        </div>
      </BlurFade>
      <BlurFade inView delay={0.1}>
        <ProjectCarousel />
      </BlurFade>
    </div>
  );
}
