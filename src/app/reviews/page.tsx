import { EnquirySection } from "@/components/EnquirySection";
import { GoogleReviews } from "@/components/GoogleReviews";
import { MemberTestimonialsSection } from "@/components/MemberTestimonialsSection";
import { WA } from "@/lib/whatsapp-messages";

export default function ReviewsPage() {
  return (
    <div className="bg-white">
      <GoogleReviews />
      <MemberTestimonialsSection pagePath="/reviews" />
      <EnquirySection
        heading="Come and judge for yourself"
        text="A private tour is free and takes 15 to 20 minutes. Tell us what you need and when suits you."
        button="Send my enquiry"
        trackingLocation="reviews"
        whatsappMessage={WA.tour}
      />
    </div>
  );
}
