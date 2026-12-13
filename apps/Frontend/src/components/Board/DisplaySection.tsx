import { useSectionStore } from "@/Store/SectionStore";
import { useParams } from "react-router";
import Section from "./Section";
import UpdateSectionButton from "./UpdateSectionButton";
import { Button } from "../ui/button";
import { useSocketStore } from "@/Store/socketStore";

const DisplaySection = () => {
  const { boardId } = useParams();
  const { section } = useSectionStore();
  const { wsSend } = useSocketStore();

  const handleDeleteSection = async (sectionId: string) => {
    if (!boardId) return;
    wsSend({
      type: "delete_section",
      boardId,
      payload: {
        sectionId,
      },
    });
  };

  if (section.length === 0) return <p>No Section Yet</p>;

  return (
    <div className="flex gap-4">
      {section
        .filter((section) => section.boardId === boardId)
        .map((section) => (
          <Section key={section.id} section={section}>
            <UpdateSectionButton section={section} />
            <Button onClick={() => handleDeleteSection(section.id)}>
              Delete Section
            </Button>
          </Section>
        ))}
    </div>
  );
};

export default DisplaySection;
