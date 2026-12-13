import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Input } from "../ui/input";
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
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button variant="outline">
              {" "}
              <Plus /> Create Section
            </Button>
          }
        />

        <DialogContent className="sm:max-w-sm">
          <form className="m-5" onSubmit={handleSubmit}>
            <Input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Section title"
            />

            <DialogFooter>
              <Button type="submit">Create Section</Button>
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

export default CreateSection;
