import cafe from "../../assets/images/admin-memory-cafe.webp";
import crafts from "../../assets/images/organiser-arts-crafts.webp";
import walking from "../../assets/images/admin-walking-group.webp";

const storageKey = "community-compass.organiser-activities.v1";
export const activityImages = { cafe, crafts, walking };
export const accessibilityOptions = ["Wheelchair accessible", "Hearing support", "Step-free access"];

const initialActivities = [
  {
    id: "memory-cafe", title: "Memory Café", image: "cafe",
    description: "Enjoy a relaxed morning with friendly conversation, tea, coffee and activities.",
    category: "Social Activity", date: "2027-01-08", time: "10:00", venue: "Community Centre",
    cost: "0", accessibility: ["Wheelchair accessible"], support: "Carers welcome", confirmed: "2026-12-11",
  },
  {
    id: "arts-crafts", title: "Arts & Crafts", image: "crafts",
    description: "Make art and try simple crafts in a relaxed group.",
    category: "Arts & Crafts", date: "2027-01-12", time: "14:00", venue: "Riverside Arts Centre",
    cost: "0", confirmed: "2026-12-10",
  },
  {
    id: "gentle-walking-group", title: "Gentle Walking Group", image: "walking",
    description: "A relaxed walking group for people living with dementia and their carers.",
    category: "Physical Activity", date: "2027-01-22", time: "10:00", venue: "Community Centre",
    cost: "0", support: "Volunteers on site", confirmed: "",
  },
];

export function readOrganiserActivities() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey));
    if (Array.isArray(saved)) return saved;
  } catch {
    // Use the example activities when no saved list is available.
  }
  return initialActivities;
}

export function storeOrganiserActivities(activities) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(activities));
    return true;
  } catch {
    return false;
  }
}

export function confirmationDate() {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Europe/Vienna", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  return ["year", "month", "day"].map((part) => parts.find(({ type }) => type === part).value).join("-");
}
