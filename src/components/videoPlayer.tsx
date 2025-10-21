"use client";

import React, { useRef, useEffect, useCallback, useMemo } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize, ChevronsLeftRightEllipsis } from "lucide-react";
import { VideoPlayerProps } from "@/types";
import { useVideoState } from "@/hooks/useVideoState";
import { useVideoControls } from "@/hooks/useVideoControls";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";

const formatTime = (time: number): string => {
  if (!time || isNaN(time) || !isFinite(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};




// Main VideoPlayer component
export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  src,
  curriculumRef,
  className = "",
  autoplay = false,
  preload = "metadata",
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { state, updateState } = useVideoState(src);
  const controls = useVideoControls(videoRef, containerRef, curriculumRef, state, updateState);

  useKeyboardShortcuts(controls);

  // Video event handlers
  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      updateState({
        duration: video.duration,
        isLoading: false,
        hasError: false
      });
    }
  }, [updateState]);

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      updateState({ currentTime: video.currentTime });
    }
  }, [updateState]);

  const handleEnded = useCallback(() => {
    updateState({ isPlaying: false });
  }, [updateState]);

  const handleError = useCallback(() => {
    updateState({
      hasError: true,
      errorMessage: "Failed to load video",
      isLoading: false
    });
  }, [updateState]);

  const handleLoadStart = useCallback(() => {
    updateState({ isLoading: true, hasError: false });
  }, [updateState]);

  const handleCanPlay = useCallback(() => {
    updateState({ isLoading: false });
  }, [updateState]);

  // Update video source when src changes
  useEffect(() => {
    const video = videoRef.current;
    if (video && src) {
      video.load();
      updateState({ isLoading: true, hasError: false });
    }
  }, [src, updateState]);

  // Memoized progress bar style
  const progressBarStyle = useMemo(() => ({
    background: `linear-gradient(to right, white 0%, white ${state.duration ? (state.currentTime / state.duration) * 100 : 0
      }%, rgba(255,255,255,0.2) ${state.duration ? (state.currentTime / state.duration) * 100 : 0
      }%, rgba(255,255,255,0.2) 100%)`,
  }), [state.currentTime, state.duration]);

  // Error state
  if (state.hasError) {
    return (
      <div className="relative bg-black rounded-md flex items-center justify-center min-h-[300px]">
        <div className="text-white text-center">
          <p className="text-lg font-semibold mb-2">Video Error</p>
          <p className="text-sm text-gray-300">{state.errorMessage}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-white/20 rounded-md hover:bg-white/30 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative sticky top-0 z-10 -mx-2 lg:relative max-h-[550px] lg:col-span-4 h-full bg-black rounded-md group ${className}`}
      onMouseMove={controls.handleMouseMove}
      onMouseLeave={controls.handleMouseLeave}
      role="region"
      aria-label="Video Player"
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className="w-full h-full block object-contain"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onError={handleError}
        onLoadStart={handleLoadStart}
        onCanPlay={handleCanPlay}
        autoPlay={autoplay}
        preload={preload}
        playsInline
        aria-label="Course video content"
      >
        <source src={src} type="video/mp4" />
        <track kind="captions" srcLang="en" label="English captions" />
        Your browser does not support the video tag.
      </video>

      {/* Loading indicator */}
      {state.isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="text-white">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
            <p className="text-sm">Loading video...</p>
          </div>
        </div>
      )}

      {/* Controls Container */}
      <section
        className="absolute inset-0 w-full h-full flex flex-col items-center justify-center"
        aria-label="Video controls"
      >
        {/* Play/Pause Overlay Button */}
        <button
          onClick={controls.togglePlay}
          className="w-full h-full flex items-center justify-center group/play focus:outline-none focus:ring-2 focus:ring-white/50"
          aria-label={state.isPlaying ? "Pause video" : "Play video"}
        >
          <div className={`${state.showControls ? "opacity-100" : "opacity-0"
            } p-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 group-hover/play:bg-white/30 transition-all duration-200 group-hover/play:scale-110`}>
            {state.isPlaying ? (
              <Pause size={40} fill="white" className="text-white ml-1" />
            ) : (
              <Play size={40} fill="white" className="text-white ml-1" />
            )}
          </div>
        </button>

        {/* Controls Bar */}
        <div className={`w-full transition-opacity duration-300 ${state.showControls ? "opacity-100" : "opacity-0"
          }`}>
          {/* Progress Bar */}
          <div className="px-4">
            <input
              type="range"
              min="0"
              max={state.duration || 0}
              value={state.currentTime}
              onChange={controls.handleProgressChange}
              className="w-full h-1 bg-white/80 rounded-full appearance-none cursor-pointer accent-white hover:h-2 transition-all focus:outline-none focus:ring-2 focus:ring-white/50"
              style={progressBarStyle}
              aria-label="Video progress"
              aria-valuemin={0}
              aria-valuemax={state.duration}
              aria-valuenow={state.currentTime}
            />
          </div>

          {/* Controls Bar */}
          <div className="md:px-6 md:py-4 flex items-center justify-between gap-4">
            {/* Left Controls */}
            <div className="flex items-center gap-3">
              {/* Play/Pause Button */}
              <button
                onClick={controls.togglePlay}
                className="p-2 rounded-full hover:bg-white/20 transition-all duration-200 text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label={state.isPlaying ? "Pause" : "Play"}
              >
                {state.isPlaying ? (
                  <Pause size={24} fill="currentColor" />
                ) : (
                  <Play size={24} fill="currentColor" />
                )}
              </button>

              {/* Volume Control */}
              <div className="hidden lg:flex items-center gap-2 group/volume">
                <button
                  onClick={controls.toggleMute}
                  className="p-2 rounded-full hover:bg-white/20 transition-all duration-200 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  aria-label={state.isMuted ? "Unmute" : "Mute"}
                >
                  {state.isMuted ? (
                    <VolumeX size={20} />
                  ) : (
                    <Volume2 size={20} />
                  )}
                </button>

                {/* Volume Slider */}
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={state.isMuted ? 0 : state.volume}
                  onChange={controls.handleVolumeChange}
                  className="w-24 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  aria-label="Volume control"
                  aria-valuemin={0}
                  aria-valuemax={1}
                  aria-valuenow={state.isMuted ? 0 : state.volume}
                />
              </div>

              {/* Time Display */}
              <div className="text-white text-sm font-medium ml-2">
                <time dateTime={`PT${state.currentTime}S`}>
                  {formatTime(state.currentTime)}
                </time>
                <span className="text-white/50 mx-1">/</span>
                <time dateTime={`PT${state.duration}S`}>
                  {formatTime(state.duration)}
                </time>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex gap-2">
              <button
                onClick={controls.toggleWideScreen}
                className="p-2 rounded-full hidden lg:block hover:bg-white/20 transition-all duration-200 text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label="Toggle wide screen mode"
              >
                <ChevronsLeftRightEllipsis size={20} />
              </button>
              <button
                onClick={controls.toggleFullscreen}
                className="p-2 rounded-full hover:bg-white/20 transition-all duration-200 text-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label={state.isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              >
                <Maximize size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};