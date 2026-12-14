import { useDrop } from "react-dnd";
import type { ReactNode } from "react";
import { useIssueStore } from "@/Store/IssueStore";
import { useSocketStore } from "@/Store/socketStore";
import { cn } from "cn";

type BoardSection = {
  id: string;
  title: string;
  boardId: string;
};

type DragItem = {
  id: string;
  sectionId: string;
};

type SectionProps = {
  section: BoardSection;
  headerActions?: ReactNode;
  issueCount?: number;
  children?: ReactNode;
};

const Section = ({
  section,
  headerActions,
  issueCount,
  children,
}: SectionProps) => {
  const { moveIssue } = useIssueStore();
  const { wsSend } = useSocketStore();
  const [{ isOver }, drop] = useDrop(() => ({
    accept: "ISSUE",
    drop: (item: DragItem) => {
      wsSend({
        type: "move_issue",
        boardId: section.boardId,
        payload: {
          issueId: item.id,
          sectionId: item.sectionId,
          newSectionId: section.id,
        },
      });
      moveIssue(item.id, section.id);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={(node) => {
        drop(node);
      }}
      className={cn(
        "w-[300px] sm:w-[330px] shrink-0 rounded-2xl border p-4 flex flex-col gap-3.5 transition-all duration-200",
        isOver
          ? "border-primary/60 bg-primary/5 ring-2 ring-primary/20 shadow-md"
          : "border-border/70 bg-background/60 shadow-xs",
      )}
    >
      {/* Section Header: Title + Update / Delete actions */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border/50">
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="text-base font-bold tracking-tight text-foreground truncate">
            {section.title}
          </h2>
          {typeof issueCount === "number" && (
            <span className="inline-flex items-center rounded-full border border-border/70 bg-muted/70 px-2 py-0.5 text-[11px] font-semibold text-muted-foreground shrink-0">
              {issueCount}
            </span>
          )}
        </div>
        {headerActions && (
          <div className="flex items-center gap-1.5 shrink-0">
            {headerActions}
          </div>
        )}
      </div>

      {/* Section Content: Add Issue + Issue Cards */}
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
};

export default Section;
