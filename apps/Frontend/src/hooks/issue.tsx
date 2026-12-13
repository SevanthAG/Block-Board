import { toast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { useIssueStore } from "@/Store/IssueStore";
import { useEffect } from "react";
import { useParams } from "react-router";

export const useIssue = () => {
  const { putIssue } = useIssueStore();
  const { boardId } = useParams();
  useEffect(() => {
    const getIssues = async () => {
      try {
        const response = await api.get(`/issue/board/${boardId}`);
        putIssue(response.data.issues);
      } catch (err) {
        toast.add({ title: "Failed to load issues", type: "error" });
      }
    };

    getIssues();
  }, [boardId]);
};
