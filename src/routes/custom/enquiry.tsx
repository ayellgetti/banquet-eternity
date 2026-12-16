import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/banquet/app-shell";
import { EnquiryForm } from "@/components/banquet/enquiry-form";

export const Route = createFileRoute("/custom/enquiry")({
  head: () => ({
    meta: [
      { title: "Banquet Enquiry — Eternity Banquet" },
      { name: "description", content: "Send a banquet enquiry to Eternity Banquet." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: StaffEnquiry,
});

function StaffEnquiry() {
  return (
    <AppShell title="Enquiry">
      <EnquiryForm />
    </AppShell>
  );
}
