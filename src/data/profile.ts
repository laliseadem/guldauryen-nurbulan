export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  employmentType?: string;
  period: string;
  duration: string;
  location: string;
  description: string;
  note?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  grade?: string;
  activities?: string;
  description?: string;
  highlights?: string[];
}

export interface ProjectSeedItem {
  title: string;
  role?: string;
  timeframe: string;
  association?: string;
  summary: string;
  link?: string;
}

export interface CertificationSeedItem {
  title: string;
  issuer: string;
  dateLabel: string;
  credentialId?: string;
  credentialUrl?: string;
  description?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  dateLabel: string;
  association?: string;
  description: string;
}

export interface VolunteeringItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  duration: string;
  cause: string;
  bullets: string[];
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  levelPercent: number;
}

export const PROFILE = {
  fullName: "Guldauryen Nurbulan",
  initials: "GN",
  headline:
    "Molecular Biology and Genetics Student | Former President, Fırat University International Student Community",
  opportunityBadge:
    "Open to internships & roles in crime investigation, forensic science & DNA work",
  location: "Elâzığ, Türkiye",
  email: "gulkanurbulan@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/guldauryen-nurbulan/",
  photoUrl: "/profile.jpg",
  photoAlt:
    "Portrait of Guldauryen Nurbulan, Molecular Biology and Genetics student",
  summaryParagraphs: [
    "I am a fourth-year (final-year) Molecular Biology and Genetics student studying in Türkiye as an international student with a strong academic background and active involvement in scientific and social initiatives.",
    "I previously served as the President of the Fırat University International Student Community and have been involved in official volunteer activities, where I developed leadership, teamwork, and intercultural communication skills in diverse environments.",
    "My academic interests focus on forensic genetics and medical genetics, and I actively participate in field-related seminars, academic events, and professional development programs to strengthen my scientific knowledge and research skills.",
    "I have maintained strong academic performance and have been awarded multiple international scholarships, including programs in Russia, Mongolia, and Türkiye. In addition, I have gained work experience in reception, translation, and part-time teaching, enhancing my adaptability, responsibility, and communication skills.",
    "I am highly motivated to pursue opportunities that combine scientific research, academic excellence, and social contribution.",
  ],
  focusAreas: [
    "Forensic Genetics",
    "Medical Genetics",
    "Molecular Biology",
    "DNA Extraction",
  ],
  stats: [
    { label: "Fırat University GPA", value: "3.70 / 4.00" },
    { label: "Erasmus+ Bucharest", value: "10 / 10" },
    { label: "Languages Spoken", value: "5" },
    { label: "Certifications", value: "6" },
  ],
  education: [
    {
      id: "firat-bsc",
      institution: "Fırat University",
      degree: "Bachelor's degree",
      field: "Molecular Biology",
      period: "October 2023 – August 2027",
      grade: "3.70",
      activities: "Scientific Seminars & Academic Workshop",
      description:
        "Academic interests focused on Forensic Genetics and Medical Genetics.",
    },
    {
      id: "upb-erasmus",
      institution:
        "National University of Science and Technology POLITEHNICA Bucharest",
      degree: "Erasmus+ Study Mobility Programme",
      field: "Molecular Biology and Genetics",
      period: "March 2026 – June 2026",
      grade: "10/10",
      activities:
        "Erasmus+ Student, International Academic Mobility, Intercultural Exchange",
      description:
        "Completed an Erasmus+ Study Mobility at the Faculty of Sciences, Physical Education and Informatics, University Centre of Pitești, Romania during the 2025–2026 academic year.",
    },
    {
      id: "firat-turkish-prep",
      institution: "Fırat University",
      degree: "Turkish Language Preparation Program",
      field: "Turkish Language",
      period: "October 2022 – August 2023",
      grade: "90/100",
      highlights: [
        "C1 level Turkish language proficiency",
        "Academic Turkish training (academic writing, reading, and presentation skills)",
        "Preparation for undergraduate education in Turkish",
      ],
    },
    {
      id: "zayed-high-school",
      institution: "Zayed School",
      degree: "High School Diploma",
      field: "Science-focused high school education",
      period: "September 2018 – June 2022",
      grade: "98/100",
    },
  ] satisfies EducationItem[],
  experience: [
    {
      id: "firat-president",
      organization: "Fırat University International Student Community",
      role: "President – International Student Community",
      employmentType: "Volunteer Leadership",
      period: "February 2025 – December 2025",
      duration: "11 months",
      location: "Elâzığ, Türkiye",
      description:
        "Volunteer leadership role representing international students at the university.",
    },
    {
      id: "firat-organizer",
      organization: "Fırat University International Student Community",
      role: "Organizer – International Student Community",
      employmentType: "Volunteer",
      period: "October 2024 – February 2025",
      duration: "5 months",
      location: "Elâzığ, Türkiye",
      description:
        "Organized student events and activities within the international student community.",
    },
    {
      id: "gelisen-cocuk",
      organization: "Gelişen çocuk",
      role: "English Teacher",
      employmentType: "Part-time",
      period: "August 2025 – October 2025",
      duration: "3 months",
      location: "Elâzığ, Türkiye",
      description:
        "Used simple vocabulary, daily expressions, and interactive activities.",
    },
    {
      id: "university-of-lodz",
      organization: "University of Lodz",
      role: "Erasmus+ Internship (Officially Accepted)",
      employmentType: "Internship",
      period: "August 2024 – September 2024",
      duration: "2 months",
      location: "Łódź, Łódzkie, Poland",
      description:
        "Officially accepted for an Erasmus+ internship at the University of Lodz, UNESCO Chair on Ecohydrology and Applied Ecology, under the supervision of Prof. Dr. Magdalena Urbaniak.",
      note: "Approved for August–September 2024; could not be realized due to visa-related timeline constraints beyond control.",
    },
    {
      id: "all-inn-hotel",
      organization: "ALL INN HOTEL",
      role: "Waitress",
      employmentType: "Part-time",
      period: "June 2024 – October 2024",
      duration: "5 months",
      location: "Istanbul, Türkiye",
      description: "Provided customer service in a fast-paced environment.",
    },
    {
      id: "pamuk-resort",
      organization: "Pamuk Resort, Mongolia",
      role: "Receptionist",
      employmentType: "Part-time",
      period: "May 2023 – September 2023",
      duration: "5 months",
      location: "Ölgiy, Bayan-Ölgii Province, Mongolia",
      description:
        "Developed strong customer service and problem-solving skills.",
    },
    {
      id: "makhsum-center",
      organization: "Makhsum Center",
      role: "Waitress",
      employmentType: "Part-time",
      period: "May 2022 – September 2022",
      duration: "5 months",
      location: "Ölgiy, Bayan-Ölgii Province, Mongolia",
      description: "Hospitality and customer service role.",
    },
  ] satisfies ExperienceItem[],
  volunteering: [
    {
      id: "elazig-genclik",
      role: "International Volunteer",
      organization: "Elazığ Gençlik Merkezi",
      period: "November 2024 – Present",
      duration: "Ongoing",
      cause: "Civil Rights and Social Action",
      bullets: [
        "Supported youth participation in social and sports activities.",
        "Assisted in organizing and coordinating events.",
        "Developed teamwork and communication skills.",
      ],
    },
    {
      id: "mongolian-red-cross",
      role: "Student Volunteer",
      organization: "Mongolian Red Cross Society",
      period: "October 2020 – October 2023",
      duration: "3 yrs 1 mo",
      cause: "Civil Rights and Social Action",
      bullets: [
        "Participated in environmental cleaning, community visits, and distribution of food and tea.",
        "Supported health awareness initiatives including blood donation support.",
        "Assisted in organizing seminars and educational activities.",
      ],
    },
  ] satisfies VolunteeringItem[],
  skills: {
    scientific: [
      "DNA Extraction",
      "Cell Biology",
      "Biochemistry",
      "Laboratory Skills",
      "Scientific Research",
      "Analytical Skills",
      "Bioinformatics (Basic)",
    ],
    leadershipAndCollaboration: [
      "Leadership",
      "Project Coordination",
      "Intercultural Communication",
      "Event Organization",
      "Public Speaking",
      "Teamwork",
      "Volunteering",
      "Microsoft Office",
    ],
  },
  languages: [
    { name: "Kazakh", proficiency: "Native or Bilingual", levelPercent: 100 },
    { name: "Mongolian", proficiency: "Native or Bilingual", levelPercent: 100 },
    { name: "Turkish", proficiency: "Full Professional (C1)", levelPercent: 90 },
    { name: "English", proficiency: "Limited Working", levelPercent: 55 },
    { name: "Russian", proficiency: "Limited Working", levelPercent: 55 },
  ] satisfies LanguageItem[],
  awards: [
    {
      id: "microbiology-day-2026",
      title: "Second Place – Microbiology Day (12th Edition)",
      issuer:
        "National University of Science and Technology POLITEHNICA Bucharest – Pitești University Center",
      dateLabel: "April 2026",
      association: "Fırat University",
      description:
        "Awarded second place for presenting “The Role of Gut Microbiota in Autism Spectrum Disorder (ASD)” during the 12th edition of Microbiology Day (Ziua Microbiologiei), organized by the Department of Natural Sciences.",
    },
    {
      id: "unides-4th-2025",
      title: "“Senin Rüyan Benim Dünyam” – 4th ÜNİDES Project",
      issuer: "Ministry of Youth and Sports of Türkiye (GSB)",
      dateLabel: "May 2025",
      association: "Fırat University International Student Community",
      description:
        "Project developed, written, and coordinated under the 4th ÜNİDES Program, covering planning, team coordination, and implementation of social responsibility activities with international students.",
    },
  ] satisfies AwardItem[],
  seedProjects: [
    {
      title: "“Gençlik Global Adımları” – 6th ÜNİDES Project",
      role: "Project Contributor",
      timeframe: "October 2025 – December 2025",
      association: "Fırat University International Student Community",
      summary:
        "Supported cross-institutional networking and promoted educational development through institutional visits and youth-focused seminar programming.",
    },
    {
      title: "“Senin Dünyan Benim Rüyam” Social Responsibility Project",
      role: "Project Coordinator",
      timeframe: "April 2025 – September 2025",
      association: "Fırat University International Student Community",
      summary:
        "Coordinated all aspects of the project approved and supported by the Ministry of Youth and Sports, targeting youth communities.",
    },
  ] satisfies ProjectSeedItem[],
  seedCertifications: [
    {
      title: "Erasmus+ | Strengthening Democratic Participation with Young People",
      issuer: "Erasmus+ Youth Programme",
      dateLabel: "September 2025",
      credentialId: "WK1S-1 RMN-UXNF-7KTP",
      credentialUrl: "https://www.youthpass.eu/verify",
      description:
        "Youth project focused on strengthening democratic participation, civic engagement, and active citizenship among young people.",
    },
    {
      title: "MBG & Biology Department: International Regulations and Requirements",
      issuer: "Acadezone",
      dateLabel: "July 2025",
      credentialId: "958243a6-cf0a-4750-8la3-e80bd6de718c",
      credentialUrl: "https://acadezone.com",
      description:
        "Webinar focused on international regulations and academic requirements for Molecular Biology and Genetics and Biology departments.",
    },
    {
      title: "TÜBİTAK 2237-A | Scientific Research Ethics and Skills",
      issuer: "TÜBİTAK",
      dateLabel: "October 2024",
      description:
        "Participation in the TÜBİTAK 2237-A scientific event titled “Improvement of Science and Research Ethics Skills of Associate and Undergraduate Students.”",
    },
    {
      title: "Social Cohesion & Awareness Training",
      issuer:
        "UNHCR & Presidency for Turks Abroad and Related Communities (YTB)",
      dateLabel: "April 2024",
      description:
        "Training focused on social cohesion and awareness within an international context, addressing migration, integration policies, and international relations.",
    },
    {
      title: "Brain Awareness Week Webinar",
      issuer: "Üsküdar University Neuroscience Club",
      dateLabel: "March 2024",
      description:
        "Webinar focusing on neuroscience awareness and education.",
    },
    {
      title: "Turkish Language Proficiency & Academic Turkish",
      issuer: "Fırat University TÖMER",
      dateLabel: "June 2023",
      credentialId: "83726544 / 338",
      description:
        "C1-level Turkish language proficiency with a score of 90/100, including Academic Turkish.",
    },
  ] satisfies CertificationSeedItem[],
} as const;
