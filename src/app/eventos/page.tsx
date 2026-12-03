import { Suspense } from "react";
import { EventsList } from "@/components/events-list";
export default function Eventos() {
  return (
    <Suspense
      fallback={
        <p className="container section" role="status">
          Preparando agenda demonstrativa…
        </p>
      }
    >
      <EventsList />
    </Suspense>
  );
}
