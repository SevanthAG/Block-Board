import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useSocketStore } from "@/Store/socketStore";
import { useState } from "react";
import { useParams } from "react-router";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

type Props = {section : { id: string; title: string}}

const UpdateSectionButton = ({section}: Props) => {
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
      <div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger
            render={
              <Button variant="outline" onClick={() => setTitle(section.title)}>
                Update Section
              </Button>
            }
          />

          <DialogContent className="sm:max-w-sm">
            <form className="m-5" onSubmit={(e) => handleSubmit(e, section.id)}>
              <Input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Section title"
              />

              <DialogFooter>
                <Button type="submit">Update Section</Button>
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

export default UpdateSectionButton;
