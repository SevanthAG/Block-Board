import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useSocketStore } from "@/Store/socketStore";
import { useState } from "react";
import { useParams } from "react-router";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Pencil } from "lucide-react";

type Props = { section: { id: string; title: string } };

const UpdateSectionButton = ({ section }: Props) => {
  const { boardId } = useParams();
  const [title, setTitle] = useState("");
  const { wsSend } = useSocketStore();
  const [open, setOpen] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
    sectionId: string,
  ) => {
    e.preventDefault();
    if (!boardId) return;
    wsSend({
      type: "update_section",
      boardId,
      payload: {
        title: title,
        sectionId,
      },
    });
    setTitle("");
    setOpen(false);
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              variant="outline"
              size="sm"
              title="Update Section"
              className="h-8 px-2.5 rounded-lg text-xs font-medium border-border/80 bg-card/90 hover:bg-muted shadow-xs transition-all cursor-pointer"
              onClick={() => setTitle(section.title)}
            >
              <Pencil className="size-3" />
              Update
            </Button>
          }
        />

        <DialogContent className="sm:max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-bold tracking-tight">
              Update Section
            </DialogTitle>
          </DialogHeader>
          <form
            className="flex flex-col gap-4 pt-1"
            onSubmit={(e) => handleSubmit(e, section.id)}
          >
            <div className="flex flex-col gap-2">
              <Label>Section Title</Label>
              <Input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="New section title"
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
                Update Section
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UpdateSectionButton;
