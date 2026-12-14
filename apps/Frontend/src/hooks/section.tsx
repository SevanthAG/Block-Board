import { toast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { useSectionStore } from "@/Store/SectionStore";
import { useEffect } from "react";
import { useParams } from "react-router";

export const useSection = () => {
  const { boardId } = useParams();
  const { setSection } = useSectionStore();

  useEffect(() => {
    const getSection = async () => {
      try {
        const response = await api.get(`/section/${boardId}`);
        setSection(response.data.sections);
      } catch (err) {
        toast.add({
          title: "Failed to load sections",
          type: "error",
        });
      }
    };
    getSection();
  }, [boardId]);
};
