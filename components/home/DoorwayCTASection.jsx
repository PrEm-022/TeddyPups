'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PupBuddy from '@/components/PupBuddy';
import { siteConfig } from '@/data/site-config';

export default function DoorwayCTASection() {
  const [visited, setVisited] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisited(true);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-pup-scene="true"
      data-tone="dark"
      data-visited={visited ? "true" : "false"}
      className="tp-scene tp-home"
      style={{"--sky-top":"#2f1a10","--sky-bottom":"#24130b"}}
      aria-labelledby="cta-title"
    >
      <div className="tp-home__copy gutter">
        <h2 id="cta-title" className="font-plush text-huge">Ready to meet your new best friend?</h2>
        <p className="tp-home__lede">
          Bring home a healthy, happy teacup or designer puppy with expert guidance every step of the way. We help you find the right match and ensure a smooth, safe delivery across the UAE.
        </p>
      </div>
      <div className="tp-house">
        <span aria-hidden="true" className="tp-house__plant tp-house__plant--left"></span>
        <span aria-hidden="true" className="tp-house__lamp"></span>
        <div className="tp-house__doorway">
          <span className="tp-house__inside">
            <Image
              alt="Max, waiting inside"
              src="/media/Z0ToauDx7Eve/5fffe4d022/b942a5_4b8cfb8204d24eadaf524332aba1dc15-mv2.webp"
              fill
              loading="lazy"
              sizes="16rem"
              style={{
                objectFit: "cover",
                objectPosition: "53.8% 44.3%",
                backgroundColor: "#785838"
              }}
            />
          </span>
          <span
            aria-hidden="true"
            className="tp-house__door"
            style={{
              transition: "transform 1.2s cubic-bezier(0.3, 1.3, 0.3, 1)"
            }}
          >
            <span className="tp-house__peep"></span>
            <span className="tp-house__knob"></span>
          </span>
        </div>
        <span aria-hidden="true" className="tp-house__plant tp-house__plant--right"></span>
        <span aria-hidden="true" className="tp-house__mat font-scrawl">welcome home</span>
        <div data-pup-stop="true" data-pose="bow" data-facing="right" className="pup-stop tp-house__teddy">
          <PupBuddy pose="bow" facing="right" asStop={true} />
        </div>
      </div>
      <div className="tp-home__actions gutter">
        <a href={siteConfig.getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
          Enquire on WhatsApp
        </a>
        <Link className="btn btn-ghost tp-home__ghost" href="/contact">
          Visit &amp; contact
        </Link>
      </div>
    </section>
  );
}
