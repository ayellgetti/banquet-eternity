import { createFileRoute, redirect } from "@tanstack/react-router";

/** /custom opens the staff menu at /custom/index. */
export const Route = createFileRoute("/custom/")({
  beforeLoad: () => {
    throw redirect({ to: "/custom/index", replace: true });
  },
});
