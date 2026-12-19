"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

export interface VideoChapter {
  timeSec: number;
  badge: string;
  title: string;
  narration: string;
}

interface ExplainerVideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  chapters: VideoChapter[];
  variant?: "hero" | "guide";
}

export function ExplainerVideoPlayer({
  src,
  poster,
  title,
  chapters,
  variant = "guide",
}: ExplainerVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(variant === "hero");
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const lastSpokenIdxRef = useRef<number>(-1);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const speakChapter = (idx: number) => {
    if (
      !voiceEnabled ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      return;
    }
    const chapter = chapters[idx];
    if (!chapter) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${chapter.title}. ${chapter.narration}`
    );
    utterance.rate = 0.98;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (voiceEnabled && isPlaying) {
      lastSpokenIdxRef.current = activeChapterIdx;
      speakChapter(activeChapterIdx);
    } else if (!voiceEnabled) {
      stopSpeech();
      lastSpokenIdxRef.current = -1;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voiceEnabled]);

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el) return;
    const t = el.currentTime;
    let found = 0;
    for (let i = 0; i < chapters.length; i++) {
      if (t >= chapters[i].timeSec - 0.15) {
        found = i;
      }
    }
    if (found !== activeChapterIdx) {
      setActiveChapterIdx(found);
      if (voiceEnabled && isPlaying && lastSpokenIdxRef.current !== found) {
        lastSpokenIdxRef.current = found;
        speakChapter(found);
      }
    }
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
      if (voiceEnabled) {
        lastSpokenIdxRef.current = activeChapterIdx;
        speakChapter(activeChapterIdx);
      }
    } else {
      el.pause();
      setIsPlaying(false);
      stopSpeech();
    }
  };

  const jumpToChapter = (idx: number) => {
    const el = videoRef.current;
    const chapter = chapters[idx];
    if (!el || !chapter) return;
    el.currentTime = chapter.timeSec;
    setActiveChapterIdx(idx);
    el.play().catch(() => {});
    setIsPlaying(true);
    if (voiceEnabled) {
      lastSpokenIdxRef.current = idx;
      speakChapter(idx);
    }
  };

  const handleReplay = () => {
    jumpToChapter(0);
  };

  const activeChapter = chapters[activeChapterIdx] || chapters[0];

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl border border-[var(--seyal-border)] bg-slate-950 shadow-md">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay={variant === "hero"}
          loop={variant === "hero"}
          muted
          playsInline
          controls={variant === "guide"}
          preload="metadata"
          aria-label={title}
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => {
            setIsPlaying(false);
            stopSpeech();
          }}
          onEnded={() => {
            setIsPlaying(false);
            stopSpeech();
          }}
          className="aspect-video w-full bg-[#2E2E2E] object-cover"
        />

        {/* Quick top-right overlay controls on hero video */}
        {variant === "hero" && (
          <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause explainer video" : "Play explainer video"}
              className="inline-flex items-center gap-1 border border-[#2E2E2E] bg-[#FBF8F1]/95 px-2.5 py-1 text-[11px] font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-current" /> Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setVoiceEnabled((prev) => !prev)}
              aria-label={
                voiceEnabled ? "Mute voice narration" : "Listen with voice narration"
              }
              className={`inline-flex items-center gap-1 border border-[#2E2E2E] px-2.5 py-1 text-[11px] font-bold transition ${
                voiceEnabled
                  ? "bg-[#A7B89F] text-[#2E2E2E]"
                  : "bg-[#FBF8F1]/95 text-[#2E2E2E] hover:bg-[#EADCC8]"
              }`}
            >
              {voiceEnabled ? (
                <>
                  <Volume2 className="h-3 w-3" /> Voice On
                </>
              ) : (
                <>
                  <VolumeX className="h-3 w-3" /> Voice Guide
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Chapter Scrubbers & Voice Narration Bar */}
      <div className="seyal-card p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#A84E32]">
              {activeChapter?.badge}
            </span>
            <p className="truncate text-xs font-bold text-[#2E2E2E]">
              {activeChapter?.title}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {variant === "guide" && (
              <>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="editorial-btn-primary inline-flex items-center gap-1 rounded-sm px-3 py-1.5 text-[11px] font-bold"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3 w-3" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 fill-current" /> Play Guide
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1 rounded-sm border border-[#2E2E2E] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#2E2E2E] hover:bg-[#EADCC8]"
                >
                  <RotateCcw className="h-3 w-3" /> Replay
                </button>
                <button
                  type="button"
                  onClick={() => setVoiceEnabled((prev) => !prev)}
                  className={`inline-flex items-center gap-1 rounded-sm border border-[#2E2E2E] px-2.5 py-1.5 text-[11px] font-bold transition ${
                    voiceEnabled
                      ? "bg-[#A7B89F] text-[#2E2E2E]"
                      : "bg-white text-[#2E2E2E] hover:bg-[#EADCC8]"
                  }`}
                >
                  {voiceEnabled ? (
                    <>
                      <Volume2 className="h-3 w-3" /> Narration On
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-3 w-3" /> Enable Voice
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        <p className="mt-1.5 text-[11px] leading-relaxed text-[#2E2E2E]/75">
          {activeChapter?.narration}
        </p>

        <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {chapters.map((ch, idx) => {
            const active = idx === activeChapterIdx;
            return (
              <button
                key={ch.badge}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`rounded-sm border px-2 py-1.5 text-left text-[11px] transition ${
                  active
                    ? "border-[#2E2E2E] bg-[#EADCC8] font-bold text-[#2E2E2E]"
                    : "border-[#2E2E2E]/30 bg-white text-[#2E2E2E]/75 hover:border-[#2E2E2E]"
                }`}
              >
                <span className="font-mono-num block text-[10px] text-[#A84E32]">
                  0:{String(ch.timeSec).padStart(2, "0")}
                </span>
                <span className="block truncate">{ch.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
