import { createFileRoute } from "@tanstack/react-router";
import { MapView } from "../components/map/MapView";
import { LibrarySidebar } from "../components/sidebar/LibrarySidebar";

export const Route = createFileRoute("/")({
  component: () => (
    <>
      <LibrarySidebar />
      <MapView />
    </>
  ),
});
