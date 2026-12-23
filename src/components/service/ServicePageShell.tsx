import Image from "next/image";
import { ClosingInvitation } from "@/components/ClosingInvitation";
import { PlanSeo } from "@/components/PlanSeo";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { RelatedPlans } from "@/components/RelatedPlans";
import { HeroContactRow } from "@/components/ContactCtas";
import { PlanOptions } from "@/components/service/PlanOptions";
import { CentreDetails } from "@/components/service/CentreDetails";
import { getPlan, priceLabel } from "@/lib/site";

export type ServiceFeature = { title: string; description: string };
export type ServiceAudience = { title: string; description: string };

type ServicePageShellProps = {
  planId: string;
  title: string;
  /** Short brand line shown under the H1 */
  tagline?: string;
  lead: string;
  heroImage: string;
  heroImageAlt: string;
  trackingLocation: string;
  whatsappMessage: string;
  features: ServiceFeature[];
  storyTitle: string;
  storyBody: string[];
  storyBullets: string[];
  storyImage: string;
  storyImageAlt: string;
  termsTitle: string;
  termsBody: string;
  audiences: ServiceAudience[];
  ctaTitle: string;
  ctaBody: string;
  related: { href: string; label: string }[];
  afterVideo?: React.ReactNode;
  /** Plans compared in the "Starting options" table — defaults to this plan */
  optionIds?: string[];
};

export function ServicePageShell({
  planId,
  title,
  tagline,
  lead,
  heroImage,
  heroImageAlt,
  trackingLocation,
  whatsappMessage,
  features,
  storyTitle,
  storyBody,
  storyBullets,
  storyImage,
  storyImageAlt,
  termsTitle,
  termsBody,
  audiences,
  ctaTitle,
  ctaBody,
  related,
  afterVideo,
  optionIds,
}: ServicePageShellProps) {
  const plan = getPlan(planId);

  return (
    <div className="bg-white">
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-6 sm:px-6 md:pb-24 lg:grid-cols-12 lg:gap-14 lg:pt-8">
        <div className="lg:col-span-6">
          <h1>{title}</h1>
          {tagline ? <p className="mt-5 text-xl font-medium">{tagline}</p> : null}
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-neutral-700">{lead}</p>
          {plan?.price ? <p className="mt-6 text-2xl font-medium text-primary">{priceLabel(plan)}</p> : null}
          <HeroContactRow className="mt-7" location={trackingLocation} whatsappMessage={whatsappMessage} />
        </div>
        <div className="relative order-first aspect-[4/3] lg:order-none lg:col-span-6 lg:aspect-[5/5.2]">
          <Image
            src={heroImage}
            alt={heroImageAlt}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="bg-lilac" aria-labelledby="features-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-16">
          <h2 id="features-heading" className="lg:col-span-4">
            What comes with it
          </h2>
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
            {features.map((feature) => (
              <div key={feature.title}>
                <dt className="text-lg font-semibold">{feature.title}</dt>
                <dd className="mt-2 leading-relaxed text-neutral-700">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <PlanOptions
        planIds={optionIds ?? [planId]}
        trackingLocation={trackingLocation}
        title={termsTitle}
        note={termsBody}
      />
      {afterVideo}

      <section className="border-t border-neutral-200" aria-labelledby="story-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-14">
          <div className="relative aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[30rem]">
            <Image
              src={storyImage}
              alt={storyImageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="lg:col-span-6 lg:self-center">
            <h2 id="story-heading">{storyTitle}</h2>
            <div className="mt-5 max-w-[60ch] space-y-4 leading-relaxed text-neutral-700">
              {storyBody.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
            <ul className="mt-5 list-disc space-y-1.5 pl-5 text-neutral-700 marker:text-primary">
              {storyBullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 className="mt-9 text-lg font-semibold">Members it suits best</h3>
            <dl className="mt-3 border-t border-neutral-300">
              {audiences.map((item) => (
                <div key={item.title} className="grid gap-1 border-b border-neutral-300 py-3.5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <dt className="font-medium">{item.title}</dt>
                  <dd className="text-neutral-700">{item.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <PlanVideoSection planId={planId} showAllTours />
      <CentreDetails trackingLocation={trackingLocation} />
      <PlanSeo planId={planId} />
      <RelatedPlans links={related} />
      <ClosingInvitation
        title={ctaTitle}
        body={ctaBody}
        whatsappMessage={whatsappMessage}
        location={`${trackingLocation}-cta`}
      />
    </div>
  );
}
