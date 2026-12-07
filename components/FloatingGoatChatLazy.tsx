"use client";

import dynamic from "next/dynamic";

const FloatingGoatChat = dynamic(() => import("./FloatingGoatChat"), {
  ssr: false,
});

export default function FloatingGoatChatLazy() {
  return <FloatingGoatChat />;
}
