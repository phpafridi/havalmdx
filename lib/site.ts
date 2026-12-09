export const site = {
  /**
   * Master switch for every form (test drive, booking, contact, service, parts, newsletter).
   * false = all fields and buttons are disabled and visitors are asked to call instead.
   */
  formsEnabled: false,
  name: "GWM Mardan",
  domain: "havalmdx.com",
  url: "https://havalmdx.com",
  tagline: "Authorised GWM dealership — Sales, Service & Genuine Parts",
  phone: "(0937) 841451",
  phoneHref: "tel:+92937841451",
  email: "info@havalmdx.com",
  // TODO: replace with the full showroom address
  address: "GWM Mardan Showroom, Mardan, Khyber Pakhtunkhwa, Pakistan",
  mapQuery: "GWM Mardan",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 6:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61569124589305",
    instagram: "https://www.instagram.com/gwmmardan",
    tiktok: "https://www.tiktok.com/@gwmmardan",
    youtube: "https://www.youtube.com/@gwmmardan",
  },
};

export const nav = [
  { label: "Models", href: "/models" },
  { label: "Test Drive", href: "/test-drive" },
  { label: "After Sales", href: "/after-sales" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
