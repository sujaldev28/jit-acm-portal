export interface GalleryMedia {
  id: string;
  title: string;
  category: 'Hackathons' | 'Workshops' | 'Keynotes' | 'Team Outings' | 'Exhibitions';
  imageUrl: string;
  aspectRatio: 'aspect-square' | 'aspect-video' | 'aspect-[4/5]' | 'aspect-[3/4]';
  caption: string;
  date: string;
}

export const GALLERY_DATA: GalleryMedia[] = [
  {
    id: "gal-1",
    title: "Hack-Matrix Midnight Coding Sprint",
    category: "Hackathons",
    imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "aspect-video",
    caption: "Teams collaborating past midnight during the 36-hour Hack-Matrix championship.",
    date: "2025"
  },
  {
    id: "gal-2",
    title: "Keynote Address by Industry Speaker",
    category: "Keynotes",
    imageUrl: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "aspect-[3/4]",
    caption: "Audience packed at JIT Central Auditorium for Quantum Computing Masterclass.",
    date: "2026"
  },
  {
    id: "gal-3",
    title: "Full-Stack Web Dev Bootcamp",
    category: "Workshops",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "aspect-square",
    caption: "Hands-on coding session guiding students through Next.js 15 routing.",
    date: "2026"
  },
  {
    id: "gal-4",
    title: "Core Executive Team Celebration",
    category: "Team Outings",
    imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "aspect-[4/5]",
    caption: "JIT ACM Student Chapter receiving Best Chapter Recognition trophy.",
    date: "2025"
  },
  {
    id: "gal-5",
    title: "CyberSec CTF Challenge Zone",
    category: "Hackathons",
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "aspect-video",
    caption: "Ethical hackers analyzing live exploit flags during CTF Conquest.",
    date: "2026"
  },
  {
    id: "gal-6",
    title: "Hardware & IoT Innovation Expo",
    category: "Exhibitions",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    aspectRatio: "aspect-square",
    caption: "Demonstrating ESP32 sensor networks and edge AI devices to faculty patrons.",
    date: "2025"
  }
];
