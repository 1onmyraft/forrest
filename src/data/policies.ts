// HMD's policy pages, word for word from their "New Policy Pages" document (December 25, 2026).
// The text lives in src/data/policies/*.md. Shopify shows its own copy at checkout, so paste changes in both places.
export const policies = [
  { slug: "terms-of-service", path: "/policies/terms-of-service", label: "Terms of Service" },
  { slug: "privacy-policy", path: "/policies/privacy-policy", label: "Privacy Policy" },
  { slug: "refund-policy", path: "/policies/refund-policy", label: "Return & Refund Policy" },
  { slug: "shipping-policy", path: "/policies/shipping-policy", label: "Shipping Policy" },
  { slug: "warranty", path: "/pages/warranty", label: "Limited Lifetime Weld Warranty" },
  { slug: "data-sharing-opt-out", path: "/pages/data-sharing-opt-out", label: "Your Privacy Choices" },
  { slug: "contact-information", path: "/policies/contact-information", label: "Contact Information" },
] as const;

export type PolicySlug = (typeof policies)[number]["slug"];

export const policyPath = (slug: PolicySlug) => policies.find((p) => p.slug === slug)!.path;
