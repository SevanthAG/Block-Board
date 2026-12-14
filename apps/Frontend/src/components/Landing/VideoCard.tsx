import { Play, Pause, Maximize2, Volume2, VolumeX } from "lucide-react";
import { cn } from "cn";
import { useRef, useState } from "react";

interface VideoCardProps {
  className?: string;
  title?: string;
  duration?: string;
  videoSrc?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function VideoCard({
  className,
  title = "BlockBoard Product Walkthrough",
  duration = "0:18",
  videoSrc = "/walkthrough.mp4",
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(18);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleFullscreen = () => {
    const target = containerRef.current ?? videoRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      target.requestFullscreen?.();
    }
  };

  const progress = totalDuration > 0 ? (currentTime / totalDuration) * 100 : 0;

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-4xl rounded-2xl border border-border/60 bg-card p-2 shadow-2xl transition-all duration-300 hover:border-primary/30",
        className,
      )}
    >
      {/* Subtle outer glow backdrop */}
      <div className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-muted/20 blur-xl opacity-75" />

      {/* Video Container */}
      <div
        ref={containerRef}
        className="relative aspect-video w-full overflow-hidden rounded-xl border border-border/40 bg-muted/40 flex flex-col justify-between"
      >
        {/* Mock Top bar with window controls */}
        <div className="flex items-center justify-between px-4 py-3 bg-background/85 backdrop-blur-sm border-b border-border/40 z-10 shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-red-400/80 inline-block" />
            <span className="size-2.5 rounded-full bg-yellow-400/80 inline-block" />
            <span className="size-2.5 rounded-full bg-green-400/80 inline-block" />
          </div>
          <div className="text-xs font-medium text-muted-foreground tracking-wide flex items-center gap-2">
            <span>{title}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted font-mono">
              {formatTime(totalDuration) || duration}
            </span>
          </div>
          <div className="size-4" />
        </div>

        {/* Video Area */}
        {videoSrc ? (
          <div
            onClick={togglePlay}
            className="relative flex-1 min-h-0 w-full bg-background overflow-hidden cursor-pointer group/video"
          >
            <video
              ref={videoRef}
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onLoadedMetadata={(e) => {
                if (e.currentTarget.duration) {
                  setTotalDuration(e.currentTarget.duration);
                }
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              className="w-full h-full object-contain bg-background"
            />

            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/20 backdrop-blur-[1px] transition-opacity">
                <div className="flex size-16 sm:size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 group-hover/video:scale-110 active:scale-95">
                  <Play className="size-7 sm:size-8 fill-primary-foreground translate-x-0.5" />
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none group/video relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
            <div className="relative z-10 flex size-16 sm:size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 group-hover/video:scale-110 active:scale-95 cursor-pointer">
              <Play className="size-7 sm:size-8 fill-primary-foreground translate-x-0.5" />
            </div>
            <p className="relative z-10 mt-4 text-sm font-medium text-foreground/80 tracking-wide">
              Click to preview live board workflow
            </p>
            <p className="relative z-10 text-xs text-muted-foreground mt-1">
              Kanban boards, real-time sync & workspace hierarchy
            </p>
          </div>
        )}

        {/* Bottom Player Bar */}
        <div className="relative flex items-center justify-between px-4 py-2.5 bg-background/85 backdrop-blur-sm border-t border-border/40 z-10 text-muted-foreground text-xs shrink-0">
          {videoSrc && (
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-border/50">
              <div
                className="h-full bg-primary transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause walkthrough" : "Play walkthrough"}
              className="hover:text-foreground cursor-pointer transition-colors"
            >
              {isPlaying ? (
                <Pause className="size-3.5 fill-current" />
              ) : (
                <Play className="size-3.5 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute walkthrough" : "Mute walkthrough"}
              className="hover:text-foreground cursor-pointer transition-colors"
            >
              {isMuted ? (
                <VolumeX className="size-3.5" />
              ) : (
                <Volume2 className="size-3.5" />
              )}
            </button>
            <span className="font-mono text-[11px]">
              {formatTime(currentTime)} /{" "}
              {formatTime(totalDuration) || duration}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-semibold text-primary">
              1080p HD
            </span>
            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Toggle fullscreen"
              className="hover:text-foreground cursor-pointer transition-colors"
            >
              <Maximize2 className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoCard;
