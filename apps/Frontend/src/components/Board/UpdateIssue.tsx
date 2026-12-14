import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useParams } from "react-router";
import { useSocketStore } from "@/Store/socketStore";
import { Pencil } from "lucide-react";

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
    <div className="w-full">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              variant="outline"
              size="sm"
              className="w-full h-8 rounded-lg text-xs font-medium border-border/80 bg-card/90 hover:bg-muted shadow-xs transition-all cursor-pointer"
              onClick={() => {
                setTitle(issue.title);
                setDescription(issue.description);
              }}
            >
              <Pencil className="size-3" />
              Update
            </Button>
          }
        />

        <DialogContent className="sm:max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-bold tracking-tight">
              Update Issue
            </DialogTitle>
          </DialogHeader>
          <form
            className="flex flex-col gap-4 pt-1"
            onSubmit={(e) => handleSubmit(e, issue.id, issue.sectionId)}
          >
            <div className="flex flex-col gap-2">
              <Label>Issue Title</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Issue title"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Description</Label>
              <Input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Issue description"
              />
            </div>

            <DialogFooter>
              <DialogClose
                render={
                  <Button
                    variant="outline"
                    type="button"
                    className="rounded-xl"
                  >
                    Cancel
                  </Button>
                }
              />
              <Button type="submit" className="rounded-xl font-semibold">
                Update Issue
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UpdateIssue;
