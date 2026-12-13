import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { AvatarOrbit } from "@/components/three/avatar-orbit";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA, t } from "@/data/resume";
import { MapPinIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

const BLUR_FADE_DELAY = 0.04;

export default async function HeroSection() {
  const locale = await getLocale();
  const tr = await getTranslations("hero");
  const a11y = await getTranslations("a11y");

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8">
      <div className="gap-2 gap-y-6 flex flex-col md:flex-row md:items-center justify-between">
        <div className="gap-3 flex flex-col order-2 md:order-1">
          <h1 id="hero-title">
            <BlurFadeText
              delay={BLUR_FADE_DELAY}
              className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
              yOffset={8}
              text={tr("greeting", { name: DATA.name.split(" ")[0] })}
            />
          </h1>
          <BlurFadeText
            className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
            delay={BLUR_FADE_DELAY * 2}
            text={t(DATA.description, locale)}
          />
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPinIcon className="size-3.5" aria-hidden />
              {tr("location", { location: t(DATA.location, locale) })}
            </p>
          </BlurFade>
        </div>
        <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2 -m-6 md:-my-8 md:-mr-8">
          <AvatarOrbit>
            <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
              {DATA.avatarUrl ? (
                <AvatarImage
                  alt={a11y("avatar", { name: DATA.name })}
                  src={DATA.avatarUrl}
                />
              ) : null}
              <AvatarFallback className="bg-muted text-2xl md:text-3xl font-semibold tracking-tight">
                {DATA.initials}
              </AvatarFallback>
            </Avatar>
          </AvatarOrbit>
        </BlurFade>
      </div>
    </div>
  );
}
