import { useSocketStore } from "@/Store/socketStore";
import { useParams } from "react-router";
import { Button } from "../ui/button";

const DisplayIssue = () => {

    const {boardId} = useParams();
    const {wsSend} = useSocketStore();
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

  return (
    <div>
      <Button onClick={() => handleDeleteIssue(item.id, c.id)}>
        Delete Issue
      </Button>
    </div>
  );
};

export default DisplayIssue;
