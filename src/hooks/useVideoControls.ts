import { VideoControls, VideoState } from "@/types";
import { useCallback, useEffect, useRef } from "react";

const clamp = (value: number, min: number, max: number): number => {
    return Math.min(Math.max(value, min), max);
};

export const useVideoControls = (
    videoRef: React.RefObject<HTMLVideoElement | null>,
    containerRef: React.RefObject<HTMLDivElement | null>,
    curriculumRef: React.RefObject<HTMLDivElement | null>,
    state: VideoState,
    updateState: (updates: Partial<VideoState>) => void
): VideoControls => {
    const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const togglePlay = useCallback(() => {
        const video = videoRef.current;
        if (!video) return;

        try {
            if (state.isPlaying) {
                video.pause();
            } else {
                video.play().catch(error => {
                    console.error("Error playing video:", error);
                    updateState({ hasError: true, errorMessage: "Failed to play video" });
                });
            }
            updateState({ isPlaying: !state.isPlaying });
        } catch (error) {
            console.error("Video play/pause error:", error);
            updateState({ hasError: true, errorMessage: "Video control error" });
        }
    }, [videoRef, state.isPlaying, updateState]);

    const toggleMute = useCallback(() => {
        const video = videoRef.current;
        if (!video) return;

        const newMuted = !state.isMuted;
        video.volume = newMuted ? 0 : state.volume;
        updateState({ isMuted: newMuted });
    }, [videoRef, state.isMuted, state.volume, updateState]);

    const toggleFullscreen = useCallback(async () => {
        if (!containerRef.current) return;

        try {
            if (!state.isFullscreen) {
                if (containerRef.current.requestFullscreen) {
                    await containerRef.current.requestFullscreen();
                    updateState({ isFullscreen: true });
                }
            } else {
                if (document.fullscreenElement) {
                    await document.exitFullscreen();
                    updateState({ isFullscreen: false });
                }
            }
        } catch (error) {
            console.error("Fullscreen error:", error);
            updateState({ hasError: true, errorMessage: "Fullscreen not supported" });
        }
    }, [containerRef, state.isFullscreen, updateState]);

    const toggleWideScreen = useCallback(() => {
        const container = containerRef.current;
        const curriculum = curriculumRef.current;

        if (!container || !curriculum) return;

        const containerClasses = "lg:w-full lg:col-span-6".split(" ");
        const curriculumClasses = "lg:row-span-2 lg:order-1".split(" ");

        containerClasses.forEach(cls => {
            container.classList.toggle(cls);
        });

        curriculumClasses.forEach(cls => {
            curriculum.classList.toggle(cls);
        });
    }, [containerRef, curriculumRef]);

    const handleProgressChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const newTime = clamp(parseFloat(e.target.value) || 0, 0, state.duration);
        const video = videoRef.current;

        if (video) {
            video.currentTime = newTime;
            updateState({ currentTime: newTime });
        }
    }, [videoRef, state.duration, updateState]);

    const handleVolumeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = clamp(parseFloat(e.target.value) || 0, 0, 1);
        const video = videoRef.current;

        if (video) {
            video.volume = newVolume;
            updateState({
                volume: newVolume,
                isMuted: newVolume === 0
            });
        }
    }, [videoRef, updateState]);

    const handleMouseMove = useCallback(() => {
        updateState({ showControls: true });

        if (controlsTimeoutRef.current) {
            clearTimeout(controlsTimeoutRef.current);
        }

        if (state.isPlaying) {
            controlsTimeoutRef.current = setTimeout(() => {
                updateState({ showControls: false });
            }, 3000);
        }
    }, [state.isPlaying, updateState]);

    const handleMouseLeave = useCallback(() => {
        if (state.isPlaying) {
            updateState({ showControls: false });
        }
    }, [state.isPlaying, updateState]);

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (controlsTimeoutRef.current) {
                clearTimeout(controlsTimeoutRef.current);
            }
        };
    }, []);

    return {
        togglePlay,
        toggleMute,
        toggleFullscreen,
        toggleWideScreen,
        handleProgressChange,
        handleVolumeChange,
        handleMouseMove,
        handleMouseLeave,
    };
};