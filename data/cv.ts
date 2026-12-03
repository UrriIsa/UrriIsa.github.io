export type LinkItem = { label: string; href?: string; icon: string };
export type Badge = { label: string; href?: string };

export type EntryItem = {
  title: string;
  subtitle: string;
  date: string;
  place?: string;
  bullets?: string[];
  badge?: Badge;
};

export type SectionItem = { title: string; items: EntryItem[] };

export const profile = {
  name: "Isaac Urrutia-Alfaro",
  photo: "/foto.jpg", // archivo en /public/foto.jpg
  bio: "Computer science student and researcher, bridging the gap between academia and industry. Focused on bioinformatics and theoretical computing.",
  links: [
    { label: "Mexico City, Mexico", icon: "📍" },
    { label: "UNAM", icon: "🏛️" },
    { label: "Website", href: "#", icon: "🔗" },
    { label: "Email", href: "mailto:urrrisaac@gmail.com", icon: "✉️" },
    { label: "Github", href: "https://github.com/UrriIsa", icon: "🐙" },
  ] satisfies LinkItem[],
};

export const sections: SectionItem[] = [
  {
    title: "Education",
    items: [
      {
        title: "Bachelor's Degree in Computer Science",
        subtitle: "Universidad Nacional Autónoma de México (UNAM)",
        date: "Aug 2024 – Jul 2028",
        place: "Mexico City",
        bullets: [
          "GPA: 3.66 / 4.0",
          "Coursework: Algorithm Analysis, Data Structures, Automata and Formal Languages, Linear Algebra, Discrete Estrcutures, Programing Languages.",
        ],
      },
      {
        title: "Computer Technician - Professional license in process ",
        subtitle: "Escuela Nacional Preparatoria No. 6, UNAM",
        date: "Aug 2022 - Jul 2024",
        place: "Mexico City",
        bullets: [
          "GPA: 3.84 / 4.0",
          "Coursework : Operating systems, Structured programming, Object-oriented programming, Databases",
        ],
      },
    ],
  },

  {
    title: "Research",
    items: [
      {
        title: "Undergraduate Research Assistant (Servicio Social) — Web Developing",
        subtitle: "Unidad de Informática para la Biodiversidad (UNIBIO), Instituto de Biología, UNAM",
        date: "May 2026 – Present",
        place: "Mexico City",
        bullets: [
            "Developing a full-stack web application to digitize, track and stramline specimen loan, process automation, entry and shipment workflows across national biological collections.",
            "Architecting relational database schemas and backend services (PHP, PostgreSQL) integrated with dynamic front-end interfaces to improve collection management efficiency."
        ],
      },

      {
        title : "Undergraduate Research Assistant (Servicio Social - Bachillerato) - Data Analyst",

        subtitle: "Xiloteca del Herbario Nacional de México, Instituto de Biología, UNAM",
        date: "Oct 2024 - May 2025",
        place: "Mexico City",
        bullets:[
            "Conducted curational and research support for the Xylarium, focusing on database cleaning, harmonization, and pipeline automation.",
            "Developed automation scripts and data visualization tool using R and google Apps Script (JavaScript) to streamline specimen management and inventory tracking.",
            "Co-author of scientific manuscript currently in preparation based on technological tools and specializes curation for biological collections."
        ],
        badge: { label: "Related Paper — coming soon" },
      },

      {
        title : "Research Intern",

        subtitle: "Departamento de Bioquímica y Biología Estructural, Instituto de Fisiología Celular (IFC), UNAM",
        date: "2023",
        place: "Mexico City",
        bullets:[
            "Performed laboratory and computational work, contributing to the construction of the alt2∆::NatMx4 mutant in the yeast Saccharomyces cerevisiae.",
            "Authored a technical report and presented a scientific poster at Universum Museum through the Jóvenes Hacia la Investigación (Youth Toward Research Program) program."
        ],
      },


    ],
  },

  {
    title: "Experience",
    items: [

        {
            title : "Proyecto PAPIME - Simulation Competition for Industrial Engineering Students",

            subtitle: "Facultad de Ingeniería, UNAM",
            date: "Aug 2026 - Dec 2026",
            bullets:[
                "Development of instructional materials to support simulation-based learning: (1) Translation of R code into Python, (2) GitHub user guide, (3) Creation of exercises for analyzing input data."
            ],
        },
    ],
  },








/*
  {
    title: "Selected Projects",
    items: [

        {
            title : "",

            subtitle: "",
            date: "",
            bullets:[
                ""
            ],
        },
    ],
  },
*/

];