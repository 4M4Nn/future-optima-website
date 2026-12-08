export const courseFlatOffer = {
  label: "Flat ₹5,000 Off",
  detail: "Enrol this month — flat ₹5,000 off on courses below ₹75,000",
  badgeText: "₹5,000 Off",
};

export const diplomaOffer = {
  label: "₹10,000 Off",
  detail: "Enrol this month — ₹10,000 off on the Advanced Diploma",
  badgeText: "₹10,000 Off",
};

// FDE programmes launched December 2026 with their own published introductory
// fees (from the official FDE brochure) instead of the flat discount.
export const fdeOffers: Record<string, { label: string; detail: string; badgeText: string }> = {
  "fde-professional-forward-deployed-engineering": {
    label: "Introductory Fee ₹69,000",
    detail: "launch batch offer (current fee ₹75,000, regular ₹85,000)",
    badgeText: "Intro Fee ₹69,000",
  },
  "fde-advanced-forward-deployed-engineering": {
    label: "Introductory Fee ₹1,25,000",
    detail: "launch batch offer (current fee ₹1,30,000, regular ₹1,50,000)",
    badgeText: "Intro Fee ₹1,25,000",
  },
};

export function getCourseOffer(slug: string) {
  if (fdeOffers[slug]) return fdeOffers[slug];
  if (slug === "advanced-diploma-ai-systems-engineering") return diplomaOffer;
  return courseFlatOffer;
}
