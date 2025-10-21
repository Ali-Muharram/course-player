import { VideoControls } from "@/types";
import { useEffect } from "react";

export const useKeyboardShortcuts = (controls: VideoControls) => {
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            // Only handle shortcuts when video player is focused or no other element is focused
            if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
                return;
            }

            switch (e.code) {
                case "Space":
                    e.preventDefault();
                    controls.togglePlay();
                    break;
                case "KeyF":
                    e.preventDefault();
                    controls.toggleFullscreen();
                    break;
                case "KeyM":
                    e.preventDefault();
                    controls.toggleMute();
                    break;
            }
        };

        document.addEventListener("keydown", handleKeyPress);
        return () => document.removeEventListener("keydown", handleKeyPress);
    }, [controls]);
};