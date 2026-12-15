import { useState } from "react";
import {
  Clock,
  MapPin,
  ArrowRight,
  ChevronDown
} from "lucide-react";

import hero_person from "../assets/images/hero-person.png";
import { Link } from "react-router-dom";

const events = [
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
    question: "Can family members or carers attend events too?",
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

function EventCard({ event }) {
  return (
    <article className="event-card">

      <div className="event-image">
        <img src={event.image} alt={event.title} />

        <div className="date-badge">
          <span>{event.month}</span>
          <strong>{event.day}</strong>
        </div>
      </div>

      <div className="event-content">
        <h3>{event.title}</h3>
        <p>{event.description}</p>

        <div className="event-footer">
          <div className="event-info">
            <Clock size={17} />
            <span>{event.time}</span>
          </div>

          <div className="event-info location">
            <MapPin size={17} />
            <span>{event.location}</span>
          </div>

          <Link to={`/events/${event.id}`} className="learn-more">
            Learn More
          </Link>
        </div>
      </div>

    </article>
  );
}

function UpcomingEvents() {
  return (
    <section className="events-section">
      <div className="section-container">

        <h2>Upcoming Events</h2>

        <div className="events-grid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <Link to="/events" className="view-all">
          View all events <ArrowRight size={16} />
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
      <UpcomingEvents />
      <FAQ />
    </>
  );
}
