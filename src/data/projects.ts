export interface Project {
  id: string
  title: string
  description: string
  image: string
  tech: string[]
  live: string
  code: string
  problemContext: string
  objective: string
  systemFlow: string
  result: string
}

export const projects: Project[] = [
  {
    id: "project-one",
    title: "Project One",
    description: "A full-stack web application built with React and Node.js",
    tech: ["React", "Node.js", "PostgreSQL", "Docker"],
    image: "https://placehold.co/1200x600/1a5fb4/ffffff?text=Project+1",
    live: "https://example.com",
    code: "https://github.com",
    problemContext:
      "The client needed a scalable web platform to manage their growing user base and streamline internal operations. The existing solution could not handle the traffic and lacked modern features.",
    objective:
      "Build a robust full-stack application that supports high concurrency, provides an intuitive user interface, and enables rapid feature iterations.",
    systemFlow:
      "Users interact with a React frontend that communicates via REST APIs with a Node.js/Express backend. Data is stored in PostgreSQL with read replicas for performance. The entire stack runs in Docker containers orchestrated with Docker Compose.",
    result:
      "The application now serves 10x the previous user base with 99.9% uptime, reduced page load times by 60%, and enabled the team to ship new features weekly.",
  },
  {
    id: "project-two",
    title: "Project Two",
    description: "AI-powered automation tool for data processing",
    tech: ["Python", "FastAPI", "React", "AI"],
    image: "https://placehold.co/1200x600/2878cf/ffffff?text=Project+2",
    live: "https://example.com",
    code: "https://github.com",
    problemContext:
      "The company was spending hundreds of hours manually processing and categorizing large volumes of unstructured data, leading to bottlenecks and human errors.",
    objective:
      "Develop an AI-driven automation tool that ingests, processes, and categorizes data with minimal human intervention, reducing turnaround time and error rates.",
    systemFlow:
      "Users upload documents via a React-based dashboard. The FastAPI backend processes files using LLM-powered classification and extraction pipelines. Results are stored and visualized in real-time dashboards.",
    result:
      "Processing time dropped from hours to minutes with 95% classification accuracy, saving the company $200K annually in manual labor costs.",
  },
  {
    id: "project-three",
    title: "Project Three",
    description: "Scalable microservices architecture with Docker",
    tech: ["Node.js", "Express", "Docker", "MongoDB"],
    image: "https://placehold.co/1200x600/4f95e1/ffffff?text=Project+3",
    live: "https://example.com",
    code: "https://github.com",
    problemContext:
      "The monolithic application had become difficult to maintain, deploy, and scale. A single change required rebuilding the entire system, causing frequent downtime.",
    objective:
      "Migrate the monolith to a microservices architecture that enables independent deployment, scaling, and maintenance of each service.",
    systemFlow:
      "Each business capability runs as an independent Node.js/Express service with its own MongoDB instance. An API gateway handles routing and authentication. Services communicate via message queues for asynchronous tasks.",
    result:
      "Deployment frequency increased by 5x, recovery time decreased by 80%, and teams can now develop and deploy services independently without affecting others.",
  },
]
