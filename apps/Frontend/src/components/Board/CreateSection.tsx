import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useState } from "react";
import { useParams } from "react-router";
import { useSocketStore } from "@/Store/socketStore";

const CreateSection = () => {
  const [title, setTitle] = useState("");
  const { boardId } = useParams();
  const { wsSend } = useSocketStore();
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!boardId) return;
    wsSend({
      type: "add_section",
      boardId,
      payload: {
        title: title,
      },
    });
    setTitle("");
    setOpen(false);
  };

  return (
    <div className="w-full">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              variant="outline"
              size="lg"
              className="w-full h-11 px-5 rounded-xl font-semibold border-border/80 bg-card/90 hover:bg-card shadow-xs hover:shadow-sm transition-all cursor-pointer"
            >
              <Plus className="size-4" />
              Add Section
            </Button>
          }
        />

        <DialogContent className="sm:max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-bold tracking-tight">
              Create Section
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-1">
            <div className="flex flex-col gap-2">
              <Label>Section Title</Label>
              <Input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. To Do"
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
                Create Section
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CreateSection;
