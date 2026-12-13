import CreateSection from "@/components/Board/CreateSection";
import DisplaySection from "@/components/Board/DisplaySection";
import { Navbar } from "@/components/Landing";
import LogoutButton from "@/components/LogoutButton";
import { useBoard } from "@/hooks/board";
import { useIssue } from "@/hooks/issue";
import { useSection } from "@/hooks/section";
import { useSocket } from "@/hooks/socket";
import { useDashboardStore } from "@/Store/DashboardStore";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { useParams } from "react-router";

const Board = () => {
  const { boardId } = useParams();
  const { board } = useDashboardStore();
  useBoard();

  const perticularBoard = board.find((b) => b.id === boardId);

  useSocket();
  useSection();
  useIssue();

  return (
    <DndProvider backend={HTML5Backend}>
      <div>
        <Navbar />

        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {perticularBoard?.title}
          </h1>
        </div>

        <CreateSection />
        <LogoutButton />

        <div>
          <DisplaySection />
        </div>
      </div>
    </DndProvider>
  );
};

export default Board;
