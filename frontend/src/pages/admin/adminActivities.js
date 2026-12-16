import memoryCafe from "../../assets/images/admin-memory-cafe.webp";
import walkingGroup from "../../assets/images/admin-walking-group.webp";

const storageKey = "community-compass.admin-review.v1";

export const demoActivities = [
  {
    id: "memory-cafe",
    title: "Memory Café",
    organiser: "Linz Community Centre",
    date: "2027-01-08",
    time: "10:00 – 12:00",
    image: memoryCafe,
    description: "Enjoy a relaxed morning with friendly conversation, tea, coffee and activities. A welcoming space for people living with dementia and their carers.",
    category: "Social Activity",
    cost: "Free",
    support: "Carers welcome",
  },
  {
    id: "gentle-walking-group",
    title: "Gentle Walking Group",
    organiser: "Active Linz",
    date: "2027-01-22",
    time: "10:00 – 11:00",
    image: walkingGroup,
    description: "A relaxed walking group for people with dementia and their carers. A chance to be active, meet others and enjoy the outdoors together.",
    category: "Physical Activity",
    cost: "Free",
    support: "Volunteers on site",
  },
];

export function readReviewDecisions() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey));
    return Object.fromEntries(demoActivities.flatMap(({ id }) =>
      ["approved", "rejected"].includes(saved?.[id]) ? [[id, saved[id]]] : [],
    ));
  } catch {
    return {};
  }
}

export function storeReviewDecisions(decisions) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(decisions));
  } catch {
    // The preview still works in memory when browser storage is unavailable.
  }
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export function formatActivityDate(date) {
  return dateFormat.format(new Date(date + "T00:00:00Z"));
}
