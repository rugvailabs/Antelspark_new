export type TechCategory = {
  num: string;
  title: string;
  desc: string;
  items: string[];
};

export const TECH_CATEGORIES: TechCategory[] = [
  {
    num: "01",
    title: "BI & Reporting",
    desc: "Enterprise reporting platforms administered, optimised, and kept running in production.",
    items: [
      "IBM Cognos Analytics",
      "Tableau Server",
      "Microsoft SSRS",
      "Microsoft SSIS",
      "SQL Performance Tuning",
    ],
  },
  {
    num: "02",
    title: "Data Engineering",
    desc: "Pipelines, warehouses, and data models built for the queries your team actually runs.",
    items: [
      "Apache Airflow",
      "dbt",
      "Apache Spark",
      "Snowflake",
      "Google BigQuery",
      "Amazon Redshift",
      "Python & SQL",
    ],
  },
  {
    num: "03",
    title: "Cloud & DevOps",
    desc: "Infrastructure, CI/CD, and operational tooling that keep deployments routine.",
    items: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud Platform",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Jenkins",
    ],
  },
  {
    num: "04",
    title: "Managed IT Services",
    desc: "Day-to-day administration, monitoring, and support for the infrastructure you run on.",
    items: [
      "Server & Network Administration",
      "Endpoint Management",
      "Patch Management",
      "Backup & Disaster Recovery",
      "Helpdesk Support",
    ],
  },
  {
    num: "05",
    title: "Enterprise Integration",
    desc: "APIs, middleware, and data flows that connect enterprise systems reliably.",
    items: [
      "REST & SOAP APIs",
      "Enterprise Service Bus (ESB)",
      "ETL/ELT Integration",
      "EDI & B2B Exchange",
      "Apache Kafka",
      "RabbitMQ",
      "SSO & Identity Integration",
    ],
  },
  {
    num: "06",
    title: "Resource Augmentation",
    desc: "Skilled specialists embedded directly into your team and delivery roadmap.",
    items: [
      "Developers",
      "QA Engineers",
      "Data Specialists",
      "Cloud & DevOps Engineers",
      "BI Platform Specialists",
    ],
  },
];
