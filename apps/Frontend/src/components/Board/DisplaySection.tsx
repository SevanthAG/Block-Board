import { useSectionStore } from "@/Store/SectionStore";
import { useParams } from "react-router";
import Section from "./Section";
import UpdateSectionButton from "./UpdateSectionButton";

const DisplaySection = () => {
  const { boardId } = useParams();
  const { section } = useSectionStore();

  if (section.length === 0) return <p>No Section Yet</p>;

  return (
    <div className="flex gap-4">
      {section
  .filter((section) => section.boardId === boardId)
  .map((section) => (
    <Section key={section.id} section={section}>
      <UpdateSectionButton section={section} />
    </Section>
  ))}
    </div>
  );
};

export default DisplaySection;
