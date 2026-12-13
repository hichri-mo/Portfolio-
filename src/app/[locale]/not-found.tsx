import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { Home } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function NotFound() {
  const tr = await getTranslations("notFound");
  return (
    <main id="main" className="min-h-[calc(100vh-12rem)] flex flex-col">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="flex flex-col items-center text-center max-w-md relative">
          <p
            aria-hidden
            className="text-[200px] font-semibold font-mono bg-linear-to-b from-primary/30 to-secondary/10 text-transparent bg-clip-text absolute -top-40 left-1/2 -translate-x-1/2 mask-[linear-gradient(to_bottom,black,black_20%,transparent_80%)] tracking-tighter"
          >
            404
          </p>
          <h1 className="text-4xl tracking-tight font-semibold text-foreground mb-2">
            {tr("title")}
          </h1>
          <p className="text-muted-foreground mb-8 text-balance tracking-tight font-medium">
            {tr("text")}
          </p>
          <Button asChild variant="outline" className="gap-2 cursor-pointer">
            <Link href="/">
              <Home className="h-4 w-4" aria-hidden />
              {tr("home")}
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
