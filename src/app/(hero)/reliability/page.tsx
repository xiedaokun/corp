import React from "react";
import Hero from "@/components/hero";
import reliabilitySrc from "/public/reliability.jpg";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Reliability',
}

export default function Reliability() {
  return (
    <Hero
      imgUrl={reliabilitySrc}
      altTxt="Reliability Image"
      content="Reliability Cloud Hosting"
    />
  );
}
