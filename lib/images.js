/* Real project assets (public/website-assets). */
const a = (file) => `/website-assets/${file}`;

export const IMG = {
  // Brand
  logoMark: a("logo-mark.webp"),

  // Hero
  // Re-encoded from the original 1.6MB PNG to an 83KB WebP. This is the
  // LCP image on the home page, so its weight is the single largest
  // factor in the site's Largest Contentful Paint score.
  hero: a("hero-bg.webp"),
  heroDoctor: a("doctor_with_folded_arms.png"),
  stethoscope: a("item_01.png"),

  // About
  aboutTall: a("About-1.jpg"),
  aboutTop: a("About-2.jpg"),
  aboutBottom: a("About-3.jpg"),
  silhouette: a("Image-2.png"),

  // Services
  svc1: a("Service-5.jpg"), // Antenatal & Pregnancy Care
  svc2: a("Service-6.jpg"), // Pregnancy Scans & Ultrasound
  svc3: a("serv4.jpg"), // Doppler & Diagnostic Studies
  svc4: a("Service-7-300x200.jpg"), // Gynaecological & Infertility Care
  hexBg: a("bg3.png"),

  // Why choose us
  whyDoctor: a("doctor_with_finger_up.png"),
  whyBaby: a("Bg-6.png"),
  cloverMask: a("mask3.png"),
  shapeDeco: a("Shape.png"),

  // Process
  embryoBg: a("Bg-8.jpg"),
  processBanner: a("Process_banner.jpg"),
  processCard1: a("process_card_1.webp"),
  processCard2: a("process_card_2.jpg"),
  processCard3: a("process_card_3.webp"),
  processCard4: a("process_card_4.webp"),
  processCard5: a("process_card_5.jpg"),
  processCard6: a("process_card_6.webp"),
  processCard7: a("process_card_7.webp"),
  processCard8: a("process_card_8.webp"),
  processCard9: a("process_card_9.jpg"),

  // Contact
  contactBanner: a("location_banner.jpg"),

  // FAQ
  faqCouple: a("About-3.jpg"),

  // Team
  doc: a("doctor_with_finger_up.png"),
  team1: a("doctor_with_folded_arms.png"), // Dr. Jyoti Gupta — Obstetrician & Gynaecologist
  doctorFolded: a("doctor_with_folded_arms.png"),
  team2: a("team/Care-Coordinator.png"), // Care Coordinator
  team3: a("team/sonography-support.png"), // Sonography Support (dark card)
  team4: a("team/nursing-staff.png"), // Nursing Staff
  crossDeco: a("Graph-3.png"),

  // CTA / Footer
  ctaBaby: a("Bg-6.png"),
  ctaStripe: a("Image.png"),
  footerBg: a("Bg-8.jpg"),
};
