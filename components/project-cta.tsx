import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProjectCta({
  className,
  title = "Have a similar project in mind?",
  description = "Tell me what you are building, what success looks like, and when you want to launch. I will reply with a clear next step.",
}: {
  className?: string;
  title?: string;
  description?: string;
}) {
  return (
    <div className={cn("rounded-2xl bg-accent p-8 max-compact:p-6", className)}>
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-[560px]">
          <h2 className="text-2xl leading-[1.3] font-semibold tracking-[-0.02em] max-compact:text-xl">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-[1.8] text-muted-foreground">{description}</p>
        </div>
        <Button asChild variant="cta" size="lg" className="max-compact:w-full">
          <Link href="/#contact">
            Start a conversation <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
}
