import {
  Waves, Dumbbell, Gamepad2, Baby, Lock, Trees, Wine, BookOpen,
  Flame, Bath, Users, Sparkles
} from "lucide-react";

export const PHONE_DISPLAY = "+91 81292 37761";
export const PHONE_TEL = "+918129237761";
export const WHATSAPP_NUMBER = "918129237761";
export const WHATSAPP_TEXT = encodeURIComponent("Hi, I am interested in ABAD LUXURIA.");

export const NAV_LINKS = [
  { label: "Amenities", href: "#amenities" },
  { label: "Pricing", href: "#pricing" },
  { label: "Floor Plans", href: "#plans" },
  { label: "Location", href: "#location" },
  { label: "Other Projects", href: "#other-projects" },
];

export const CONFIGURATIONS = [
  {
    type: "Type A",
    area: "1,767",
    price: "1.65",
    popular: false,
    plan: "3 BHK Apartment — Type A",
    image:
      "/typea.png",
  },
  {
    type: "Type B",
    area: "1,919",
    price: "1.80",
    popular: true,
    plan: "3 BHK Apartment — Type B",
    image:
      "/typeb.png",
  },
  {
    type: "Type C",
    area: "1,928",
    price: "1.81",
    popular: false,
    plan: "3 BHK Apartment — Type C",
    image:
      "/typec.png",
  },
];
export const AMENITIES = [
  { icon: Waves, label: "Swimming Pool" },
  { icon: Dumbbell, label: "Fitness Center" },
  { icon: Gamepad2, label: "Indoor Gaming House" },
  { icon: Baby, label: "Kids Play Area" },
  { icon: Lock, label: "24x7 Security" },
  { icon: Trees, label: "Zen Garden" },
  { icon: Wine, label: "Mocktail Lounge" },
  { icon: BookOpen, label: "Reading Corner" },
  { icon: Flame, label: "Steam & Sauna" },
  { icon: Bath, label: "Outdoor Jacuzzi" },
  { icon: Users, label: "Elders' Corner" },
  { icon: Sparkles, label: "Yoga & Meditation" },
];

export const LOCATION_TIME = [
  { label: "Multi-Speciality Hospitals", value: "2 mins away" },
  { label: "Top Schools & Colleges", value: "2 mins away" },
  { label: "Shopping Malls", value: "15 mins away" },
  { label: "International Airport", value: "30 mins away" },
  { label: "Railway Station", value: "20 mins away" },
  { label: "IT & Business Hubs", value: "10 mins away" },
];

export const GALLERY_STRIP = [
  "/2.jpg.jpeg",
  "/3.jpg.jpeg",
  "/4.jpg.jpeg",
  "/5.jpg.jpeg",
  "/6.jpg.jpeg",
];

export const OTHER_PROJECTS = [
  { name: "Inspiration", type: "4BHK", location: "Kaloor, Kochi", price: "4.27 CR onwards", image: "/inspiration.png" },
  { name: "Infra Pinnacle", type: "3BHK", location: "Thiruvalla", price: "1.25 CR onwards", image: "/infra.png" },
  { name: "Woods Park", type: "2BHK & 3BHK", location: "Nettoor, Kochi", price: "1.31 CR onwards", image: "/woodspark.png" },
  { name: "Signature", type: "4BHK", location: "Kundannoor, Kochi", price: "3.96 CR onwards", image: "/signature.png" },
  { name: "Sunrise Park", type: "3BHK & 4BHK", location: "Nettoor, Kochi", price: "1.65 CR onwards", image: "/sunrisepark.png" },
  { name: "Magnificient", type: "4BHK", location: "Kaloor, Kochi", price: "3.75 CR onwards", image: "/magnificient.png" },
  { name: "Lake View Heights", type: "2BHK, 3BHK & 4BHK", location: "Nettoor, Kochi", price: "1.29 CR onwards", image: "/lakeview.png" },
];
