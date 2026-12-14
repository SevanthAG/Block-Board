import { useSocketStore } from "@/Store/socketStore";
import { useParams } from "react-router";
import { Button } from "../ui/button";
import { useIssueStore } from "@/Store/IssueStore";
import IssueCard from "./IssueCard";
import UpdateIssue from "./UpdateIssue";
import { Trash2 } from "lucide-react";

const DisplayIssue = ({ id }: { id: string }) => {
  const { boardId } = useParams();
  const { issue } = useIssueStore();
  const { wsSend } = useSocketStore();

  const handleDeleteIssue = async (sectionId: string, issueId: string) => {
    if (!boardId) return;
    wsSend({
      type: "delete_issue",
      boardId,
      payload: {
        sectionId,
        issueId,
      },
    });
  };

  const sectionIssues = issue.filter((i) => i.sectionId === id);

  if (sectionIssues.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border/60 bg-muted/20 py-8 px-4 text-center text-xs text-muted-foreground">
        No issues yet — drag one here or add above
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {sectionIssues.map((i) => (
        <IssueCard key={i.id} issue={i}>
          <div className="grid grid-cols-2 gap-2 pt-3 mt-3 border-t border-border/50">
            <UpdateIssue issue={i} />
            <Button
              variant="destructive"
              size="sm"
              className="w-full h-8 rounded-lg text-xs font-medium cursor-pointer"
              onClick={() => handleDeleteIssue(i.sectionId, i.id)}
            >
              <Trash2 className="size-3" />
              Delete
            </Button>
          </div>
        </IssueCard>
      ))}
    </div>
  );
};

export default DisplayIssue;
