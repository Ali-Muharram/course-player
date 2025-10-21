"use client";
import Curriculm from "@/components/Curriculm";
import { NextBreadcrumb } from "@/components/NextBreadcrumb";
import { HeadingPrimary } from "@/components/ui/HeadingPrimary";
import { VideoPlayer } from "@/components/videoPlayer";
import data from "./data.json";
import React, { Suspense } from "react";
import Materials from "@/components/Materials";
import Comments from "@/components/Comments";
import Tools from "@/components/Tools";
const src = "https://www.w3schools.com/html/mov_bbb.mp4"

export default function Home() {
  const CurriculmRef = React.useRef<HTMLDivElement>(null);
  return (
    <section className="h-full  " >
      <div className="bg-header  w-sscreen ">
        <NextBreadcrumb />
        <HeadingPrimary className="my-8">Starting SEO as your Home</HeadingPrimary>

      </div>
      <div className="grid  grid-cols-1 lg:grid-cols-6 gap-8   ">
        <VideoPlayer src={src} curriculumRef={CurriculmRef} />
        <Suspense fallback={null}>
          <div ref={CurriculmRef} className="lg:col-span-2 hidden lg:block lg:row-span-3 h-fit ">
            <Curriculm data={data.topics} />
          </div>
        </Suspense>
        <div className="lg:col-span-4 grid gap-5  ">

          <Tools />

          <Materials />
          <Suspense fallback={null}>
            <div className="  lg:hidden  h-fit ">
              <Curriculm data={data.topics} />
            </div>
            <Comments />
          </Suspense>

        </div>

      </div>

    </section>
  );
}
