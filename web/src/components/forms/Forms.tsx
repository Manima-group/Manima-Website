"use client";
// Named client wrappers so server pages can render forms without passing functions across the boundary.
import { LeadForm } from "./LeadForm";
import { consultationSections, demoSections, digitalTwinSections, requirementSections, trainingSections } from "./configs";

export function RequirementForm({ service, formType = "requirements", submitLabel = "Submit Requirements" }: { service?: string; formType?: string; submitLabel?: string }) {
  return <LeadForm formType={formType} sections={requirementSections} submitLabel={submitLabel} initial={{ service_interest: service || "" }} prefillFromQuery={{ service: "service_interest" }} />;
}
export function DigitalTwinForm() {
  return <LeadForm formType="digital_twin" sections={digitalTwinSections} submitLabel="Discuss Your Digital Twin Project" initial={{ service_interest: "Digital Twin Technology" }} />;
}
export function ConsultationForm({ service }: { service?: string }) {
  return <LeadForm formType="consultation" sections={consultationSections} submitLabel="Request Consultation" initial={{ service_interest: service || "" }} />;
}
export function DemoForm({ product }: { product?: string }) {
  return <LeadForm formType="demo" sections={demoSections} submitLabel="Request a Demo" initial={{ product_interest: product || "" }} prefillFromQuery={{ product: "product_interest" }} />;
}
export function TrainingForm({ type }: { type?: "Corporate" | "College" | "Workshop" }) {
  return <LeadForm formType="training" sections={trainingSections} submitLabel="Send Training Enquiry" initial={{ training_type: type || "" }} />;
}
