export const siteConfig = {
  name: "TeddyPups U.A.E.",
  tagline: "Premium teacup puppies in Dubai",
  description: "Teddy bear and teacup puppies in Dubai. Meet local puppies in our Downtown Dubai showroom or bring home a rare breed imported from trusted breeders.",
  phone: "+971 54 167 6733",
  phoneRaw: "971541676733",
  email: "teddypupsadmin@gmail.com",
  location: "Downtown Dubai, United Arab Emirates",
  showroomAddress: "Downtown Dubai, UAE",
  instagram: "https://instagram.com/teddypupsuae",
  whatsappBaseUrl: "https://wa.me/971541676733",
  defaultWhatsAppMessage: "Hi TeddyPups! I'd love to know more about your puppies.",
  getWhatsAppLink(customMessage) {
    const text = customMessage || this.defaultWhatsAppMessage;
    return `https://wa.me/971541676733?text=${encodeURIComponent(text)}`;
  },
  getPuppyWhatsAppLink(puppyName, breed, slug) {
    const text = `Hi TeddyPups! I'm interested in ${puppyName}, the ${breed}: https://puppy.instabizweb.com/puppies/${slug}`;
    return `https://wa.me/971541676733?text=${encodeURIComponent(text)}`;
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Puppies", href: "/puppies" },
    { label: "Happy families", href: "/happy-families" },
    { label: "How it works", href: "/how-it-works" },
    { label: "FAQ", href: "/faq" },
    { label: "Visit & contact", href: "/contact" },
  ],
  footerExplore: [
    { label: "Available puppies", href: "/puppies" },
    { label: "Gone home", href: "/gone-home" },
    { label: "Happy families", href: "/happy-families" },
    { label: "How it works", href: "/how-it-works" },
    { label: "Frequently asked questions", href: "/faq" },
    { label: "Visit the showroom", href: "/contact" },
  ]
};
