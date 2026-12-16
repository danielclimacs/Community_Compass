import { useEffect, useState } from "react";
import {
  Clock,
  MapPin,
  ArrowRight,
  ChevronDown
} from "lucide-react";

import hero_person from "../assets/images/hero-person.png";
import defaultActivityImg from "../assets/images/admin-memory-cafe.webp";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";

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
  const date = new Date(activity.date);

  return (
    <article className="activity-card">
      <div className="activity-image">
        {activity.image_url && (
          <img src={activity.image_url} alt={activity.title} loading="lazy" />
        )}
        <div className="date-badge">
          <span>{date.toLocaleDateString(undefined, { month: "short" })}</span>
          <strong>{date.toLocaleDateString(undefined, { day: "2-digit" })}</strong>
        </div>
      </div>

      <div className="activity-content">
        <h3>{activity.title}</h3>
        <p>{activity.description}</p>

        <div className="activity-footer">
          <div className="activity-info">
            <Clock size={17} />
            <span>{date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}</span>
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
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    apiRequest("/api/activities/")
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("Unexpected response from the activities API.");
        }
        if (active) setActivities(data);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const upcomingActivities = activities
    .filter((activity) => {
      const timestamp = Date.parse(activity.date);
      return Number.isFinite(timestamp) && timestamp >= Date.now();
    })
    .sort((first, second) => Date.parse(first.date) - Date.parse(second.date))
    .slice(0, 3);

  return (
    <section className="activities-section">
      <div className="section-container">
        <h2>Upcoming Activities</h2>

        {loading && <p role="status">Loading activities...</p>}
        {error && <p role="alert">Unable to load activities: {error}</p>}
        {!loading && !error && upcomingActivities.length === 0 && (
          <p>No upcoming activities found.</p>
        )}
        {!loading && !error && upcomingActivities.length > 0 && (
          <div className="activities-grid">
            {upcomingActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}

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
