export type Project = {
  title: string;
  duration: string | null;
  link: string | null;
  tagline: string | null;
  screenshots: { img: string; desc: string }[];
  technologies: string[];
};

// Earlier portfolio work. Screenshots live in public/assets/images/screenshots.
export const projects: Project[] = [
  {
    "title": "Velo Payments",
    "duration": "2 years",
    "link": null,
    "tagline": null,
    "screenshots": [
      {
        "img": "velo-sample.jpg",
        "desc": "Velo UI sample page (full screen)"
      }
    ],
    "technologies": [
      "ReactJS",
      "HTML / CSS",
      "Docker",
      "Storybook",
      "React Testing Library"
    ]
  },
  {
    "title": "Cyber Essentials",
    "duration": "3 months",
    "link": "http://www.cyberessentials.ncsc.gov.uk",
    "tagline": "A jekyll based website to be edited via a CMS for the Cyber Essentials government team.",
    "screenshots": [
      {
        "img": "cyberessentials_2.png",
        "desc": "Cyber Essentials Homepage (full screen)"
      },
      {
        "img": "cyberessentials_1.png",
        "desc": "Cyber Essentials Content page (mobile)"
      }
    ],
    "technologies": [
      "Jekyll",
      "Docker",
      "AWS",
      "HTML / CSS",
      "PHP",
      "Siteleaf",
      "Markdown"
    ]
  },
  {
    "title": "Cyber First (2018 Competition)",
    "duration": "3 months",
    "link": "http://www.cyberfirst.ncsc.gov.uk",
    "tagline": "A jekyll based website to be edited via a CMS for the New talent government team who run the annual Cyber First girls competition.",
    "screenshots": [
      {
        "img": "cyberfirst.jpg",
        "desc": "Cyber First Competition Homepage (full screen, 2018)"
      }
    ],
    "technologies": [
      "Jekyll",
      "Docker",
      "AWS",
      "HTML / CSS",
      "PHP",
      "Siteleaf"
    ]
  },
  {
    "title": "NCSC",
    "duration": "8 months",
    "link": "http://www.ncsc.gov.uk",
    "tagline": "Provided living style guide for developers to build the actual site from and supported the integration of the markup into the actual site build.",
    "screenshots": [
      {
        "img": "ncsc_samples.jpg",
        "desc": "Examples of site on different devices"
      },
      {
        "img": "ui_toolkit_ncsc.png",
        "desc": "Sample page of the style guide expanded code section as well as rendered example."
      }
    ],
    "technologies": [
      "HTML / CSS",
      "Javascript",
      "SASS",
      "AWS"
    ]
  },
  {
    "title": "Chat",
    "duration": "3 months",
    "link": null,
    "tagline": "A chat application for secure conversations. Bespoke functionality.",
    "screenshots": [
      {
        "img": "chat_home_fullscreen.jpeg",
        "desc": "Main Chat window"
      }
    ],
    "technologies": [
      "AngularJs",
      "HTML / CSS3",
      "Socket.IO",
      "XMPP",
      "strophe",
      "openfire"
    ]
  },
  {
    "title": "Bespoke OS Desktop Skin",
    "duration": "3 months",
    "link": null,
    "tagline": "An Operating system for secure environments with bespoke web based UI.",
    "screenshots": [
      {
        "img": "os_desktop.png",
        "desc": "Sample design of desktop appearance which was recreated in HTML and CSS."
      },
      {
        "img": "os_component.jpg",
        "desc": "Sample design of desktop appearance which was recreated in HTML and CSS."
      }
    ],
    "technologies": [
      "Ractive",
      "HTML / CSS3"
    ]
  },
  {
    "title": "Workflow Application",
    "duration": "3 months",
    "link": null,
    "tagline": "Document Workflow UI to manage assets and permissions and provide visible feedback when others have updaed content.",
    "screenshots": [
      {
        "img": "workflow_2.png",
        "desc": "Workflow file upload screen"
      },
      {
        "img": "workflow_1.png",
        "desc": "File workflow management screen"
      }
    ],
    "technologies": [
      "AngularJS",
      "HTML / CSS3"
    ]
  },
  {
    "title": "Various Components",
    "duration": "8 months",
    "link": null,
    "tagline": "Various components to be integrated into multiple larger applications. One was to provided a notifications button and dropdown list, the other was a form to provide justification for an action.",
    "screenshots": [
      {
        "img": "component_1.jpg",
        "desc": "Justification component"
      },
      {
        "img": "component_2.jpg",
        "desc": "Notifications component"
      }
    ],
    "technologies": [
      "ReactJS",
      "HTML / CSS3"
    ]
  },
  {
    "title": "IntelReveal",
    "duration": "3 weeks",
    "link": null,
    "tagline": "A rapid build prototype for a UI to allow searching for data, mapping data and visually displaying links between data on graphs and maps.",
    "screenshots": [
      {
        "img": "intelreveal_1.jpg",
        "desc": "IntelReveal search results and mapping data page."
      },
      {
        "img": "intelreveal_2.jpg",
        "desc": "Dashboard display 2 - filter contents on map and associated side panel"
      },
      {
        "img": "intelreveal_4.jpg",
        "desc": "Dashboard display 3 - using open maps API and Highcharts."
      }
    ],
    "technologies": [
      "HTML / CSS",
      "AngularJs",
      "HighCharts"
    ]
  },
  {
    "title": "CommsReveal",
    "duration": "4 months",
    "link": null,
    "tagline": "A analytics tool to map and visualise current data and provide preditions for future data trends based on changing factors.",
    "screenshots": [
      {
        "img": "Coms_1.1_screen.jpg",
        "desc": "Analysis page with interactive time range selector, and automatic 'play' option to show data changes in the chart over the highlighted time."
      },
      {
        "img": "Coms_1.2_screen.jpg",
        "desc": "Responsive grid dashboard."
      },
      {
        "img": "Coms_1.4_screen.jpg",
        "desc": "Projection chart"
      }
    ],
    "technologies": [
      "HTML / CSS",
      "AngularJs",
      "HighCharts"
    ]
  },
  {
    "title": "Symantec.Cloud",
    "duration": "4 Years",
    "link": null,
    "tagline": "Fully managing the primary website for Symantec.Cloud. The project went through 3 facelifts over a 4 year period. The site was build on a bespoke CMS written in C# which was developed and extended by myself to meet the requirements of the marketing team.",
    "screenshots": [],
    "technologies": [
      "HTML / CSS",
      "HighCharts",
      "C#.net",
      "SEO"
    ]
  }
];
