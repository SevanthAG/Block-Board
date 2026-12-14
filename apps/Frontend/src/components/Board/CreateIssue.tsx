import { useSocketStore } from "@/Store/socketStore";
import React, { useState } from "react";
import { useParams } from "react-router";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { Input } from "../ui/input";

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
    <div>
      <div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger
            render={
              <Button variant="outline">
                {" "}
                <Plus /> Add Issue
              </Button>
            }
          />

          <DialogContent className="sm:max-w-sm">
            <form className="m-5" onSubmit={(e) => handleSubmit(e, id)}>
              <Input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Issue title"
              />
              <Input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Issue Description"
              />

              <DialogFooter>
                <Button type="submit">Add Issue</Button>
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
    </div>
  );
};

export default CreateIssue;
