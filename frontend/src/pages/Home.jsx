import { useState } from "react";
import {
  Clock,
  MapPin,
  ArrowRight,
  ChevronDown
} from "lucide-react";

import hero_person from "../assets/images/hero-person.png";
import { Link } from "react-router-dom";

const activities = [
  {
    id: 1,
    day: "08",
    month: "Jan",
    title: "Memory Café",
    description:
      "Enjoy a relaxed morning with friendly conversation, tea, coffee and activities. A welcoming space for people living with dementia and their carers.",
    time: "10:00",
    location: "Community Centre",
    image: "/images/memory-cafe.jpg"
  },
  {
    id: 2,
    day: "12",
    month: "Jan",
    title: "Arts & Crafts",
    description:
      "Join a relaxed morning with friendly conversation, tea, coffee and activities. A welcoming space for people living with dementia and their carers.",
    time: "14:00",
    location: "Riverside Arts Centre",
    image: "/images/arts-crafts.jpg"
  },
  {
    id: 3,
    day: "18",
    month: "Jan",
    title: "Music Afternoon",
    description:
      "Enjoy familiar songs, gentle music and a chance to connect with others. Come along with family, friends or a carer.",
    time: "13:20",
    location: "Greenwood Hall",
    image: "/images/music-afternoon.jpg"
  }
];

const faqs = [
  {
    question: "What is Community Compass?",
    answer:
      "Community Compass is a web application designed to help people living with dementia, family carers, volunteers, and local organisations discover, save, and publish inclusive community activities. Its primary mission is to provide a clear route to local social participation while focusing strictly on community information and coordination rather than medical diagnosis, treatment, or health tracking."
  },
  {
    question: "Who can use Community Compass?",
    answer:
      "People living with dementia, family members, carers, volunteers and community organisations can use Community Compass."
  },
  {
    question: "How can I find activities near me?",
    answer:
      "You can browse upcoming activities, search by location and filter by activity category."
  },
  {
    question: "Are the activities suitable for people living with dementia?",
    answer:
      "Activities are intended to be inclusive and welcoming. Please contact the organiser for specific accessibility requirements."
  },
  {
    question: "Can family members or carers attend activities too?",
    answer:
      "Yes! Family members and carers are welcome to accompany participants, subject to the activity organiser's arrangements."
  }
];

function Hero() {
  return (
    <section className="hero">
      <div className="hero-image">
        <img
          src={hero_person}
          alt="Friendly older adult"
        />
      </div>

      <div className="hero-content">
        <h1>Hey, We're Here to Help...</h1>
        <Link to="/support" className="primary-button">
          I Have Dementia
        </Link>
      </div>
    </section>
  );
}

function ActivityCard({ activity }) {
  return (
    <article className="activity-card">

      <div className="activity-image">
        <img src={activity.image} alt={activity.title} />

        <div className="date-badge">
          <span>{activity.month}</span>
          <strong>{activity.day}</strong>
        </div>
      </div>

      <div className="activity-content">
        <h3>{activity.title}</h3>
        <p>{activity.description}</p>

        <div className="activity-footer">
          <div className="activity-info">
            <Clock size={17} />
            <span>{activity.time}</span>
          </div>

          <div className="activity-info location">
            <MapPin size={17} />
            <span>{activity.location}</span>
          </div>

          <Link to={`/activities/${activity.id}`} className="learn-more">
            Learn More
          </Link>
        </div>
      </div>

    </article>
  );
}

function UpcomingActivities() {
  return (
    <section className="activities-section">
      <div className="section-container">

        <h2>Upcoming Activities</h2>

        <div className="activities-grid">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>

        <Link to="/activities" className="view-all">
          View all activities <ArrowRight size={16} />
        </Link>

      </div>
    </section>
  );
}

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="faq-section">
      <div className="section-container">

        <h2>FAQ</h2>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>

              <button
                className="faq-question"
                onClick={() =>
                  setActiveIndex(
                    activeIndex === index ? -1 : index
                  )
                }
                aria-expanded={activeIndex === index}
              >
                <span>{faq.question}</span>

                <ChevronDown
                  size={17}
                  className={activeIndex === index ? "rotated" : ""}
                />
              </button>

              {activeIndex === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <UpcomingActivities />
      <FAQ />
    </>
  );
}
