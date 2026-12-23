import { FaqSection } from "./FaqSection";
import { JsonLd } from "./JsonLd";
import { serviceOfferJsonLd } from "@/lib/schema";
import { getPlan, priceFaq } from "@/lib/site";

export function PlanSeo({ planId }: { planId: string }) {
  const plan = getPlan(planId);
  if (!plan) return null;

  const cost = priceFaq(plan);

  return (
    <>
      <JsonLd data={serviceOfferJsonLd(planId)} />
      <FaqSection items={cost ? [cost, ...plan.faqs] : plan.faqs} title={`Questions about the ${plan.name.toLowerCase()}`} />
    </>
  );
}
