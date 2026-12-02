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
          "GPA: 3.6 / 4.0",
          "Databases, Programming, Networks, Hardware Management",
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



  {
    title: "Teaching & Mentorship",
    items: [

        {
            title : "Web Development Course Mentoring and Proffesor",
            subtitle: "Escuela Nacional Preparatoria No.6 - Web Development course",
            date: "2026",
            bullets:[
                "Instructor for the Database and SQL module", 
                "A support website was developed to prevent students from dropping out of specialized technical programs."
            ],
            badge: {label:"See the project results", href:"https://github.com/UrriIsa/ENP6-CW26-E3/tree/develop"}
        },
        {
            title : "Web Development Course Mentoring and Proffesor",
            subtitle: "Escuela Nacional Preparatoria No.6 - Web Development course",
            date: "2025",
            bullets:[
                "Instructor for the JavaScript and CSS module.", 
                "An interactive music player was developed using the YouTube API"
            ],
            badge: {label:"See the project results", href:"https://github.com/UrriIsa/ENP6-CW25-E8"}
        },
    ],
  },


    {
    title: "Presentations",
    items: [

        {
            title : "Xilotecas en evolución: herramientas digitales y curaduría especializada para el futuro de las colecciones",

            subtitle: "XXIII Mexican Botanical Congress, Villahermosa, Tabasco, Mexico",
            date: "2025",
            
        },
        {
            title : "Rumbo a una nomenclatura actualizada: implementación de un código accesible para el usuario",

            subtitle: "Simposio de Estudiantes (SiEs) del Instituto de Biología UNAM, Categoría licenciatura.",

            date: "2025",
        },
        {
            title : "Automatización y Análisis de la Diversidad de Maderas en la Xiloteca-IB a través de R",

            subtitle: "Simposio de Estudiantes (SiEs) dentro del marco del 95 aniversario del Instituto de Biología UNAM, Categoría licenciatura.",

            date: "2024",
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
  {
    title: "Science Outreach & Community Engagement",
    items: [

        {
            title : "Science Communicator & Web Developer",

            subtitle: "Colectivo Impulso STEAM (STEAM Impulse Collective), Self-managed Youth Collective - INJUVE.",
            date: "Jun 2026 - Present",
            bullets:[
                "Co-founded and actively contribute to a self-managed youth collective supported by the Instituto de la Juventud INJUVE (Youth Institute) , dedicated to science outreach and STEAM education.",
                "Designed and developed the collective\’s interactive website using HTML, CSS, and JavaScript to promote scientific ethics, digital humanities, and open science among youth."
            ],
        },

        {
            title : "Academic Tutor - Jóvenes Hacia la Investigación",
            subtitle: "Xiloteca del Herbario Nacional de México, Instituto de Biología, UNAM",
            date: "2025",
            bullets:[
                "Academic tutor for a high school student in the \“Estancia Corta 2025\” program.",

                "Support with code review in R, documentation of functions and modules using roxygen2, and setting up workflows on GitHub."
            ],
            
        },
    ],
  },





  {
    title: "Awards and Honors",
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

];