export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  impact: string;
  founded?: string;
  achievements?: string[];
  technologies?: string[];
  statistics?: { label: string; value: string }[];
  mission?: string;
  website?: string;
}

export const projects: Project[] = [
  {
    id: "copart-transaction",
    title: "High-Performance Transaction System",
    description: "Architected a scalable transaction processing system that cut processing times by 30% while improving overall system reliability.",
    tags: ["Java", "Spring Boot", "Kafka", "AWS Lambda"],
    impact: "30% faster transaction processing",
    mission: "Build infrastructure that handles high-volume transactions reliably at scale.",
    achievements: [
      "Reduced transaction processing times by 30%",
      "Improved system reliability and fault tolerance",
      "Implemented event-driven architecture with Kafka and AWS Lambda",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "MySQL",
      "Kafka",
      "AWS Lambda",
    ],
    statistics: [
      { label: "Performance", value: "+30%" },
      { label: "Reliability", value: "High" },
    ],
  },
  {
    id: "merilytics-microservices",
    title: "Microservices Migration",
    description: "Led the transformation from monolithic architecture to containerized microservices, reducing system downtime by 60%.",
    tags: ["Microservices", "Docker", "Kubernetes", "Spring Cloud"],
    impact: "60% reduction in system downtime",
    mission: "Modernize legacy systems for improved scalability and maintainability.",
    achievements: [
      "Reduced system downtime by 60%",
      "Enabled horizontal scaling for peak traffic",
      "Decomposed legacy monolith into independent, deployable services",
    ],
    technologies: [
      "Spring Cloud",
      "Docker",
      "Kubernetes",
      "Java",
    ],
    statistics: [
      { label: "Downtime Reduction", value: "60%" },
      { label: "Scalability", value: "High" },
    ],
  },
  {
    id: "merilytics-integration",
    title: "WMS & TMS Integration",
    description: "Designed and implemented RESTful microservices to integrate warehouse and transportation management systems, driving a 30% efficiency gain.",
    tags: ["Integration", "RESTful APIs", "RabbitMQ", "Spring Boot"],
    impact: "30% improvement in operational efficiency",
    mission: "Connect disparate logistics systems into a unified, efficient workflow.",
    achievements: [
      "Achieved 30% improvement in operational efficiency",
      "Built seamless data flow between WMS and TMS platforms",
      "Designed fault-tolerant messaging with RabbitMQ",
    ],
    technologies: [
      "Spring Boot",
      "Java",
      "RabbitMQ",
      "REST APIs",
    ],
    statistics: [
      { label: "Efficiency", value: "+30%" },
    ],
  },
  {
    id: "copart-billing",
    title: "Financial Workflow             Optimization",
    description: "Rebuilt billing modules and financial UI, reducing transaction errors by 45% and improving database throughput by 35%.",
    tags: ["Angular", "PrimeNG", "MyBatis", "SQL"],
    impact: "45% reduction in transaction errors",
    mission: "Deliver accurate, user-friendly financial workflows with real-time validation.",
    achievements: [
      "Reduced transaction errors by 45%",
      "Increased database throughput by 35%",
      "Implemented real-time input validation and error handling",
    ],
    technologies: [
      "Angular",
      "PrimeNG",
      "MyBatis",
      "PL/SQL",
      "RxJS",
    ],
    statistics: [
      { label: "Error Reduction", value: "45%" },
      { label: "Throughput", value: "+35%" },
    ],
  },
];
