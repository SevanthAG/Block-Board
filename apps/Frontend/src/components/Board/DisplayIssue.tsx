import { useSocketStore } from "@/Store/socketStore";
import { useParams } from "react-router";
import { Button } from "../ui/button";
import { useIssueStore } from "@/Store/IssueStore";
import IssueCard from "./IssueCard";
import UpdateIssue from "./UpdateIssue";
import { useState } from "react";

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

  return (
    <div>
      {issue
        .filter((i) => i.sectionId === id)
        .map((i) => (
          <IssueCard key={i.id} issue={i}>
            <UpdateIssue issue={i} />
            <Button onClick={() => handleDeleteIssue(i.sectionId, i.id)}>
              Delete Issue
            </Button>
          </IssueCard>
        ))}
    </div>
  );
};

export default DisplayIssue;
