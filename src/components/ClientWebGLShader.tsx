"use client";

import dynamic from "next/dynamic";

const WebGLShader = dynamic(
  () => import("@/components/ui/WebGLShader").then((mod) => mod.WebGLShader),
  {
    ssr: false,
  }
);

export default function ClientWebGLShader() {
  return <WebGLShader />;
}
