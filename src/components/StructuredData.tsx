"use client";

import { useEffect } from "react";

export default function StructuredData() {
  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Meghnatha Reddy",
      jobTitle: "Software Engineer",
      description: "Software Development Engineer experienced in designing and building scalable systems.",
      url: "https://www.linkedin.com/in/meghanatha-reddy-kethireddygari-9b0238322/",
      sameAs: [
        "https://www.linkedin.com/in/meghanatha-reddy-kethireddygari-9b0238322/",
      ],
      knowsAbout: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Kafka",
        "AWS",
        "Docker",
      ],
      affiliation: [
        {
          "@type": "Organization",
          name: "Copart Inc",
        },
        {
          "@type": "Organization",
          name: "Merilytics",
        },
      ],
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return null;
}

