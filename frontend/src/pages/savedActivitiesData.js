import cafe from "../assets/images/admin-memory-cafe.webp";
import crafts from "../assets/images/organiser-arts-crafts.webp";
import walk from "../assets/images/admin-walking-group.webp";

export const savedActivities = [
  {
    id: "sample-cafe",
    title: "Memory Café",
    description: "Meet other families and carers over tea, coffee and conversation.",
    date: "2027-01-08T10:00:00",
    location: "Community Centre",
    image_url: cafe,
    cost: 0,
  },
  {
    id: "sample-crafts",
    title: "Arts & Crafts",
    description: "Make a collage with a local artist. All materials are provided.",
    date: "2027-01-12T14:00:00",
    location: "Riverside Arts Centre",
    image_url: crafts,
    cost: 5,
  },
  {
    id: "sample-walk",
    title: "Park Walking Group",
    description: "Join a gentle walk along level paths with regular stops to rest.",
    date: "2027-01-18T11:00:00",
    location: "Greenwood Park",
    image_url: walk,
    cost: 0,
  },
];
