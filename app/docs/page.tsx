import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getDocBySlug, getAllDocSlugs } from "@/lib/mdx";

// Custom Components
import { ComponentStudio } from "@/components/docs/ComponentStudio";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Terminal, 
  Info, 
  AlertCircle, 
  CheckCircle2, 
  MoveRight,
  Zap,
  Cpu,
  Layers,
  Box,
  Share2
} from "lucide-react";
import { cn } from "@/lib/utils";

const components = {
  ComponentStudio,
  Button,
  Badge,
  Terminal,
  Zap,
  Cpu,
  Layers,
  Box,
  Share2,
  MoveRight,
  // Custom styled Markdown elements
  h1: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className={cn(
        "font-serif text-4xl md:text-6xl tracking-tight mb-8",
        className
      )}
      {...props}
    />
  ),
  h2: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className={cn(
        "text-3xl font-bold tracking-tight mt-16 mb-6 border-b border-border/5 pb-4",
        className
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className={cn(
        "text-2xl font-bold tracking-tight mt-12 mb-4",
        className
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className={cn("text-lg text-foreground/40 font-light leading-relaxed mb-6", className)}
      {...props}
    />
  ),
  ul: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className={cn("my-6 ml-6 list-disc [&>li]:mt-2 text-foreground/60", className)} {...props} />
  ),
  code: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <code
      className={cn(
        "relative rounded bg-muted/50 px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold text-primary",
        className
      )}
      {...props}
    />
  ),
  pre: ({ className, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className={cn(
        "mb-8 mt-6 overflow-x-auto rounded-2xl border border-border/10 bg-muted/30 p-6 font-mono text-sm leading-relaxed",
        className
      )}
      {...props}
    />
  ),
  hr: ({ ...props }) => <hr className="my-16 border-border/5" {...props} />,
  // Specialized Kibra components
  InfoCallout: ({ children, type = "info" }: { children: React.ReactNode; type: "info" | "warning" | "success" | "error" }) => {
    const icons = {
        info: Info,
        warning: AlertCircle,
        success: CheckCircle2,
        error: AlertCircle
    };
    const Icon = icons[type];
    return (
        <div className={cn(
            "my-8 p-6 rounded-2xl border flex gap-4",
            type === "info" && "bg-primary/5 border-primary/10 text-primary/80",
            type === "warning" && "bg-amber-500/5 border-amber-500/10 text-amber-500/80",
            type === "success" && "bg-green-500/5 border-green-500/10 text-green-500/80"
        )}>
            <Icon className="w-5 h-5 shrink-0" />
            <div className="text-sm leading-relaxed">{children}</div>
        </div>
    );
  }
};

interface PageProps {}

export async function generateMetadata(): Promise<Metadata> {
  const doc = getDocBySlug([]);

  if (!doc) return {};

  return {
    title: `${doc.meta.title} | Kibra Documentation`,
    description: doc.meta.description,
  };
}

export default async function DocPage() {
  const doc = getDocBySlug([]);

  if (!doc) {
    notFound();
  }

  const breadcrumbs = ["index"];

  return (
    <div className="max-w-4xl mx-auto py-16 px-8 pb-32 transition-all animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-4 mb-16">
        <div className="flex items-center gap-2">
            <Badge variant="outline" className="rounded-full px-2 py-0 h-5 bg-primary/5 text-primary border-primary/20 text-[9px] font-bold uppercase tracking-widest">
                {doc.meta.category || "Documentation"}
            </Badge>
            <span className="text-[10px] text-foreground/20 font-mono">/ {breadcrumbs.join(" / ")}</span>
        </div>
        <h1 className="font-serif text-5xl md:text-7xl tracking-tight leading-[0.9]">
            {doc.meta.title}
        </h1>
        {doc.meta.description && (
            <p className="text-xl text-foreground/40 font-light leading-relaxed max-w-2xl">
                {doc.meta.description}
            </p>
        )}
      </div>

      <div className="markdown-content">
        <MDXRemote source={doc.content} components={components} />
      </div>

      {/* Pagination Mockup */}
      <div className="mt-24 pt-8 border-t border-border/5 flex justify-between items-center opacity-40 hover:opacity-100 transition-opacity">
         <div className="text-sm font-bold flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
            <MoveRight className="w-4 h-4 rotate-180" /> Previous Page
         </div>
         <div className="text-sm font-bold flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
            Next Page <MoveRight className="w-4 h-4" />
         </div>
      </div>
    </div>
  );
}
