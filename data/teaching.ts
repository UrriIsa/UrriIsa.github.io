import type { SectionItem } from './cv';

export const sections:SectionItem[] = [
    {
        title: "Teaching & Mentorship",
        items: [

            {
                title : "Web Development Course Mentoring and Proffesor",
                subtitle: "Escuela Nacional Preparatoria No.6 - Web Development course",
                date: "2026",
                bullets:[
                    "Instructor for the Database and SQL module.", 
                    "The team I mentored created a support website to prevent students from dropping out of specialized technical programs."
                ],
                badge: {label:"See the project results", href:"https://github.com/UrriIsa/ENP6-CW26-E3/tree/develop"}
            },
            {
                title : "Web Development Course Mentoring and Proffesor",
                subtitle: "Escuela Nacional Preparatoria No.6 - Web Development course",
                date: "2025",
                bullets:[
                    "Instructor for the JavaScript and CSS module.", 
                    "The team I mentored developed an interactive music player using the YouTube API."
                ],
                badge: {label:"See the project results", href:"https://github.com/UrriIsa/ENP6-CW25-E8"}
            },
            {
                title : "Academic Tutor - Jóvenes Hacia la Investigación",
                subtitle: "Xiloteca del Herbario Nacional de México, Instituto de Biología, UNAM",
                date: "2025",
                bullets:[
                    "Academic tutor for a high school student in the “Jóvenes Hacia la Investigación” program as part of \“Estancia Corta 2025\” program.",
                    "Support with code review in R, documentation of functions and modules using roxygen2, and setting up workflows on GitHub."
                ],
                
            },
        ],
    },

      {
        title: "Science Outreach",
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
        ],
    },

]