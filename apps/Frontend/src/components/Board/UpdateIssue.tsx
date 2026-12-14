import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { useState } from "react";
import { Input } from "../ui/input";
import { useParams } from "react-router";
import { useSocketStore } from "@/Store/socketStore";

type Props = {
  issue: { id: string; title: string; description: string; sectionId: string };
};
const UpdateIssue = ({ issue }: Props) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(false);
  const { boardId } = useParams();
  const { wsSend } = useSocketStore();

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>,
    issueId: string,
    sectionId: string,
  ) => {
    e.preventDefault();
    if (!boardId) return;

    wsSend({
      type: "update_issue",
      boardId,
      payload: {
        sectionId,
        issueId,
        title: title,
        description: description,
      },
    });
    setOpen(false);
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              variant="outline"
              onClick={() => {
                setTitle(issue.title);
                setDescription(issue.description);
              }}
            >
              Update Issue
            </Button>
          }
        />

        <DialogContent className="sm:max-w-sm">
          <form
            className="m-5"
            onSubmit={(e) => handleSubmit(e, issue.id, issue.sectionId)}
          >
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Issue title"
            />

            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Issue description"
            />

            <DialogFooter>
              <Button type="submit">Update Issue</Button>

              <DialogClose
                render={
                  <Button variant="outline" type="button">
                    Cancel
                  </Button>
                }
              />
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UpdateIssue;
