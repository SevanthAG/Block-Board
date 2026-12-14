import type { ReactNode } from "react";
import { useDrag } from "react-dnd";
import { cn } from "cn";

type Issue = {
  id: string;
  title: string;
  description: string;
  sectionId: string;
};

type IssueCardProps = {
  issue: Issue;
  children?: ReactNode;
};

const IssueCard = ({ issue, children }: IssueCardProps) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "ISSUE",
    item: {
      id: issue.id,
      sectionId: issue.sectionId,
    },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={(node) => {
        drag(node);
      }}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border/70 bg-card/90 p-3.5 shadow-xs transition-all duration-200 cursor-grab active:cursor-grabbing",
        isDragging
          ? "opacity-45 scale-[0.98] border-primary/50 shadow-lg"
          : "hover:border-primary/40 hover:shadow-md",
      )}
    >
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="rounded-lg border border-border/50 bg-muted/35 p-3 flex flex-col gap-1">
        <h3 className="text-sm font-bold tracking-tight text-foreground leading-snug break-words">
          {issue.title}
        </h3>
        {issue.description && (
          <p className="text-xs text-muted-foreground leading-relaxed break-words">
            {issue.description}
          </p>
        )}
      </div>

      {children}
    </div>
  );
};

export default IssueCard;
