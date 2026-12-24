import { cn } from "@/lib/utils";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";

export interface TestimonialAuthor {
  name: string;
  handle: string;
  avatar: string;
}

export interface TestimonialCardProps {
  author: TestimonialAuthor;
  text: string;
  className?: string;
  href?: string;
}

export function TestimonialCard({ author, text, className, href }: TestimonialCardProps) {
  const cardContent = (
    <div
      className={cn(
        "relative",
        "transition-transform duration-300 hover:scale-105 hover:shadow-lg",
        "rotate-[-1deg]",
        "cursor-none",       // Hides the cursor on hover
        "select-none"        // Prevents text selection / copying
      )}
    >
      {/* Background card */}
      <div
        className={cn(
          "absolute inset-0 bg-white dark:bg-zinc-900",
          "border-2 border-zinc-900 dark:border-white",
          "rounded-lg shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white",
          "transition-all duration-300"
        )}
      />

      <div
        className={cn(
          "relative p-6",
          "flex flex-col rounded-lg",
          "text-start",
          "max-w-[320px] sm:max-w-[320px]",
          className
        )}
      >
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={author.avatar} alt={author.name} />
          </Avatar>
          <div className="flex flex-col items-start">
            <h3 className="text-md font-semibold leading-none text-zinc-900 dark:text-white">
              {author.name}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{author.handle}</p>
          </div>
        </div>
        <p className="sm:text-md mt-4 text-sm text-zinc-600 dark:text-zinc-400">{text}</p>
      </div>
    </div>
  );

  return href ? <Link href={href}>{cardContent}</Link> : cardContent;
}
