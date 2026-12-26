// Authentic institutional data scraped from https://gpcseoni.in (public pages, PDFs, and official orders).
// Student PII (personal phone numbers, email IDs, roll numbers) from spreadsheets is intentionally excluded.

window.GPC_DATA = {
  college: {
    name: "Government Polytechnic College, Seoni",
    shortName: "GPC Seoni",
    hindiName: "शासकीय पॉलीटेक्निक महाविद्यालय, सिवनी (म.प्र.)",
    established: 1964,
    address: "Barapathhar, Seoni – 480661, Madhya Pradesh, India",
    phones: ["07692-220568", "07692-223776"],
    emails: ["prinpoly.sni@mp.gov.in", "poly_seo@rediffmail.com"],
    affiliation: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV Diploma), Bhopal",
    approval: "All India Council for Technical Education (AICTE) & DTE, Madhya Pradesh",
    campusArea: "122,795 sq ft",
    builtUpArea: "64,736 sq ft",
    totalSeats: 240,
    branchesCount: 4,
    facebook: "https://www.facebook.com/govtpolyseoni/",
    instagram: "https://www.instagram.com/gpcseoniofficial/",
    vision: "To produce diploma engineers empowered with necessary technical knowledge, skills, and personality to strive for the betterment of society.",
    mission: [
      "Provide quality technical education and training to develop competent engineers for national development.",
      "Educate members of the rural community in order to bring them into the mainstream of society.",
      "Strengthen student intake mobilization across the region.",
      "Work toward NBA accreditation for all existing diploma programs.",
      "Develop facilities for vocational programs of international standard.",
      "Build inclusive facilities and programs for weaker sections and differently-abled students.",
      "Inculcate a strong culture of innovation and entrepreneurship.",
      "Enhance industry-institute interaction and campus placement outcomes.",
      "Pursue continuous modernization and removal of obsolescence across labs and curricula.",
      "Maintain a secure, clean, and green campus environment."
    ]
  },

  principal: {
    name: "Shri S. K. Ade",
    title: "Principal & Head of Department (Civil Engineering)",
    qualification: "M.Tech",
    experience: "39 Years",
    photo: "assets/opt/principal.jpg",
    message: [
      "I am pleased to welcome students, parents, alumni, and industry partners to the official digital portal of Government Polytechnic College, Seoni (M.P.), established in 1964.",
      "Started initially with a single discipline — Civil Engineering — our institution now offers four three-year full-time diploma engineering branches, each with an approved intake of 60 students.",
      "Across more than six decades, our focus has remained rooted in practical technical competence: well-equipped laboratories, spacious smart classrooms, a rich central library, secure residential hostels, and an active Training & Placement Cell guiding graduates into core engineering careers and higher education."
    ]
  },

  tpo: {
    name: "Shri R. K. Dubey",
    title: "Head of Department & Training and Placement Officer",
    qualification: "M.Tech, B.E.",
    photo: "assets/opt/rk-dubey.jpg",
    activities: [
      "On-campus, off-campus, and pool campus recruitment drives",
      "Technical industrial visits and hands-on plant exposure",
      "Mandatory industrial training coordination with core industries",
      "Career guidance seminars, aptitude workshops, and expert lectures"
    ]
  },

  departments: [
    {
      id: "civil",
      code: "CE",
      name: "Civil Engineering",
      established: "1964 (Founding Branch)",
      intake: 60,
      duration: "3 Years (6 Semesters)",
      image: "assets/opt/civil-class.jpg",
      head: "Shri S. K. Ade",
      headNote: "Our founding discipline since 1964, training diploma engineers in surveying, structural analysis, construction materials, hydraulics, and public infrastructure.",
      overview: "Civil Engineering was the first branch launched when Government Polytechnic College, Seoni opened in 1964. Students receive rigorous grounding in land surveying, soil mechanics, fluid mechanics, structural testing, and field engineering — preparing graduates for both public works departments (WRD, RES, PHE) and leading infrastructure firms such as L&T ECC, Tata Projects, UltraTech Cement, and Strata Geosystems.",
      highlights: [
        "Founding department of GPC Seoni (est. 1964)",
        "Highest recorded package: 6.13 LPA (2022–23)",
        "Regular placements with WRD, RES, PHE, L&T ECC, UltraTech & AMNS India",
        "Dedicated surveying, soil, hydraulics, and material testing laboratories"
      ],
      labs: [
        { name: "Applied Mechanics Lab", detail: "Supports practical experimentation on foundational principles of statics, dynamics, and structural equilibrium." },
        { name: "Surveying Lab", detail: "Equipped with theodolites, dumpy levels, plane tables, and field instruments for comprehensive land surveying training." },
        { name: "Hydraulics Lab", detail: "Provides hands-on understanding of fluid mechanics, flow measurement, and hydraulic principles." },
        { name: "Soil Mechanics Lab", detail: "Geotechnical testing including Universal Testing Machine (UTM), California Bearing Ratio (CBR) apparatus, and plate load testing." },
        { name: "Material Testing & Structures Lab", detail: "Strength testing of construction materials and experimental analysis of structural member behavior." }
      ],
      faculty: [
        { name: "Shri S. K. Ade", role: "Head of Department & Principal", qual: "M.Tech", exp: "39 yrs" },
        { name: "Shri P. S. Baghel", role: "Lecturer", qual: "M.Tech", exp: "15 yrs" },
        { name: "Mr. Arihant Faujdar", role: "Lecturer", qual: "B.E.", exp: "9 yrs" },
        { name: "Mr. Deepak Soni", role: "Guest Lecturer", qual: "M.E.", exp: "3 yrs" },
        { name: "Mr. Rahul Ahirwar", role: "Guest Lecturer", qual: "B.E.", exp: "2 yrs" },
        { name: "Mr. Lokesh Lilhare", role: "Guest Lecturer", qual: "B.E.", exp: "1 yr" },
        { name: "Mr. N. K. Meshram", role: "Junior Instructor", qual: "B.E.", exp: "30 yrs" },
        { name: "Mr. V. J. Rohi", role: "Lab Technician", qual: "Certificate", exp: "35 yrs" }
      ],
      placementSummary: "40 students placed across 2019–24 · Peak 6.13 LPA"
    },
    {
      id: "mechanical",
      code: "ME",
      name: "Mechanical Engineering",
      established: "Core Branch",
      intake: 60,
      duration: "3 Years (6 Semesters)",
      image: "assets/opt/mech-class.jpg",
      head: "Shri Devesh Mehra",
      headNote: "Our strongest recruiting discipline, equipping students in CNC machining, CAD drafting, thermal engineering, manufacturing processes, and industrial maintenance.",
      overview: "The Department of Mechanical Engineering equips students to design, manufacture, test, and maintain mechanical systems across automotive, power, and heavy engineering sectors. Backed by experienced workshop instructors and CNC/CAD facilities, Mechanical Engineering consistently leads campus placement volume with recruiters including Maruti Suzuki, L&T, Mahindra & Mahindra, John Deere, Cummins India, Subros, AMNS India, and Yokohama Tyres.",
      highlights: [
        "200 students placed across 2019–24 — highest campus placement volume",
        "4.75 LPA offer tier at Maruti Suzuki India Ltd. (2023–24 cohort)",
        "Dedicated CNC lathe, CNC trainer, and AutoCAD laboratories",
        "Experienced team of 5 long-serving workshop instructors (20 yrs each)"
      ],
      labs: [
        { name: "CNC Lab", detail: "Equipped with a CNC lathe machine, CNC trainer, desktop computers, and precision tooling for Computer Numerical Control machining." },
        { name: "AutoCAD Lab", detail: "Dedicated workstation facility building proficiency in computer-aided drafting and 2D/3D mechanical design." },
        { name: "Combined Mechanical Lab", detail: "Covers Automobile Engineering, Refrigeration & Air Conditioning, Theory of Machines, Thermal Engineering, and Industrial Engineering." },
        { name: "EMMP & Maintenance Technology Lab", detail: "Hands-on training in engineering measurements, metrology fundamentals, and industrial machine maintenance practices." },
        { name: "Environmental Engineering Lab", detail: "Experiments exploring environmental engineering principles relevant to industrial sustainability." }
      ],
      faculty: [
        { name: "Shri Devesh Mehra", role: "Lecturer (In-charge)", qual: "M.Tech, B.E.", exp: "14 yrs" },
        { name: "Smt. Bhavani Sahu", role: "Lecturer", qual: "M.Tech, B.E.", exp: "11 yrs" },
        { name: "Mr. Bhuvneshwar Tekam", role: "Lecturer", qual: "M.E., B.E.", exp: "9 yrs" },
        { name: "Mr. Ayush Agarwal", role: "Lecturer", qual: "M.E.", exp: "9 yrs" },
        { name: "Mr. Ramji Saket", role: "Guest Lecturer", qual: "M.E.", exp: "3.5 yrs" },
        { name: "Mr. Yogesh Patel", role: "Guest Lecturer", qual: "M.E.", exp: "3.5 yrs" },
        { name: "Mr. Alok Ekka", role: "Draftsman", qual: "B.E.", exp: "15 yrs" },
        { name: "Mr. Rajkumar Kanojiya", role: "Workshop Instructor", qual: "Certificate", exp: "20 yrs" },
        { name: "Mr. Braj Kumar Markam", role: "Workshop Instructor", qual: "Certificate", exp: "20 yrs" },
        { name: "Mr. Pramod Kumar Birole", role: "Workshop Instructor", qual: "Certificate", exp: "20 yrs" },
        { name: "Mr. Nukesh Gabhane", role: "Workshop Instructor", qual: "Certificate", exp: "20 yrs" },
        { name: "Mr. K. L. Sirsam", role: "Workshop Instructor", qual: "Certificate", exp: "20 yrs" }
      ],
      placementSummary: "200 students placed across 2019–24 · Peak 4.50–4.75 LPA"
    },
    {
      id: "electrical",
      code: "EE",
      name: "Electrical Engineering",
      established: "Core Branch",
      intake: 60,
      duration: "3 Years (6 Semesters)",
      image: "assets/opt/ele-class.jpg",
      head: "Shri K. K. Meshram",
      headNote: "Focusing on electrical machines, power systems, generation-transmission-distribution, power electronics, and instrumentation.",
      overview: "The Department of Electrical Engineering prepares diploma engineers for careers in power generation, grid utilities, industrial automation, and renewable energy. Faculty members bring 15+ years of core academic experience, guiding students across machines, traction, power electronics, instrumentation, and high-voltage testing — with recruiters including Cummins India, Hero Future Energies, JSW, AMNS India, CEAT, JK Tyre, Yazaki, and MPSEB.",
      highlights: [
        "139 students placed across 2019–24",
        "Strong placement ties with Cummins, JSW, Yazaki, AMNS & Hero Future Energies",
        "Broad practical coverage from DC/induction machines to GTD and power electronics",
        "Experienced core faculty averaging 15 years of teaching"
      ],
      labs: [
        { name: "Combined Electrical Engineering Lab", detail: "Integrates Machine Lab, Electric Traction, Utilization of Electrical Power, GTD / PSOP, Electrical Instrumentation & Measurement (EIMTL), Basic Electrical & Circuits (BEEM), Electrical Workshop, and Power Electronics." },
        { name: "Testing & Measurement Equipment", detail: "Includes oil testing kits, high current sources, induction & DC motors, bridge circuits, megger testers, LVDT trainers, and relay testing units." }
      ],
      faculty: [
        { name: "Shri K. K. Meshram", role: "In-charge HOD & Hostel Superintendent", qual: "M.E.", exp: "15 yrs" },
        { name: "Shri K. L. Barasiya", role: "Lecturer", qual: "M.E.", exp: "15 yrs" },
        { name: "Shri V. N. Sharma", role: "Lecturer", qual: "M.E.", exp: "15 yrs" },
        { name: "Shri M. S. Ayyar", role: "Lecturer", qual: "M.E.", exp: "15 yrs" },
        { name: "Miss Riya Rawat", role: "Guest Lecturer", qual: "M.Tech", exp: "1 yr" },
        { name: "Mr. P. M. Choudhary", role: "Lab Technician", qual: "—", exp: "30 yrs" },
        { name: "Mr. B. S. Dahiya", role: "Maintenance Technician", qual: "—", exp: "15 yrs" },
        { name: "Mr. C. R. Markam", role: "Electrician", qual: "—", exp: "20 yrs" }
      ],
      placementSummary: "139 students placed across 2019–24 · Peak 3.50 LPA"
    },
    {
      id: "cse",
      code: "CSE",
      name: "Computer Science & Engineering",
      established: "Computing Branch",
      intake: 60,
      duration: "3 Years (6 Semesters)",
      image: "assets/opt/cs-class.jpg",
      head: "Shri Ashish Kumar Maravi",
      headNote: "Committed to 'computing for all' — building strong foundations in programming, hardware troubleshooting, software systems, and emerging technologies.",
      headPhoto: "assets/opt/ashish-maravi.jpg",
      overview: "Computer Science & Engineering trains diploma students in fundamental and applied computing, software development, Java programming, computer hardware assembly, networking, and ethical technology practices. As shared from the HOD's desk, the department actively fosters interdisciplinary projects, industry-academia collaboration, and practical readiness for both software roles and higher engineering studies (B.Tech via lateral entry).",
      highlights: [
        "Three dedicated computing labs: Software, Hardware & Java Programming",
        "49 desktop computers & 7 printers across core department labs",
        "Smart classroom equipped with interactive digital projection",
        "Active student leadership in campus web & technical initiatives"
      ],
      labs: [
        { name: "Computer Software Lab (105.04 sq m / dept. record)", detail: "Hands-on software development lab equipped with 17 desktop computers, 3 printers, and core development tools." },
        { name: "Computer Hardware Lab (69.1 sq m / dept. record)", detail: "Assembly, interfacing, and troubleshooting practice with 17 desktop computers, 2 printers, and discrete hardware components." },
        { name: "Java Programming Lab (63.79 sq m / dept. record)", detail: "Specialized programming facility with 15 desktop computers and 2 printers for object-oriented coding and lab practicals." }
      ],
      faculty: [
        { name: "Shri Ashish Kumar Maravi", role: "Sr. Lecturer & In-charge HOD", qual: "M.E. / M.Tech", exp: "15 yrs" },
        { name: "Mr. Vicky Patil", role: "Lecturer", qual: "B.E.", exp: "9 yrs" },
        { name: "Mr. Ram Kishor Kourav", role: "Guest Lecturer", qual: "M.E.", exp: "3.5 yrs" },
        { name: "Mrs. Sarita Gurbele", role: "Guest Lecturer", qual: "M.E.", exp: "3.5 yrs" },
        { name: "Mrs. Manisha Jaitwar", role: "Guest Lecturer", qual: "M.E.", exp: "3.5 yrs" },
        { name: "Mrs. Jyoti Hanwat", role: "Guest Lecturer", qual: "M.E.", exp: "3.5 yrs" },
        { name: "Mr. B. K. Uikey", role: "Lab Technician", qual: "M.Sc.", exp: "20 yrs" }
      ],
      placementSummary: "16 students placed across 2019–24 · Strong lateral-entry B.Tech progression"
    },
    {
      id: "humanities",
      code: "HUM",
      name: "Department of Humanities & Applied Sciences",
      established: "Foundation Dept.",
      intake: 240,
      duration: "First-Year Core",
      image: "assets/opt/smart-class.jpg",
      head: "Smt. Bhavani Sahu",
      headNote: "Building essential foundations in Applied Physics, Applied Chemistry, Applied Mathematics, and Communication Skills across all four engineering branches.",
      overview: "The Department of Humanities & Applied Sciences serves every incoming diploma engineer at GPC Seoni. Beyond strong instruction in Applied Mathematics, Applied Physics, Applied Chemistry, and Communication Skills, faculty cultivate interpersonal confidence, technical writing, group discussion, and presentation abilities to prepare students for a 21st-century industrial workplace.",
      highlights: [
        "Serves all 240 incoming diploma students annually",
        "Dedicated Physics, Chemistry & Communication Language Labs",
        "Integrates group discussions, presentations & market analysis tasks"
      ],
      labs: [
        { name: "Applied Physics Lab", detail: "Foundational mechanics, optics, and electricity experiments for first-year diploma cohorts." },
        { name: "Applied Chemistry Lab", detail: "Analytical chemistry, water testing, and materials experiments supporting core engineering branches." },
        { name: "Language & Communication Lab", detail: "Develops English fluency, technical communication, interview readiness, and presentation confidence." }
      ],
      faculty: [
        { name: "Smt. Bhavani Sahu", role: "In-charge HOD", qual: "B.E., M.E.", exp: "15 yrs" },
        { name: "Shri Abhishek Sen", role: "Guest Lecturer (English)", qual: "M.A. English Literature", exp: "12 yrs" },
        { name: "Miss Nivedita Awadhwal", role: "Guest Lecturer (Physics)", qual: "M.Sc. Physics", exp: "12 yrs" },
        { name: "Miss Prachi Shukla", role: "Guest Lecturer (Chemistry)", qual: "M.Sc. Chemistry", exp: "9 yrs" },
        { name: "Mrs. Narayani Tiwari", role: "Guest Lecturer (Mathematics)", qual: "M.Sc. Mathematics", exp: "3 yrs" },
        { name: "Shri D. L. Gour", role: "Lab Technician", qual: "—", exp: "20 yrs" }
      ],
      placementSummary: "Supports all 4 diploma engineering branches"
    }
  ],

  // Verified from official Placementdata.pdf (2019–20 to 2023–24)
  placements: [
    {
      year: "2019–20",
      totalPlaced: 66,
      companiesVisited: 24,
      branches: [
        { code: "CE", name: "Civil", placed: 6, companies: 5, high: 3.75, low: 1.5, avg: 2.62, recruiters: "Tata Projects, UltraTech, Strata Geosystems, L&T ECC, AMNS" },
        { code: "ME", name: "Mechanical", placed: 36, companies: 10, high: 3.50, low: 1.5, avg: 2.50, recruiters: "Suzuki Motors, M&M, Yazaki, John Deere, Sigma, CEAT, AMNS, Cummins, JSW, JK Tyre" },
        { code: "EE", name: "Electrical", placed: 21, companies: 7, high: 2.75, low: 1.5, avg: 2.12, recruiters: "Yazaki, Sigma, CEAT, AMNS, Cummins, JSW, JK Tyre" },
        { code: "CSE", name: "CS & Engg.", placed: 3, companies: 2, high: 1.80, low: 1.5, avg: 1.65, recruiters: "CEAT, AMNS" }
      ]
    },
    {
      year: "2020–21",
      totalPlaced: 95,
      companiesVisited: 23,
      branches: [
        { code: "CE", name: "Civil", placed: 3, companies: 4, high: 4.00, low: 2.1, avg: 3.05, recruiters: "UltraTech Cement, Strata Geosystems, L&T ECC, AMNS" },
        { code: "ME", name: "Mechanical", placed: 47, companies: 10, high: 3.50, low: 1.5, avg: 2.50, recruiters: "Suzuki, M&M, Yazaki, John Deere, Sigma, CEAT, AMNS, Cummins, JSW, JK Tyre" },
        { code: "EE", name: "Electrical", placed: 42, companies: 7, high: 3.50, low: 1.5, avg: 2.50, recruiters: "Yazaki, Sigma, CEAT, AMNS, Cummins, JSW, JK Tyre" },
        { code: "CSE", name: "CS & Engg.", placed: 3, companies: 2, high: 1.80, low: 1.5, avg: 1.65, recruiters: "CEAT, AMNS" }
      ]
    },
    {
      year: "2021–22",
      totalPlaced: 71,
      companiesVisited: 21,
      branches: [
        { code: "CE", name: "Civil", placed: 4, companies: 3, high: 3.75, low: 2.17, avg: 2.96, recruiters: "Strata Geosystems, L&T ECC, AMNS" },
        { code: "ME", name: "Mechanical", placed: 34, companies: 9, high: 3.25, low: 1.8, avg: 2.52, recruiters: "M&M, Yazaki, John Deere, Sigma, CEAT, AMNS, Cummins, JSW, JK Tyre" },
        { code: "EE", name: "Electrical", placed: 29, companies: 7, high: 3.25, low: 1.8, avg: 2.52, recruiters: "Yazaki, Sigma, CEAT, AMNS, Cummins, JSW, JK Tyre" },
        { code: "CSE", name: "CS & Engg.", placed: 4, companies: 2, high: 2.17, low: 1.8, avg: 1.98, recruiters: "CEAT, AMNS, JK Tyre" }
      ]
    },
    {
      year: "2022–23",
      totalPlaced: 115,
      companiesVisited: 25,
      branches: [
        { code: "CE", name: "Civil", placed: 17, companies: 5, high: 6.13, low: 2.2, avg: 4.16, recruiters: "WRD, RES, PHE, L&T ECC, AMNS" },
        { code: "ME", name: "Mechanical", placed: 52, companies: 10, high: 4.50, low: 2.2, avg: 3.35, recruiters: "Maruti Suzuki, M&M, Yazaki, John Deere, Sigma, CEAT, AMNS, Cummins, JSW, TPEM" },
        { code: "EE", name: "Electrical", placed: 41, companies: 7, high: 2.50, low: 2.2, avg: 2.35, recruiters: "Yazaki, Sigma, CEAT, AMNS, Cummins, JSW, JK Tyre" },
        { code: "CSE", name: "CS & Engg.", placed: 5, companies: 3, high: 2.20, low: 1.8, avg: 2.00, recruiters: "CEAT, AMNS, Yokohama Tyres" }
      ]
    },
    {
      year: "2023–24",
      totalPlaced: 48,
      companiesVisited: 19,
      branches: [
        { code: "CE", name: "Civil", placed: 10, companies: 4, high: 4.00, low: 2.52, avg: 3.26, recruiters: "L&T ECC, AMNS, UltraTech, Strata Geosystems" },
        { code: "ME", name: "Mechanical", placed: 31, companies: 8, high: 4.50, low: 2.20, avg: 3.35, recruiters: "Maruti Suzuki, John Deere, CEAT, AMNS, Cummins, JSW, JK Tyre, Subros" },
        { code: "EE", name: "Electrical", placed: 6, companies: 5, high: 2.75, low: 1.80, avg: 2.27, recruiters: "CEAT, AMNS, Cummins, JSW, JK Tyre" },
        { code: "CSE", name: "CS & Engg.", placed: 1, companies: 2, high: 2.20, low: 1.80, avg: 2.00, recruiters: "CEAT, AMNS" }
      ]
    }
  ],

  recruiters: [
    "Maruti Suzuki India",
    "L&T ECC",
    "Tata Projects",
    "UltraTech Cement",
    "Mahindra & Mahindra",
    "John Deere",
    "Cummins India",
    "JSW Group",
    "AMNS India",
    "CEAT Tyres",
    "JK Tyre",
    "Yokohama Tyres",
    "Subros",
    "Yazaki",
    "Strata Geosystems",
    "Birla OPUS",
    "Hero Future Energies",
    "WRD · RES · PHE (Govt.)"
  ],

  notices: [
    {
      id: "admission-c17",
      category: "Admissions",
      date: "May 2025",
      title: "DTE M.P. Online Diploma Counseling Schedule (Session 2025–26, C-17)",
      summary: "Official Directorate of Technical Education, M.P. first-round schedule covering online registration (30 Apr – 1 Jun), edit window, choice filling, merit list (6 Jun), and college reporting (10–15 Jun).",
      docUrl: "assets/docs/admission_info.jpeg",
      docLabel: "View Official Counseling Notice",
      type: "image"
    },
    {
      id: "sports-meet",
      category: "Campus Life",
      date: "Feb 2025",
      title: "Annual Sports Meet 2024–25 Schedule & Coordinators",
      summary: "Competitions in Cricket, Volleyball, Table Tennis, Chess, and Carrom scheduled 5–13 March 2025. Open to both boys and girls across all diploma branches.",
      docUrl: "assets/docs/sports_info.jpeg",
      docLabel: "View Sports Notice",
      type: "image"
    },
    {
      id: "tender-trees",
      category: "Tender",
      date: "Official Notice",
      title: "वृक्षों के विक्रय हेतु निविदा (Tender Notice for Tree Auction)",
      summary: "Public tender notice issued by the Office of the Principal, Government Polytechnic College, Seoni regarding sale of campus trees.",
      docUrl: "assets/docs/nivida.jpg",
      docLabel: "View Tender Notice",
      type: "image"
    },
    {
      id: "placement-report",
      category: "Placements",
      date: "2019–2024",
      title: "Five-Year Campus Placement Data Report (Signed by Principal)",
      summary: "Branch-wise record of students placed, companies visited, and highest / lowest / average packages offered across academic years 2019–20 through 2023–24.",
      docUrl: "assets/docs/Placementdata.pdf",
      docLabel: "Open Placement PDF",
      type: "pdf"
    }
  ],

  syllabusLinks: [
    { sno: "01", title: "AICTE-Based OCBC 2023 Curriculum", url: "https://www.rgpvdiploma.in/Academics/AICTEBased.aspx" },
    { sno: "02", title: "Outcome-Based Curriculum 2019 (OCBC)", url: "https://www.rgpvdiploma.in/Academics/OutcomeBased.aspx" },
    { sno: "03", title: "OCBC 2022 Scheme & Syllabus — First Sem (Group A)", url: "https://www.rgpvdiploma.in/PDF/GROUPA.pdf" },
    { sno: "04", title: "OCBC 2022 Scheme & Syllabus — First Sem (Group B)", url: "https://www.rgpvdiploma.in/PDF/GROUPB.pdf" },
    { sno: "05", title: "Current RGPV Scheme & Syllabus Portal", url: "https://www.rgpvdiploma.in/UploadContent/frm_ViewScheme.aspx?id=@@$$" },
    { sno: "06", title: "Archive / Old Scheme & Syllabus", url: "https://www.rgpvdiploma.in/UploadContent/frm_OLDScheme.aspx" }
  ],

  scholarships: [
    {
      name: "AICTE Pragati Scholarship",
      audience: "Girl students pursuing diploma technical education",
      url: "https://www.aicte-india.org/sites/default/files/stdc/Pragati/AICTE%20Pragati%20Scheme%20Guidelines_Diploma.pdf"
    },
    {
      name: "AICTE Saksham Scholarship",
      audience: "Differently-abled students enrolled in AICTE-approved diplomas",
      url: "https://www.aicte-india.org/sites/default/files/stdc/AICTE%20Saksham%20Scheme%20Guidelines_Diploma.pdf"
    },
    {
      name: "Post-Matric Scholarship (M.P.)",
      audience: "Eligible SC, ST & OBC students as per Madhya Pradesh norms",
      url: "https://dte.mponline.gov.in/portal/services/onlinecounselling/counshomepage/home.aspx"
    },
    {
      name: "मुख्यमंत्री जन कल्याण (शिक्षा प्रोत्साहन) योजना",
      audience: "Madhya Pradesh state tuition & education support under Sambal Yojana",
      url: "https://www.medhavikalyan.mp.gov.in/SambalScholarship/Documents/pdf/Introduction%20of%20the%20scheme.pdf"
    }
  ],

  committees: [
    {
      id: "icc",
      title: "Internal Complaint Committee (ICC)",
      orderRef: "Ref. शापामसि/स्था/2024/196 · Dated 29/01/2024",
      statute: "Constituted under Section 4 of the Sexual Harassment of Women at Workplace (Prevention, Prohibition & Redressal) Act, 2013.",
      chair: "Smt. Bhavani Sahu (President, Lecturer Mech. Engg.)",
      docUrl: "assets/docs/ICC.jpg",
      members: [
        ["Smt. Bhavani Sahu", "Lecturer, Mech. Engg.", "President"],
        ["Shri R. K. Dubey", "HOD TPO", "Member"],
        ["Shri K. K. Meshram", "HOD Electrical Engg.", "Member"],
        ["Shri Ashish Kumar Maravi", "HOD CSE", "Member"],
        ["Ms. Shishibala Dehariya", "NGO Representative", "Member"],
        ["Ku. Sarita Gurbele", "Guest Faculty, CSE", "Member"],
        ["Ku. Jyoti Hanwat", "Guest Faculty, CSE", "Member"],
        ["Ku. Prachi Shukla", "Guest Faculty, Chemistry", "Member"],
        ["Smt. Narayani Tiwari", "Guest Faculty, Maths", "Member"],
        ["Smt. Manisha Jaitwar", "Guest Faculty, CSE", "Member"],
        ["Smt. Kusum Dehariya & Smt. Champa Sirsam", "Staff Representatives", "Members"],
        ["Hardika Bhalavi, Pragya Choudhari, Shruti Dubey, Roshni Komalwar", "Student Representatives (3rd Year)", "Members"]
      ]
    },
    {
      id: "antirag",
      title: "Anti-Ragging & Discipline Committee",
      orderRef: "Ref. शापामसि/छावि/2024/192 · Dated 29/01/2024",
      statute: "Constituted under DTE Bhopal Order No. 2026 & Govt. of M.P. directives to maintain a strictly ragging-free, disciplined campus.",
      chair: "Shri R. K. Dubey (Chairperson, HOD TPO) · Alt: Shri K. K. Meshram",
      docUrl: "assets/docs/ANTIRAG.jpg",
      members: [
        ["Shri R. K. Dubey", "HOD TPO", "Chairperson"],
        ["Shri K. K. Meshram", "I/C HOD Electrical / Hostel Supt.", "Member"],
        ["Shri Devesh Mehra", "I/C HOD Mechanical Engg.", "Member"],
        ["Shri P. S. Baghel", "Lecturer, Civil Engg.", "Member"],
        ["Shri A. K. Maravi", "I/C HOD Computer Science", "Member"],
        ["Shri V. S. Sharma, M. S. Ayyar, K. L. Barasiya", "Lecturers, Electrical & Mech.", "Members"],
        ["Smt. Bhavani Sahu, Bhuvneshwar Tekam, Ayush Agarwal, Vicky Patil", "Faculty Representatives", "Members"],
        ["Shri N. K. Meshram, B. K. Uikey, Pramod Marskole, V. K. Dhurvey", "Instructional & Admin Staff", "Members"],
        ["Aakashdeep Dohre, Aman Rajput, Shruti Dubey, Shubham Singh", "Student Representatives", "Members"]
      ]
    },
    {
      id: "stsc",
      title: "SC/ST & Grievance Redressal Committee",
      orderRef: "Ref. शापामसि/स्था/2024/198 · Dated 29/01/2024",
      statute: "AICTE-guided committee ensuring equitable redressal, welfare, and fair academic environment for all students and staff.",
      chair: "Shri R. K. Dubey (HOD TPO)",
      docUrl: "assets/docs/STSC.jpg",
      members: [
        ["Shri R. K. Dubey", "HOD TPO", "TPO Deptt."],
        ["Shri A. Maravi", "Lecturer, CSE", "CSE Deptt."],
        ["Mr. Vicky Patil", "Lecturer, CSE", "CSE Deptt."],
        ["Shri M. S. Ayyar", "Lecturer, Electrical Engg.", "EE Deptt."],
        ["Smt. B. Sahu", "Lecturer, Mech. Engg.", "ME Deptt."],
        ["Shri Ayush Agrawal", "Lecturer, Mech. Engg.", "ME Deptt."]
      ]
    }
  ],

  gallery: [
    { src: "assets/opt/entrance-portico.jpg", cat: "campus", title: "Main Entrance Portico", caption: "Government Polytechnic College, Seoni — academic block entrance" },
    { src: "assets/opt/campus-aerial.jpg", cat: "campus", title: "Aerial Campus & Solar Array", caption: "Rooftop solar installation above the main academic wing" },
    { src: "assets/opt/campus-wide.jpg", cat: "campus", title: "Seoni Campus Grounds", caption: "122,795 sq ft campus situated in Barapathhar, Seoni" },
    { src: "assets/opt/hostel-boys.jpg", cat: "campus", title: "Boys Hostel – 2", caption: "On-campus residential accommodation with recreation grounds" },
    { src: "assets/opt/library.jpg", cat: "campus", title: "Central Library", caption: "Approx. 8,000 books, Book Bank facility & reading section" },
    { src: "assets/opt/gal-event1.jpg", cat: "events", title: "Republic Day Celebration", caption: "Flag hoisting ceremony with faculty, staff, and students" },
    { src: "assets/opt/gal-engineers-day.jpg", cat: "events", title: "Engineers' Day Tribute", caption: "Garlanding the bust of Bharat Ratna Sir M. Visvesvaraya" },
    { src: "assets/opt/gal-golden-jubilee.jpg", cat: "events", title: "Golden Jubilee Memorial", caption: "Commemorating 50+ years of technical education (1964–2014+)" },
    { src: "assets/opt/gal-poly-family.jpg", cat: "people", title: "GPC Seoni Faculty & Staff", caption: "Annual group portrait of the polytechnic family" },
    { src: "assets/opt/gal-award1.jpg", cat: "events", title: "Student Honours & Certificates", caption: "Principal presenting merit awards and trophies to diploma students" },
    { src: "assets/opt/gal-function1.jpg", cat: "events", title: "Certificate Distribution", caption: "Recognizing excellence in sports and co-curricular events" },
    { src: "assets/opt/gal-sports1.jpg", cat: "activities", title: "Campus Awareness & Art", caption: "Student creative competition held on campus" }
  ],

  feedbackCriteria: [
    "Has the teacher covered the entire syllabus as prescribed by RGPV / College?",
    "Has the teacher covered relevant topics beyond the syllabus?",
    "Has the teacher explained the concepts clearly?",
    "Has the teacher encouraged students to ask questions?",
    "Motivation and inspiration provided for students to learn?",
    "Support for the development of students' practical skills?",
    "Clarity of expectations communicated to students?",
    "Feedback provided on students' academic progress?",
    "Willingness to offer help and advice to students?"
  ],

  feedbackFaculty: [
    "Shri S. K. Ade — Principal (Civil Engg.)",
    "Shri R. K. Dubey — HOD, Training & Placement",
    "Shri P. S. Baghel — Lecturer, Civil Engg.",
    "Mr. Arihant Faujdar — Lecturer, Civil Engg.",
    "Shri Ashish Kumar Maravi — Sr. Lecturer, CSE",
    "Mr. Vicky Patil — Lecturer, CSE",
    "Shri Devesh Mehra — Lecturer, Mechanical Engg.",
    "Smt. Bhavani Sahu — Lecturer, Mechanical / I/C HOD Humanities",
    "Mr. Bhuvneshwar Tekam — Lecturer, Mechanical Engg.",
    "Mr. Ayush Agarwal — Lecturer, Mechanical Engg.",
    "Shri K. K. Meshram — I/C HOD, Electrical Engg.",
    "Shri K. L. Barasiya — Lecturer, Electrical Engg.",
    "Shri V. N. Sharma — Lecturer, Electrical Engg.",
    "Shri M. S. Ayyar — Lecturer, Electrical Engg.",
    "Shri Abhishek Sen — Guest Lecturer, English",
    "Miss Nivedita Awadhwal — Guest Lecturer, Physics",
    "Miss Prachi Shukla — Guest Lecturer, Chemistry",
    "Mrs. Narayani Tiwari — Guest Lecturer, Mathematics"
  ]
};
