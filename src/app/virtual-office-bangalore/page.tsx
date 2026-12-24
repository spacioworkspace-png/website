import { AdLanding } from "@/components/AdLanding";
import { getPlan, priceLabel } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export default function VirtualOfficeBangalorePage() {
  const plan = getPlan("virtual-office");

  return (
    <AdLanding
      title="Virtual office in Basavanagudi, Bangalore"
      lead="A real workplace on N.A.T. Road that you can visit first, with your mail handled."
      price={plan ? priceLabel(plan) : ""}
      image="/images/building-exterior-sree-devi-complex.jpg"
      imageAlt="Sree Devi Complex on N.A.T. Road, Basavanagudi"
      points={["Business address: Basavanagudi, Bengaluru 560004", "Your post received at the centre", "Help with the paperwork for GST and company registration", "The document list before you pay"]}
      note="GST and company registration are approved by the authorities, so no provider can guarantee the result."
      button="Get the document list"
      need="Virtual office"
      hint="For example: private limited company, GST registration"
      quoteId="people"
      location="virtual-office-bangalore"
      whatsappMessage={WA.virtualOffice}
    />
  );
}
