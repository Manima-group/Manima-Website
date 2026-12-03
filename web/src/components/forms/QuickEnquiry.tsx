"use client";
import { LeadForm } from "./LeadForm";
import { quickSections } from "./configs";

export function QuickEnquiry({ source, service }: { source: string; service?: string }) {
  return <LeadForm formType="quick" sections={quickSections} submitLabel="Send Enquiry" initial={{ service_interest: service || "", form_source: source }} />;
}
