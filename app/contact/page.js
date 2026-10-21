import { siteConfig } from '@/data/site-config';
import ContactLetterForm from '@/components/ContactLetterForm';

export const metadata = {
  title: 'Visit & Contact',
  description:
    'Visit TeddyPups in Downtown Dubai or send us a message. Call +971 54 167 6733, chat on WhatsApp, or email teddypupsadmin@gmail.com.',
};

export default function ContactPage() {
  return (
    <div data-page="contact" className="tp-page min-h-screen">
      <section aria-labelledby="contact-title" className="py-12 md:py-16">
        <div className="gutter mx-auto max-w-[110rem]">
          {/* Header */}
          <div className="max-w-3xl border-b border-cocoa/15 pb-8">
            <p className="font-scrawl text-lg text-toffee-ink">say hello</p>
            <h1 id="contact-title" className="font-plush text-giant mt-1 text-cocoa">
              Get in touch with us
            </h1>
            <p className="mt-4 text-base text-cocoa/80 leading-relaxed">
              Have questions about our puppies or adoption process? Fill out Teddy's letterform below or reach out directly.
              Whether ready to adopt today or just seeking information, we'd love to hear from you!
            </p>
          </div>

          {/* Main Layout: Letterform + Showroom Info */}
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Letterform */}
            <div className="lg:col-span-7">
              <div className="rounded-[2.5rem] border-[3px] border-cocoa bg-[#fff9ea] p-6 shadow-sm sm:p-10">
                <ContactLetterForm />
              </div>
            </div>

            {/* Right Column: Showroom & Direct Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              {/* Showroom Card */}
              <div className="rounded-[2.5rem] border-[3px] border-cocoa bg-milk p-6 shadow-sm sm:p-8">
                <span className="font-scrawl text-sm text-toffee">downtown showroom</span>
                <h2 className="font-plush mt-1 text-2xl text-cocoa">Visit us in Downtown Dubai</h2>
                <p className="mt-3 text-sm text-cocoa/80 leading-relaxed">
                  We welcome families for private, stress-free showroom visits by appointment. Spend time cuddling our puppies
                  in a warm, hygienic, and playful environment.
                </p>

                <div className="mt-6 space-y-4 border-t border-cocoa/15 pt-6 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-honey/40 text-cocoa">
                      📍
                    </span>
                    <div>
                      <p className="font-bold text-cocoa">{siteConfig.location}</p>
                      <p className="text-xs text-cocoa/70">Downtown Dubai, United Arab Emirates</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-honey/40 text-cocoa">
                      📞
                    </span>
                    <div>
                      <p className="font-bold text-cocoa">{siteConfig.phone}</p>
                      <p className="text-xs text-cocoa/70">Daily 10:00 AM – 10:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-honey/40 text-cocoa">
                      ✉️
                    </span>
                    <div>
                      <p className="font-bold text-cocoa">{siteConfig.email}</p>
                      <p className="text-xs text-cocoa/70">Official enquiries</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={siteConfig.getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp w-full text-center py-3.5"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Adoption Assistance Note */}
              <div className="rounded-[2rem] border-2 border-cocoa/20 bg-honey/20 p-6 text-sm text-cocoa/85">
                <p className="font-scrawl text-base text-toffee-deep font-bold">✨ Visiting note</p>
                <p className="mt-1 leading-relaxed">
                  To ensure a calm and serene atmosphere for our teacup puppies, showroom visits are arranged by appointment.
                  Please send us a quick WhatsApp message to reserve your preferred time slot!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
