"use client";
import dynamic from "next/dynamic";

/** Separa o código da galeria: o navegador só o recebe quando houver fotografias. */
export const LazyJourneyGallery = dynamic(() =>
  import("./journey-gallery").then((module) => module.JourneyGallery),
);