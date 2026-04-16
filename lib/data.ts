export const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Specialties", href: "#specialties" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
];

export const HERO = {
  name: "Eric Solano",
  brand: "Eric Solano",
  title: ["Data Engineer", "Analytics & AI"],
  tagline:
    "Transformo datos en decisiones, productos y sistemas de alto impacto.",
  description:
    "Arquitecturas de datos que escalan, pipelines que no fallan, y modelos que mueven el negocio.",
  cta: [
    { label: "Ver Proyectos", href: "#portfolio", variant: "primary" },
    { label: "LinkedIn // Perfil", href: "https://www.linkedin.com/in/eric-solano-levano", variant: "outline" },
  ],
  email: "esolano.dev@gmail.com",
  github: "https://github.com/ericgsolano",
  linkedin: "https://www.linkedin.com/in/eric-solano-levano",
};

export const ABOUT = {
  headline:
    "Conecto infraestructura de datos compleja con resultados de negocio concretos.",
  paragraphs: [
    "Más de 5 años diseñando plataformas de datos que van desde la ingesta hasta la toma de decisiones. Me especializo en arquitecturas escalables, integración de IA y pipelines que generan ROI real, no solo métricas de ingeniería.",
    "Trabajo en el cruce entre tecnología y negocio — donde los datos dejan de ser un costo y se convierten en ventaja competitiva.",
  ],
  stats: [
    { value: "99.9%", label: "Pipeline Uptime" },
    { value: "5+", label: "Años de Experiencia" },
    { value: "3x", label: "Reducción Latencia Promedio" },
    { value: "$500k+", label: "Ahorro Operativo Generado" },
  ],
};

export const SKILLS = [
  {
    icon: "database",
    title: "Data Engineering",
    items: [
      "Apache Spark // Distributed",
      "Apache Airflow // Orchestration",
      "Snowflake // Warehousing",
      "dbt // Transformations",
      "Kafka // Streaming",
      "Delta Lake // Lakehouse",
    ],
  },
  {
    icon: "analytics",
    title: "Analytics / BI",
    items: [
      "Looker // Semantic Layer",
      "Power BI // Dashboards",
      "Advanced SQL // Optimization",
      "Statistical Modeling",
      "Metabase // Reporting",
      "Data Storytelling",
    ],
  },
  {
    icon: "cloud",
    title: "Cloud Platforms",
    items: [
      "AWS // Core Infra",
      "GCP // Data Analytics",
      "Azure // Enterprise Stack",
      "Terraform // IaC",
      "Docker // Containers",
      "Kubernetes // Orchestration",
    ],
  },
  {
    icon: "memory",
    title: "AI / LLMs",
    items: [
      "LangChain // Agentic",
      "OpenAI API // Integration",
      "Vector DBs // Pinecone",
      "RAG Architecture",
      "MLflow // ML Ops",
      "Prompt Engineering",
    ],
  },
];

export const PROJECTS = [
  {
    tag: "Retail // Kafka + Snowflake",
    title: "Plataforma de Datos en Tiempo Real para Cadena de Retail",
    problem:
      "Alta latencia en actualizaciones de inventario causaba quiebres de stock recurrentes en más de 300 tiendas.",
    solution:
      "Arquitectura event-driven con Kafka, Flink y Snowflake para procesar más de 2M de eventos/hora con latencia sub-segundo.",
    stack: ["Kafka", "Flink", "Snowflake", "Airflow", "dbt", "AWS"],
    impact: "40% Reducción Stockouts",
    impactSub: "ROI en 4 meses",
  },
  {
    tag: "SaaS ML // SageMaker + Feature Store",
    title: "Modelo Predictivo de Customer Lifetime Value (CLV)",
    problem:
      "Riesgo de churn no identificado en segmentos core de SaaS con más de 50k usuarios activos.",
    solution:
      "Pipeline de ML automatizado con SageMaker, Feature Store y reentrenamiento mensual. Integrado directamente con CRM.",
    stack: ["SageMaker", "Python", "S3", "Feature Store", "Redshift", "GCP"],
    impact: "15% Mejora Retención",
    impactSub: "+$800k ARR retenido",
  },
  {
    tag: "FinTech // Databricks Delta Lake",
    title: "Lakehouse Financiero para Reportes Regulatorios Globales",
    problem:
      "Fuentes de datos fragmentadas entre 12 subsidiarias globales generaban errores en reportes regulatorios.",
    solution:
      "Arquitectura Medallion en Databricks con Delta Lake, validación automatizada y entrega a reguladores en T+1.",
    stack: ["Databricks", "Delta Lake", "Spark", "dbt", "Azure", "Terraform"],
    impact: "$200k Ahorro Anual",
    impactSub: "Cero errores regulatorios",
  },
  {
    tag: "AI // LangChain + RAG",
    title: "Asistente de Datos Conversacional para Equipos de Negocio",
    problem:
      "Los equipos de negocio dependían de Data Analysts para consultas básicas, generando cuellos de botella de 3-5 días.",
    solution:
      "Implementación de RAG sobre el data warehouse con LangChain, embeddings en Pinecone y UI para usuarios no técnicos.",
    stack: ["LangChain", "OpenAI", "Pinecone", "FastAPI", "Snowflake", "React"],
    impact: "80% Reducción Time-to-Insight",
    impactSub: "200+ usuarios activos/mes",
  },
];

