"use client";

import dynamic from "next/dynamic";
import WhenVisible from "../shared/WhenVisible";

const Testimonials = dynamic(() => import("./Testimonials"), { ssr: false });
const Contact = dynamic(() => import("./Contact"), { ssr: false });
const Course = dynamic(() => import("./Course"), { ssr: false });
const Lession = dynamic(() => import("./Lession"), { ssr: false });

export default function ClientSections() {
  return (
    <>
      <WhenVisible minHeight={400}>
        <Course />
      </WhenVisible>
      <WhenVisible minHeight={400}>
        <Lession />
      </WhenVisible>
      <WhenVisible minHeight={400}>
        <Testimonials />
      </WhenVisible>
      <WhenVisible minHeight={400}>
        <Contact />
      </WhenVisible>
    </>
  );
}
