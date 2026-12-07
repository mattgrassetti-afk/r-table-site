import { Suspense } from "react";
import type { Metadata } from "next";
import { StudioApp } from "@/components/studio/StudioApp";

export const metadata: Metadata = {
  title: "Studio Editoriale",
  description: "Area riservata di gestione contenuti R-Table.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function StudioPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <Suspense
        fallback={
          <div className="py-24 text-center text-sm text-text-mist">
            Caricamento Studio...
          </div>
        }
      >
        <StudioApp />
      </Suspense>
    </div>
  );
}
