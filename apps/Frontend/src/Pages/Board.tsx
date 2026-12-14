import CreateSection from "@/components/Board/CreateSection";
import DisplaySection from "@/components/Board/DisplaySection";
import { Footer, Navbar } from "@/components/Landing";
import LogoutButton from "@/components/LogoutButton";
import { useBoard } from "@/hooks/board";
import { useIssue } from "@/hooks/issue";
import { useSection } from "@/hooks/section";
import { useSocket } from "@/hooks/socket";
import { useDashboardStore } from "@/Store/DashboardStore";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { useParams } from "react-router";

const AmbientBackground = () => (
  <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-b from-primary/10 via-primary/4 to-transparent blur-3xl opacity-75" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(0,0,0,0.03),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,255,255,0.04),transparent_70%)] blur-3xl opacity-60" />
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-t from-primary/8 via-muted/30 to-transparent blur-3xl opacity-70" />
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_65%,transparent_100%)] opacity-20" />
  </div>
);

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
      <div className="relative min-h-screen flex flex-col bg-linear-to-b from-background via-muted/25 to-muted/60 text-foreground antialiased selection:bg-primary/20 selection:text-foreground overflow-x-hidden">
        <AmbientBackground />

        <Navbar />

        <main className="flex-1 py-6 sm:py-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            {/* Board Hero Header */}
            <div className="flex flex-col items-center justify-center text-center gap-2 pb-6 sm:pb-8 px-4">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
                {perticularBoard?.title ?? "Board"}
              </h1>
            </div>

            {/* Outer Glass Container */}
            <div className="rounded-3xl border border-border/70 bg-card/60 backdrop-blur-sm p-4 sm:p-6 shadow-xl flex flex-col gap-5">
              {/* Top Action Bar: Add Section & LogOut */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-4 border-b border-border/50">
                <div className="flex-1">
                  <CreateSection />
                </div>
                <LogoutButton className="sm:w-auto sm:min-w-[140px]" />
              </div>

              {/* Board Sections Workspace */}
              <section className="rounded-2xl border border-border/70 bg-card/85 p-4 sm:p-6 shadow-sm">
                <DisplaySection />
              </section>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </DndProvider>
  );
};

export default Board;
