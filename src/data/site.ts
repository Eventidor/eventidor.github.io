export const site = {
  name: "Farhan Khatri",
  email: "farhanxew@gmail.com", 
  formEndpoint: "https://formspree.io/f/mvgqaenl", 
  github: "https://github.com/Eventidor",
  linkedin: "https://linkedin.com/in/farhan-khatri-898a03311",
};

export type Project = {
  name: string; about: string; stack: string; status: string;
  url?: string; featured?: boolean;
};

export const projects: Project[] = [
  { name: "Launchd for Linux", status: "Built", featured: true, stack: "Linux system calls, process supervision, signals",
    about: "A from-scratch service and process manager inspired by Apple’s launchd, with config-driven services and automatic recovery." },
  { name: "XNU-style kernel", status: "In development", featured: true, stack: "Kernel and OS programming",
    about: "Writing a kernel from scratch in XNU’s source layout. The first goal is booting the way XNU does, with Darwin system calls later." },
  { name: "Company Brain", status: "Prototype", featured: true, stack: "React, Expo React Native",
    about: "Turns Slack, email and PDFs into knowledge cards that AI agents can act on." },
  { name: "Veylo", status: "WWDC 2025 submission", stack: "SwiftUI, MapKit, Core Location, Core Data",
    about: "A private, offline, location-based reflection app for iOS, submitted to the Swift Student Challenge." },
  { name: "Ship battle", status: "In development", stack: "Three.js, JavaScript",
    about: "A browser game with water simulation, wave-based battles and a ship store." },
];

export const experience = [
  { role: "Full stack developer intern", org: "Sangee Sports Private Limited", when: "Jul 2025 to Dec 2025" },
  { role: "Next.js developer intern", org: "dest.co.in", when: "Jul 2024 to Feb 2025" },
];

export const education = [
  { role: "B.Tech in Cybersecurity", org: "Sigma University", when: "Second year" },
  { role: "Diploma in Computer Engineering", org: "Parul Polytechnic Institute", when: "Aug 2023 to Apr 2026" },
];
