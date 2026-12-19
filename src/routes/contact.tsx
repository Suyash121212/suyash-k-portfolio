import { createFileRoute, redirect } from "@tanstack/react-router";

// The contact details now live at the bottom of the home page; old links to /contact land there.
export const Route = createFileRoute("/contact")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "contact", statusCode: 301 });
  },
});
