import { useSectionStore } from "@/Store/SectionStore";
import { useSocketStore } from "@/Store/socketStore";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import type { WsEvent } from "types/client";

export const useSocket = () => {
  const { boardId } = useParams();
  const { socket, wsSend, setSocket } = useSocketStore();
  const { addSection } = useSectionStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!setSocket()) {
      navigate("/signin");
    }
  }, []);

  useEffect(() => {
    if (!socket || !boardId) return;

    socket.onopen = () => {
      wsSend({
        type: "join_room",
        boardId,
      });
    };

    socket.onmessage = (event) => {
      const parsedData = JSON.parse(event.data) as WsEvent;

      if (parsedData.type == "section_added") {
        addSection(parsedData.payload);
      }

      //   if (parsedData.type === "section_updated") {
      //     setSection((prev) =>
      //       prev.map((item) =>
      //         item.id === parsedData.payload.id
      //           ? { ...item, title: parsedData.payload.title }
      //           : item,
      //       ),
      //     );
      //   }

      //   if (parsedData.type == "section_deleted") {
      //     setSection((prev) =>
      //       prev.filter((item) => item.id !== parsedData.payload.id),
      //     );
      //   }

      //   if (parsedData.type == "Issue_Added") {
      //     addIssue(parsedData.payload);
      //   }

      //   if (parsedData.type === "issue_updated") {
      //     updateIssue(parsedData.payload);
      //   }

      //   if (parsedData.type == "issue_moved") {
      //     moveIssue(parsedData.payload.id, parsedData.payload.sectionId);
      //   }

      //   if (parsedData.type == "issue_deleted") {
      //     deleteIssue(parsedData.payload.id);
      // }
    };

    return () => {
      socket.close();
    };
  }, [socket]);
};
