"use client";
import { VideoState } from "@/types";
import { useCallback, useState } from "react";

export const useVideoState = (initialSrc: string) => {
    const [state, setState] = useState<VideoState>({
        isPlaying: false,
        currentTime: 0,
        duration: 0,
        volume: 1,
        isMuted: false,
        isFullscreen: false,
        showControls: true,
        isLoading: true,
        hasError: false,
    });

    const updateState = useCallback((updates: Partial<VideoState>) => {
        setState(prev => ({ ...prev, ...updates }));
    }, []);

    return { state, updateState };
};