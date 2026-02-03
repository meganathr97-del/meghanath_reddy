export interface Skill {
  id: string;
  name: string;
  category: string;
}

export const skills: Skill[] = [
  // Programming Languages
  { id: "lang-1", name: "Java", category: "Programming Languages" },
  { id: "lang-2", name: "C#", category: "Programming Languages" },
  { id: "lang-3", name: "Python", category: "Programming Languages" },
  { id: "lang-4", name: "C++", category: "Programming Languages" },
  { id: "lang-5", name: "JavaScript", category: "Programming Languages" },
  { id: "lang-6", name: "TypeScript", category: "Programming Languages" },
  { id: "lang-7", name: "SQL", category: "Programming Languages" },

  // Web Technologies
  { id: "web-1", name: "Spring Boot", category: "Web Technologies" },
  { id: "web-2", name: "ReactJS", category: "Web Technologies" },
  { id: "web-3", name: "Microservices", category: "Web Technologies" },
  { id: "web-4", name: "Restful APIs", category: "Web Technologies" },
  { id: "web-5", name: "Kubernetes", category: "Web Technologies" },
  { id: "web-6", name: "Kafka", category: "Web Technologies" },
  { id: "web-7", name: "Spring Data JPA", category: "Web Technologies" },
  { id: "web-8", name: "Hibernate", category: "Web Technologies" },
  { id: "web-9", name: "Bootstrap", category: "Web Technologies" },

  // Database
  { id: "db-1", name: "MySQL", category: "Database" },
  { id: "db-2", name: "Oracle", category: "Database" },
  { id: "db-3", name: "MongoDB", category: "Database" },
  { id: "db-4", name: "MS SQL Server", category: "Database" },
  { id: "db-5", name: "DB2", category: "Database" },

  // Cloud & Tools
  { id: "cloud-1", name: "AWS", category: "Cloud & Tools" },
  { id: "cloud-2", name: "Microsoft Azure", category: "Cloud & Tools" },
  { id: "tool-1", name: "Docker", category: "Cloud & Tools" },
  { id: "tool-2", name: "Jenkins", category: "Cloud & Tools" },
  { id: "tool-3", name: "Git/GitHub", category: "Cloud & Tools" },
  { id: "tool-4", name: "Maven/Gradle", category: "Cloud & Tools" },

  // Visualization
  { id: "viz-1", name: "Tableau", category: "Visualization" },
  { id: "viz-2", name: "Power BI", category: "Visualization" },
  { id: "viz-3", name: "Grafana", category: "Visualization" },
];

export const skillCategories = [
  "Programming Languages",
  "Web Technologies",
  "Database",
  "Cloud & Tools",
  "Visualization",
];
