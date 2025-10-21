
/* -------------------------------------------------------------------------- */
/*                                  comments                                  */
/* -------------------------------------------------------------------------- */
export type StudentComment = {
    id: number;
    avatar: string;
    studentsName: string;
    date: string;
    comment: string;
};

/* -------------------------------------------------------------------------- */
/*                                    ثءشة                                    */
/* -------------------------------------------------------------------------- */

export type qu = {
    id: number;
    question: string;
    options: string[];
};
export type exam = {
    id: number;
    name: string;
    qu: qu[];
};
/* -------------------------------------------------------------------------- */
/*                                  Curriculm                                 */
/* -------------------------------------------------------------------------- */

export type Lesson = {
    name: string;
    locked: boolean;
    pdf?: string;
    exam?: number;
    questions?: string;
    minutes?: string;
}


export type CourseWeek = {
    id: number;
    title: string;
    week: string;
    lessons: Lesson[];
}

/* -------------------------------------------------------------------------- */
/*                                  Materials                                 */
/* -------------------------------------------------------------------------- */
export type Materials = {
    Duration: string;
    Lessons: string;
    Enrolled: string;
    Language: string;
};

export type Materials_items_type = {
    id: number;
    name: string;
    icon: React.ElementType;
    data_key: keyof Materials;
};


/* -------------------------------------------------------------------------- */
/*                                    video                                   */
/* -------------------------------------------------------------------------- */

export interface VideoPlayerProps {
    src: string;
    curriculumRef: React.RefObject<HTMLDivElement | null>;
    className?: string;
    autoplay?: boolean;
    preload?: "none" | "metadata" | "auto";
}

export interface VideoState {
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    volume: number;
    isMuted: boolean;
    isFullscreen: boolean;
    showControls: boolean;
    isLoading: boolean;
    hasError: boolean;
    errorMessage?: string;
}

export interface VideoControls {
    togglePlay: () => void;
    toggleMute: () => void;
    toggleFullscreen: () => void;
    toggleWideScreen: () => void;
    handleProgressChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleVolumeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleMouseMove: () => void;
    handleMouseLeave: () => void;
}

