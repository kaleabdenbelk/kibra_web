import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getDocBySlug, getAllDocSlugs } from "@/lib/mdx";

// Custom Components
import { ComponentStudio } from "@/components/docs/ComponentStudio";
import { PremiumCallout } from "@/components/docs/PremiumCallout";
import { NativeButton } from "@/components/registry/NativeButton";
import { View, Text, Pressable, ScrollView } from "react-native";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Terminal, 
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
  NativeButton,
  View,
  Text,
  Pressable,
  ScrollView,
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
        "font-serif text-4xl md:text-6xl tracking-tight mb-8 leading-[1.1]",
        className
      )}
      {...props}
    />
  ),
  h2: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className={cn(
        "text-2xl font-bold tracking-[0.1em] uppercase mt-20 mb-6 text-foreground/80",
        className
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className={cn(
        "text-xl font-bold tracking-tight mt-12 mb-4",
        className
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className={cn("text-lg text-foreground/50 font-light leading-loose mb-8", className)}
      {...props}
    />
  ),
  ul: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className={cn("my-8 ml-6 list-disc [&>li]:mt-3 text-foreground/60 leading-relaxed", className)} {...props} />
  ),
  code: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <code
      className={cn(
        "relative rounded-lg bg-primary/10 border border-primary/20 px-[0.4rem] py-[0.15rem] font-mono text-[0.85em] font-black text-primary-vibrant",
        className
      )}
      {...props}
    />
  ),
  pre: ({ className, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className={cn(
        "mb-10 mt-8 overflow-x-auto rounded-[2rem] border border-border/10 bg-muted/20 p-8 font-mono text-[13px] leading-relaxed shadow-2xl",
        className
      )}
      {...props}
    />
  ),
  hr: ({ ...props }) => <hr className="my-20 border-border/5" {...props} />,
  // Specialized Kibra components
  InfoCallout: (props: any) => <PremiumCallout {...props} />
};

interface PageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllDocSlugs();
  return slugs
    .filter(slug => !slug.includes("index"))
    .map((slug) => ({
      slug: slug,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) return {};

  return {
    title: `${doc.meta.title} | Kibra Documentation`,
    description: doc.meta.description,
  };
}

export default async function DocPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  const breadcrumbs = slug;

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