export const EXPERIENCE = [
  {
    company: "TechCorp Latam",
    role: "Senior Data Engineer",
    period: "2022 — Present",
    location: "México · Remote",
    current: true,
    description:
      "Liderazgo técnico de la plataforma de datos que soporta decisiones de producto para 4M+ usuarios activos.",
    achievements: [
      "Diseñé e implementé plataforma de datos en tiempo real (Kafka + Snowflake) que redujo latencia de reportes de 6h a 45s, impactando decisiones diarias de 3 equipos de negocio.",
      "Lideré migración de data warehouse legacy a arquitectura Medallion en Databricks, reduciendo costos de cómputo en 38% y eliminando 12 pipelines con deuda técnica crítica.",
      "Implementé Feature Store con SageMaker para 8 modelos de ML en producción — redujo tiempo de deployment de nuevos modelos de 3 semanas a 4 días.",
    ],
    stack: ["Kafka", "Snowflake", "Databricks", "dbt", "Airflow", "AWS", "Python"],
  },
  {
    company: "Fintech Startup MX",
    role: "Data Engineer",
    period: "2020 — 2022",
    location: "Ciudad de México",
    current: false,
    description:
      "Construcción del stack de datos desde cero para startup fintech en etapa de crecimiento (Series A).",
    achievements: [
      "Construí el stack de datos desde cero: ingesta, transformación y visualización para 500k+ transacciones diarias con 99.9% de uptime.",
      "Automaticé 100% del proceso de reportes regulatorios (CNBV), eliminando 40h/semana de trabajo manual y cero errores en auditorías.",
      "Desarrollé dashboard de riesgo crediticio en tiempo real con Power BI + Redshift que aceleró decisiones de crédito de 48h a 2 minutos.",
    ],
    stack: ["Redshift", "Airflow", "Python", "dbt", "Power BI", "GCP"],
  },
  {
    company: "Consultora Analytics Co.",
    role: "Data Analyst → Jr. Data Engineer",
    period: "2018 — 2020",
    location: "Ciudad de México",
    current: false,
    description:
      "Inicio de carrera en datos: de análisis descriptivo a construcción de pipelines ETL para clientes enterprise.",
    achievements: [
      "Desarrollé pipelines ETL en Python para 6 clientes enterprise (retail, CPG, banca), procesando 50M+ registros diarios con Pandas y PostgreSQL.",
      "Diseñé dashboards ejecutivos en Tableau que consolidaron 12 fuentes de datos dispares — adoptados por C-suite en 3 empresas.",
      "Lideré análisis de segmentación de clientes con clustering (K-means) que incrementó efectividad de campañas en 22% para cliente de retail.",
    ],
    stack: ["Python", "PostgreSQL", "Tableau", "Pandas", "SQL Server"],
  },
];

export const CERTIFICATIONS = [
  {
    name: "AWS Certified Data Engineer",
    issuer: "Amazon Web Services",
    year: "2023",
    icon: "cloud",
    color: "#FF9900",
  },
  {
    name: "GCP Professional Data Engineer",
    issuer: "Google Cloud",
    year: "2022",
    icon: "dataset",
    color: "#4285F4",
  },
  {
    name: "Databricks Certified Associate",
    issuer: "Databricks",
    year: "2023",
    icon: "bolt",
    color: "#FF3621",
  },
  {
    name: "dbt Analytics Engineer",
    issuer: "dbt Labs",
    year: "2022",
    icon: "transform",
    color: "#FF694A",
  },
  {
    name: "Snowflake SnowPro Core",
    issuer: "Snowflake",
    year: "2021",
    icon: "ac_unit",
    color: "#29B5E8",
  },
];

export const BLOG_POSTS = [
  {
    title: "Más Allá de los Pipelines: Diseñar Arquitecturas para ROI de Negocio",
    excerpt:
      "Cómo cambiar el framework mental de 'mover datos' a 'generar decisiones' — y qué cambia en tu arquitectura cuando lo haces.",
    date: "Marzo 2024",
    tag: "Data Engineering",
    readTime: "8 min",
  },
  {
    title: "El Rol del Data Engineer en la Era de los LLMs",
    excerpt:
      "Los LLMs no reemplazan al Data Engineer — amplifican su impacto. Cómo posicionarte en el stack de IA empresarial.",
    date: "Feb 2024",
    tag: "AI / LLMs",
    readTime: "6 min",
  },
  {
    title: "Arquitecturas Lakehouse Modernas con Databricks y Delta Lake",
    excerpt:
      "Un análisis práctico de cuándo usar Medallion vs. Data Vault 2.0, y los trade-offs que nadie menciona en los white papers.",
    date: "Ene 2024",
    tag: "Architecture",
    readTime: "10 min",
  },
];
