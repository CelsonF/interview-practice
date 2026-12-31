export type Stack = "java" | "csharp" | "react" | "angular";

const LABELS: Record<Stack, string> = {
  java: "Java",
  csharp: "C# / .NET",
  react: "React",
  angular: "Angular",
};

const COLOR_CLASSES: Record<Stack, string> = {
  java: "bg-java/15 text-java",
  csharp: "bg-cs/15 text-cs",
  react: "bg-react/15 text-react",
  angular: "bg-ng/15 text-ng",
};

interface StackBadgeProps {
  stack: Stack;
  className?: string;
}

export function StackBadge({ stack, className = "" }: StackBadgeProps) {
  return (
    <span
      className={`inline-flex flex-shrink-0 items-center rounded-md px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide ${COLOR_CLASSES[stack]} ${className}`}
    >
      {LABELS[stack]}
    </span>
  );
}
