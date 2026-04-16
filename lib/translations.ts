export type Lang = "es" | "en";

export const TRANSLATIONS = {
  es: {
    nav: {
      links: [
        { label: "Experiencia", href: "#experience" },
        { label: "Proyectos", href: "#portfolio" },
        { label: "Skills", href: "#specialties" },
        { label: "Blog", href: "#insights" },
        { label: "Sobre mí", href: "#about" },
      ],
      cta: "Contacto",
    },

    hero: {
      badge: "Data Engineer · 5+ años · Snowflake · Databricks · GCP",
      tagline: "Transformo datos en decisiones, productos y sistemas de alto impacto.",
      description: "Arquitecturas de datos que escalan, pipelines que no fallan, y modelos que mueven el negocio.",
      ctaPrimary: "Ver Proyectos",
      ctaSecondary: "Contacto",
    },

    about: {
      sectionLabel: "Strategic Mission",
      headline: "Conecto infraestructura de datos compleja con resultados de negocio concretos.",
      paragraphs: [
        "Más de 5 años diseñando plataformas de datos que van desde la ingesta hasta la toma de decisiones. Me especializo en arquitecturas escalables, integración de IA y pipelines que generan ROI real, no solo métricas de ingeniería.",
        "Trabajo en el cruce entre tecnología y negocio — donde los datos dejan de ser un costo y se convierten en ventaja competitiva.",
      ],
      focusLabel: "Áreas de Enfoque",
      focusAreas: [
        "Data Platform Design",
        "Real-time Pipelines",
        "AI Integration",
        "BI & Analytics",
        "Cloud Architecture",
        "ML Engineering",
        "Data Governance",
        "Team Leadership",
      ],
    },

    portfolio: {
      sectionLabel: "Selected Deployments",
      heading: "System Architectures",
      scrollLabel: "Scroll to explore",
    },

    projects: [
      {
        tag: "Retail // Kafka + Snowflake",
        title: "Plataforma de Datos en Tiempo Real para Cadena de Retail",
        problem: "Alta latencia en actualizaciones de inventario causaba quiebres de stock recurrentes en más de 300 tiendas.",
        solution: "Arquitectura event-driven con Kafka, Flink y Snowflake para procesar más de 2M de eventos/hora con latencia sub-segundo.",
        impact: "40% Reducción Stockouts",
        impactSub: "ROI en 4 meses",
      },
      {
        tag: "SaaS ML // SageMaker + Feature Store",
        title: "Modelo Predictivo de Customer Lifetime Value (CLV)",
        problem: "Riesgo de churn no identificado en segmentos core de SaaS con más de 50k usuarios activos.",
        solution: "Pipeline de ML automatizado con SageMaker, Feature Store y reentrenamiento mensual. Integrado directamente con CRM.",
        impact: "15% Mejora Retención",
        impactSub: "+$800k ARR retenido",
      },
      {
        tag: "FinTech // Databricks Delta Lake",
        title: "Lakehouse Financiero para Reportes Regulatorios Globales",
        problem: "Fuentes de datos fragmentadas entre 12 subsidiarias globales generaban errores en reportes regulatorios.",
        solution: "Arquitectura Medallion en Databricks con Delta Lake, validación automatizada y entrega a reguladores en T+1.",
        impact: "$200k Ahorro Anual",
        impactSub: "Cero errores regulatorios",
      },
      {
        tag: "AI // LangChain + RAG",
        title: "Asistente de Datos Conversacional para Equipos de Negocio",
        problem: "Los equipos de negocio dependían de Data Analysts para consultas básicas, generando cuellos de botella de 3-5 días.",
        solution: "Implementación de RAG sobre el data warehouse con LangChain, embeddings en Pinecone y UI para usuarios no técnicos.",
        impact: "80% Reducción Time-to-Insight",
        impactSub: "200+ usuarios activos/mes",
      },
    ],

    experience: {
      sectionLabel: "Work History",
      heading: "Experiencia Profesional",
      positions: "posiciones",
      years: "años",
      jobs: [
        {
          description: "Liderazgo técnico de la plataforma de datos que soporta decisiones de producto para 4M+ usuarios activos.",
          achievements: [
            "Diseñé e implementé plataforma de datos en tiempo real (Kafka + Snowflake) que redujo latencia de reportes de 6h a 45s, impactando decisiones diarias de 3 equipos de negocio.",
            "Lideré migración de data warehouse legacy a arquitectura Medallion en Databricks, reduciendo costos de cómputo en 38% y eliminando 12 pipelines con deuda técnica crítica.",
            "Implementé Feature Store con SageMaker para 8 modelos de ML en producción — redujo tiempo de deployment de nuevos modelos de 3 semanas a 4 días.",
          ],
        },
        {
          description: "Construcción del stack de datos desde cero para startup fintech en etapa de crecimiento (Series A).",
          achievements: [
            "Construí el stack de datos desde cero: ingesta, transformación y visualización para 500k+ transacciones diarias con 99.9% de uptime.",
            "Automaticé 100% del proceso de reportes regulatorios (CNBV), eliminando 40h/semana de trabajo manual y cero errores en auditorías.",
            "Desarrollé dashboard de riesgo crediticio en tiempo real con Power BI + Redshift que aceleró decisiones de crédito de 48h a 2 minutos.",
          ],
        },
        {
          description: "Inicio de carrera en datos: de análisis descriptivo a construcción de pipelines ETL para clientes enterprise.",
          achievements: [
            "Desarrollé pipelines ETL en Python para 6 clientes enterprise (retail, CPG, banca), procesando 50M+ registros diarios con Pandas y PostgreSQL.",
            "Diseñé dashboards ejecutivos en Tableau que consolidaron 12 fuentes de datos dispares — adoptados por C-suite en 3 empresas.",
            "Lideré análisis de segmentación de clientes con clustering (K-means) que incrementó efectividad de campañas en 22% para cliente de retail.",
          ],
        },
      ],
    },

    skills: {
      sectionLabel: "Technical Stack",
      heading: "Technical Competencies",
      tagline: "Tecnologías que uso en producción,\nno en tutoriales.",
      credentialsLabel: "Credentials",
      credentialsHeading: "Certificaciones",
      credentialsTagline: "Industry-verified skills",
    },

    insights: {
      sectionLabel: "Engineering Blog",
      heading: "Technical Insights",
      description: "En el cruce entre ingeniería de datos, inteligencia artificial y decisiones de negocio.",
      viewAll: "Ver todos los artículos",
      posts: [
        {
          title: "Más Allá de los Pipelines: Diseñar Arquitecturas para ROI de Negocio",
          excerpt: "Cómo cambiar el framework mental de 'mover datos' a 'generar decisiones' — y qué cambia en tu arquitectura cuando lo haces.",
          date: "Marzo 2024",
          tag: "Data Engineering",
          readTime: "8 min",
        },
        {
          title: "El Rol del Data Engineer en la Era de los LLMs",
          excerpt: "Los LLMs no reemplazan al Data Engineer — amplifican su impacto. Cómo posicionarte en el stack de IA empresarial.",
          date: "Feb 2024",
          tag: "AI / LLMs",
          readTime: "6 min",
        },
        {
          title: "Arquitecturas Lakehouse Modernas con Databricks y Delta Lake",
          excerpt: "Un análisis práctico de cuándo usar Medallion vs. Data Vault 2.0, y los trade-offs que nadie menciona en los white papers.",
          date: "Ene 2024",
          tag: "Architecture",
          readTime: "10 min",
        },
      ],
    },

    contact: {
      sectionLabel: "Get In Touch",
      heading: "Trabajo en problemas de datos",
      headingAccent: "que valen la pena resolver.",
      body: "Si el problema es interesante y el impacto es real, estoy dentro.",
    },
  },

  en: {
    nav: {
      links: [
        { label: "Experience", href: "#experience" },
        { label: "Projects", href: "#portfolio" },
        { label: "Skills", href: "#specialties" },
        { label: "Blog", href: "#insights" },
        { label: "About", href: "#about" },
      ],
      cta: "Connect",
    },

    hero: {
      badge: "Data Engineer · 5+ years · Snowflake · Databricks · GCP",
      tagline: "I turn data into decisions, products, and high-impact systems.",
      description: "Data architectures that scale, pipelines that don't fail, and models that move the business.",
      ctaPrimary: "View Projects",
      ctaSecondary: "Contact",
    },

    about: {
      sectionLabel: "Strategic Mission",
      headline: "I connect complex data infrastructure with concrete business outcomes.",
      paragraphs: [
        "5+ years designing data platforms from ingestion to decision-making. I specialize in scalable architectures, AI integration, and pipelines that generate real ROI — not just engineering metrics.",
        "I work at the intersection of technology and business — where data stops being a cost and becomes a competitive advantage.",
      ],
      focusLabel: "Core Focus Areas",
      focusAreas: [
        "Data Platform Design",
        "Real-time Pipelines",
        "AI Integration",
        "BI & Analytics",
        "Cloud Architecture",
        "ML Engineering",
        "Data Governance",
        "Team Leadership",
      ],
    },

    portfolio: {
      sectionLabel: "Selected Deployments",
      heading: "System Architectures",
      scrollLabel: "Scroll to explore",
    },

    projects: [
      {
        tag: "Retail // Kafka + Snowflake",
        title: "Real-Time Data Platform for Retail Chain",
        problem: "High latency in inventory updates caused recurring stockouts across 300+ stores.",
        solution: "Event-driven architecture with Kafka, Flink, and Snowflake to process 2M+ events/hour with sub-second latency.",
        impact: "40% Stockout Reduction",
        impactSub: "ROI in 4 months",
      },
      {
        tag: "SaaS ML // SageMaker + Feature Store",
        title: "Customer Lifetime Value (CLV) Predictive Model",
        problem: "Unidentified churn risk in core SaaS segments with 50k+ active users.",
        solution: "Automated ML pipeline with SageMaker, Feature Store, and monthly retraining. Directly integrated with CRM.",
        impact: "15% Retention Improvement",
        impactSub: "+$800k retained ARR",
      },
      {
        tag: "FinTech // Databricks Delta Lake",
        title: "Financial Lakehouse for Global Regulatory Reporting",
        problem: "Fragmented data sources across 12 global subsidiaries generated errors in regulatory reports.",
        solution: "Medallion architecture on Databricks with Delta Lake, automated validation, and T+1 delivery to regulators.",
        impact: "$200k Annual Savings",
        impactSub: "Zero regulatory errors",
      },
      {
        tag: "AI // LangChain + RAG",
        title: "Conversational Data Assistant for Business Teams",
        problem: "Business teams depended on Data Analysts for basic queries, creating 3-5 day bottlenecks.",
        solution: "RAG implementation over the data warehouse with LangChain, Pinecone embeddings, and a UI for non-technical users.",
        impact: "80% Time-to-Insight Reduction",
        impactSub: "200+ active users/month",
      },
    ],

    experience: {
      sectionLabel: "Work History",
      heading: "Professional Experience",
      positions: "positions",
      years: "years",
      jobs: [
        {
          description: "Technical leadership of the data platform supporting product decisions for 4M+ active users.",
          achievements: [
            "Designed and implemented a real-time data platform (Kafka + Snowflake) that reduced reporting latency from 6h to 45s, impacting daily decisions for 3 business teams.",
            "Led migration from legacy data warehouse to Medallion architecture on Databricks, cutting compute costs by 38% and eliminating 12 pipelines with critical technical debt.",
            "Deployed a Feature Store with SageMaker for 8 ML models in production — reduced new model deployment time from 3 weeks to 4 days.",
          ],
        },
        {
          description: "Built the entire data stack from scratch for a growth-stage fintech startup (Series A).",
          achievements: [
            "Built the data stack from zero: ingestion, transformation, and visualization for 500k+ daily transactions with 99.9% uptime.",
            "Automated 100% of the regulatory reporting process (CNBV), eliminating 40h/week of manual work and achieving zero audit errors.",
            "Developed a real-time credit risk dashboard with Power BI + Redshift that accelerated credit decisions from 48h to 2 minutes.",
          ],
        },
        {
          description: "Early career in data: from descriptive analytics to building ETL pipelines for enterprise clients.",
          achievements: [
            "Built Python ETL pipelines for 6 enterprise clients (retail, CPG, banking), processing 50M+ daily records with Pandas and PostgreSQL.",
            "Designed executive dashboards in Tableau consolidating 12 disparate data sources — adopted by C-suite at 3 companies.",
            "Led customer segmentation analysis with K-means clustering that increased campaign effectiveness by 22% for a retail client.",
          ],
        },
      ],
    },

    skills: {
      sectionLabel: "Technical Stack",
      heading: "Technical Competencies",
      tagline: "Technologies I use in production,\nnot in tutorials.",
      credentialsLabel: "Credentials",
      credentialsHeading: "Certifications",
      credentialsTagline: "Industry-verified skills",
    },

    insights: {
      sectionLabel: "Engineering Blog",
      heading: "Technical Insights",
      description: "At the intersection of data engineering, artificial intelligence, and business decisions.",
      viewAll: "View all articles",
      posts: [
        {
          title: "Beyond Pipelines: Designing Architectures for Business ROI",
          excerpt: "How to shift your mental model from 'moving data' to 'generating decisions' — and what changes in your architecture when you do.",
          date: "March 2024",
          tag: "Data Engineering",
          readTime: "8 min",
        },
        {
          title: "The Data Engineer's Role in the LLM Era",
          excerpt: "LLMs don't replace the Data Engineer — they amplify the impact. How to position yourself in the enterprise AI stack.",
          date: "Feb 2024",
          tag: "AI / LLMs",
          readTime: "6 min",
        },
        {
          title: "Modern Lakehouse Architectures with Databricks and Delta Lake",
          excerpt: "A practical analysis of when to use Medallion vs. Data Vault 2.0, and the trade-offs nobody mentions in the white papers.",
          date: "Jan 2024",
          tag: "Architecture",
          readTime: "10 min",
        },
      ],
    },

    contact: {
      sectionLabel: "Get In Touch",
      heading: "I work on data problems",
      headingAccent: "worth solving.",
      body: "If the problem is interesting and the impact is real, I'm in.",
    },
  },
} as const;
