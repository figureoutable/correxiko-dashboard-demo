import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function StatusBadge({
  status,
  className,
}: {
  status: "good" | "attention";
  className?: string;
}) {
  return (
    <Badge variant={status === "good" ? "positive" : "negative"} className={cn(className)}>
      <span
        className={cn(
          "size-1.5 rounded-full",
          status === "good" ? "bg-positive" : "bg-negative"
        )}
      />
      {status === "good" ? "Good" : "Needs attention"}
    </Badge>
  );
}
