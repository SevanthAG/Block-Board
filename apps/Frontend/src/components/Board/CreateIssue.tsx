import { useSocketStore } from "@/Store/socketStore";
import React, { useState } from "react";
import { useParams } from "react-router";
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
import { Plus } from "lucide-react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const CreateIssue = ({ id }: { id: string }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { boardId } = useParams();
  const { wsSend } = useSocketStore();
  const [open, setOpen] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
    sectionId: string,
  ) => {
    e.preventDefault();
    if (!boardId) return;
    wsSend({
      type: "add_issue",
      boardId,
      payload: {
        sectionId,
        title: title,
        description: description,
      },
    });
    setTitle("");
    setDescription("");
    setOpen(false);
  };

  return (
    <div className="w-full">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              variant="outline"
              className="w-full h-10 px-4 rounded-xl font-medium border-dashed border-border/80 bg-card/90 hover:bg-card hover:border-primary/40 shadow-xs transition-all cursor-pointer"
            >
              <Plus className="size-4" />
              Add Issue
            </Button>
          }
        />

        <DialogContent className="sm:max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-bold tracking-tight">
              Add Issue
            </DialogTitle>
          </DialogHeader>
          <form
            className="flex flex-col gap-4 pt-1"
            onSubmit={(e) => handleSubmit(e, id)}
          >
            <div className="flex flex-col gap-2">
              <Label>Issue Title</Label>
              <Input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Fix auth redirect"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Description</Label>
              <Input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What needs to be done?"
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
                Add Issue
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CreateIssue;
