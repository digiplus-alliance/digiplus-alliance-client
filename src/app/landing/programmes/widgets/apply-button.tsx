import { getApplyCta, isOpen, type Programme } from "@/lib/programmes";
import { cn } from "@/lib/utils";

interface ApplyButtonProps {
  programme: Programme;
  className?: string;
}

const base = "inline-flex items-center justify-center rounded-md font-medium px-8 py-3 transition-colors";

export default function ApplyButton({ programme, className = "" }: ApplyButtonProps) {
  if (!isOpen(programme)) {
    const closedLabel = /register/i.test(programme.applyLabel ?? "") ? "Registration closed" : "Applications closed";
    return (
      <span aria-disabled="true" className={cn(base, "bg-[#E5E5E5] text-[#8A8787] cursor-not-allowed", className)}>
        {closedLabel}
      </span>
    );
  }

  const cta = getApplyCta(programme);
  return (
    <a
      href={cta.href}
      {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, "bg-[#D63A3A] hover:bg-[#bf2f2f] text-white", className)}
    >
      {cta.label}
    </a>
  );
}
