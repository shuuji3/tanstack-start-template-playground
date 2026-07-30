import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: () => (
    <div className="flex-1 flex items-center justify-center">
      <h1 className="text-2xl font-bold">About</h1>
    </div>
  ),
});
