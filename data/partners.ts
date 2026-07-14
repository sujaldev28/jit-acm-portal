export interface PartnerLogo {
  name: string;
  category: string;
  logoSvgUrl: string;
}

export const PARTNERS_DATA: PartnerLogo[] = [
  { name: "ACM Global", category: "Parent Body", logoSvgUrl: "ACM" },
  { name: "Microsoft", category: "Tech Partner", logoSvgUrl: "Microsoft" },
  { name: "Google Cloud", category: "Cloud Partner", logoSvgUrl: "Google" },
  { name: "GitHub", category: "Open Source Partner", logoSvgUrl: "GitHub" },
  { name: "JetBrains", category: "Developer Tools", logoSvgUrl: "JetBrains" },
  { name: "AWS", category: "Cloud Partner", logoSvgUrl: "AWS" },
  { name: "NVIDIA", category: "AI Hardware Partner", logoSvgUrl: "NVIDIA" },
  { name: "Intel", category: "Compute Partner", logoSvgUrl: "Intel" },
  { name: "Cisco", category: "Network Partner", logoSvgUrl: "Cisco" },
  { name: "Oracle", category: "Enterprise DB", logoSvgUrl: "Oracle" }
];
