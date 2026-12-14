import { useSectionStore } from "@/Store/SectionStore";
import { useParams } from "react-router";
import Section from "./Section";
import UpdateSectionButton from "./UpdateSectionButton";
import { Button } from "../ui/button";
import { useSocketStore } from "@/Store/socketStore";
import CreateIssue from "./CreateIssue";
import { useIssueStore } from "@/Store/IssueStore";
import DisplayIssue from "./DisplayIssue";
import { Columns3, Trash2 } from "lucide-react";

const DisplaySection = () => {
  const { boardId } = useParams();
  const { section } = useSectionStore();
  const { issue } = useIssueStore();
  const { wsSend } = useSocketStore();

  const handleDeleteSection = async (sectionId: string) => {
    if (!boardId) return;
    wsSend({
      type: "delete_section",
      boardId,
      payload: {
        sectionId,
      },
    });
  };

  const boardSections = section.filter((s) => s.boardId === boardId);

  if (boardSections.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[340px] text-center gap-2 text-muted-foreground rounded-xl border border-dashed border-border/70 bg-muted/20 p-6">
        <Columns3 className="size-8 opacity-40" />
        <p className="text-sm sm:text-base font-medium">
          No sections yet — click Add Section above
        </p>
      </div>
    );
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-2 items-start min-h-[420px]">
      {boardSections.map((sec) => {
        const issueCount = issue.filter((i) => i.sectionId === sec.id).length;
        return (
          <Section
            key={sec.id}
            section={sec}
            issueCount={issueCount}
            headerActions={
              <>
                <UpdateSectionButton section={sec} />
                <Button
                  variant="destructive"
                  size="sm"
                  title="Delete Section"
                  className="h-8 px-2.5 rounded-lg text-xs font-medium cursor-pointer"
                  onClick={() => handleDeleteSection(sec.id)}
                >
                  <Trash2 className="size-3" />
                  Delete
                </Button>
              </>
            }
          >
            <CreateIssue id={sec.id} />
            <DisplayIssue id={sec.id} />
          </Section>
        );
      })}
    </div>
  );
};

export default DisplaySection;
