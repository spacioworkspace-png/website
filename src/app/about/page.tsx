"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, MessageCircle, CheckCircle2, MapPin } from "lucide-react";
import Link from "next/link";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { ContactCtaPair } from "@/components/ContactCtas";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* About Section with Tagline */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 overflow-hidden bg-gradient-to-br from-primary/5 via-white to-primary/5">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff6b35' fill-opacity='0.4'%3E%3Cpath d='M40 40c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm20 0c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <motion.div
          className="relative z-10"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6"
              initial={false}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }}
            >
              <span className="text-neutral-900">Spacio Workspace,</span>
              <br />
              <span className="text-gradient peacock-text">Basavanagudi</span>
            </motion.h1>
            <motion.p
              className="text-lg sm:text-xl text-neutral-700 max-w-3xl mx-auto leading-relaxed"
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              A boutique coworking centre at No. 7, Sree Devi Complex, N.A.T. Road, Gandhi Bazaar, Basavanagudi, Bengaluru 560004. Private cabins, dedicated desks, meeting rooms and a virtual office for people who want a proper place to work in South Bengaluru.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="card-premium rounded-2xl border-2 border-primary/20 p-8 bg-white">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">Our Story</h2>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  Spacio Workspace is an independently run coworking centre in Basavanagudi,
                  near Bull Temple, Lalbagh and Gandhi Bazaar. The space sits in Sree Devi Complex on N.A.T. Road
                  and is built for people who want a South Bengaluru office without a long lease in the CBD.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  We run one centre, and only one. When you call or WhatsApp +91 70227 80310, you speak to the people who look after the building you will work in.
                </p>
              </div>

              <div className="card-premium rounded-2xl border-2 border-primary/20 p-8 bg-gradient-to-br from-primary/5 to-white overflow-hidden">
                <div className="aspect-video w-full rounded-xl overflow-hidden mb-4 -mx-8 -mt-8 relative">
                  <Image 
                    src="/images/water-fountain-ganesha-green-wall.jpg" 
                    alt="Vastu-compliant water fountain with Ganesha idol and green plant wall at Spacio Workspace"
                    fill
                    className="object-cover"
                    loading="lazy"
                    quality={80}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">Planned with Vastu</h2>
                <p className="text-neutral-700 leading-relaxed">
                  The centre follows Vastu principles, with running water and greenery at its heart. Whatever you believe, it is a gentle thing to walk past on the way to your desk.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="card-premium rounded-2xl border-2 border-primary/20 p-8 bg-white">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">Our Mission</h2>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  To give people in South Bengaluru an office they look forward to: quiet enough to think, reliable enough to forget about, and good enough to bring a client to.
                </p>
                <ul className="space-y-3 mt-6">
                  {[
                    "Calm interiors for focus and client visits",
                    "Clear plans, with prices on the website",
                    "A workspace community of professionals and founders",
                    "24/7 access for members",
                    "One centre: Basavanagudi, South Bengaluru",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-neutral-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-premium rounded-2xl border-2 border-primary/20 p-8 bg-white">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4">Why Basavanagudi?</h2>
                <p className="text-neutral-700 leading-relaxed">
                  This is one of Bangalore’s oldest neighbourhoods. The flower sellers and coffee of Gandhi Bazaar are close by, clients find it easily, and for much of South Bengaluru it is close to home.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="text-center mt-12 flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <ContactCtaPair
              location="about-mission"
              whatsappMessage="Hello Spacio, I would like to schedule a private tour of your Basavanagudi workspace."
              whatsappLabel="WhatsApp to book a tour"
              callLabel="Call Us"
            />
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold text-neutral-900 mb-8 text-center">What the centre includes</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Basavanagudi location", desc: "N.A.T. Road, near Bull Temple and Lalbagh, South Bangalore." },
            { title: "1Gbps internet", desc: "Fibre connectivity for calls, code and file transfers." },
            { title: "24/7 member access", desc: "Secure entry for cabin and desk members." },
            { title: "Meeting rooms", desc: "4 to 12 seats with displays and video conferencing. Enquire for booking." },
            { title: "Private cabins", desc: "For one, three or six people. From ₹8,500 a month." },
            { title: "Dedicated desks", desc: "Assigned seat with a locker and 24/7 access. ₹4,000 a month." },
            { title: "Virtual office", desc: "GST and ROC address with mail handling. ₹15,000 a year." },
            { title: "Day pass", desc: "A seat for the day, 9 AM to 7 PM. ₹200." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-neutral-200 p-5">
              <h3 className="font-bold text-neutral-900 mb-2">{item.title}</h3>
              <p className="text-sm text-neutral-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <PlanVideoSection showAllTours />

      {/* Basavanagudi Heritage & Culture Section */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 overflow-hidden basavanagudi-heritage">
        <div className="absolute inset-0 basavanagudi-gradient" />
        <div className="absolute inset-0 peacock-pattern opacity-25" />
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <span className="badge-premium mb-4 inline-block pulse-glow-peacock">Namma Basavanagudi</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mt-4">
              In the Heart of <span className="text-gradient peacock-text heartbeat">Basavanagudi</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-neutral-700 max-w-3xl mx-auto leading-relaxed">
              Spacio is on N.A.T. Road, minutes from <strong>Bull Temple</strong>, <strong>Lalbagh</strong> and <strong>Gandhi Bazaar</strong>.
              It is a neighbourhood with character, and a practical one to run a business from.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
            {[
              { icon: MapPin, title: "Near Bull Temple", desc: "About five minutes away, and a landmark every cab driver knows." },
              { icon: MapPin, title: "Close to Lalbagh", desc: "About ten minutes away, for a walk after a long day at the desk." },
              { icon: MapPin, title: "Old Bangalore charm", desc: "Tree-lined streets, temples and family-run shops around Gandhi Bazaar." },
              { icon: MapPin, title: "Easy to reach", desc: "Metro, BMTC buses, autos and cabs connect you to the rest of the city." },
              { icon: MapPin, title: "Skip the CBD commute", desc: "A private cabin or dedicated desk closer to home for much of South Bengaluru." },
              { icon: MapPin, title: "Room to think", desc: "One of our members describes the atmosphere here as “very cool and calm”." },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="card-premium rounded-2xl border-2 border-primary/20 p-4 sm:p-6 bg-white peacock-shimmer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, borderColor: "oklch(0.72 0.17 58)", scale: 1.02 }}
              >
                <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary mb-3 sm:mb-4" />
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-2">{feature.title}</h3>
                <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center flex flex-col items-center gap-4">
            <ContactCtaPair
              location="about-heritage"
              whatsappMessage="I'd like to visit Spacio Workspace in Basavanagudi, near Bull Temple"
              whatsappLabel="WhatsApp to visit"
              callLabel="Call Us"
              className="justify-center"
            />
          </div>
        </motion.div>
      </section>
    </div>
  );
}

