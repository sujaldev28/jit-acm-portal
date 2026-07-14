export interface StatMetric {
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export const STATS_DATA: StatMetric[] = [
  { label: "Active Members", value: 650, suffix: "+", description: "Enthusiastic student coders & researchers" },
  { label: "Faculty Mentors", value: 12, suffix: "", description: "Dedicated computer science professors" },
  { label: "Events Conducted", value: 45, suffix: "+", description: "Bootcamps, hackathons & code leagues" },
  { label: "Technical Workshops", value: 28, suffix: "+", description: "Hands-on engineering masterclasses" },
  { label: "Hackathon Wins", value: 18, suffix: "+", description: "National & regional podium finishes" },
  { label: "Research Papers", value: 15, suffix: "+", description: "Published in IEEE & ACM Digital Library" },
  { label: "Open Source Projects", value: 24, suffix: "+", description: "Repositories maintained by student leads" },
  { label: "Industry Collaborations", value: 10, suffix: "+", description: "Top tech sponsors & global partners" }
];
