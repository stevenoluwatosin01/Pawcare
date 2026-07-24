import {
  GiStethoscope,
  GiSyringe,
  GiScalpel,
  GiDogBowl,
} from "react-icons/gi";
import { FaCut, FaHome, FaGraduationCap, FaTooth, FaAmbulance, FaFlask, FaPills, FaHeart } from "react-icons/fa";

export const services = [
  {
    id: "consultation",
    icon: GiStethoscope,
    title: "Veterinary Consultation",
    price: "$45",
    unit: "/ visit",
    image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?q=80&w=1200&auto=format&fit=crop",
    description:
      "Thorough nose-to-tail check-ups with a licensed veterinarian, covering behaviour, diet, and early warning signs.",
    details: [
      "Full physical examination",
      "Weight & nutrition review",
      "Personalised care plan",
      "Digital health record",
    ],
  },
  {
    id: "vaccination",
    icon: GiSyringe,
    title: "Pet Vaccination",
    price: "$35",
    unit: "/ dose",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=1200&auto=format&fit=crop",
    description:
      "Core and lifestyle vaccines scheduled to your pet's age and risk profile, with reminders so you never miss a booster.",
    details: ["Rabies & core vaccines", "Titer testing available", "Digital vaccination passport", "Free reminder alerts"],
  },
  {
    id: "surgery",
    icon: GiScalpel,
    title: "Surgery",
    price: "$180",
    unit: "starting",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=1200&auto=format&fit=crop",
    description:
      "From routine sterilisation to advanced soft-tissue procedures, performed in a sterile, monitored surgical suite.",
    details: ["Board-certified surgeons", "24-hour post-op monitoring", "Pain management protocol", "Digital anaesthesia tracking"],
  },
  {
    id: "grooming",
    icon: FaCut,
    title: "Grooming",
    price: "$40",
    unit: "/ session",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1200&auto=format&fit=crop",
    description:
      "Breed-specific styling, de-shedding, and spa treatments that leave coats healthy and pets relaxed.",
    details: ["Breed-specific trims", "Medicated shampoo options", "Nail & ear care", "Calm, low-stress handling"],
  },
  {
    id: "boarding",
    icon: FaHome,
    title: "Pet Boarding",
    price: "$28",
    unit: "/ night",
    image: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?q=80&w=1200&auto=format&fit=crop",
    description:
      "Climate-controlled suites, daily play sessions, and live webcam access so you can check in anytime.",
    details: ["Private climate-controlled suites", "Daily enrichment & play", "Live webcam access", "On-site vet supervision"],
  },
  {
    id: "training",
    icon: FaGraduationCap,
    title: "Pet Training",
    price: "$60",
    unit: "/ session",
    image: "https://images.unsplash.com/photo-1541599468348-e96984315921?q=80&w=1200&auto=format&fit=crop",
    description:
      "Positive-reinforcement obedience and behaviour training for puppies, adult dogs, and rescue pets.",
    details: ["Certified animal behaviourists", "Puppy foundation courses", "Reactive-behaviour support", "At-home practice plans"],
  },
  {
    id: "adoption",
    icon: FaHeart,
    title: "Pet Adoption",
    price: "Free",
    unit: "consult",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1200&auto=format&fit=crop",
    description:
      "Matching rescued animals with loving homes, including health screening and post-adoption support.",
    details: ["Full health screening", "Personality matching", "Starter care kit", "30-day adoption support"],
  },
  {
    id: "nutrition",
    icon: GiDogBowl,
    title: "Pet Nutrition",
    price: "$30",
    unit: "/ plan",
    image: "https://images.unsplash.com/photo-1601758176071-6b7c1f7d5a5c?q=80&w=1200&auto=format&fit=crop",
    description:
      "Custom feeding plans for weight management, allergies, and life-stage needs built by our nutrition team.",
    details: ["Allergy-aware diet plans", "Weight management program", "Life-stage nutrition", "Monthly progress check-ins"],
  },
  {
    id: "dental",
    icon: FaTooth,
    title: "Dental Care",
    price: "$85",
    unit: "starting",
    image: "https://images.unsplash.com/photo-1607923432780-64f731b7d5e1?q=80&w=1200&auto=format&fit=crop",
    description:
      "Ultrasonic cleaning, digital dental X-rays, and extraction care to prevent painful periodontal disease.",
    details: ["Ultrasonic scaling & polishing", "Digital dental X-rays", "Extraction & oral surgery", "At-home care guidance"],
  },
  {
    id: "emergency",
    icon: FaAmbulance,
    title: "Emergency Services",
    price: "24/7",
    unit: "on call",
    image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?q=80&w=1200&auto=format&fit=crop",
    description:
      "Round-the-clock trauma, poisoning, and critical care with an on-site emergency team and ICU ward.",
    details: ["24/7 emergency line", "On-site ICU ward", "Rapid triage protocol", "Critical care specialists"],
  },
  {
    id: "lab",
    icon: FaFlask,
    title: "Laboratory Tests",
    price: "$25",
    unit: "/ panel",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=1200&auto=format&fit=crop",
    description:
      "In-house diagnostics — bloodwork, imaging, and pathology — with same-day results for faster treatment.",
    details: ["Same-day blood panels", "Digital X-ray & ultrasound", "Parasite & pathology screening", "Shared results portal"],
  },
  {
    id: "pharmacy",
    icon: FaPills,
    title: "Pet Pharmacy",
    price: "Varies",
    unit: "/ item",
    image: "https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?q=80&w=1200&auto=format&fit=crop",
    description:
      "Prescription medication, parasite prevention, and supplements dispensed on-site or delivered to your door.",
    details: ["On-site dispensing", "Home delivery available", "Auto-refill reminders", "Pharmacist consultation"],
  },
];

export const getServiceById = (id) => services.find((s) => s.id === id);
