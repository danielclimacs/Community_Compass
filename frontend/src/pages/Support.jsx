import { BookOpen, ExternalLink, MapPin } from "lucide-react";
import "./resources.css";

const resourceSections = [
  {
    id: "local-support",
    title: "Find support in Linz",
    icon: MapPin,
    resources: [
      {
        title: "Linz North / Urfahr dementia service",
        organisation: "MAS Alzheimerhilfe",
        description: "Find local advice and support for people living with dementia and their families.",
        linkLabel: "Visit the Linz North / Urfahr service",
        url: "https://www.alzheimerhilfe.at/demenzservicestelle-linz-nord-urfahr/",
        language: "German",
        lang: "de",
      },
      {
        title: "Linz South dementia service",
        organisation: "Volkshilfe Oberösterreich",
        description: "Find contact details for the Linz South centre and learn how to arrange a visit.",
        linkLabel: "Visit the Linz South service",
        url: "https://www.volkshilfe-ooe.at/dienstleistung/demenz-servicestellen-netzwerk-demenz/",
        language: "German",
        lang: "de",
      },
    ],
  },
  {
    id: "dementia-information",
    title: "Learn about dementia",
    icon: BookOpen,
    resources: [
      {
        title: "Dementia overview",
        organisation: "Austrian Public Health Portal",
        description: "Read about the different types of dementia and find related information from Austria’s public health portal.",
        linkLabel: "Read the Austrian dementia overview",
        url: "https://www.gesundheit.gv.at/krankheiten/gehirn-nerven/demenz/was-ist-das.html",
        language: "German",
        lang: "de",
      },
      {
        title: "What is dementia?",
        organisation: "Alzheimer’s Society",
        description: "Read an English guide to what dementia is and how it can affect everyday life.",
        linkLabel: "Read the Alzheimer’s Society guide",
        url: "https://www.alzheimers.org.uk/about-dementia/types-dementia/what-is-dementia",
        language: "English",
        lang: "en",
      },
    ],
  },
];

export default function Support() {
  return (
    <div className="resources-page">
      <div className="section-container resources-content">
        <header className="resources-intro">
          <h1>Dementia Resources</h1>
          <p>Find local support and information for people living with dementia and those who care for them.</p>
        </header>

        {resourceSections.map(({ id, title, icon: Icon, resources }) => (
          <section className="resources-section" key={id} aria-labelledby={id}>
            <h2 id={id}>
              <Icon size={23} aria-hidden="true" />
              {title}
            </h2>

            <ul className="resources-list">
              {resources.map((resource) => (
                <li className="resource-card" key={resource.url}>
                  <h3>{resource.title}</h3>
                  <p className="resource-source">{resource.organisation} · {resource.language} website</p>
                  <p>{resource.description}</p>
                  <a className="resource-link" href={resource.url} hrefLang={resource.lang}>
                    {resource.linkLabel}
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
