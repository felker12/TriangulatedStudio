export const inquiryTypes = [
  { value: "new-website", label: "New Website" },
  { value: "redesign", label: "Website Redesign" },
  { value: "maintenance", label: "Website Maintenance" },
  { value: "hosting", label: "Website Hosting" },
  { value: "assessment", label: "Website Assessment" },
  { value: "review", label: "Free Website Review" },
  { value: "custom-software", label: "Custom Software Development" },
  { value: "general", label: "General Inquiry" },
  { value: "not-sure", label: "Not Sure Yet" },
] as const;

export type InquiryType = (typeof inquiryTypes)[number]["value"];
export const inquiryPackages = [
  "foundation",
  "business",
  "custom-website",
] as const;
export type InquiryPackage = (typeof inquiryPackages)[number];

const serviceAliases: Record<string, InquiryType> = {
  "new-website": "new-website",
  "web-development": "new-website",
  website: "new-website",
  redesign: "redesign",
  "website-redesign": "redesign",
  maintenance: "maintenance",
  support: "maintenance",
  "maintenance-hosting": "maintenance",
  hosting: "hosting",
  assessment: "assessment",
  "website-assessments": "assessment",
  optimization: "assessment",
  review: "review",
  "custom-software": "custom-software",
  "custom-development": "custom-software",
  software: "custom-software",
};

/** Query values are allowlisted and never interpolated into form content. */
export function parseInquiry(params: URLSearchParams): {
  type: InquiryType | "";
  package: InquiryPackage | "";
} {
  const packageParam = params.get("package") ?? "";
  const selectedPackage =
    inquiryPackages.find((value) => value === packageParam) ?? "";
  const typeParam = params.get("type") ?? "";
  const explicitType = inquiryTypes.find(
    ({ value }) => value === typeParam,
  )?.value;
  const serviceParam = params.get("service") ?? "";
  const service = Object.hasOwn(serviceAliases, serviceParam)
    ? serviceAliases[serviceParam]
    : undefined;
  return {
    type:
      explicitType ??
      (typeParam === "quote" ? "new-website" : undefined) ??
      service ??
      (selectedPackage
        ? "new-website"
        : packageParam === "custom-development"
          ? "custom-software"
          : ""),
    package: selectedPackage,
  };
}
