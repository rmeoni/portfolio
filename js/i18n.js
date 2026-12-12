(function () {
  /* ---------- First visit: pick the language from the visitor's location ----------
     Location comes from the device time zone (no network request, nothing sent
     anywhere). Spanish for Spain, Latin America and other Spanish-speaking
     countries; English everywhere else. Runs before any other script reads
     localStorage.language, and never overrides a language the visitor picked
     with the EN/ES toggle (stored as languageChosen). */
  var SPANISH_TZ_PREFIXES = [
    'America/Argentina/', 'Brazil/', 'Chile/', 'Mexico/'
  ];
  var SPANISH_TZ = [
    // Spain + Equatorial Guinea
    'Europe/Madrid', 'Africa/Ceuta', 'Atlantic/Canary', 'Africa/Malabo',
    // Mexico
    'America/Mexico_City', 'America/Cancun', 'America/Merida', 'America/Monterrey',
    'America/Matamoros', 'America/Chihuahua', 'America/Ciudad_Juarez', 'America/Ojinaga',
    'America/Mazatlan', 'America/Bahia_Banderas', 'America/Hermosillo', 'America/Tijuana',
    'America/Ensenada', 'America/Santa_Isabel',
    // Central America + Caribbean
    'America/Guatemala', 'America/El_Salvador', 'America/Tegucigalpa', 'America/Managua',
    'America/Costa_Rica', 'America/Panama', 'America/Havana', 'Cuba',
    'America/Santo_Domingo', 'America/Puerto_Rico',
    // South America
    'America/Bogota', 'America/Caracas', 'America/Guayaquil', 'Pacific/Galapagos',
    'America/Lima', 'America/La_Paz', 'America/Santiago', 'America/Punta_Arenas',
    'Pacific/Easter', 'America/Asuncion', 'America/Montevideo',
    'America/Buenos_Aires', 'America/Cordoba', 'America/Catamarca', 'America/Jujuy',
    'America/Mendoza', 'America/Rosario',
    // Brazil (Latin America)
    'America/Sao_Paulo', 'America/Noronha', 'America/Belem', 'America/Fortaleza',
    'America/Recife', 'America/Araguaina', 'America/Maceio', 'America/Bahia',
    'America/Campo_Grande', 'America/Cuiaba', 'America/Santarem', 'America/Porto_Velho',
    'America/Boa_Vista', 'America/Manaus', 'America/Eirunepe', 'America/Rio_Branco'
  ];

  function languageFromLocation() {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (SPANISH_TZ.indexOf(tz) !== -1) return 'es';
    for (var i = 0; i < SPANISH_TZ_PREFIXES.length; i++) {
      if (tz.indexOf(SPANISH_TZ_PREFIXES[i]) === 0) return 'es';
    }
    return 'en';
  }

  try {
    var stored = localStorage.getItem('language');
    // Before this change every visit stored "en", so only "es" proves a manual pick
    var chosen = localStorage.getItem('languageChosen') === '1' || stored === 'es';
    if (chosen) {
      localStorage.setItem('languageChosen', '1');
    } else {
      localStorage.setItem('language', languageFromLocation());
    }
  } catch (e) { /* storage blocked: English default below */ }

  var CURRENT_SCRIPT = document.currentScript;
  var BASE_PATH = CURRENT_SCRIPT ? CURRENT_SCRIPT.src.replace(/js\/i18n\.js(?:\?.*)?$/, '') : '';
  var LANG_ICON_LIGHT = BASE_PATH + 'images/language.svg';
  var LANG_ICON_DARK  = BASE_PATH + 'images/language-dark.svg';

  var translations = {
    en: {
      /* ── Nav ── */
      'nav-home':         'Home',
      'nav-portfolio':    'Portfolio',
      'nav-about':        'About',
      'nav-contact':      'Contact',
      'nav-glue':         'Glue',
      'nav-download-cv':  'Download CV',

      /* ── Accessible names for icon-only controls ── */
      'a11y-theme-toggle':  'Dark mode',
      'a11y-lang-toggle':   'Switch language',
      'a11y-back-to-top':   'Back to top',
      'a11y-carousel-prev': 'Previous image',
      'a11y-carousel-next': 'Next image',

      /* ── Hero ── */
      'hero-intro':  "My name is Rodrigo. I'm a User Experience Developer who loves to design & develop",
      'hero-line-1': 'mobile apps',
      'hero-line-2': 'web apps',
      'hero-line-3': 'communities',

      /* ── Panel ── */
      'panel-service-1': 'Design for<br>Web and Mobile',
      'panel-service-2': 'Full-Stack Development with HTML, CSS, <br>Javascript, React, SQL',
      'panel-service-3': 'Product <br>Mockups',
      'panel-cta':       "Let's get in touch!",

      /* ── Portfolio ── */
      'portfolio-heading':  'Recent Works',
      'portfolio-btn-ux':   'UX/UI Design',
      'portfolio-btn-ds':   'Design Systems',

      /* ── Skills ── */
      'about-label':   'Professional',
      'about-heading': 'My Current Skillset',

      /* ── Experience ── */
      'exp-heading':     'My Experience',
      'exp-description': 'Accomplished UX Designer and Developer with over 10 years of expertise in the tech industry, specializing in website design and development, design systems, and process automation. Proven ability to deliver effective solutions in dynamic, high-demand environments.',
      'exp-contact-btn': 'Contact me',

      'job-bareco':     "I worked on a year-long digitization project for Banco Industrial, one of Guatemala's largest banks. I was outsourced to help install new hardware for document scanning and update computer and server systems.",
      'job-intuitiva':  "As an employee at a SaaS startup developing an ERP software for accounting, inventory, sales, and purchasing solutions across various industries, I contributed to sales, implementation, and support, gaining hands-on experience in each area.",
      'job-freelancer': "As a freelance contractor, I developed custom websites and provided I.T. support for restaurants and hospitality businesses. I also led CRO for Café Don Lucas, a DTC coffee ecommerce brand, running structured A/B tests and funnel analysis (GA4, Hotjar) to lift conversion rate and average order value.",
      'job-whg':        "Led UX/UI design and design system development for two U.S.-based ecommerce brands serving the U.S. and German markets. Owned full-funnel CRO strategy across both DTC storefronts — running A/B and multivariate tests using VWO, analyzing drop-off with GA4 and Hotjar, and delivering measurable lifts in conversion rate.",
      'job-fge':        "Designed, prototyped, and developed digital interfaces across the organization's platforms using Angular, Tailwind CSS, and Ionic. Applied Design Thinking to improve UX across all products. Redesigned the loan creation workflow in the internal Loan Management System, saving up to 10,000 man-hours per month.",
      'job-yotaxi':     "Led end-to-end UX design and full-stack development of the YoTaxi mobile app, applying Design Thinking to deliver a user-centered, accessible solution. Conducted user research, usability testing, and stakeholder collaboration while building the frontend and backend using React Native, TypeScript, Express.js, and AWS. Used Sentry to monitor real-time key metrics — ride creation, cancellation, and duration — segmented by platform (iOS and Android), turning that data into actionable app improvements.",
      'job-iqbc':       "Leading the UX Design of N2, a centralized medical billing and claims platform for IQBC, a California-based Non-Emergency Medical Transportation (NEMT) provider in the medical industry. Applied Design Thinking to map the end-to-end billing workflow, ran a competitive audit of the NEMT software market, and designed wireframes and high-fidelity prototypes for desktop and mobile that bring claim correction, reconciliation, submission, and payment tracking into one place. Also designed the UI of the N2 landing page.",
      'job-ixdf':       "As a Country Manager for IxDF, I'm responsible for overseeing the Local Groups in Guatemala. Each group is supported by Local Leaders in their respective cities. I help ensure that Local Leaders organize meetups where people interested in design can learn, share ideas, and network with one another.",

      /* ── Education ── */
      'edu-heading':     'My Education',
      'edu-description': "My journey into UX was unconventional—it felt backwards, or as I like to say, \"I was reverse engineering it.\" I began studying networking and telecommunications at Galileo University but was more drawn to web development. This led me to learn full-stack development with Ruby on Rails and explore React, bridging design and development. My passion for user-centered experiences grew, and I earned the Google UX Design Professional Certificate. This unique path has given me a deep understanding of both the technical and design aspects of UX, allowing me to create solutions that are not only visually appealing but also technically sound and user-friendly.",
      'edu-ccnp':        "This course provided an in-depth understanding of networking principles, including configuring and managing network infrastructure. Topics covered included routing, switching, and network security, preparing participants for real-world network design and troubleshooting scenarios.",
      'edu-telecom':     "I studied telecommunications with a focus on networking but left in my third year as I was more interested in fields with visual feedback, like web development and design, which led to my passion for UX and front-end development.",
      'edu-rails':       "I decided to become a programmer after a mentor told me I wasn't one, which motivated me to prove otherwise. Through this course, I learned full-stack web development, including building dynamic web applications with Ruby on Rails, and it sparked my journey into coding and front-end development.",
      'edu-google':      "This certificate provided me with a comprehensive understanding of UX design, including user research, wireframing, prototyping, and usability testing. It solidified my skills in creating user-centered designs and helped me refine my approach to solving real-world design problems.",
      'edu-react':       "This course deepened my skills in building dynamic web applications using React. I learned to create reusable components, manage state effectively, and develop responsive, user-centered interfaces, further bridging my design and development expertise.",

      /* ── Counters ── */
      'counter-name-1': 'Years of Experience',
      'counter-desc-1': 'Delivering effective solutions across multiple industries.',
      'counter-name-2': 'Professional certifications',
      'counter-desc-2': 'Committed to continuous learning and skill advancement.',
      'counter-name-3': 'Tools mastered',
      'counter-desc-3': 'From Adobe Suite to GitHub, crafting efficient digital solutions.',

      /* ── Companies ── */
      'companies-label':   'Companies',
      'companies-heading': 'Companies who have trusted me',

      /* ── Contact ── */
      'contact-heading':       "Let's get in touch",
      'contact-name-label':    'Name',
      'contact-email-label':   'Email',
      'contact-message-label': 'Message',
      'contact-submit':        'Send Message',

      /* ── Expertise ── */
      'expertise-label':       'My Expertise',
      'expertise-heading':     'Focus on design thinking',
      'expertise-description': "Using the design thinking approach we can put our users' needs first in order to bring to life breathtaking experiences.",
      'expertise-service-1':   'UX Design <br>& Development',
      'expertise-service-2':   'Logos<br>and Icons',
      'expertise-service-3':   'Product <br>Mockups',

      /* ── Detail pages ── */
      'detail-client':    'Client',
      'detail-release':   'Release',
      'detail-duration':  'Duration',
      'detail-format':    'Format',
      'detail-host':      'Host',
      'detail-email-me':  'Email Me',

      /* ── Footer ── */
      'footer-home':      'Home',
      'footer-portfolio': 'Portfolio',
      'footer-about':     'About',
      'footer-contact':   'Contact',
      'footer-glue-nav': "Glue",
      'footer-heading':   "Let's Get In Touch",
      'footer-text':      "I'd love to hear from you! Please reach out.",

      /* ── Case Study — shared ── */
      'cs-case-study':        'Case Study',
      'cs-overview':          'Project Overview',
      'cs-problem':           'The Problem',
      'cs-goal':              'The Goal',
      'cs-my-role':           'My Role',
      'cs-responsibilities':  'Responsibilities',
      'cs-user-research':     'User Research',
      'cs-summary':           'Summary',
      'cs-user-personas':     'User Personas',
      'cs-goals-h4':          'Goals',
      'cs-frustrations-h4':   'Frustrations',
      'cs-user-journey':      'User Journey Map',
      'cs-user-flow':         'User Flow',
      'cs-story-board':       'Story Board',
      'cs-info-arch':         'Information Architecture',
      'cs-paper-wireframe':   'Paper Wireframe',
      'cs-digital-wireframe': 'Digital Wireframe',
      'cs-lofi':              'Low-fidelity Prototype',
      'cs-hifi':              'High-Fidelity Prototype',
      'cs-sticker-sheet-h2':  'Sticker Sheet',
      'cs-sticker-sheet':     'Sticker Sheet',
      'cs-accessibility':     'Accesibility',
      'cs-thank-you':         'Thank you very much!',
      'cs-usability-study':   'Usability Study',
      'cs-round1':            'Round 1 Findings',
      'cs-round2':            'Round 2 Findings',
      'cs-before-after':      'Before And After',
      'cs-impact':            'Impact',
      'cs-takeaways':         'Takeaways',
      'cs-next-steps':        'Next Steps',
      'cs-conclusion':        'Conclusion',
      'cs-contact-label':     "Let's get in touch",
      'cs-contact-cta':       "Have a project in mind? Let's build something great together!",
      'cs-btn-pdf':           'Download case study PDF',
      'cs-figma-h2':          'Figma',
      'cs-zero-height-h2':    'ZeroHeight',
      'cs-principles':        'Principles',
      'cs-color-palette':     'Color Palette',
      'cs-layouts':           'Layouts',
      'cs-type-scale':        'Type Scale',
      'cs-elements':          'Elements',
      'cs-design-scenarios':  'Design Scenarios',
      'cs-us-plan-h1':        'Usability Study Plan',
      'cs-introduction':      'Introduction',
      'cs-research-questions':'Research Questions',
      'cs-kpis':              'KPIs',
      'cs-methodology':       'Methodology',
      'cs-participants':      'Participants',
      'cs-prototype-desktop': 'Prototype Desktop',

      /* ── N2 ── */
      'n2-title': "N2 Medical Billing Platform: UX Design",
      'n2-client': "IQBC · Medical Industry (NEMT)",
      'n2-duration': "8 Months",
      'n2-intro': "N2 is a centralized billing and claims platform designed for the medical industry — specifically for Non-Emergency Medical Transportation (NEMT/NMT) providers that bill health plans for every patient trip. Over 8 months, I led the UX Design of the N2 platform and the UI Design of its marketing landing page, applying the Design Thinking methodology to turn a fragmented, spreadsheet-heavy medical billing workflow into a single, guided process — from dispatch to final payment.",
      'n2-confidential': "This project is under a confidentiality agreement. Partner systems, account numbers, and any personal data have been anonymized or blurred. All patient and claim data shown is fictional.",
      'n2-problem-p': "In the medical industry, every NEMT trip becomes a claim that has to be corrected, reconciled, submitted, and paid. The client's billing team relied on five disconnected tools — dispatch systems, healthcare provider records, a clearinghouse, health plan portals, and spreadsheets — to close a single trip. Data had to be exported, cleaned, and matched by hand every week, which led to mismatches, rework, missed underpayments, and very little visibility into claim status.",
      'n2-goal-p': "Design a single source of truth for medical billing that lets claims and accounting teams correct, validate, reconcile, and submit claims in one place — reducing mismatches and rework, surfacing payment discrepancies automatically, and improving payment accuracy for a medical transportation provider. In parallel, design a landing page that clearly communicates N2's value to the NEMT market.",
      'n2-role-p': "Lead UX Designer for the N2 platform and UI Designer for the N2 landing page. The scope of this engagement was research and design; development was not part of this phase.",
      'n2-summary-p': "Working closely with the billing team, I mapped a full weekly cycle to understand how claims move through the medical billing process. Each week, specialists logged into three dispatch systems, exported the previous day's trips, cleaned and standardized the data in spreadsheets, matched trips by patient name and amount, checked modifier codes, built mismatch reports, corrected discrepancies system by system, and submitted claims every Thursday — only to validate payments manually on Friday. The research revealed a workflow that was tedious, time-pressured, and built on low trust in the data.",
      'n2-persona-h2': "\"If the data isn't clean, I can't make decisions.\"",
      'n2-persona-blockquote': "James is a 31-year-old Claims Specialist at a medical transportation provider. At week-end, he exports payment reports and manually matches them to trip records to identify discrepancies. When the numbers don't align, he builds his own spreadsheets, frustrated that the system doesn't automatically flag underpayments or provide a clear reconciliation view.",
      'n2-journey-p': "Mapping James' weekly journey exposed eight steps, most of them manual, and the emotions behind each one — from \"routine\" and \"tedious\" to \"suspicious\" and \"time-pressured\":",
      'n2-journey-opps-p': "Key improvement opportunities: an auto-matching engine, smart discrepancy flagging, a reconciliation dashboard, standardized data formatting, comments and history inside the platform, and centralized claim submission and re-submission.",
      'n2-problem-statement-h3': "Problem Statement",
      'n2-problem-statement-p': "James is a Claims Specialist who needs a streamlined process to correct and submit claims because he wants to reduce mismatches and rework.",
      'n2-hypothesis-h3': "Hypothesis Statement",
      'n2-hypothesis-p': "If James can correct, validate, and submit claims in bulk from the same place, then he can reduce mismatches and rework and receive accurate payments.",
      'n2-competitive-h2': "Competitive Audit",
      'n2-competitive-p': "I audited five leading NEMT and healthcare transportation platforms — including the client's existing billing tool — to understand how the medical transportation software market approaches billing. Competitors offer robust all-in-one suites, but they share the same weaknesses: complex interfaces with steep learning curves, overloaded feature sets, and weak reconciliation against payer remittance data.",
      'n2-value-h3': "Value Proposition",
      'n2-value-p': "N2 enables medical billing teams to correct claims, validate payments, and submit clean claims in one place — reducing mismatches and rework. It centralizes claim correction, automatically matches payments against claims to flag underpayments, and gives a single view of every claim's status.",
      'n2-hifi-p': "The high-fidelity prototype brings the full medical billing cycle into one interface: a dashboard with pending claims, total value, critical errors, and turnaround time; claims and reconciliation views that compare amounts across systems side by side; and submissions, payments, and reports — all filterable by week and account.",
      'n2-hifi-mobile-h3': "Mobile",
      'n2-hifi-mobile-p': "The storyboard showed James wanting to check claim status on the go, so every key screen was designed responsively for mobile.",
      'n2-landing-h2': "Landing Page UI",
      'n2-landing-p': "I also designed the UI of N2's landing page to introduce the product to NEMT providers across the medical industry. An illustrated, scroll-driven journey follows a trip from dispatch to clinic, return leg, submission, and payment — showing how five systems become one claim record in N2.",
      'n2-accessibility-p': "Billing specialists in the medical industry spend entire days inside data-dense screens, so N2 includes light and dark modes for visual comfort, a language toggle, high-contrast status badges that pair color with text labels, clear headings, and responsive layouts for desktop and mobile.",
      'n2-responsibilities-ul': "<li>Map the end-to-end medical billing workflow</li><li>Conduct user research and identify pain points</li><li>Run a competitive audit of the NEMT software market</li><li>Define problem statement, hypothesis, and value proposition</li><li>Create storyboard, information architecture, and user flows</li><li>Design paper and digital wireframes</li><li>Design high-fidelity prototypes for desktop and mobile</li><li>Design the UI of the landing page</li>",
      'n2-goals-ul': "<li>Reconcile payments accurately and reduce discrepancies quickly.</li><li>Track claims' status in a centralized location.</li>",
      'n2-frustrations-ul': "<li>Manual payment matching.</li><li>Heavy spreadsheet dependency.</li><li>Inconsistent data formatting.</li>",
      'n2-journey-ol': "<li>Export payment reports from every dispatch system.</li><li>Clean and format the data (dates, names, currency).</li><li>Match trip records between systems by patient and amount.</li><li>Build a custom spreadsheet to analyze mismatches.</li><li>Manually correct the discrepancies found in each system.</li><li>Reconcile billing and claims.</li><li>Submit claims weekly, every Thursday.</li><li>Validate payments received on Friday and re-submit mismatches.</li>",
      'n2-competitive-ul': "<li><strong>Gap:</strong> No truly unified place to correct dispatch data, submit claims, and reconcile payments.</li><li><strong>Gap:</strong> Little automation for detecting discrepancies between trips and payments.</li><li><strong>Gap:</strong> Limited transparency in claim status and poor error prevention before submission.</li><li><strong>Opportunity:</strong> A clean, intuitive interface tailored to billing staff, with end-to-end visibility from trip creation to final payment.</li>",
      'n2-next-steps-ol': "<li><strong>Usability testing:</strong> Validate the high-fidelity prototype with medical billing specialists and measure time on task and error rates against the current workflow.</li><li><strong>Development handoff:</strong> Prepare specs and a component library so the platform and landing page can move into development.</li><li><strong>Integrations:</strong> Define the data contracts with dispatch, clearinghouse, and health plan systems that power auto-matching and discrepancy alerts.</li>",

      /* ── YoTaxi ── */
      'yotaxi-title':           'YoTaxi App: UX Design',
      'yotaxi-intro':           'YoTaxi of San Francisco was facing challenges with their user experience. I supported them by redesigning their app using the Design Thinking methodology. We conducted user research and a foundational usability study, defined key goals, collaborated with stakeholders to ideate solutions, and prototyped a new design in Figma that better meets user needs.',
      'yotaxi-problem-p':       'Many passengers in San Francisco found it difficult to access reliable, inclusive, and user-friendly taxi services. The existing app lacked clarity, accessibility, and modern functionality—leading to frustration and low user satisfaction.',
      'yotaxi-goal-p':          'Design and develop an intuitive mobile application that simplifies the ride-hailing experience, improves accessibility for all users (including those with disabilities), and supports the local taxi community by making YoTaxi a competitive and easy-to-use alternative.',
      'yotaxi-role-p':          'User Experience (UX) Designer and Developer.',
      'yotaxi-summary-p':       'User research with over 50 participants revealed that riders wanted more control and personalization in their experience. Key requested features included: the ability to add a stop during a ride, set accessibility and payment preferences, choose music and conversation settings, message the driver, and receive real-time notifications about their ride status.',
      'yotaxi-persona-h2':      '"I just want to feel safe and know that my ride is reliable. I rely on these services to get around."',
      'yotaxi-persona-blockquote': "Linda relies on YoTaxi for doctor visits and errands. She appreciates scheduling rides but struggles with the app's interface and has missed rides due to booking errors. She values kind drivers and would feel safer with an emergency feature.",
      'yotaxi-sticker-p':       "I added a Sticker Sheet to make it easy to develop the app's unique components and styles.",
      'yotaxi-accessibility-p': 'To prioritize accessibility, YoTaxi includes language toggle options to support users from different regions, as well as light and dark modes for visual comfort. The interface features prominent headers and alt text for images to ensure screen reader compatibility, enhancing usability for visually impaired users. These features make the app more inclusive and user-friendly for a broader audience.',
      'yotaxi-btn-appstore':    'View in App Store',
      'yotaxi-responsibilities-ul': '<li>Conduct user research</li><li>Identify pain points</li><li>Ideate solutions</li><li>Create wireframes</li><li>Conduct usability studies</li><li>Develop prototypes</li>',
      'yotaxi-goals-ul':            '<li>Get to medical appointments and run errands efficiently.</li><li>Ensure the ride is affordable and safe.</li>',
      'yotaxi-frustrations-ul':     '<li>Inconsistent driver professionalism.</li><li>Difficulty navigating the app to book a ride.</li>',
      'yotaxi-sentry-h2':           'Sentry: Error Monitoring & Event Tracking',
      'yotaxi-sentry-intro-p':      'Sentry was integrated into the YoTaxi app to monitor real-time errors and track key user events across both iOS and Android platforms. Rather than guessing what broke or why users abandoned a flow, Sentry provided direct visibility into the app\'s behavior in production — giving the team a data-driven foundation for every improvement cycle.',
      'yotaxi-sentry-metrics-h3':   'Key Metrics Tracked',
      'yotaxi-sentry-metrics-ul':   '<li><strong>Ride Creation:</strong> Custom Sentry events were instrumented at each step of the booking flow — location selection, pickup confirmation, driver matching, and ride start — broken down by platform. On iOS, a timing issue during driver matching caused a brief screen freeze. On Android, a geolocation permission error was silently blocking ride creation for a subset of users.</li><li><strong>Ride Cancellation:</strong> Cancellation events were tracked with context — user-initiated, driver cancellation, or system timeout. Comparing cancellation rates by platform revealed that Android users were dropping off significantly more at the driver-matching step, which led to a redesign of the waiting screen with clearer status feedback and an estimated wait time.</li><li><strong>Ride Duration:</strong> Session duration was tracked from ride start to completion per platform. Android sessions averaged 15% shorter than iOS — a pattern that correlated with a higher rate of premature app closures. Sentry breadcrumbs traced this to a background process killing the app on lower-end Android devices.</li>',
      'yotaxi-sentry-improvements-h3': 'Improvements Driven by Sentry Data',
      'yotaxi-sentry-improvements-ul': '<li>Fixed a driver-matching freeze on iOS that reduced the crash rate by 40%.</li><li>Redesigned the Android waiting screen after identifying high cancellation drop-off at that step.</li><li>Resolved a background process bug on Android causing premature session termination.</li><li>Prioritized accessibility fixes on Android after Sentry revealed higher error rates for users with screen readers enabled.</li>',

      /* ── Akisi ── */
      'akisi-title':       'Akisi Pay UI Design',
      'akisi-intro':       'As a UX Developer for a non-profit in Guatemala, I designed the UI of a mobile POS system that enables small business owners to accept credit card payments directly from their phones.',
      'akisi-problem-p':   'A non-profit fintech company in Guatemala—dedicated to supporting people living in poverty through individual and group loans—has over 4,000 employees, including 35 developers working across different teams. They came with the need to launch a Digital Wallet to help their customers manage loans, pay for products and services, receive remittances, and withdraw funds through partner businesses across the country. I was entrusted with designing the UI for their mobile POS app, "Akisi Pay". Using UX best practices, I created a high-fidelity prototype in Figma, applying the Atomic Design methodology to organize the system and ensure that all components were connected and easy to update in seconds. Throughout the project, I collaborated with cross-functional teams and communicated directly with stakeholders to deliver a sleek, modern, and minimalistic UI that aligned with both user needs and the company\'s values.',
      'akisi-btn-playstore': 'View in Play Store',

      /* ── GFlow ── */
      'gflow-title':           'GFlow UX Design',
      'gflow-intro':           'As a UX Developer at a Guatemalan non-profit with over 4,000 employees, I helped redesign their in-house apps using the Design Thinking approach to enhance the user experience for their group-loan operations. My role included conducting organization-wide research to empathize with users, defining key pain points, and ideating solutions with a team of six developers and various stakeholders. I then prototyped and tested the designs with real users. The final solution improved the user experience by 150% according to feedback and saved the company over 10,000 man-hours per month.',
      'gflow-problem-p':       'The company faced significant UX challenges in their in-house apps used by over 4,000 employees to manage group loans. Users commonly reported frustration and dissatisfaction when interacting with these tools. In addition to these issues, the company lacked a Design System to ensure structure, consistency, and branding across their applications. This often resulted in mismatched user interfaces, redundant design decisions, and delays in development—ultimately slowing down the delivery of solutions by the Software Development team.',
      'gflow-goal-p':          "The goal was to truly understand and empathize with our users—to fall in love with their needs, goals, motivations, and pain points. By doing so, we aimed to deliver solutions tailored to their real-world challenges, reduce time on task and error rates, increase app adoption, enhance the overall user experience, and ultimately lower company costs by eliminating redundant tasks.",
      'gflow-role-p':          "As a User Experience Designer and Developer, I led the project's research and design process by conducting both quantitative and qualitative studies. I collaborated closely with cross-functional teams, developers, stakeholders, and final users. My responsibilities included prototyping solutions, running usability tests, and ensuring the final design provided an intuitive, multi-device, and efficient user experience.",
      'gflow-responsibilities-p': "I was tasked with conducting a foundational usability study, performing both quantitative and qualitative research, collaborating with stakeholders, developers, and users to define the app's goals, facilitating ideation sessions with the development team based on user needs, prototyping low- and high-fidelity mockups in Figma, and conducting usability studies to refine the design based on feedback.",
      'gflow-summary-p':       'We conducted a user research study with 330 participants to identify issues in GFlow focusing on their motivations, frustrations, and overall experience. 72% reported slow system performance, 58% had trouble uploading documents, and 65% believed the loan approval process could be faster. Users also pointed out issues with geolocation, system crashes, and the need to consult multiple applications, all of which impacted their efficiency. These insights guided improvements in performance, usability, and automation, ultimately enhancing the GFlow experience.',
      'gflow-usability-study-p': 'In addition, we conducted a Foundational Usability Study with 251 participants, including screen recordings of 6 users performing key tasks in GFlow. We uncovered recurring issues with image uploads, geolocation, loan approvals, and portfolio management. The System Usability Scale (SUS) yielded an average score of 44/100, suggesting that while the tool is functional, it has significant room for improvement. Users acknowledged its usefulness and efficiency but also highlighted problems with speed, confusion, and navigation errors. These findings informed the optimizations needed to improve the overall user experience.',
      'gflow-persona-h2':      '"Ana is detail-oriented and seeks efficiency in her work, but the errors in GForm cause her stress and waste her time."',
      'gflow-persona-blockquote': 'A customer arrives at the branch to request a loan, but Ana has to correct his name and re-enter data across several platforms. The wait makes the customer uncomfortable and slows down her work.',
      'gflow-usability-study-intro-p': 'A Usability Study was conducted using the Hi-Fi Prototype, where real users were asked to complete five simple tasks and respond to a follow-up System Usability Scale (SUS) survey. The results revealed a 150% improvement in the overall user experience. One user shared her feedback after testing the prototype: "This new design feels like someone went into my head and designed a solution to all my problems at work."',
      'gflow-usability-study-moderated-p': 'We conducted a moderated usability study with participants in Guatemala (On site), where participants went through the usability study in their real work environments. We interviewed 5 people from mixed backgrounds, genders, and abilities.',
      'gflow-usability-study-gathered-p': 'We then gathered the data and organized it to identify themes, which resulted in the following insights:',
      'gflow-usability-study-adapted-p':  'Given the insights we found through our Usability Study, we adapted the design to improve the user experience and make the app easier to use.',
      'gflow-accessibility-p': "To improve the app's accessibility, we implemented both Light and Dark modes and selected high-contrast color combinations to ensure readability. Additionally, we designed a \"Change Language\" feature that allows users to switch between Spanish and Mayan languages, promoting inclusivity and equity for indigenous communities.",
      'gflow-impact-p':        'The final solution led to a 150% improvement in user experience, as measured through a System Usability Scale (SUS) and direct user feedback. Employees reported feeling more confident and less frustrated while using the system, and task completion times were significantly reduced. By streamlining workflows, reducing redundant steps, and minimizing system errors, the new interface saved the company over 10,000 man-hours per month. This translated into increased productivity across teams, faster credit processing times for customers, and a more consistent and enjoyable user experience throughout the organization. In addition, the introduction of a scalable Design System now enables faster implementation of new features and ensures brand consistency across all internal apps, setting a strong foundation for future growth.',
      'gflow-goals-ul':        '<li>Process applications without errors or repetitive steps.</li><li>Provide fast and efficient service.</li>',
      'gflow-frustrations-ul': '<li>She has to manually correct data like names with "ñ" and co-signers\' last names.</li><li>She needs to use multiple applications to complete a single process.</li>',

      /* ── Adoptio ── */
      'adoptio-title':       'Adoptio App: UX Design & Development',
      'adoptio-intro':       "Adoptio started as a practice project for the Google UX Design Certificate course. However, during my research, I realized the lack of adoption apps in developing countries. Inspired by this gap and my passion for design and social impact, I decided to turn Adoptio into a real project that I plan to bring to life in 2025. The UX design is now complete, featuring a user-centered approach that simplifies and enhances the pet adoption journey. With the potential to significantly increase adoption rates and improve animal welfare, the next step is to develop the app using React, ensuring a seamless and responsive experience for users. Adoptio is poised to become a transformative tool for connecting pets with their forever homes.",
      'adoptio-problem-p':   'Many pet lovers in developing countries struggle to find reliable, accessible platforms to adopt pets, leaving countless animals in shelters or on the streets without homes.',
      'adoptio-goal-p':      'Design and develop an intuitive mobile application that simplifies the pet adoption process, making it accessible, engaging, and secure for users, while increasing adoption rates and improving animal welfare.',
      'adoptio-summary-p1':  'User research revealed both the scale of the stray pet issue and the needs of potential adopters. Quantitative data highlighted the problem: Colombia has an estimated 900,000 stray dogs and cats, while Guatemala and Albania also face significant challenges with overpopulation of stray animals in urban areas. Surveys showed that 85% of respondents felt the lack of accessible adoption platforms was a barrier, and 70% indicated they would adopt more readily if the process were simpler and more transparent.',
      'adoptio-summary-p2':  "Qualitative insights from interviews provided deeper understanding. Participants expressed frustrations with delays in communication with adoption centers, insufficient information about pets (such as health and behavior), and a lack of real-time updates on availability. Many emphasized the importance of tools that encourage responsible pet ownership. These findings directly shaped Adoptio's user-centered design, ensuring the app meets the needs of adopters while addressing the stray pet crisis in these regions.",
      'adoptio-persona-h2':  '"Adopting is more than giving a home; it\'s giving love, hope, and a second chance to those who need it most."',
      'adoptio-persona-blockquote': 'María, a 35 year-old mom, married with two kids. A teacher by heart. She is deeply moved by the plight of abandoned animals. She sees adopting pets as a way to provide a loving home and to teach her children compassion. She believes every animal, regardless of age, size, or breed, deserves a chance at a better life.',
      'adoptio-accessibility-p': 'To prioritize accessibility, the app interface includes options to toggle between languages, making it more inclusive for users in different regions. A light and dark mode feature was implemented to accommodate those sensitive to screen brightness. Additionally, prominent headers and alternative text (alt) for images were added to ensure compatibility with screen readers, improving the experience for visually impaired users. These considerations make Adoptio more user-friendly and accessible to a wider audience.',
      'adoptio-takeaways-p': 'This project taught me the importance of deeply understanding user needs, such as the desire for a streamlined, accessible, and transparent adoption process. User research highlighted that building trust and providing clear, intuitive solutions are key to creating meaningful and impactful user experiences. By prioritizing accessibility and user-centered design, I gained valuable insights into designing products that can drive social change and foster loyalty in underserved markets.',
      'adoptio-sticker-p':   "I added a Sticker Sheet to make it easy to develop the app's unique components and styles.",
      'adoptio-usability-p1': 'A remote usability study was conducted with five participants from various regions to evaluate the ease of use and effectiveness of Adoptio in addressing user needs. The study focused on identifying pain points and potential improvements to enhance the adoption process.',
      'adoptio-usability-p2': 'We gathered and organized the data, which led to the following key insights:',
      'adoptio-conclusion-p': 'Adoptio represents more than just a design project—it\'s a tool that has the potential to transform lives by connecting pets with loving families, addressing a critical need in developing countries. This experience taught me the value of combining user-centered design with social impact, and how thoughtful research and usability can drive meaningful change. If you\'d like to discuss this project or future opportunities, feel free to contact me at <a href="mailto:hello@uxrodrigo.com">hello@uxrodrigo.com</a>.',
      'adoptio-btn-xd':      'View Adobe XD prototype',
      'adoptio-responsibilities-ul': '<li>Conduct user research</li><li>Identify pain points</li><li>Ideate solutions</li><li>Create wireframes</li><li>Conduct usability studies</li><li>Develop prototypes</li><li>Implement in React</li>',
      'adoptio-goals-ul':            '<li>To adopt pets responsibly and ensure they receive the love and care they need.</li>',
      'adoptio-frustrations-ul':     '<li>Slow responses when adopting through social media or online platforms.</li><li>The welfare of the animals post-adoption.</li>',

      /* ── Coffee ── */
      'coffee-title':           'Coffee Shop UX Research/Design',
      'coffee-intro':           'In this project, I followed the Design Thinking approach. I began with qualitative and quantitative research to define user personas and identify pain points. Next, I used a user journey map to ideate solutions and created wireframes and prototypes in Figma. Finally, I conducted usability testing to refine the design based on user feedback. Once the design was finalized, I developed the site using React.',
      'coffee-problem-p':       'The company faced significant challenges managing orders from their business-to-business (B2B) customers without an online store. Additionally, they were uncertain about the viability of transitioning to a subscription-based model for retail customers.',
      'coffee-goal-p':          'To conduct in-depth research to understand the coffee market landscape in the country, along with the specific needs of end users. The objective was to design a seamless online ordering system that would be accessible to a wide range of users while also gathering the insights needed to evaluate the feasibility of a subscription model.',
      'coffee-role-p':          "As a User Experience Designer and Developer, I led the project's research and design process by conducting both quantitative and qualitative studies. My responsibilities included prototyping solutions, running usability tests, and ensuring the final design provided an intuitive and efficient user experience. I also developed the app in React, ensuring every feature functioned seamlessly.",
      'coffee-responsibilities-p': "I was tasked with researching user behaviors and business needs, synthesizing that data into actionable insights, and translating them into a functional, user-friendly solution. This solution not only streamlined the company's order-taking process but also provided the necessary data to assess whether a subscription model was viable for their retail customers.",
      'coffee-summary-p':       'This research on coffee consumption in Guatemala combined quantitative data with interviews from 50 participants aged 25-45. It highlighted a strong coffee culture, with an average consumption of 2-4 cups per day, and revealed a preference for convenience, such as online shopping to save time and avoid traffic. Many participants showed interest in subscription services for potential cost savings. Insights from the International Coffee Organization and Anacafé complemented the findings, guiding the development of a user-friendly online coffee store.',
      'coffee-persona-h2':      '"I love drinking coffee to wake up in the mornings. I like ordering online because I save time and avoid traffic from going to the store."',
      'coffee-persona-blockquote': 'Sara is a 28-year-old marketer and business owner from Guatemala. She loves waking up with a cup of coffee. She likes to save money on everyday consumables and avoid spending time in traffic to go shopping.',
      'coffee-dev-h2':          'Development',
      'coffee-dev-p':           'The web app was then developed using React, and it is still under active development.',
      'coffee-btn-github':      'View GitHub project',
      'coffee-postlaunch-h2':   'Post-launch Usability Study',
      'coffee-usability-p1':    "We conducted a Usability Study to figure out what specific difficulties users encountered when they tried to complete the core tasks of the Café Don Lucas' app: Product selection, ordering, and in-app navigation.",
      'coffee-usability-p2':    'We conducted an unmoderated usability study with participants in Guatemala (remote), where participants went through the usability study in their own homes. We interviewed 5 people from mixed backgrounds, genders, and abilities.',
      'coffee-usability-p3':    'We then gathered the data and organized it to identify themes, which resulted in the following insights:',
      'coffee-usability-p4':    'Given the insights we found through our Usability Study, we adapted the design to improve the user experience and make the web app easier to use.',
      'coffee-accessibility-p': 'The website was designed for accessibility with Spanish and English language options, ensuring seamless navigation for all users. Dark and Light modes were added to accommodate visual preferences and improve usability in different lighting conditions, creating a more inclusive and adaptable user experience.',
      'coffee-btn-website':     'View website',
      'coffee-btn-figma':       'View Figma prototype',
      'coffee-goals-ul':        '<li>Avoiding traffic and lines by ordering online.</li><li>Saving money on everyday consumer products.</li><li>Waking up with a cup of coffee.</li>',
      'coffee-frustrations-ul': '<li>Forgetting to buy coffee.</li><li>Standing in line to pay for coffee at checkout.</li><li>Waking up late or without energy.</li>',

      /* ── MWD ── */
      'mwd-title':     'Mit Was Drin UI/UX Design',
      'mwd-intro':     'In this project, I worked on the Research, Design, and Ideation for a cannabis education blog targeting the German market. With the gradual legalization of medicinal cannabis in the EU, the startup aims to inform German patients about the essentials of the cannabis industry.',
      'mwd-problem-p': 'A German cannabis education blog needed a fresh start: a new brand, audience, and strategy to make money. They wanted a website with space for blog posts, a podcast, a contact form, and a dosage calculator.',
      'mwd-role-p':    'As the UX Designer, I worked with their research and ideas to create a plan:',
      'mwd-launch-p':  'The site is now ready, and the brand is preparing to launch!',
      'mwd-btn-xd':    'View Adobe XD prototype',

      /* ── Glue ── */
      'detail-repo': "Repository",
      'glue-title': "Glue Design System",
      'glue-intro': "Glue is the design system behind UXRodrigo. I used Claude, Anthropic's AI assistant, to turn the styles of this very website into a complete design system: design tokens, base CSS, components, documentation and example screens. I then published it on GitHub as a single source of truth and connected it to zeroheight for documentation and to Figma Make for AI-assisted prototyping. The name says what it does: it glues design and code together.",
      'glue-problem-p': "This website grew page by page. Colors, spacing and component styles lived in Webflow CSS and in one-off overrides, so every new page meant copying values by hand, dark mode needed extra rules for each component, and there was no shared reference I could hand to Figma or to other tools.",
      'glue-goal-p': "Build a small, documented design system from what already worked on uxrodrigo.com: tokens that both design and code can read, components with accessibility and dark mode built in, and one repository that feeds documentation, Figma and AI prototyping tools.",
      'glue-role-p': "Product Designer and design system owner. I set the direction, made the design decisions and reviewed every output; Claude did the heavy lifting of extracting, structuring and writing the system.",
      'glue-responsibilities-ul': "<li>Audit the site's CSS and extract the real values</li><li>Define primitive and semantic tokens for light and dark themes</li><li>Check contrast against WCAG 2.2 AA</li><li>Design the base CSS, layout grid and components</li><li>Write principles, guidelines and usage docs</li><li>Add the logo and my hand-made icons to the system</li><li>Publish on GitHub and connect zeroheight and Figma Make</li>",
      'glue-claude-h2': "Built with Claude",
      'glue-claude-p': "I worked with Claude inside my code editor. I gave it my website's repository and asked it to build a design system from my own styles. Claude read the stylesheets, extracted the navy and coral palettes, the Inter type scale, spacing, radii and shadows, and proposed a token structure. From there we iterated: I reviewed each decision, asked for changes, and Claude wrote the token files, a dependency-free build script, the CSS, the documentation and the example screens, checking contrast ratios and rendering the pages in light, dark and mobile views to catch layout issues.",
      'glue-workflow-p': "One repository, four destinations: the tokens and CSS live on GitHub, and zeroheight, Figma and Figma Make all read from it.",
      'glue-tokens-h3': "Design Tokens",
      'glue-tokens-p': "Tokens follow the W3C Design Tokens (DTCG) format. Primitives hold raw values and semantic tokens hold intent, such as action.primary-bg. Components only use semantic tokens, so switching to dark mode, or adjusting a color, is a change in one file. A small build script turns the JSON into CSS variables.",
      'glue-foundations-h2': "Foundations",
      'glue-foundations-p': "Navy to act, coral to signal. Color ramps from 50 to 900, feedback colors for success, warning and error, a 14-style type scale in Inter, a 4px spacing scale and a 12, 8 and 4 column responsive grid. Every text pair meets WCAG AA in both themes.",
      'glue-components-h2': "Components",
      'glue-components-p': "17 components taken from patterns already on this site: buttons, icon buttons, chips, form fields, cards, alerts, navigation, timeline, stats and more. States use native attributes such as aria-pressed and aria-invalid, so accessibility is part of the component, not an afterthought.",
      'glue-dark-h3': "Dark Mode",
      'glue-brand-h3': "Logo",
      'glue-brand-p': "The UXRodrigo logo is part of the system in navy, white and one-color versions, and switches automatically with the theme.",
      'glue-icons-h3': "Hand-Made Icons",
      'glue-icons-p': "I drew these line icons by hand for UXRodrigo, and they already introduce my services on the home page. Glue turns them into SVG files that share one stroke weight, round joins and a single color, so they work as a family.",
      'glue-icons-p2': "Because the stroke uses the text color, each icon is navy in light mode and white in dark mode without a second file. They come in three sizes and pair with a title in the feature pattern.",
      'glue-screens-h3': "Example Screens",
      'glue-screens-p': "Three complete screens built only with Glue classes and tokens: a portfolio home, a booking flow and a case study.",
      'glue-integrations-h2': "GitHub, zeroheight and Figma Make",
      'glue-integrations-ul': "<li><strong>GitHub:</strong> the repository is the single source of truth, versioned with SemVer and served through a CDN.</li><li><strong>zeroheight:</strong> the token folder is synced as a token set with Light and Dark themes, and each guideline in the docs folder became a documentation page.</li><li><strong>Figma:</strong> Tokens Studio syncs the same tokens into Figma variables with Light and Dark modes.</li><li><strong>Figma Make:</strong> a guidelines folder written for AI tells Figma Make how to use Glue, so generated screens stay on brand.</li>",
      'glue-takeaways-ul': "<li>AI is a fast collaborator, but the design decisions still need a designer: every token and component was reviewed before it shipped.</li><li>Starting from real production CSS keeps a design system honest; Glue documents what the site already is.</li><li>Writing guidelines for both people and AI tools makes the same system useful in zeroheight and in Figma Make.</li>",
      'glue-live-btn': "View live",
      'glue-sec-label': "Design System",
      'glue-sec-heading': "Glue Design System",
      'glue-sec-description': "The design system behind uxrodrigo.com: tokens, components, hand-made icons and usage guidelines, built with Claude and connected to GitHub, zeroheight and Figma Make.",
      'glue-sec-more': "See more",

      /* ── Impulso ── */
      'impulso-title': 'Impulso Design System',
      'impulso-intro': 'As a UX Developer at a Guatemalan non-profit with over 4,000 employees, I helped create Impulso, a design system aimed at organizing and standardizing all in-house apps used for group-loan operations. Impulso serves as a single source of truth across platforms, managing color tokens, typography scales, spacing systems, light and dark modes, and responsive layouts for mobile, tablet, and desktop. My role included auditing UI patterns, designing reusable components in Figma using Atomic Design principles, and collaborating with dev teams to ensure smooth implementation. The goal was simple: standardize, structure, and ensure brand consistency across the organization.',

      /* ── Unity ── */
      'unity-title':          'Unity Design System',
      'unity-intro':          'As the UX Designer for Wind Hill Growers, we faced the challenge of creating a cohesive brand experience across multiple international markets. To address this, we developed "Unity", a comprehensive design system that acts as a single source of truth for all design assets. Unity was instrumental in bringing the brand to a new level of consistency, making it easier to manage and scale across various platforms.',
      'unity-zero-height-p':  'The Unity Design System is seamlessly integrated between Figma and ZeroHeight, creating a dynamic workflow that evolves alongside the brand. This connection allows the team to continuously update and refine design assets in Figma, ensuring that any changes are automatically reflected in ZeroHeight. As the brand grows and design scenarios change, this integration helps keep the design system relevant and up-to-date, enabling the team to adapt quickly to new requirements. This setup not only promotes consistency across all platforms but also supports the team in maintaining a cohesive brand experience as they scale and expand into new markets.',
      'unity-btn-figma':      'View Figma file',
      'unity-zero-height-h2': 'Zero Height',
      'unity-btn-zeroheight': 'View in Zero Height',

      /* ── Akisi Mockup ── */
      'akisi-mockup-title': 'Akisi Mobile POS Mockup',
      'akisi-mockup-intro': 'As a UX Developer for a non-profit in Guatemala, I designed the UI of a mobile POS system that enables small business owners to accept credit card payments directly from their phones. I was also tasked with creating high-fidelity mockups of my designs—along with the provided credit card visuals—to present them in a compelling and polished way to stakeholders.',

      /* ── Gummies Mockup ── */
      'gummies-title':     'Gummies Mockup',
      'gummies-work-desc': 'Gummies Product Mockup',
      'gummies-intro':     'I used the provided label design to create a realistic product mockup in Photoshop, applying the label to a 3D-rendered container and refining the look with shadows and reflections. The result is a professional and lifelike representation of the product.',

      /* ── GFlow Re-brand ── */
      'gflow-rebrand-title':              'GFlow Re-brand',
      'gflow-rebrand-intro':              'The client, a non-profit financial institution serving underserved communities in Guatemala, employs more than 4,000 staff members who rely on various internal tools to manage microloans. One of their core systems—a legacy loan management app—had become cluttered and unintuitive due to years of patches and additions. My team was already engaged in a UX overhaul when the organization decided to take a more holistic approach: refreshing not just the structure and flow, but also the visual identity of the product. This provided the perfect opportunity to rethink the app\'s entire experience from the ground up.',
      'gflow-rebrand-problem-p':          'The existing application had accumulated numerous usability and accessibility issues over time. Staff struggled with inefficient workflows, inconsistent interface patterns, and unclear navigation. Key pain points included:',
      'gflow-rebrand-problem-ul':         '<li>Overloaded screens with outdated UI components</li><li>Poor mobile responsiveness for field agents</li><li>Limited discoverability of key actions</li><li>A visual design that no longer reflected the organization\'s mission or values</li>',
      'gflow-rebrand-problem-p2':         'These problems not only slowed down loan processing times but also created frustration for both new and experienced employees.',
      'gflow-rebrand-goal-p':             'Our goal was twofold:',
      'gflow-rebrand-goal-ol':            '<li>Redesign the user experience to streamline loan management tasks, reduce cognitive load, and improve efficiency across devices. <a href="./detail_project_gflow.html">View GFlow UX Design Case Study</a></li><li>Rebrand the application to reflect a modern, trustworthy, and people-focused identity aligned with the nonprofit\'s values and renewed digital direction.</li>',
      'gflow-rebrand-goal-p2':            'This redesign would serve as a foundation for future product improvements, promote internal adoption, and boost user confidence in the tool.',
      'gflow-rebrand-role-p':             'As the Lead UX Designer, I was responsible for:',
      'gflow-rebrand-responsibilities-ul':'<li>Conducting stakeholder interviews and usability audits</li><li>Creating user personas and mapping current pain points</li><li>Designing low- to high-fidelity wireframes and prototypes</li><li><strong>Designing the new app logo to align with the updated brand identity</strong></li><li>Coordinating with developers to ensure pixel-perfect implementation</li><li>Introducing design system components for future scalability</li>',
      'gflow-rebrand-collab-p':           'I collaborated closely with internal stakeholders, field agents, and the development team to ensure the redesign was both functional and visually cohesive—reinforcing trust through consistent branding and intuitive interaction design.',

      /* ── WHG Re-brand ── */
      'whg-rebrand-title':              'Wind Hill Growers Re-brand',
      'whg-rebrand-intro':              'Wind Hill Growers\' detailed logo became blurry on small screens, making the brand less recognizable. The solution was to create a simplified version for smaller displays while retaining the original for large screens and prints, ensuring both functionality and brand consistency.',
      'whg-rebrand-problem-p':          'Wind Hill Growers faced a crucial problem: they had been using the same logo for almost a decade. However, the logo\'s intricate details were becoming hard to distinguish on smaller screens. This issue caused thumbnails and profile pictures to appear blurry, making the brand less recognizable.',
      'whg-rebrand-goal-p':             'The owners were deeply attached to their logo, as it had been with them for nearly a decade and held special significance—it represented Mt. Washington, the mountain overlooking their farm. They acknowledged the problem and wanted to address it creatively.',
      'whg-rebrand-goal-p2':            'They agreed to use a simplified version of the logo for thumbnails, profile pictures, and smaller screens while keeping the detailed version for large screens and prints.',
      'whg-rebrand-role-p':             'As a UX Designer, I identified the problem and brought it to the stakeholders. After presenting the issue and convincing them to take action, I collaborated closely with the stakeholders and a German designer. Together, we iterated on potential solutions for the simplified logo until arriving at a version that satisfied the stakeholders.',
      'whg-rebrand-responsibilities-ul':'<li>Identified the design problem.</li><li>Suggested possible solutions.</li><li>Collaborated on design iterations.</li><li>Implemented the new logo across different design scenarios.</li>',

      /* ── MWD Branding ── */
      'mwd-branding-title':  'Mit Was Drin Branding',
      'mwd-branding-intro':  'Mit Was Drin, a German company focused on conscious cannabis consumption, offers online education to the growing cannabis market through free and paid resources. They promote awareness and knowledge of cannabis use and home-made edibles.',
      'mwd-branding-intro2': 'Mit Was Drin needed an iconic and versatile logo that reflected their core vision and values. Working closely with the CEO, we quickly transformed a sketch into a timeless design. The result is a logo that thrives on both digital platforms and printed merch. This project was one of the most enjoyable and rewarding I\'ve been a part of.',

      /* ── Prestio ── */
      'prestio-title':               'Prestio App 3-Day Challenge: UX Design & Development',
      'prestio-intro':               'I was challenged to conduct UX Design and Development in just 3 days for an app that allows users to manage their loans and services in a secure and easy way. I used the Design Thinking approach to empathize with the user, define the problem, ideate solutions, prototype, and test. I then developed the concept using React.js.',
      'prestio-problem-p':           'Users need a reliable, secure, and easy-to-use application to manage their loans and services.',
      'prestio-goal-p':              'Design and develop a web application that allows users to manage their loans and services in an easy, fast, and secure way.',
      'prestio-role-p':              'User Experience (UX) Designer and Developer.',
      'prestio-responsibilities-ul': '<li>Conduct user research</li><li>Identify pain points</li><li>Ideate solutions</li><li>Create wireframes</li><li>Conduct usability studies</li><li>Develop prototypes</li><li>Implement in React</li>',
      'prestio-research-summary-p':  'A quantitative study was conducted to analyze user statistics in Guatemala and the United States regarding online loan management. This study revealed that most users are between 20 and 45 years old, with an equal distribution of men and women, although predominantly men in Guatemala. The primary reasons for taking out a loan are to invest in businesses and consolidate debt. Additionally, a qualitative study was carried out, involving interviews with three participants to gain a deeper understanding of users, their needs, desires, and pain points.',
      'prestio-persona-quote':       '“I get excited when loan applications are legitimate and don’t involve complicated processes.”',
      'prestio-persona-goals-ul':    '<li>Apply for loans to invest in my projects.</li>',
      'prestio-persona-frustrations-ul': '<li>Loan applications that are fake.</li><li>Loan processes that are overly complicated.</li>',
      'prestio-persona-blockquote':  'Andrea, a 40-year-old mom, is a passionate chef and entrepreneur. She dreams of expanding her culinary business but needs a loan to make it a reality. She feels excited about reliable and simple loan applications that allow her to focus on her passion without unnecessary complications.',
      'cs-zoom-caption':             '(Click on image to enlarge)',
      'cs-development':              'Development',
      'prestio-development-p':       'The web app was then developed using React, and it is still under active development.',
      'prestio-usability-study-p':   'A remote usability study was conducted with two users in Guatemala to evaluate whether the application was easy to use and effectively addressed the identified user problems.',
      'prestio-usability-gathered-p':'We then gathered the data and organized it, which resulted in the following insights:',
      'prestio-round1-ul':           '<li>It is difficult to see the remaining balance in the loan section.</li><li>It is better to request the necessary documents upfront to assess payment capacity.</li>',
      'prestio-round1-adapted-p':    'Given the insights we found through our Usability Study, we adapted the design to improve the user experience and make the web app easier to use.',
      'prestio-accessibility-p':     'To prioritize accessibility, the app interface was designed with a dark background to enhance the user experience, especially for those sensitive to brightness. Prominent headers and alternative text (alt) for images were included to improve accessibility, particularly for screen reader users.',
      'prestio-takeaways-p':         'I learned the importance of understanding user needs in the industry, such as the preference for simple, fast, and secure processes. Through user research, I discovered that accessibility and transparency are essential to building trust and loyalty in a competitive market.',
      'prestio-next-steps-ol':       '<li><strong>Multiple Languages and responsiveness:</strong> If I had more time, I would enhance the app\'s accessibility by adding multiple language options to reach a broader audience and design the interface for all devices.</li><li><strong>Dark Mode:</strong> I would also design the app with both light and dark modes to better utilize the color palette and provide a more flexible visual experience for users.</li><li><strong>Expand Research:</strong> Finally, I would conduct user and usability studies with a larger group to refine and improve the user experience more accurately and effectively.</li>',
      'prestio-conclusion-p':        'The design and development of this user experience showcase everything I was able to achieve in just three days, focusing on user needs and pain points. Imagine what I could accomplish for you with more time and resources. If you\'re interested in discussing further, feel free to contact me at <a href="mailto:hello@uxrodrigo.com">hello@uxrodrigo.com</a>.',
      'prestio-btn-prototype':       'View Adobe XD prototype',
      'prestio-btn-github':          'View GitHub project',

      /* ── WHG UI ── */
      'whg-ui-title':              'Wind Hill Growers UI Design',
      'whg-ui-intro':              'As a UX designer, I expanded this beautiful brand\'s website and built a Design System in Figma to keep all digital products on-brand. Collaborating with the team, I\'ve continued to enhance the Squarespace site, created a store to take orders through Zoho, and applied Conversion Rate Optimization (CRO) strategies to improve the customer journey and increase wholesale sign-ups.',
      'whg-ui-problem-p1':         'When I joined Wind Hill Growers, they only had a public-facing website. However, they were taking orders via email and managing everything through Excel. They wanted a wholesaler store that would hide prices and display them only to invited users.',
      'whg-ui-problem-p2':         'The challenge was that their Squarespace website showcased their brand but lacked a Design System. I started by creating a Design System to maintain brand consistency and establish a single source of truth. Then, I developed a webstore using Zoho to allow wholesalers to place orders. The Design System brought the brand into consistency, and the Zoho webstore streamlined online ordering processes.',
      'whg-ui-goal-p':             'The goal was to create an online webstore that would hide prices and display them only to invited wholesalers while maintaining brand consistency. A secondary goal was to apply CRO (Conversion Rate Optimization) principles to the storefront and public site to reduce friction in the wholesale sign-up flow and turn more visitors into customers.',
      'whg-ui-role-p':             'As the UX Designer and Developer, I handled the project from start to finish:',
      'whg-ui-role-ul':            '<li><strong>Design:</strong> I created a Design System to unify the brand and serve as a single source of truth. I designed Figma prototypes for the online store and developed them using Zoho.</li><li><strong>Development:</strong> The store was built using Zoho Commerce. To adhere to the brand\'s guidelines, I used extensive Custom CSS to customize the pre-made template.</li><li><strong>Functionality:</strong> Once the webstore adhered to the brand guidelines, the company started accepting online orders through Zoho Commerce. This enabled automated reporting, streamlined processes, and better stock management. We also applied CRO techniques — optimizing CTAs, simplifying the sign-up form, and improving page layout — to increase the wholesale conversion rate.</li>',
      'whg-ui-responsibilities-ul':'<li>Created a Design System for the brand to ensure cohesion using Figma and Zeroheight.</li><li>Designed the UI in Figma to align with the brand\'s identity.</li><li>Developed the site in Zoho Commerce using Custom CSS to adhere to the brand\'s guidelines.</li>',
      'whg-ui-collab-p':           'The final product enabled Wind Hill Growers to take online orders while maintaining a consistent brand across all platforms and delivering a great customer experience. The CRO improvements reduced drop-off in the wholesale sign-up flow and contributed to a measurable increase in online order volume.',
      'whg-ui-cro-h2':             'Conversion Rate Optimization (CRO)',
      'whg-ui-cro-intro-p':        'Wind Hill Growers operates across two distinct channels — a <strong>DTC</strong> public-facing storefront serving end consumers, and a <strong>B2B</strong> wholesale portal for invited trade buyers. Each channel has different conversion goals, user behaviors, and friction points, so we treated them separately in our CRO strategy.',
      'whg-ui-hotjar-p':           'Hotjar was the primary qualitative tool for understanding how real users moved through both the DTC and B2B experiences. We used four of its core features:',
      'whg-ui-hotjar-ul':          '<li><strong>Session Replay:</strong> Watching actual user sessions revealed unexpected behavior — DTC visitors were repeatedly scrolling back to the product description before adding to cart, signaling the need for clearer benefit copy above the fold. B2B users, on the other hand, were abandoning the sign-up form mid-way, which we traced to a confusing "Business Type" field.</li><li><strong>Heatmaps:</strong> Click and scroll heatmaps showed that most DTC visitors never reached the subscription CTA at the bottom of the homepage. This drove the decision to move key conversion elements higher on the page. For the B2B landing page, heatmaps confirmed that the "Request Access" button was being overlooked in favor of the main navigation.</li><li><strong>Funnels:</strong> We built separate Hotjar funnels for the DTC checkout and the B2B wholesale application flow. The DTC funnel exposed a significant drop-off between the cart and the shipping step, while the B2B funnel showed the biggest leak at the account approval confirmation screen — leading us to redesign both those steps.</li><li><strong>Surveys:</strong> Short on-exit surveys were deployed on both sites. DTC users who abandoned cart most commonly cited uncertainty about shipping times. B2B users who left the sign-up page said the approval process felt unclear. These direct quotes were used to rewrite microcopy in both flows.</li>',
      'whg-ui-ga4-p':              'GA4 was set up with separate data streams for the DTC Squarespace site and the B2B Zoho Commerce portal, allowing us to track conversion metrics independently. Key events — product views, add-to-cart, checkout starts, and order completions — were instrumented across both. GA4\'s funnel exploration reports confirmed the drop-off patterns surfaced by Hotjar and gave us a quantitative baseline to measure the impact of every design change.',
      'whg-ui-ab-intro-p':         'With both qualitative and quantitative data in hand, we ran targeted A/B tests across two areas:',
      'whg-ui-ab-ul':              '<li><strong>Product pages:</strong> We tested two layouts for the DTC product cards — one leading with origin story and tasting notes, another leading with pack size and price. The story-first variant increased add-to-cart rate, aligning with the brand\'s premium positioning.</li><li><strong>Landing pages:</strong> The DTC homepage was tested with two hero variants — a lifestyle photograph vs. a product close-up. The lifestyle image produced a higher scroll depth and more clicks to the shop. For the B2B landing page, we tested a short-form "Request Access" page against a longer page explaining wholesale benefits; the longer variant converted better, confirming that trade buyers needed more context before committing.</li>',
      'whg-ui-btn-website':        'View website',

      /* ── IxDF Meet #4 ── */
      'ixdf-meet4-page-title': 'Interaction Design Foundation (IxDF) Guatemala City Meet #4: The Accessibility Challenge in Guatemala',
      'ixdf-meet4-title':      'IxDF Guatemala City Meet #4: Accessibility in Guatemala',
      'ixdf-meet4-host':       'Rodrigo Meoño<br><span class="text-grey">Senior UX Developer</span><br><span class="text-grey">Country Manager @ IxDF Guatemala</span>',
      'ixdf-meet4-intro':      'Designing for more than 25 cultures: that\'s the accessibility challenge in Guatemala. In this Interaction Design Foundation (IxDF) Guatemala City Meet #4 session, I walked the local UX community through why accessibility deserves more attention in Guatemala than in almost any other market. Starting from the classic UX honeycomb — useful, usable, findable, credible, desirable, accessible, and valuable — I explained that accessibility means any person, regardless of ability, should be able to use what we design, and that equity means adjusting our tools so everyone, not just the majority, can actually reach the same outcome. From there we dug into Google\'s "Next Billion Users" framework and a set of socioeconomic statistics that make Guatemala\'s design landscape uniquely challenging, before opening the floor to an interactive discussion and a collaborative Jamboard exercise on how local products could become more accessible.',
      'ixdf-meet4-about-h2':   'About the Session',
      'ixdf-meet4-about-p':    'The goal of the talk was to show that accessibility isn\'t a checkbox — it\'s a direct response to who our users actually are. I shared the quantitative research process I use with every client, in Guatemala or abroad, before designing a single screen: gathering hard demographic data on literacy, language, income, banking access, and disability rates before making assumptions about how someone will use a product. We then opened the floor to the group — UX designers, developers, and team leads from across Guatemala — to share real examples of apps and everyday technology that got accessibility right, and ones that clearly didn\'t.',
      'ixdf-meet4-stats-h2':   'Guatemala by the Numbers',
      'ixdf-meet4-stats-p':    'These are some of the statistics I shared to ground the conversation in data rather than assumptions:',
      'ixdf-meet4-stats-ul':   '<li><strong>Population &amp; language:</strong> 18 million people, roughly 70% of whom speak Spanish. The country officially recognizes 25 languages — Spanish, 22 Mayan languages, Xinca, and Garífuna — spoken by about 6 million people who don\'t primarily communicate in Spanish.</li><li><strong>Literacy:</strong> An estimated 83% adult literacy rate, meaning roughly 1 in 5 adults — around 3 million people — still can\'t read or write.</li><li><strong>Education:</strong> Only 54.6% of adults over 25 completed primary school, 33.9% completed lower secondary, and just 5.1% hold a university degree.</li><li><strong>Connectivity:</strong> About 20.4 million mobile connections for the population, but only around 56–60% internet penetration and roughly 10.4 million active social media accounts.</li><li><strong>Economy &amp; banking:</strong> 56% of the population lives in poverty (16.2% in extreme poverty), and only 65% of adults have a bank account.</li><li><strong>Disability:</strong> 22.4% of adults 15 and older report some functional difficulty — vision, mobility, self-care, or cognitive — roughly 3.5 million people, not a small edge case.</li><li><strong>Health:</strong> 1 in every 2 children in Guatemala suffers some degree of chronic malnutrition, which can affect long-term cognitive development.</li>',
      'ixdf-meet4-takeaways-h2': 'Key Takeaways for Accessible Design',
      'ixdf-meet4-takeaways-ul': '<li><strong>Design for low literacy first:</strong> pair every critical flow with clear iconography, plain language, and text-to-speech so users who can\'t read fluently can still complete a task.</li><li><strong>Treat multi-language support as core, not a stretch goal</strong> — starting with the most widely spoken Mayan languages instead of defaulting to Spanish-only.</li><li><strong>Follow WCAG color contrast guidelines</strong> and offer both light and dark modes — not just for aesthetics, but for users with light sensitivity.</li><li><strong>Use real, visible form labels outside the input</strong> instead of placeholder-only text, so screen readers and low-literacy users alike can understand what\'s being asked.</li><li><strong>Add proper alt text and aria-labels</strong> to every icon and image — voice-over tools read the code, not the pixels.</li><li><strong>Ship icons and logos as SVGs</strong> instead of compressed JPGs/PNGs, so they stay legible when a user zooms in instead of pixelating.</li><li><strong>Use inclusive, person-first language</strong> when referring to users with different abilities, rather than labeling people by a disability.</li>',
      'ixdf-meet4-examples-h2': 'Examples From the Community',
      'ixdf-meet4-examples-p':  'During the discussion, attendees shared real Guatemalan examples on both ends of the spectrum: self-checkout kiosks at a major supermarket chain that speak instructions aloud as you scan; a utility company\'s bill-payment app praised for being simple and functional; and products like Duolingo cited as accessible by design. On the other side, parking payment machines and gym check-in kiosks came up repeatedly as confusing, inconsistent experiences that force users to relearn the interaction every single time.',
      'ixdf-promo-link': 'Get 3 months of free IxDF membership<span class="visually-hidden"> (opens in a new tab)</span>',
      'ixdf-promo-close': 'Close banner',
      'book-promo-link': 'Book a free discovery session with me',
      'ixdf-meet10-page-title': 'Interaction Design Foundation (IxDF) Guatemala City Meet #10: Design Systems + AI: Foundations That Scale',
      'ixdf-meet10-title': 'IxDF Guatemala City Meet #10: Design Systems + AI',
      'ixdf-meet10-format': 'Virtual Masterclass · 90 min',
      'ixdf-meet10-host': 'Rodrigo Meoño<br><span class="text-grey">Sr. UX Developer</span><br><span class="text-grey">Country Manager @ IxDF Guatemala</span>',
      'ixdf-meet10-intro': 'Design systems are the foundation for building consistent, scalable, and maintainable products, and AI is changing the way we build them. In this Interaction Design Foundation (IxDF) Guatemala City Meet #10 virtual masterclass, I walked the local UX community from the most fundamental pieces of a design system to the AI tools that speed up the process. The class was designed for all levels: we covered the fundamentals of a design system, how to conduct a design audit, examples of Sticker Sheets and design systems in Figma, and the AI tools I use every day to go from design to code.',
      'ixdf-meet10-about-h2': 'About the Session',
      'ixdf-meet10-about-p': 'The 90-minute session mixed theory, real client work, and practice. I shared the design system behind the YoTaxi app for Yellow Cab of San Francisco as a working example, split attendees into two Zoom breakout rooms for a hands-on audit of a real product, and closed with a live demo in Figma and a set of prompts anyone can use the next day.',
      'ixdf-meet10-agenda-ul': '<li><strong>Fundamentals of a design system</strong> — 15 design principles, the four layers of a system, and design tokens.</li> <li><strong>How to conduct a design audit</strong> — five steps, a checklist, and how to prioritize.</li> <li><strong>Hands-on workshop</strong> — a team audit of a real product in FigJam.</li> <li><strong>Sticker Sheets and design systems in Figma</strong> — file structure, variables, and components that scale.</li> <li><strong>AI tools to speed up the process</strong> — where AI helps, the tool stack, and ready-to-use prompts.</li>',
      'ixdf-meet10-fundamentals-h2': 'The Fundamentals',
      'ixdf-meet10-fundamentals-p': 'A design system is a set of shared decisions — tokens, components, patterns, and guidelines — that lets a team build consistent products at scale. It isn\'t just a Figma library: it\'s a product that serves other products. We started from 15 design principles (balance, contrast, emphasis, hierarchy, alignment, proximity, repetition, proportion, white space, movement, rhythm, unity, variety, closure, and simplicity) and then broke a system down into four layers, from abstract to concrete:',
      'ixdf-meet10-layers-ul': '<li><strong>Tokens:</strong> color, typography, spacing, radii, shadows, and motion.</li> <li><strong>Components:</strong> buttons, inputs, cards, and modals — reusable pieces with variants and states.</li> <li><strong>Patterns:</strong> combinations that solve tasks, like forms, navigation, and empty states.</li> <li><strong>Documentation:</strong> usage guidelines, do\'s and don\'ts, contribution, and versioning.</li>',
      'ixdf-meet10-tokens-p': 'Tokens are named decisions on three levels: <strong>primitive</strong> (the raw value, like gray-900 = #232323), <strong>semantic</strong> (the intent, like color.bg.default, which can change by mode or brand without touching components), and <strong>component</strong> (the local decision of one piece, like button.primary.bg). The practical rule: components consume semantic or component tokens, never raw values. To make it concrete, I showed the YoTaxi app\'s Figma variables — 31 primitives and 19 semantic tokens with Light and Dark modes — and how Brad Frost\'s Atomic Design helps you think in pieces that combine, not screens that repeat.',
      'ixdf-meet10-audit-h2': 'Conducting a Design Audit',
      'ixdf-meet10-audit-p': 'An audit is the honest inventory of what already exists. Before building a system, you need to see the whole mess: every variation, every duplicate, every exception. It\'s the right move before creating or renewing a system, when inheriting a product or team, when a product grew faster than its rules, or before a redesign or rebrand.',
      'ixdf-meet10-audit-ul': '<li><strong>Define the scope:</strong> which flows, platforms, and screens are in.</li> <li><strong>Capture:</strong> screenshots of every screen and every state.</li> <li><strong>Group:</strong> by category — color, typography, buttons, inputs, icons.</li> <li><strong>Detect:</strong> duplicates, variations, and accessibility failures.</li> <li><strong>Prioritize:</strong> impact vs. effort, and document the findings. Start with quick wins — high impact, low effort — like unifying duplicated colors and buttons.</li>',
      'ixdf-meet10-workshop-p': 'Then it was the attendees\' turn: two teams audited a real product in FigJam for 10 minutes — one focused on buttons, forms, and color, the other on typography, icons, and states — and each presented its top 3 findings and one quick win. What they just did is the first step of any design system.',
      'ixdf-meet10-figma-h2': 'Sticker Sheets and Systems in Figma',
      'ixdf-meet10-figma-p': 'A Sticker Sheet puts the whole system in a single view: every component with its variants and states, ready to review, copy, and validate. It\'s useful for visual QA, for spotting inconsistencies, and for presenting the system to the team. We also covered how to organize a Figma library (cover, foundations, components, sticker sheet, patterns, and changelog), how variables move from primitives to semantic tokens to modes, and what makes components scale: auto layout, variants, properties, and clear names that design and code share. The rule of thumb: if you copy it three times, turn it into a component. I closed the section with a live demo going from the YoTaxi audit to its sticker sheet.',
      'ixdf-meet10-ai-h2': 'AI to Speed Up the Process',
      'ixdf-meet10-ai-p': 'AI can assist at every stage: auditing (classifying screenshots and detecting variations), tokenizing (proposing scales and names, and checking contrast), building (generating variants and documentation drafts), implementing (taking Figma to code with MCP and Code Connect), and maintaining (detecting drift and writing changelogs). You decide; AI handles the repetitive work. The stack I shared:',
      'ixdf-meet10-ai-ul': '<li><strong>Figma Make:</strong> functional prototypes from a prompt, using your design system.</li> <li><strong>Figma MCP server:</strong> gives agents like Claude Code, Cursor, or VS Code access to your variables, components, and layout.</li> <li><strong>Code Connect:</strong> links each Figma component to its version in code.</li> <li><strong>zeroheight:</strong> AI-assisted system documentation, plus an MCP that brings that context to coding agents.</li> <li><strong>Claude, ChatGPT, and Gemini:</strong> audits, token naming, documentation, and accessibility reviews.</li> <li><strong>Google Stitch and v0:</strong> fast interface exploration.</li>',
      'ixdf-meet10-glue-p': 'As a real example, I showed the prompt I used to turn this website\'s styles into <a href="../../detail_project_glue_design_system.html">Glue</a>, the design system behind UXRodrigo, published on GitHub and connected to zeroheight and Figma Make.',
      'ixdf-meet10-takeaways-h2': 'Key Takeaways',
      'ixdf-meet10-takeaways-ul': '<li><strong>A system is shared decisions:</strong> tokens, components, patterns, and documentation.</li> <li><strong>Everything starts with an audit:</strong> see the whole mess before you put it in order.</li> <li><strong>Figma is the workshop:</strong> variables, components, and a sticker sheet as the source of truth.</li> <li><strong>AI amplifies your system:</strong> if mess goes in, mess comes out faster. Solid foundations first, then acceleration.</li>',
      'ixdf-meet10-download': 'Download the presentation (PDF, in Spanish)',
      'ixdf-meet10-study-h2': 'Study Resources',
      'ixdf-meet10-study-p': 'To keep learning after the class:',
      'ixdf-meet10-study-ul': '<li><strong><a href="https://ixdf.org/master-classes/design-systems-blueprint-comprehensive-strategies-for-success" target="_blank" rel="noopener">Design Systems Blueprint</a></strong> (master class · IxDF): with Jarvis Moore (Microsoft).</li> <li><strong><a href="https://www.domestika.org/en/courses/1157-introduction-to-design-systems-with-figma" target="_blank" rel="noopener">Introduction to Design Systems with Figma</a></strong> (course · Domestika): with Javier Cuello.</li> <li><strong><a href="https://www.youtube.com/watch?v=JyCmacSyDY4" target="_blank" rel="noopener">Tokens, variables, and styles</a></strong> (video · YouTube): Update: Introduction to design systems.</li> <li><strong><a href="https://atomicdesign.bradfrost.com/" target="_blank" rel="noopener">Atomic Design</a></strong> (book): by Brad Frost, free to read online.</li> <li><strong><a href="https://a.co/d/09igvsJL" target="_blank" rel="noopener">The Design of Everyday Things</a></strong> (book): by Don Norman.</li> <li><strong><a href="https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma" target="_blank" rel="noopener">Guide to variables in Figma</a></strong> (Figma Help Center).</li> <li><strong><a href="https://developers.figma.com/docs/figma-mcp-server/" target="_blank" rel="noopener">Figma MCP server guide</a></strong> (Figma for Developers).</li> <li><strong><a href="https://sass-lang.com/" target="_blank" rel="noopener">Sass</a></strong> (CSS tool): variables, mixins, and modules for styles that scale.</li>',
      'ixdf-meet10-tools-h2': 'Tools I Use Often',
      'ixdf-meet10-tools-ul': '<li><strong><a href="https://chromewebstore.google.com/detail/designer-tools/jiiidpmjdakhbgkbdchmhmnfbdebfnhp" target="_blank" rel="noopener">Designer Tools</a>:</strong> a Chrome extension to measure grids, spacing, and layouts, and compare the design with the build.</li> <li><strong><a href="https://zeroheight.com/" target="_blank" rel="noopener">zeroheight</a>:</strong> a platform to manage and document design systems.</li> <li><strong><a href="https://claude.ai/" target="_blank" rel="noopener">Claude</a>:</strong> an AI tool to speed up the move from design to code.</li> <li><strong><a href="https://github.com/" target="_blank" rel="noopener">GitHub</a>:</strong> a platform to host code, version projects, and collaborate with the development team.</li>',

      /* ── Story World (scroll animation) ── */
      "story-aria": "My story, told as an interactive scroll animation",
      "story-intro-kicker": "A scroll-world story",
      "story-intro-title": "From restless kid to Senior UX Developer.",
      "story-intro-body": "Seven chapters. One kid who could never sit still.",
      "story-ch1-kicker": "Chapter 01 · Age 5",
      "story-ch1-title": "Too much energy for one chair.",
      "story-ch1-body": "Diagnosed with ADHD, I ran laps and chatted while my classmates sat still. I was always in trouble for not sitting still. That school just wasn’t built for me.",
      "story-ch2-kicker": "Chapter 02 · A new school",
      "story-ch2-title": "A school that let me move.",
      "story-ch2-body": "At a school for hyperactive kids I played soccer, kickball and baseball, learned musical instruments, and found a natural gift for math, science and art.",
      "story-ch3-kicker": "Chapter 03 · Age 12",
      "story-ch3-title": "Two obsessions.",
      "story-ch3-body": "To stand up to bullying, I started training mixed martial arts. Around the same time I picked up the guitar. I hyperfocused on both, and school took a back seat.",
      "story-ch4-kicker": "Chapter 04 · College age",
      "story-ch4-title": "No map. Just a headset.",
      "story-ch4-body": "I wanted to be an MMA fighter or a guitarist, with no support for either. So I worked collections at a call center, until a friend pointed me to tech: a Cisco networking degree and a business admin bachelor’s in telecom, at the same time.",
      "story-ch5-kicker": "Chapter 05 · First IT jobs",
      "story-ch5-title": "From a bank floor to employee #1.",
      "story-ch5-body": "My first IT job: updating hardware and software at one of Guatemala’s largest banks. It opened the door to becoming the first employee of a SaaS, where I learned programming, web design, sales and tech support.",
      "story-ch6-kicker": "Chapter 06 · Freelance",
      "story-ch6-title": "Pixels, photos and JavaScript.",
      "story-ch6-body": "Working freelance as a web designer and photographer led me straight into UI/UX design and JavaScript development.",
      "story-ch7-kicker": "Chapter 07 · Today",
      "story-ch7-title": "Senior UX Developer.",
      "story-ch7-body": "Designing and building interfaces for tech, fintech, hospitality, transportation, medical and food, for users in Guatemala, the U.S.A., Colombia and Germany.",
      "story-outro-kicker": "Rodrigo Meoño · Uxrodrigo",
      "story-outro-title": "The kid who couldn’t sit still now designs how people move.",
      "story-outro-body": "Senior UX Developer · UX Design · Full-stack developer",
      "story-play": "Play story",
      "story-pause": "Pause story",
      "story-skip": "Skip",
      "story-skip-aria": "Skip the story",
      "story-bubble-sit-still": "Sit still!",
      "story-bubble-hi": "hi!!",
      "story-bubble-payment": "Payment due…",
      "story-bubble-try-tech": "Try tech!",
      "story-bubble-hello": "Hello, world!",
      "story-sign-bank": "BANK",
      "story-sign-mma-sub": "TRAIN · FOCUS · DEFEND",
      "story-sign-mma": "MMA",
      "story-sign-guitar": "GUITAR",
      "story-sign-tech": "TECH",
      "story-screen-updating": "Updating…",
      "story-screen-employee": "employee #1",
      "story-screen-sales": "Sales ↑",
      "story-screen-design-system": "Design system",
      "story-lbl-adhd": "Diagnosed with ADHD",
      "story-lbl-sports": "Sports",
      "story-lbl-music": "Music",
      "story-lbl-math": "Math · Science · Art",
      "story-lbl-mma": "Mixed martial arts",
      "story-lbl-guitar": "Guitar",
      "story-lbl-school": "School…",
      "story-lbl-callcenter": "Call center · collections",
      "story-lbl-cisco": "Cisco networking",
      "story-lbl-business": "Business admin · telecom",
      "story-lbl-bank": "One of Guatemala’s largest banks",
      "story-lbl-saas": "SaaS · employee #1",
      "story-lbl-webdesign": "Web design",
      "story-lbl-photo": "Photography",
      "story-lbl-uiux": "UI/UX · JavaScript",
      "story-country-guatemala": "Guatemala",
      "story-country-usa": "U.S.A.",
      "story-country-colombia": "Colombia",
      "story-country-germany": "Germany",
      "story-ind-tech": "Tech",
      "story-ind-fintech": "Fintech",
      "story-ind-hospitality": "Hospitality",
      "story-ind-transportation": "Transportation",
      "story-ind-medical": "Medical",
      "story-ind-food": "Food",
      /* ── Book a Call ── */
      "book-kicker": "Book a call",
      "book-title": "Let's talk about your next big project",
      "book-lead": "Pick a time for a free 45-minute video call. We'll walk through your product, website or design system and figure out the best next step together.",
      "book-date-heading": "Select a date",
      "book-slots-heading": "Available times",
      "book-details-heading": "Your details",
      "book-prev": "Previous month",
      "book-next": "Next month",
      "book-pick-date": "Pick a date to see open times.",
      "book-no-slots": "No open times left on this day. Please pick another date.",
      "book-tz-note": "Times are shown in your time zone ({tz}). Each call is 45 minutes.",
      "book-pick-prompt": "Pick a date and time",
      "book-name-label": "Full name",
      "book-email-label": "Email address",
      "book-message-label": "What's on your mind?",
      "book-name-ph": "Jane Doe",
      "book-email-ph": "jane@company.com",
      "book-message-ph": "Tell me a bit about your project, product or challenge…",
      "book-guests-label": "Guests (optional)",
      "book-guests-ph": "alex@company.com, sam@company.com",
      "book-guests-hint": "Separate emails with commas. Up to 5 guests.",
      "book-guests-too-many": "You can add up to 5 guests.",
      "book-submit": "Request this time",
      "book-sending": "Sending…",
      "book-note": "I'll confirm by email with a calendar invite within one business day.",
      "book-need-slot": "Please pick a date and time first.",
      "book-error": "Something went wrong. Please try again, or email hello@uxrodrigo.com.",
      "book-error-prefix": "Error:",
      "book-success-title": "Request sent!",
      "book-success-body": "Thanks! I've received your request for {when}. I'll confirm at {email} with a calendar invite within one business day.",
      "book-again": "Request another time",
      "book-feature-1-label": "Research & UX",
      "book-feature-1": "UX design that solves real problems",
      "book-feature-2-label": "Design Systems",
      "book-feature-2": "Consistent products that scale",
      "book-feature-3-label": "Web & Mobile",
      "book-feature-3": "Designed and built end to end",
      "contact-book-call": "Or book a call",
      "nav-book-call": "Book a call",
      "footer-privacy": "Privacy Policy",
      "footer-terms": "Terms of Service",
      "footer-glue": "Glue Design System",
      "legal-kicker": "Legal",
      "legal-privacy-title": "Privacy Policy",
      "legal-terms-title": "Terms of Service",
      "book-loading": "Loading open times…",
      "book-load-error": "Couldn't load open times right now. Please try again later or email hello@uxrodrigo.com.",
      "book-submit-live": "Book this time",
      "book-note-live": "You'll get a calendar invite with a Google Meet link by email.",
      "book-slot-taken": "Sorry, that time was just taken. Please pick another one.",
      "book-captcha-failed": "The captcha check failed. Please try again.",
      "book-success-live-body": "You're booked for {when}. A calendar invite with the Google Meet link is on its way to {email}.",
      "book-meet-link": "Open Google Meet link",
      "book-snackbar-booked": "Call booked for {when}",
      "book-snackbar-sent": "Request sent for {when}",
      "book-snackbar-join": "Join Meet",
      "book-snackbar-close": "Dismiss",
    },

    es: {
      /* ── Nav ── */
      'nav-home':         'Inicio',
      'nav-portfolio':    'Portafolio',
      'nav-about':        'Sobre mí',
      'nav-contact':      'Contacto',
      'nav-glue':         'Glue',
      'nav-download-cv':  'Descargar CV',

      /* ── Nombres accesibles de controles con solo icono ── */
      'a11y-theme-toggle':  'Modo oscuro',
      'a11y-lang-toggle':   'Cambiar idioma',
      'a11y-back-to-top':   'Volver arriba',
      'a11y-carousel-prev': 'Imagen anterior',
      'a11y-carousel-next': 'Imagen siguiente',

      /* ── Hero ── */
      'hero-intro':  "Me llamo Rodrigo. Soy un Desarrollador de Experiencia de Usuario que ama diseñar y desarrollar",
      'hero-line-1': 'aplicaciones móviles',
      'hero-line-2': 'aplicaciones web',
      'hero-line-3': 'comunidades',

      /* ── Panel ── */
      'panel-service-1': 'Diseño para<br>Web y Móvil',
      'panel-service-2': 'Desarrollo Full-Stack con HTML, CSS, <br>Javascript, React, SQL',
      'panel-service-3': 'Maquetas de <br>Producto',
      'panel-cta':       '¡Pongámonos en contacto!',

      /* ── Portfolio ── */
      'portfolio-heading':  'Trabajos Recientes',
      'portfolio-btn-ux':   'Diseño UX/UI',
      'portfolio-btn-ds':   'Sistemas de Diseño',

      /* ── Skills ── */
      'about-label':   'Profesional',
      'about-heading': 'Mis Habilidades Actuales',

      /* ── Experience ── */
      'exp-heading':     'Mi Experiencia',
      'exp-description': 'Diseñador UX y Desarrollador con más de 10 años de experiencia en la industria tecnológica, especializado en diseño y desarrollo web, sistemas de diseño y automatización de procesos. Capacidad comprobada para entregar soluciones efectivas en entornos dinámicos y de alta demanda.',
      'exp-contact-btn': 'Contáctame',

      'job-bareco':     "Trabajé en un proyecto de digitalización de un año para Banco Industrial, uno de los bancos más grandes de Guatemala. Fui contratado para instalar nuevo hardware de escaneo de documentos y actualizar sistemas de computadoras y servidores.",
      'job-intuitiva':  "Como empleado en una startup SaaS que desarrollaba software ERP para contabilidad, inventario, ventas y compras en diversas industrias, contribuí en ventas, implementación y soporte, adquiriendo experiencia práctica en cada área.",
      'job-freelancer': "Como contratista independiente, desarrollé sitios web personalizados y brindé soporte de TI para restaurantes y negocios de hospitalidad. También lideré CRO para Café Don Lucas, una marca de café DTC, ejecutando pruebas A/B estructuradas y análisis de embudos (GA4, Hotjar) para mejorar la tasa de conversión y el valor promedio de pedido.",
      'job-whg':        "Lideré el diseño UX/UI y el desarrollo de sistemas de diseño para dos marcas de e-commerce con sede en EE.UU. que sirven los mercados de EE.UU. y Alemania. Gestioné la estrategia de CRO en el embudo DTC completo — ejecutando pruebas A/B y multivariante con VWO, analizando abandono con GA4 y Hotjar, y logrando mejoras medibles en la tasa de conversión.",
      'job-fge':        "Diseñé, prototipé y desarrollé interfaces digitales para las plataformas de la organización usando Angular, Tailwind CSS e Ionic. Apliqué Design Thinking para mejorar la UX en todos los productos. Rediseñé el flujo de creación de préstamos en el Sistema de Gestión de Préstamos interno, ahorrando hasta 10,000 horas-hombre al mes.",
      'job-yotaxi':     "Lideré el diseño UX de extremo a extremo y el desarrollo full-stack de la app móvil YoTaxi, aplicando Design Thinking para entregar una solución accesible centrada en el usuario. Realicé investigación de usuarios, pruebas de usabilidad y colaboración con stakeholders, mientras construía el frontend y backend con React Native, TypeScript, Express.js y AWS. Utilicé Sentry para monitorear métricas clave en tiempo real — creación, cancelación y duración de viajes — segmentadas por plataforma (iOS y Android), convirtiendo esos datos en mejoras concretas.",
      'job-iqbc':       "Lidero el Diseño UX de N2, una plataforma centralizada de facturación y reclamos médicos para IQBC, un proveedor de Transporte Médico No Urgente (NEMT) en la industria médica con sede en California. Apliqué Design Thinking para mapear el flujo completo de facturación, realicé una auditoría competitiva del mercado de software NEMT y diseñé wireframes y prototipos de alta fidelidad para escritorio y móvil que reúnen la corrección, conciliación, envío y seguimiento de pagos de reclamos en un solo lugar. También diseñé la UI de la landing page de N2.",
      'job-ixdf':       "Como Country Manager de IxDF, superviso los Grupos Locales en Guatemala. Cada grupo es apoyado por Líderes Locales en sus respectivas ciudades. Ayudo a garantizar que los Líderes Locales organicen meetups donde personas interesadas en diseño puedan aprender, compartir ideas y conectarse entre sí.",

      /* ── Education ── */
      'edu-heading':     'Mi Educación',
      'edu-description': "Mi camino hacia el UX fue poco convencional—se sentía al revés, o como me gusta decir, \"lo estaba haciendo de ingeniería inversa\". Comencé estudiando redes y telecomunicaciones en la Universidad Galileo, pero me atrajo más el desarrollo web. Esto me llevó a aprender desarrollo full-stack con Ruby on Rails y explorar React. Mi pasión por las experiencias centradas en el usuario creció, y obtuve el Certificado Profesional de Diseño UX de Google. Este camino único me ha dado una comprensión profunda tanto de los aspectos técnicos como de diseño del UX.",
      'edu-ccnp':        "Este curso proporcionó una comprensión profunda de los principios de redes, incluyendo la configuración y gestión de infraestructura de red. Los temas cubiertos incluyeron enrutamiento, conmutación y seguridad de redes, preparando a los participantes para escenarios reales de diseño y resolución de problemas.",
      'edu-telecom':     "Estudié telecomunicaciones con enfoque en redes, pero dejé en mi tercer año ya que me interesaban más los campos con retroalimentación visual, como el desarrollo web y el diseño, lo que llevó a mi pasión por el UX y el desarrollo frontend.",
      'edu-rails':       "Decidí convertirme en programador después de que un mentor me dijera que no lo era, lo que me motivó a demostrar lo contrario. A través de este curso, aprendí desarrollo web full-stack con Ruby on Rails, lo que impulsó mi carrera en programación y desarrollo frontend.",
      'edu-google':      "Este certificado me proporcionó una comprensión integral del diseño UX, incluyendo investigación de usuarios, wireframing, prototipado y pruebas de usabilidad. Consolidó mis habilidades para crear diseños centrados en el usuario y refinó mi enfoque para resolver problemas de diseño del mundo real.",
      'edu-react':       "Este curso profundizó mis habilidades en la construcción de aplicaciones web dinámicas con React. Aprendí a crear componentes reutilizables, gestionar el estado de manera efectiva y desarrollar interfaces responsivas centradas en el usuario.",

      /* ── Counters ── */
      'counter-name-1': 'Años de Experiencia',
      'counter-desc-1': 'Entregando soluciones efectivas en múltiples industrias.',
      'counter-name-2': 'Certificaciones profesionales',
      'counter-desc-2': 'Comprometido con el aprendizaje continuo y el avance de habilidades.',
      'counter-name-3': 'Herramientas dominadas',
      'counter-desc-3': 'Desde Adobe Suite hasta GitHub, creando soluciones digitales eficientes.',

      /* ── Companies ── */
      'companies-label':   'Empresas',
      'companies-heading': 'Empresas que han confiado en mí',

      /* ── Contact ── */
      'contact-heading':       'Pongámonos en contacto',
      'contact-name-label':    'Nombre',
      'contact-email-label':   'Correo electrónico',
      'contact-message-label': 'Mensaje',
      'contact-submit':        'Enviar Mensaje',

      /* ── Expertise ── */
      'expertise-label':       'Mi Especialización',
      'expertise-heading':     'Enfoque en Design Thinking',
      'expertise-description': "Con el enfoque de Design Thinking podemos poner las necesidades de nuestros usuarios en primer lugar para dar vida a experiencias impresionantes.",
      'expertise-service-1':   'Diseño UX <br>y Desarrollo',
      'expertise-service-2':   'Logos<br>e Iconos',
      'expertise-service-3':   'Maquetas de <br>Producto',

      /* ── Detail pages ── */
      'detail-client':    'Cliente',
      'detail-release':   'Publicación',
      'detail-duration':  'Duración',
      'detail-format':    'Formato',
      'detail-host':      'Organizador',
      'detail-email-me':  'Envíame un correo',

      /* ── Footer ── */
      'footer-home':      'Inicio',
      'footer-portfolio': 'Portafolio',
      'footer-about':     'Sobre mí',
      'footer-contact':   'Contacto',
      'footer-glue-nav': "Glue",
      'footer-heading':   '¡Pongámonos en Contacto!',
      'footer-text':      '¡Me encantaría saber de ti! Por favor contáctame.',

      /* ── Case Study — shared ── */
      'cs-case-study':        'Caso de Estudio',
      'cs-overview':          'Resumen del Proyecto',
      'cs-problem':           'El Problema',
      'cs-goal':              'El Objetivo',
      'cs-my-role':           'Mi Rol',
      'cs-responsibilities':  'Responsabilidades',
      'cs-user-research':     'Investigación de Usuarios',
      'cs-summary':           'Resumen',
      'cs-user-personas':     'Perfiles de Usuario',
      'cs-goals-h4':          'Objetivos',
      'cs-frustrations-h4':   'Frustraciones',
      'cs-user-journey':      'Mapa de Viaje del Usuario',
      'cs-user-flow':         'Flujo de Usuario',
      'cs-story-board':       'Story Board',
      'cs-info-arch':         'Arquitectura de Información',
      'cs-paper-wireframe':   'Wireframe en Papel',
      'cs-digital-wireframe': 'Wireframe Digital',
      'cs-lofi':              'Prototipo de Baja Fidelidad',
      'cs-hifi':              'Prototipo de Alta Fidelidad',
      'cs-sticker-sheet-h2':  'Hoja de Stickers',
      'cs-sticker-sheet':     'Hoja de Stickers',
      'cs-accessibility':     'Accesibilidad',
      'cs-thank-you':         '¡Muchas gracias!',
      'cs-usability-study':   'Estudio de Usabilidad',
      'cs-round1':            'Hallazgos de la Ronda 1',
      'cs-round2':            'Hallazgos de la Ronda 2',
      'cs-before-after':      'Antes y Después',
      'cs-impact':            'Impacto',
      'cs-takeaways':         'Lecciones Aprendidas',
      'cs-next-steps':        'Próximos Pasos',
      'cs-conclusion':        'Conclusión',
      'cs-contact-label':     'Pongámonos en contacto',
      'cs-contact-cta':       '¿Tienes un proyecto en mente? ¡Construyamos algo grandioso juntos!',
      'cs-btn-pdf':           'Descargar PDF del caso de estudio',
      'cs-figma-h2':          'Figma',
      'cs-zero-height-h2':    'ZeroHeight',
      'cs-principles':        'Principios',
      'cs-color-palette':     'Paleta de Colores',
      'cs-layouts':           'Diseños',
      'cs-type-scale':        'Escala Tipográfica',
      'cs-elements':          'Elementos',
      'cs-design-scenarios':  'Escenarios de Diseño',
      'cs-us-plan-h1':        'Plan de Estudio de Usabilidad',
      'cs-introduction':      'Introducción',
      'cs-research-questions':'Preguntas de Investigación',
      'cs-kpis':              'KPIs',
      'cs-methodology':       'Metodología',
      'cs-participants':      'Participantes',
      'cs-prototype-desktop': 'Prototipo Desktop',

      /* ── N2 ── */
      'n2-title': "N2 Plataforma de Facturación Médica: Diseño UX",
      'n2-client': "IQBC · Industria Médica (NEMT)",
      'n2-duration': "8 Meses",
      'n2-intro': "N2 es una plataforma centralizada de facturación y reclamos diseñada para la industria médica — específicamente para proveedores de Transporte Médico No Urgente (NEMT/NMT) que facturan a los planes de salud cada viaje de pacientes. Durante 8 meses lideré el Diseño UX de la plataforma N2 y el Diseño UI de su landing page, aplicando la metodología de Design Thinking para transformar un flujo de facturación médica fragmentado y dependiente de hojas de cálculo en un proceso único y guiado — desde el despacho hasta el pago final.",
      'n2-confidential': "Este proyecto está bajo un acuerdo de confidencialidad. Los sistemas asociados, los números de cuenta y cualquier dato personal han sido anonimizados o difuminados. Todos los datos de pacientes y reclamos mostrados son ficticios.",
      'n2-problem-p': "En la industria médica, cada viaje NEMT se convierte en un reclamo que debe corregirse, conciliarse, enviarse y pagarse. El equipo de facturación del cliente dependía de cinco herramientas desconectadas — sistemas de despacho, registros de proveedores de salud, un clearinghouse, portales de planes de salud y hojas de cálculo — para cerrar un solo viaje. Cada semana los datos debían exportarse, limpiarse y cruzarse a mano, lo que generaba discrepancias, retrabajo, pagos incompletos sin detectar y muy poca visibilidad del estado de los reclamos.",
      'n2-goal-p': "Diseñar una única fuente de verdad para la facturación médica que permita a los equipos de reclamos y contabilidad corregir, validar, conciliar y enviar reclamos en un solo lugar — reduciendo discrepancias y retrabajo, detectando automáticamente diferencias en los pagos y mejorando la precisión de los pagos para un proveedor de transporte médico. En paralelo, diseñar una landing page que comunique claramente el valor de N2 al mercado NEMT.",
      'n2-role-p': "Diseñador UX Líder de la plataforma N2 y Diseñador UI de la landing page de N2. El alcance de este proyecto fue investigación y diseño; el desarrollo no formó parte de esta fase.",
      'n2-summary-p': "Trabajando de cerca con el equipo de facturación, mapeé un ciclo semanal completo para entender cómo avanzan los reclamos dentro del proceso de facturación médica. Cada semana, los especialistas ingresaban a tres sistemas de despacho, exportaban los viajes del día anterior, limpiaban y estandarizaban los datos en hojas de cálculo, cruzaban viajes por nombre de paciente y monto, revisaban códigos modificadores, armaban reportes de discrepancias, corregían errores sistema por sistema y enviaban reclamos cada jueves — solo para validar los pagos manualmente el viernes. La investigación reveló un flujo tedioso, bajo presión de tiempo y con poca confianza en los datos.",
      'n2-persona-h2': "\"Si los datos no están limpios, no puedo tomar decisiones.\"",
      'n2-persona-blockquote': "James es un Especialista en Reclamos de 31 años en un proveedor de transporte médico. Al final de la semana exporta reportes de pagos y los cruza manualmente con los registros de viajes para identificar discrepancias. Cuando los números no cuadran, crea sus propias hojas de cálculo, frustrado de que el sistema no marque automáticamente los pagos incompletos ni ofrezca una vista clara de conciliación.",
      'n2-journey-p': "Mapear el recorrido semanal de James expuso ocho pasos, la mayoría manuales, y las emociones detrás de cada uno — desde \"rutinario\" y \"tedioso\" hasta \"desconfiado\" y \"bajo presión\":",
      'n2-journey-opps-p': "Oportunidades clave de mejora: un motor de cruce automático, alertas inteligentes de discrepancias, un dashboard de conciliación, formato de datos estandarizado, comentarios e historial dentro de la plataforma, y envío y reenvío centralizado de reclamos.",
      'n2-problem-statement-h3': "Planteamiento del Problema",
      'n2-problem-statement-p': "James es un Especialista en Reclamos que necesita un proceso ágil para corregir y enviar reclamos porque quiere reducir las discrepancias y el retrabajo.",
      'n2-hypothesis-h3': "Hipótesis",
      'n2-hypothesis-p': "Si James puede corregir, validar y enviar reclamos de forma masiva desde un mismo lugar, entonces podrá reducir las discrepancias y el retrabajo y recibir pagos precisos.",
      'n2-competitive-h2': "Auditoría Competitiva",
      'n2-competitive-p': "Audité cinco plataformas líderes de NEMT y transporte de salud — incluyendo la herramienta de facturación actual del cliente — para entender cómo el mercado de software de transporte médico aborda la facturación. Los competidores ofrecen suites robustas todo-en-uno, pero comparten las mismas debilidades: interfaces complejas con curvas de aprendizaje pronunciadas, exceso de funcionalidades y herramientas débiles de conciliación contra los datos de remesas de los pagadores.",
      'n2-value-h3': "Propuesta de Valor",
      'n2-value-p': "N2 permite a los equipos de facturación médica corregir reclamos, validar pagos y enviar reclamos limpios en un solo lugar — reduciendo discrepancias y retrabajo. Centraliza la corrección de reclamos, cruza automáticamente los pagos con los reclamos para detectar pagos incompletos y ofrece una vista única del estado de cada reclamo.",
      'n2-hifi-p': "El prototipo de alta fidelidad reúne todo el ciclo de facturación médica en una sola interfaz: un dashboard con reclamos pendientes, valor total, errores críticos y tiempo de procesamiento; vistas de reclamos y conciliación que comparan montos entre sistemas lado a lado; y envíos, pagos y reportes — todo filtrable por semana y cuenta.",
      'n2-hifi-mobile-h3': "Móvil",
      'n2-hifi-mobile-p': "El storyboard mostró que James quería revisar el estado de sus reclamos desde cualquier lugar, por lo que cada pantalla clave se diseñó de forma responsiva para móvil.",
      'n2-landing-h2': "UI de la Landing Page",
      'n2-landing-p': "También diseñé la UI de la landing page de N2 para presentar el producto a proveedores NEMT de toda la industria médica. Un recorrido ilustrado y animado con el scroll sigue un viaje desde el despacho hasta la clínica, el regreso, el envío y el pago — mostrando cómo cinco sistemas se convierten en un solo registro de reclamo en N2.",
      'n2-accessibility-p': "Los especialistas en facturación de la industria médica pasan días enteros frente a pantallas con mucha información, por eso N2 incluye modos claro y oscuro para mayor comodidad visual, un selector de idioma, etiquetas de estado de alto contraste que combinan color y texto, encabezados claros y diseños responsivos para escritorio y móvil.",
      'n2-responsibilities-ul': "<li>Mapear el flujo completo de facturación médica</li><li>Realizar investigación de usuarios e identificar puntos de dolor</li><li>Realizar una auditoría competitiva del mercado de software NEMT</li><li>Definir el planteamiento del problema, la hipótesis y la propuesta de valor</li><li>Crear storyboard, arquitectura de información y flujos de usuario</li><li>Diseñar wireframes en papel y digitales</li><li>Diseñar prototipos de alta fidelidad para escritorio y móvil</li><li>Diseñar la UI de la landing page</li>",
      'n2-goals-ul': "<li>Conciliar pagos con precisión y reducir discrepancias rápidamente.</li><li>Dar seguimiento al estado de los reclamos en un solo lugar.</li>",
      'n2-frustrations-ul': "<li>Cruce manual de pagos.</li><li>Fuerte dependencia de hojas de cálculo.</li><li>Formato de datos inconsistente.</li>",
      'n2-journey-ol': "<li>Exportar reportes de pagos de cada sistema de despacho.</li><li>Limpiar y dar formato a los datos (fechas, nombres, moneda).</li><li>Cruzar registros de viajes entre sistemas por paciente y monto.</li><li>Crear una hoja de cálculo personalizada para analizar discrepancias.</li><li>Corregir manualmente las discrepancias en cada sistema.</li><li>Conciliar facturación y reclamos.</li><li>Enviar reclamos semanalmente, cada jueves.</li><li>Validar los pagos recibidos el viernes y reenviar las discrepancias.</li>",
      'n2-competitive-ul': "<li><strong>Brecha:</strong> No existe un lugar verdaderamente unificado para corregir datos de despacho, enviar reclamos y conciliar pagos.</li><li><strong>Brecha:</strong> Poca automatización para detectar discrepancias entre viajes y pagos.</li><li><strong>Brecha:</strong> Poca transparencia en el estado de los reclamos y escasa prevención de errores antes del envío.</li><li><strong>Oportunidad:</strong> Una interfaz limpia e intuitiva pensada para el personal de facturación, con visibilidad completa desde la creación del viaje hasta el pago final.</li>",
      'n2-next-steps-ol': "<li><strong>Pruebas de usabilidad:</strong> Validar el prototipo de alta fidelidad con especialistas en facturación médica y medir el tiempo por tarea y la tasa de errores frente al flujo actual.</li><li><strong>Entrega a desarrollo:</strong> Preparar especificaciones y una librería de componentes para que la plataforma y la landing page pasen a desarrollo.</li><li><strong>Integraciones:</strong> Definir los contratos de datos con los sistemas de despacho, clearinghouse y planes de salud que harán posible el cruce automático y las alertas de discrepancias.</li>",

      /* ── YoTaxi ── */
      'yotaxi-title':           'App YoTaxi: Diseño UX',
      'yotaxi-intro':           'YoTaxi de San Francisco enfrentaba desafíos con su experiencia de usuario. Los apoyé rediseñando su app mediante la metodología de Design Thinking. Realizamos investigación de usuarios y un estudio de usabilidad fundacional, definimos objetivos clave, colaboramos con stakeholders para idear soluciones, y prototipamos un nuevo diseño en Figma que satisface mejor las necesidades del usuario.',
      'yotaxi-problem-p':       'Muchos pasajeros en San Francisco encontraban difícil acceder a servicios de taxi confiables, inclusivos y fáciles de usar. La app existente carecía de claridad, accesibilidad y funcionalidad moderna, lo que generaba frustración y baja satisfacción del usuario.',
      'yotaxi-goal-p':          'Diseñar y desarrollar una aplicación móvil intuitiva que simplifique la experiencia de solicitud de viajes, mejore la accesibilidad para todos los usuarios (incluidas personas con discapacidades) y apoye a la comunidad local de taxis haciendo de YoTaxi una alternativa competitiva y fácil de usar.',
      'yotaxi-role-p':          'Diseñador y Desarrollador de Experiencia de Usuario (UX).',
      'yotaxi-summary-p':       'La investigación de usuarios con más de 50 participantes reveló que los pasajeros querían más control y personalización en su experiencia. Las funciones más solicitadas incluían: la capacidad de agregar una parada durante el viaje, establecer preferencias de accesibilidad y pago, elegir música y configuración de conversación, enviar mensajes al conductor y recibir notificaciones en tiempo real sobre el estado de su viaje.',
      'yotaxi-persona-h2':      '"Solo quiero sentirme segura y saber que mi viaje es confiable. Dependo de estos servicios para movilizarme."',
      'yotaxi-persona-blockquote': 'Linda depende de YoTaxi para visitas al médico y mandados. Aprecia poder programar viajes, pero tiene dificultades con la interfaz de la app y ha perdido viajes por errores al reservar. Valora a los conductores amables y se sentiría más segura con una función de emergencia.',
      'yotaxi-sticker-p':       'Añadí una Hoja de Stickers para facilitar el desarrollo de los componentes y estilos únicos de la app.',
      'yotaxi-accessibility-p': 'Para priorizar la accesibilidad, YoTaxi incluye opciones de cambio de idioma para apoyar a usuarios de diferentes regiones, así como modos claro y oscuro para mayor comodidad visual. La interfaz cuenta con encabezados destacados y texto alternativo para imágenes, garantizando compatibilidad con lectores de pantalla y mejorando la usabilidad para personas con discapacidad visual.',
      'yotaxi-btn-appstore':    'Ver en App Store',
      'yotaxi-responsibilities-ul': '<li>Realizar investigación de usuarios</li><li>Identificar puntos de dolor</li><li>Idear soluciones</li><li>Crear wireframes</li><li>Realizar estudios de usabilidad</li><li>Desarrollar prototipos</li>',
      'yotaxi-goals-ul':            '<li>Llegar a citas médicas y hacer mandados de manera eficiente.</li><li>Garantizar que el viaje sea económico y seguro.</li>',
      'yotaxi-frustrations-ul':     '<li>Profesionalismo inconsistente de los conductores.</li><li>Dificultad para navegar la app para reservar un viaje.</li>',
      'yotaxi-sentry-h2':           'Sentry: Monitoreo de Errores & Seguimiento de Eventos',
      'yotaxi-sentry-intro-p':      'Sentry se integró en la app YoTaxi para monitorear errores en tiempo real y rastrear eventos clave del usuario en las plataformas iOS y Android. En lugar de adivinar qué falló o por qué los usuarios abandonaban un flujo, Sentry proporcionó visibilidad directa sobre el comportamiento de la app en producción — brindando al equipo una base basada en datos para cada ciclo de mejora.',
      'yotaxi-sentry-metrics-h3':   'Métricas Clave Rastreadas',
      'yotaxi-sentry-metrics-ul':   '<li><strong>Creación de Viaje:</strong> Se instrumentaron eventos personalizados de Sentry en cada paso del flujo de reserva — selección de ubicación, confirmación de recogida, asignación de conductor e inicio del viaje — desglosado por plataforma. En iOS, un problema de sincronización durante la asignación del conductor causaba un breve congelamiento de pantalla. En Android, un error de permisos de geolocalización bloqueaba silenciosamente la creación de viajes para un subconjunto de usuarios.</li><li><strong>Cancelación de Viaje:</strong> Los eventos de cancelación se rastrearon con contexto — cancelación del usuario, del conductor o tiempo de espera agotado. Comparar las tasas de cancelación por plataforma reveló que los usuarios de Android abandonaban con mayor frecuencia en el paso de asignación de conductor, lo que llevó a rediseñar la pantalla de espera con retroalimentación de estado más clara y tiempo estimado de espera.</li><li><strong>Duración del Viaje:</strong> La duración de la sesión se rastreó desde el inicio hasta la finalización del viaje por plataforma. Las sesiones en Android fueron en promedio un 15% más cortas que en iOS — un patrón que se correlacionó con una mayor tasa de cierres prematuros de la app. Las migas de pan de Sentry rastrearon esto hasta un proceso en segundo plano que terminaba la app en dispositivos Android de gama baja.</li>',
      'yotaxi-sentry-improvements-h3': 'Mejoras Impulsadas por los Datos de Sentry',
      'yotaxi-sentry-improvements-ul': '<li>Se corrigió un congelamiento en la asignación de conductores en iOS que redujo la tasa de fallos en un 40%.</li><li>Se rediseñó la pantalla de espera en Android tras identificar un alto abandono en ese paso.</li><li>Se resolvió un error de proceso en segundo plano en Android que causaba la terminación prematura de la sesión.</li><li>Se priorizaron correcciones de accesibilidad en Android tras detectar tasas de error más altas para usuarios con lectores de pantalla activados.</li>',

      /* ── Akisi ── */
      'akisi-title':       'Diseño UI de Akisi Pay',
      'akisi-intro':       'Como Desarrollador UX en una organización sin fines de lucro en Guatemala, diseñé la UI de un sistema POS móvil que permite a pequeños empresarios aceptar pagos con tarjeta de crédito directamente desde sus teléfonos.',
      'akisi-problem-p':   'Una empresa fintech sin fines de lucro en Guatemala, dedicada a apoyar a personas en situación de pobreza mediante préstamos individuales y grupales, cuenta con más de 4,000 empleados, incluidos 35 desarrolladores. Necesitaban lanzar una Billetera Digital para que sus clientes pudieran gestionar préstamos, pagar productos y servicios, recibir remesas y retirar fondos a través de empresas aliadas. Me encomendaron diseñar la UI de su app POS móvil, "Akisi Pay". Aplicando buenas prácticas de UX, creé un prototipo de alta fidelidad en Figma con la metodología de Diseño Atómico, asegurando que todos los componentes estuvieran conectados y fáciles de actualizar. A lo largo del proyecto, colaboré con equipos multifuncionales y me comuniqué directamente con stakeholders para entregar una UI elegante, moderna y minimalista.',
      'akisi-btn-playstore': 'Ver en Play Store',

      /* ── GFlow ── */
      'gflow-title':           'Diseño UX de GFlow',
      'gflow-intro':           'Como Desarrollador UX en una ONG guatemalteca con más de 4,000 empleados, ayudé a rediseñar sus apps internas utilizando el enfoque de Design Thinking para mejorar la experiencia de usuario en sus operaciones de préstamos grupales. Mi rol incluyó realizar investigación organizacional para empatizar con los usuarios, definir puntos de dolor clave e idear soluciones con un equipo de seis desarrolladores y diversos stakeholders. Luego prototipé y probé los diseños con usuarios reales. La solución final mejoró la experiencia del usuario en un 150% y ahorró a la empresa más de 10,000 horas-hombre al mes.',
      'gflow-problem-p':       'La empresa enfrentaba importantes desafíos de UX en sus apps internas utilizadas por más de 4,000 empleados para gestionar préstamos grupales. Los usuarios reportaban frecuentemente frustración e insatisfacción. Además, la empresa carecía de un Sistema de Diseño que garantizara estructura, consistencia y coherencia de marca en sus aplicaciones, lo que resultaba en interfaces desalineadas, decisiones de diseño redundantes y retrasos en el desarrollo.',
      'gflow-goal-p':          'El objetivo era comprender y empatizar profundamente con nuestros usuarios: conocer sus necesidades, metas, motivaciones y puntos de dolor. A partir de esto, buscábamos entregar soluciones adaptadas a sus desafíos reales, reducir el tiempo en tarea y las tasas de error, aumentar la adopción de la app y reducir costos para la empresa eliminando tareas redundantes.',
      'gflow-role-p':          "Como Diseñador y Desarrollador de Experiencia de Usuario, lideré el proceso de investigación y diseño del proyecto mediante estudios cuantitativos y cualitativos. Colaboré estrechamente con equipos multifuncionales, desarrolladores, stakeholders y usuarios finales. Mis responsabilidades incluyeron prototipar soluciones, realizar pruebas de usabilidad y asegurar que el diseño final ofreciera una experiencia de usuario intuitiva, multidispositivo y eficiente.",
      'gflow-responsibilities-p': "Fui responsable de realizar un estudio de usabilidad fundacional, llevar a cabo investigación cuantitativa y cualitativa, colaborar con stakeholders, desarrolladores y usuarios para definir los objetivos de la app, facilitar sesiones de ideación con el equipo de desarrollo, prototipar mockups de baja y alta fidelidad en Figma, y conducir estudios de usabilidad para refinar el diseño.",
      'gflow-summary-p':       'Realizamos un estudio de investigación de usuarios con 330 participantes para identificar problemas en GFlow. El 72% reportó lentitud en el sistema, el 58% tuvo dificultades para subir documentos y el 65% creía que el proceso de aprobación de préstamos podía ser más rápido. Los usuarios también señalaron problemas con la geolocalización, bloqueos del sistema y la necesidad de consultar múltiples aplicaciones.',
      'gflow-usability-study-p': 'Además, realizamos un Estudio de Usabilidad Fundacional con 251 participantes, incluidas grabaciones de pantalla de 6 usuarios completando tareas clave en GFlow. Identificamos problemas recurrentes con la carga de imágenes, geolocalización, aprobaciones de préstamos y gestión de cartera. La Escala de Usabilidad del Sistema (SUS) arrojó un puntaje promedio de 44/100.',
      'gflow-persona-h2':      '"Ana es detallista y busca eficiencia en su trabajo, pero los errores en GForm le generan estrés y le hacen perder tiempo."',
      'gflow-persona-blockquote': 'Un cliente llega a la sucursal para solicitar un préstamo, pero Ana debe corregir su nombre y reingresar datos en varias plataformas. La espera incomoda al cliente y ralentiza su trabajo.',
      'gflow-usability-study-intro-p': 'Se realizó un Estudio de Usabilidad con el Prototipo de Alta Fidelidad, donde usuarios reales completaron cinco tareas simples y respondieron una encuesta SUS. Los resultados revelaron una mejora del 150% en la experiencia general. Una usuaria compartió: "Este nuevo diseño se siente como si alguien se hubiera metido en mi cabeza y diseñado una solución a todos mis problemas en el trabajo."',
      'gflow-usability-study-moderated-p': 'Realizamos un estudio de usabilidad moderado con participantes en Guatemala (presencial), donde los participantes completaron el estudio en sus entornos de trabajo reales. Entrevistamos a 5 personas de distintos orígenes, géneros y capacidades.',
      'gflow-usability-study-gathered-p': 'Luego recopilamos y organizamos los datos para identificar temas, lo que dio como resultado los siguientes hallazgos:',
      'gflow-usability-study-adapted-p':  'Con base en los hallazgos del Estudio de Usabilidad, adaptamos el diseño para mejorar la experiencia del usuario y hacer que la app sea más fácil de usar.',
      'gflow-accessibility-p': 'Para mejorar la accesibilidad de la app, implementamos los modos Claro y Oscuro y seleccionamos combinaciones de colores de alto contraste para garantizar la legibilidad. Además, diseñamos una función de "Cambio de Idioma" que permite a los usuarios alternar entre español y lenguas mayas, promoviendo la inclusión y equidad para las comunidades indígenas.',
      'gflow-impact-p':        'La solución final generó una mejora del 150% en la experiencia del usuario, medida mediante SUS y comentarios directos. Los empleados reportaron sentirse más seguros y menos frustrados, y los tiempos de completar tareas se redujeron significativamente. La nueva interfaz ahorró a la empresa más de 10,000 horas-hombre al mes, aumentó la productividad y estableció una base sólida para el crecimiento futuro con un Sistema de Diseño escalable.',
      'gflow-goals-ul':        '<li>Procesar solicitudes sin errores ni pasos repetitivos.</li><li>Brindar un servicio rápido y eficiente.</li>',
      'gflow-frustrations-ul': '<li>Debe corregir manualmente datos como nombres con "ñ" y apellidos de cofirmantes.</li><li>Necesita usar múltiples aplicaciones para completar un solo proceso.</li>',

      /* ── Adoptio ── */
      'adoptio-title':       'App Adoptio: Diseño UX y Desarrollo',
      'adoptio-intro':       'Adoptio comenzó como un proyecto de práctica para el Curso de Certificado de Diseño UX de Google. Sin embargo, durante mi investigación, me di cuenta de la falta de apps de adopción de mascotas en países en desarrollo. Inspirado por esta brecha y mi pasión por el diseño y el impacto social, decidí convertir Adoptio en un proyecto real que planeo llevar a la vida en 2025. El diseño UX ya está completo, con un enfoque centrado en el usuario que simplifica y mejora el proceso de adopción de mascotas. El siguiente paso es desarrollar la app con React.',
      'adoptio-problem-p':   'Muchos amantes de las mascotas en países en desarrollo tienen dificultades para encontrar plataformas confiables y accesibles para adoptar mascotas, dejando a innumerables animales en refugios o en las calles sin hogar.',
      'adoptio-goal-p':      'Diseñar y desarrollar una aplicación móvil intuitiva que simplifique el proceso de adopción de mascotas, haciéndolo accesible, atractivo y seguro para los usuarios, mientras aumenta las tasas de adopción y mejora el bienestar animal.',
      'adoptio-summary-p1':  'La investigación de usuarios reveló tanto la magnitud del problema de las mascotas callejeras como las necesidades de los potenciales adoptantes. Colombia tiene aproximadamente 900,000 perros y gatos callejeros, mientras que Guatemala y Albania también enfrentan importantes desafíos. El 85% de los encuestados consideraba la falta de plataformas accesibles como un obstáculo, y el 70% indicó que adoptaría más fácilmente si el proceso fuera más simple y transparente.',
      'adoptio-summary-p2':  "Los hallazgos cualitativos de las entrevistas proporcionaron una comprensión más profunda. Los participantes expresaron frustración por los retrasos en la comunicación con los centros de adopción, la información insuficiente sobre las mascotas y la falta de actualizaciones en tiempo real. Estos hallazgos dieron forma al diseño centrado en el usuario de Adoptio.",
      'adoptio-persona-h2':  '"Adoptar es más que dar un hogar; es dar amor, esperanza y una segunda oportunidad a quienes más lo necesitan."',
      'adoptio-persona-blockquote': 'María, una mamá de 35 años, casada con dos hijos. Maestra de corazón. Le conmueve profundamente la situación de los animales abandonados. Ve la adopción de mascotas como una forma de dar un hogar amoroso y enseñarles compasión a sus hijos. Cree que cada animal merece una oportunidad de tener una vida mejor.',
      'adoptio-accessibility-p': 'Para priorizar la accesibilidad, la interfaz de la app incluye opciones para cambiar de idioma, haciéndola más inclusiva para usuarios de diferentes regiones. Se implementaron modos claro y oscuro para quienes son sensibles al brillo de la pantalla. Además, se añadieron encabezados destacados y texto alternativo para imágenes, asegurando compatibilidad con lectores de pantalla.',
      'adoptio-takeaways-p': 'Este proyecto me enseñó la importancia de comprender profundamente las necesidades del usuario, como el deseo de un proceso de adopción simplificado, accesible y transparente. La investigación de usuarios destacó que generar confianza y brindar soluciones claras e intuitivas son clave para crear experiencias de usuario significativas e impactantes.',
      'adoptio-sticker-p':   'Añadí una Hoja de Stickers para facilitar el desarrollo de los componentes y estilos únicos de la app.',
      'adoptio-usability-p1': 'Se realizó un estudio de usabilidad remoto con cinco participantes de diversas regiones para evaluar la facilidad de uso y efectividad de Adoptio. El estudio se centró en identificar puntos de dolor y posibles mejoras para el proceso de adopción.',
      'adoptio-usability-p2': 'Recopilamos y organizamos los datos, lo que llevó a los siguientes hallazgos clave:',
      'adoptio-conclusion-p': 'Adoptio representa más que un proyecto de diseño: es una herramienta con el potencial de transformar vidas conectando mascotas con familias amorosas en países en desarrollo. Esta experiencia me enseñó el valor de combinar el diseño centrado en el usuario con el impacto social. Si deseas conversar sobre este proyecto, contáctame en <a href="mailto:hello@uxrodrigo.com">hello@uxrodrigo.com</a>.',
      'adoptio-btn-xd':      'Ver prototipo en Adobe XD',
      'adoptio-responsibilities-ul': '<li>Realizar investigación de usuarios</li><li>Identificar puntos de dolor</li><li>Idear soluciones</li><li>Crear wireframes</li><li>Realizar estudios de usabilidad</li><li>Desarrollar prototipos</li><li>Implementar en React</li>',
      'adoptio-goals-ul':            '<li>Adoptar mascotas de manera responsable y asegurar que reciban el amor y cuidado que necesitan.</li>',
      'adoptio-frustrations-ul':     '<li>Respuestas lentas al adoptar a través de redes sociales o plataformas en línea.</li><li>El bienestar de los animales después de la adopción.</li>',

      /* ── Coffee ── */
      'coffee-title':           'Investigación/Diseño UX para Café',
      'coffee-intro':           'En este proyecto, seguí el enfoque de Design Thinking. Comencé con investigación cualitativa y cuantitativa para definir perfiles de usuario e identificar puntos de dolor. Luego, usé un mapa de viaje del usuario para idear soluciones y creé wireframes y prototipos en Figma. Finalmente, realicé pruebas de usabilidad para refinar el diseño y desarrollé el sitio con React.',
      'coffee-problem-p':       'La empresa enfrentaba importantes desafíos para gestionar pedidos de sus clientes empresariales (B2B) sin una tienda en línea. Además, tenía incertidumbre sobre la viabilidad de un modelo de suscripción para clientes minoristas.',
      'coffee-goal-p':          'Realizar una investigación exhaustiva para comprender el panorama del mercado del café y las necesidades específicas de los usuarios finales. El objetivo era diseñar un sistema de pedidos en línea accesible, a la vez que se recopilaban datos para evaluar la viabilidad de un modelo de suscripción.',
      'coffee-role-p':          "Como Diseñador y Desarrollador de Experiencia de Usuario, lideré el proceso de investigación y diseño mediante estudios cuantitativos y cualitativos. Mis responsabilidades incluyeron prototipar soluciones, realizar pruebas de usabilidad y asegurar una experiencia intuitiva y eficiente. También desarrollé la app en React.",
      'coffee-responsibilities-p': "Fui responsable de investigar los comportamientos de los usuarios y las necesidades del negocio, sintetizar esos datos en insights accionables y traducirlos en una solución funcional y fácil de usar.",
      'coffee-summary-p':       'Esta investigación sobre el consumo de café en Guatemala combinó datos cuantitativos con entrevistas a 50 participantes de entre 25 y 45 años. Destacó una fuerte cultura cafetera, con un consumo promedio de 2 a 4 tazas al día, y reveló preferencia por la conveniencia, como comprar en línea para ahorrar tiempo y evitar el tráfico.',
      'coffee-persona-h2':      '"Me encanta tomar café para despertar en las mañanas. Me gusta comprar en línea porque ahorro tiempo y evito el tráfico de ir a la tienda."',
      'coffee-persona-blockquote': 'Sara es una marketera y empresaria de 28 años de Guatemala. Le encanta despertar con una taza de café. Le gusta ahorrar dinero en productos de consumo diario y evitar el tráfico para ir de compras.',
      'coffee-dev-h2':          'Desarrollo',
      'coffee-dev-p':           'La app web fue desarrollada con React y sigue en desarrollo activo.',
      'coffee-btn-github':      'Ver proyecto en GitHub',
      'coffee-postlaunch-h2':   'Estudio de Usabilidad Post-lanzamiento',
      'coffee-usability-p1':    "Realizamos un Estudio de Usabilidad para identificar las dificultades específicas que los usuarios encontraban al intentar completar las tareas principales de la app de Café Don Lucas: selección de productos, realización de pedidos y navegación dentro de la app.",
      'coffee-usability-p2':    'Realizamos un estudio de usabilidad no moderado con participantes en Guatemala (remoto), donde los participantes completaron el estudio en sus propios hogares. Entrevistamos a 5 personas de distintos orígenes, géneros y capacidades.',
      'coffee-usability-p3':    'Luego recopilamos y organizamos los datos para identificar temas, lo que dio como resultado los siguientes hallazgos:',
      'coffee-usability-p4':    'Con base en los hallazgos del Estudio de Usabilidad, adaptamos el diseño para mejorar la experiencia del usuario y hacer que la app web sea más fácil de usar.',
      'coffee-accessibility-p': 'El sitio web fue diseñado para ser accesible con opciones de idioma en español e inglés. Se añadieron modos Oscuro y Claro para adaptarse a las preferencias visuales y mejorar la usabilidad en diferentes condiciones de iluminación.',
      'coffee-btn-website':     'Ver sitio web',
      'coffee-btn-figma':       'Ver prototipo en Figma',
      'coffee-goals-ul':        '<li>Evitar el tráfico y las filas comprando en línea.</li><li>Ahorrar dinero en productos de consumo diario.</li><li>Despertar con una taza de café.</li>',
      'coffee-frustrations-ul': '<li>Olvidarse de comprar café.</li><li>Hacer fila para pagar el café en caja.</li><li>Despertarse tarde o sin energía.</li>',

      /* ── MWD ── */
      'mwd-title':     'Diseño UI/UX de Mit Was Drin',
      'mwd-intro':     'En este proyecto, trabajé en la Investigación, Diseño e Ideación para un blog educativo sobre cannabis dirigido al mercado alemán. Con la legalización gradual del cannabis medicinal en la UE, la startup busca informar a pacientes alemanes sobre los fundamentos de la industria.',
      'mwd-problem-p': 'Un blog alemán de educación sobre cannabis necesitaba un nuevo comienzo: una nueva marca, audiencia y estrategia para monetizarse. Querían un sitio web con espacio para publicaciones de blog, un podcast, un formulario de contacto y una calculadora de dosis.',
      'mwd-role-p':    'Como Diseñador UX, trabajé con su investigación e ideas para crear un plan:',
      'mwd-launch-p':  '¡El sitio ya está listo y la marca se prepara para su lanzamiento!',
      'mwd-btn-xd':    'Ver prototipo en Adobe XD',

      /* ── Glue ── */
      'detail-repo': "Repositorio",
      'glue-title': "Sistema de Diseño Glue",
      'glue-intro': "Glue es el sistema de diseño detrás de UXRodrigo. Usé Claude, el asistente de IA de Anthropic, para convertir los estilos de este mismo sitio web en un sistema de diseño completo: tokens de diseño, CSS base, componentes, documentación y pantallas de ejemplo. Después lo publiqué en GitHub como única fuente de verdad y lo conecté con zeroheight para la documentación y con Figma Make para prototipar con IA. El nombre dice lo que hace: une el diseño y el código.",
      'glue-problem-p': "Este sitio creció página por página. Los colores, espaciados y estilos de componentes vivían en el CSS de Webflow y en ajustes sueltos, así que cada página nueva implicaba copiar valores a mano, el modo oscuro necesitaba reglas extra para cada componente y no había una referencia común que pudiera llevar a Figma o a otras herramientas.",
      'glue-goal-p': "Construir un sistema de diseño pequeño y documentado a partir de lo que ya funcionaba en uxrodrigo.com: tokens que pueden leer tanto diseño como código, componentes con accesibilidad y modo oscuro incluidos, y un solo repositorio que alimenta la documentación, Figma y las herramientas de prototipado con IA.",
      'glue-role-p': "Product Designer y responsable del sistema de diseño. Marqué la dirección, tomé las decisiones de diseño y revisé cada resultado; Claude se encargó del trabajo pesado de extraer, estructurar y escribir el sistema.",
      'glue-responsibilities-ul': "<li>Auditar el CSS del sitio y extraer los valores reales</li><li>Definir tokens primitivos y semánticos para los temas claro y oscuro</li><li>Verificar el contraste según WCAG 2.2 AA</li><li>Diseñar el CSS base, la retícula y los componentes</li><li>Escribir principios, guías y documentación de uso</li><li>Incorporar al sistema el logo y mis iconos hechos a mano</li><li>Publicar en GitHub y conectar zeroheight y Figma Make</li>",
      'glue-claude-h2': "Hecho con Claude",
      'glue-claude-p': "Trabajé con Claude dentro de mi editor de código. Le di el repositorio de mi sitio web y le pedí que construyera un sistema de diseño a partir de mis propios estilos. Claude leyó las hojas de estilo, extrajo las paletas navy y coral, la escala tipográfica de Inter, los espaciados, radios y sombras, y propuso una estructura de tokens. A partir de ahí iteramos: revisé cada decisión, pedí cambios y Claude escribió los archivos de tokens, un script de build sin dependencias, el CSS, la documentación y las pantallas de ejemplo, verificando los contrastes y renderizando las páginas en claro, oscuro y móvil para detectar problemas de layout.",
      'glue-workflow-p': "Un repositorio, cuatro destinos: los tokens y el CSS viven en GitHub, y zeroheight, Figma y Figma Make leen de ahí.",
      'glue-tokens-h3': "Tokens de Diseño",
      'glue-tokens-p': "Los tokens siguen el formato W3C Design Tokens (DTCG). Los primitivos guardan el valor y los semánticos guardan la intención, como action.primary-bg. Los componentes solo usan tokens semánticos, así que cambiar a modo oscuro, o ajustar un color, es un cambio en un solo archivo. Un pequeño script de build convierte el JSON en variables CSS.",
      'glue-foundations-h2': "Fundamentos",
      'glue-foundations-p': "Navy para actuar, coral para señalar. Escalas de color de 50 a 900, colores de feedback para éxito, aviso y error, 14 estilos tipográficos en Inter, una escala de espaciado de 4 px y una retícula responsive de 12, 8 y 4 columnas. Todos los pares de texto cumplen WCAG AA en ambos temas.",
      'glue-components-h2': "Componentes",
      'glue-components-p': "17 componentes tomados de patrones que ya existían en este sitio: botones, botones de icono, chips, campos de formulario, tarjetas, alertas, navegación, timeline, estadísticas y más. Los estados usan atributos nativos como aria-pressed y aria-invalid, así que la accesibilidad es parte del componente y no un añadido.",
      'glue-dark-h3': "Modo Oscuro",
      'glue-brand-h3': "Logo",
      'glue-brand-p': "El logo de UXRodrigo forma parte del sistema en versiones navy, blanca y de un solo color, y cambia automáticamente con el tema.",
      'glue-icons-h3': "Iconos Hechos a Mano",
      'glue-icons-p': "Dibujé estos iconos de línea a mano para UXRodrigo, y ya presentan mis servicios en la página de inicio. Glue los convierte en archivos SVG que comparten un mismo grosor de trazo, uniones redondeadas y un solo color, para que funcionen como una familia.",
      'glue-icons-p2': "Como el trazo usa el color del texto, cada icono es navy en modo claro y blanco en modo oscuro sin necesitar otro archivo. Vienen en tres tamaños y se combinan con un título en el patrón de features.",
      'glue-screens-h3': "Pantallas de Ejemplo",
      'glue-screens-p': "Tres pantallas completas construidas solo con clases y tokens de Glue: una home de portfolio, un flujo de reserva y un caso de estudio.",
      'glue-integrations-h2': "GitHub, zeroheight y Figma Make",
      'glue-integrations-ul': "<li><strong>GitHub:</strong> el repositorio es la única fuente de verdad, versionado con SemVer y servido por CDN.</li><li><strong>zeroheight:</strong> la carpeta de tokens se sincroniza como token set con temas Light y Dark, y cada guía de la carpeta docs se convirtió en una página de documentación.</li><li><strong>Figma:</strong> Tokens Studio sincroniza los mismos tokens como variables de Figma con modos Light y Dark.</li><li><strong>Figma Make:</strong> una carpeta de guidelines escrita para IA le indica a Figma Make cómo usar Glue, para que las pantallas generadas respeten la marca.</li>",
      'glue-takeaways-ul': "<li>La IA es una colaboradora rápida, pero las decisiones de diseño siguen necesitando a un diseñador: cada token y componente se revisó antes de publicarse.</li><li>Partir del CSS real de producción mantiene honesto al sistema; Glue documenta lo que el sitio ya es.</li><li>Escribir guías tanto para personas como para herramientas de IA hace que el mismo sistema sirva en zeroheight y en Figma Make.</li>",
      'glue-live-btn': "Ver en vivo",
      'glue-sec-label': "Sistema de diseño",
      'glue-sec-heading': "Glue Design System",
      'glue-sec-description': "El sistema de diseño detrás de uxrodrigo.com: tokens, componentes, íconos hechos a mano y guías de uso, creado con Claude y conectado a GitHub, zeroheight y Figma Make.",
      'glue-sec-more': "Ver más",

      /* ── Impulso ── */
      'impulso-title': 'Sistema de Diseño Impulso',
      'impulso-intro': 'Como Desarrollador UX en una ONG guatemalteca con más de 4,000 empleados, ayudé a crear Impulso, un sistema de diseño orientado a organizar y estandarizar todas las apps internas utilizadas para operaciones de préstamos grupales. Impulso es la única fuente de verdad entre plataformas, gestionando tokens de color, escalas tipográficas, sistemas de espaciado, modos claro y oscuro, y diseños responsivos. Mi rol incluyó auditar patrones de UI, diseñar componentes reutilizables en Figma usando principios de Diseño Atómico, y colaborar con los equipos de desarrollo para garantizar una implementación fluida.',

      /* ── Unity ── */
      'unity-title':          'Sistema de Diseño Unity',
      'unity-intro':          'Como Diseñador UX para Wind Hill Growers, enfrentamos el desafío de crear una experiencia de marca cohesiva en múltiples mercados internacionales. Para abordar esto, desarrollamos "Unity", un sistema de diseño integral que actúa como única fuente de verdad para todos los activos de diseño. Unity fue fundamental para llevar la marca a un nuevo nivel de consistencia, facilitando su gestión y escalabilidad en diversas plataformas.',
      'unity-zero-height-p':  'El Sistema de Diseño Unity está perfectamente integrado entre Figma y ZeroHeight, creando un flujo de trabajo dinámico que evoluciona junto con la marca. Esta conexión permite al equipo actualizar y refinar continuamente los activos de diseño en Figma, asegurando que cualquier cambio se refleje automáticamente en ZeroHeight. A medida que la marca crece, esta integración mantiene el sistema de diseño relevante y actualizado, permitiendo al equipo adaptarse rápidamente a nuevos requisitos.',
      'unity-btn-figma':      'Ver archivo en Figma',
      'unity-zero-height-h2': 'Zero Height',
      'unity-btn-zeroheight': 'Ver en Zero Height',

      /* ── Akisi Mockup ── */
      'akisi-mockup-title': 'Maqueta de POS Móvil Akisi',
      'akisi-mockup-intro': 'Como Desarrollador UX en una organización sin fines de lucro en Guatemala, diseñé la UI de un sistema POS móvil que permite a pequeños empresarios aceptar pagos con tarjeta de crédito directamente desde sus teléfonos. También me encargué de crear maquetas de alta fidelidad de mis diseños—junto con las visualizaciones de tarjeta de crédito proporcionadas—para presentarlos de manera atractiva y pulida ante los stakeholders.',

      /* ── Gummies Mockup ── */
      'gummies-title':     'Maqueta de Gomitas',
      'gummies-work-desc': 'Maqueta de Producto de Gomitas',
      'gummies-intro':     'Utilicé el diseño de etiqueta proporcionado para crear una maqueta de producto realista en Photoshop, aplicando la etiqueta a un contenedor renderizado en 3D y refinando el aspecto con sombras y reflejos. El resultado es una representación profesional y realista del producto.',

      /* ── GFlow Re-brand ── */
      'gflow-rebrand-title':              'Rediseño de Marca GFlow',
      'gflow-rebrand-intro':              'El cliente, una institución financiera sin fines de lucro que sirve a comunidades desfavorecidas en Guatemala, emplea a más de 4,000 empleados que dependen de diversas herramientas internas para gestionar microcréditos. Uno de sus sistemas principales—una aplicación heredada de gestión de préstamos—se había vuelto confusa e intuitiva debido a años de parches y adiciones. Mi equipo ya estaba trabajando en una renovación de UX cuando la organización decidió adoptar un enfoque más integral: renovar no solo la estructura y el flujo, sino también la identidad visual del producto. Esto brindó la oportunidad perfecta para repensar toda la experiencia de la app desde cero.',
      'gflow-rebrand-problem-p':          'La aplicación existente había acumulado numerosos problemas de usabilidad y accesibilidad con el tiempo. El personal lidiaba con flujos de trabajo ineficientes, patrones de interfaz inconsistentes y navegación poco clara. Los principales puntos de dolor incluían:',
      'gflow-rebrand-problem-ul':         '<li>Pantallas sobrecargadas con componentes de UI desactualizados</li><li>Poca responsividad móvil para agentes de campo</li><li>Descubribilidad limitada de acciones clave</li><li>Un diseño visual que ya no reflejaba la misión ni los valores de la organización</li>',
      'gflow-rebrand-problem-p2':         'Estos problemas no solo ralentizaban los tiempos de procesamiento de préstamos, sino que también generaban frustración tanto en empleados nuevos como experimentados.',
      'gflow-rebrand-goal-p':             'Nuestro objetivo era doble:',
      'gflow-rebrand-goal-ol':            '<li>Rediseñar la experiencia de usuario para optimizar las tareas de gestión de préstamos, reducir la carga cognitiva y mejorar la eficiencia en todos los dispositivos. <a href="./detail_project_gflow.html">Ver Caso de Estudio de Diseño UX de GFlow</a></li><li>Renovar la identidad visual de la aplicación para reflejar una imagen moderna, confiable y centrada en las personas, alineada con los valores de la organización y su nueva dirección digital.</li>',
      'gflow-rebrand-goal-p2':            'Este rediseño serviría como base para futuras mejoras del producto, promovería la adopción interna y aumentaría la confianza de los usuarios en la herramienta.',
      'gflow-rebrand-role-p':             'Como Diseñador UX Principal, fui responsable de:',
      'gflow-rebrand-responsibilities-ul':'<li>Realizar entrevistas con stakeholders y auditorías de usabilidad</li><li>Crear perfiles de usuario y mapear los puntos de dolor actuales</li><li>Diseñar wireframes y prototipos de baja a alta fidelidad</li><li><strong>Diseñar el nuevo logotipo de la app para alinearlo con la identidad de marca actualizada</strong></li><li>Coordinar con desarrolladores para garantizar una implementación pixel-perfect</li><li>Introducir componentes del sistema de diseño para escalabilidad futura</li>',
      'gflow-rebrand-collab-p':           'Colaboré estrechamente con stakeholders internos, agentes de campo y el equipo de desarrollo para garantizar que el rediseño fuera tanto funcional como visualmente cohesivo, reforzando la confianza a través de una marca consistente y un diseño de interacción intuitivo.',

      /* ── WHG Re-brand ── */
      'whg-rebrand-title':              'Rediseño de Marca Wind Hill Growers',
      'whg-rebrand-intro':              'El logotipo detallado de Wind Hill Growers se volvía borroso en pantallas pequeñas, haciendo la marca menos reconocible. La solución fue crear una versión simplificada para pantallas pequeñas mientras se mantenía el original para pantallas grandes e impresos, garantizando tanto la funcionalidad como la consistencia de marca.',
      'whg-rebrand-problem-p':          'Wind Hill Growers enfrentó un problema crucial: llevaban casi una década usando el mismo logotipo. Sin embargo, los intrincados detalles del logotipo se volvían difíciles de distinguir en pantallas pequeñas. Este problema hacía que las miniaturas y fotos de perfil aparecieran borrosas, reduciendo el reconocimiento de la marca.',
      'whg-rebrand-goal-p':             'Los propietarios estaban profundamente apegados a su logotipo, ya que había estado con ellos por casi una década y tenía un significado especial—representaba el Monte Washington, la montaña que domina su granja. Reconocieron el problema y querían abordarlo de manera creativa.',
      'whg-rebrand-goal-p2':            'Acordaron usar una versión simplificada del logotipo para miniaturas, fotos de perfil y pantallas pequeñas, manteniendo la versión detallada para pantallas grandes e impresos.',
      'whg-rebrand-role-p':             'Como Diseñador UX, identifiqué el problema y lo presenté a los stakeholders. Después de exponer el problema y convencerlos de actuar, colaboré estrechamente con los stakeholders y un diseñador alemán. Juntos iteramos sobre posibles soluciones para el logotipo simplificado hasta llegar a una versión que satisfizo a los stakeholders.',
      'whg-rebrand-responsibilities-ul':'<li>Identifiqué el problema de diseño.</li><li>Sugerí posibles soluciones.</li><li>Colaboré en las iteraciones de diseño.</li><li>Implementé el nuevo logotipo en diferentes escenarios de diseño.</li>',

      /* ── MWD Branding ── */
      'mwd-branding-title':  'Branding de Mit Was Drin',
      'mwd-branding-intro':  'Mit Was Drin, una empresa alemana enfocada en el consumo consciente de cannabis, ofrece educación en línea al creciente mercado del cannabis a través de recursos gratuitos y de pago. Promueven la conciencia y el conocimiento sobre el uso del cannabis y los comestibles artesanales.',
      'mwd-branding-intro2': 'Mit Was Drin necesitaba un logotipo icónico y versátil que reflejara su visión y valores fundamentales. Trabajando estrechamente con el CEO, transformamos rápidamente un boceto en un diseño atemporal. El resultado es un logotipo que funciona tanto en plataformas digitales como en merchandising impreso. Este proyecto fue uno de los más disfrutables y satisfactorios en los que he participado.',

      /* ── Prestio ── */
      'prestio-title':               'Desafío de 3 Días: Diseño UX y Desarrollo de la App Prestio',
      'prestio-intro':               'Me desafiaron a realizar Diseño UX y Desarrollo en solo 3 días para una app que permite a los usuarios gestionar sus préstamos y servicios de forma segura y sencilla. Utilicé el enfoque de Design Thinking para empatizar con el usuario, definir el problema, idear soluciones, prototipar y testear. Luego desarrollé el concepto con React.js.',
      'prestio-problem-p':           'Los usuarios necesitan una aplicación confiable, segura y fácil de usar para gestionar sus préstamos y servicios.',
      'prestio-goal-p':              'Diseñar y desarrollar una aplicación web que permita a los usuarios gestionar sus préstamos y servicios de manera fácil, rápida y segura.',
      'prestio-role-p':              'Diseñador y Desarrollador de Experiencia de Usuario (UX).',
      'prestio-responsibilities-ul': '<li>Realizar investigación de usuarios</li><li>Identificar puntos de dolor</li><li>Idear soluciones</li><li>Crear wireframes</li><li>Realizar estudios de usabilidad</li><li>Desarrollar prototipos</li><li>Implementar en React</li>',
      'prestio-research-summary-p':  'Se realizó un estudio cuantitativo para analizar estadísticas de usuarios en Guatemala y Estados Unidos sobre la gestión de préstamos en línea. El estudio reveló que la mayoría de los usuarios tienen entre 20 y 45 años, con una distribución equitativa de hombres y mujeres, aunque predominantemente hombres en Guatemala. Las principales razones para solicitar un préstamo son invertir en negocios y consolidar deudas. Adicionalmente, se realizó un estudio cualitativo con entrevistas a tres participantes para obtener una comprensión más profunda de los usuarios, sus necesidades, deseos y puntos de dolor.',
      'prestio-persona-quote':       '"Me emociona cuando las solicitudes de préstamo son legítimas y no implican procesos complicados."',
      'prestio-persona-goals-ul':    '<li>Solicitar préstamos para invertir en mis proyectos.</li>',
      'prestio-persona-frustrations-ul': '<li>Solicitudes de préstamo que son falsas.</li><li>Procesos de préstamo excesivamente complicados.</li>',
      'prestio-persona-blockquote':  'Andrea, una mamá de 40 años, es una apasionada chef y emprendedora. Sueña con expandir su negocio culinario pero necesita un préstamo para hacerlo realidad. Se emociona con solicitudes de préstamo confiables y sencillas que le permiten enfocarse en su pasión sin complicaciones innecesarias.',
      'cs-zoom-caption':             '(Haz clic en la imagen para ampliar)',
      'cs-development':              'Desarrollo',
      'prestio-development-p':       'La aplicación web fue desarrollada utilizando React y sigue en desarrollo activo.',
      'prestio-usability-study-p':   'Se realizó un estudio de usabilidad remoto con dos usuarios en Guatemala para evaluar si la aplicación era fácil de usar y abordaba efectivamente los problemas de usuario identificados.',
      'prestio-usability-gathered-p':'Luego reunimos y organizamos los datos, lo que resultó en los siguientes hallazgos:',
      'prestio-round1-ul':           '<li>Es difícil ver el saldo restante en la sección de préstamos.</li><li>Es mejor solicitar los documentos necesarios desde el principio para evaluar la capacidad de pago.</li>',
      'prestio-round1-adapted-p':    'Con base en los hallazgos de nuestro Estudio de Usabilidad, adaptamos el diseño para mejorar la experiencia del usuario y hacer la app más fácil de usar.',
      'prestio-accessibility-p':     'Para priorizar la accesibilidad, la interfaz de la app fue diseñada con fondo oscuro para mejorar la experiencia del usuario, especialmente para quienes son sensibles al brillo. Se incluyeron encabezados prominentes y texto alternativo (alt) para imágenes, mejorando la accesibilidad para usuarios de lectores de pantalla.',
      'prestio-takeaways-p':         'Aprendí la importancia de comprender las necesidades del usuario en la industria, como la preferencia por procesos simples, rápidos y seguros. A través de la investigación de usuarios, descubrí que la accesibilidad y la transparencia son esenciales para generar confianza y lealtad en un mercado competitivo.',
      'prestio-next-steps-ol':       '<li><strong>Múltiples idiomas y responsividad:</strong> Con más tiempo, mejoraría la accesibilidad de la app añadiendo opciones de múltiples idiomas para llegar a una audiencia más amplia y diseñando la interfaz para todos los dispositivos.</li><li><strong>Modo Oscuro:</strong> También diseñaría la app con modos claro y oscuro para aprovechar mejor la paleta de colores y ofrecer una experiencia visual más flexible.</li><li><strong>Ampliar la Investigación:</strong> Finalmente, realizaría estudios de usuario y usabilidad con un grupo más amplio para refinar y mejorar la experiencia del usuario con mayor precisión y efectividad.</li>',
      'prestio-conclusion-p':        'El diseño y desarrollo de esta experiencia de usuario muestra todo lo que pude lograr en solo tres días, enfocándome en las necesidades y puntos de dolor del usuario. Imagina lo que podría lograr para ti con más tiempo y recursos. Si estás interesado en conversar más, no dudes en contactarme en <a href="mailto:hello@uxrodrigo.com">hello@uxrodrigo.com</a>.',
      'prestio-btn-prototype':       'Ver prototipo en Adobe XD',
      'prestio-btn-github':          'Ver proyecto en GitHub',

      /* ── WHG UI ── */
      'whg-ui-title':              'Diseño UI de Wind Hill Growers',
      'whg-ui-intro':              'Como diseñador UX, amplié el sitio web de esta hermosa marca y construí un Sistema de Diseño en Figma para mantener todos los productos digitales en línea con la marca. Colaborando con el equipo, continué mejorando el sitio de Squarespace, creé una tienda para recibir pedidos a través de Zoho, y apliqué estrategias de Optimización de Tasa de Conversión (CRO) para mejorar el recorrido del cliente y aumentar las inscripciones mayoristas.',
      'whg-ui-problem-p1':         'Cuando me uní a Wind Hill Growers, solo tenían un sitio web público. Sin embargo, recibían pedidos por correo electrónico y gestionaban todo en Excel. Querían una tienda mayorista que ocultara los precios y los mostrara solo a usuarios invitados.',
      'whg-ui-problem-p2':         'El desafío era que su sitio web de Squarespace mostraba su marca pero carecía de un Sistema de Diseño. Comencé creando un Sistema de Diseño para mantener la consistencia de marca y establecer una única fuente de verdad. Luego desarrollé una tienda web con Zoho para permitir que los mayoristas realicen pedidos. El Sistema de Diseño aportó consistencia a la marca, y la tienda web de Zoho agilizó los procesos de pedidos en línea.',
      'whg-ui-goal-p':             'El objetivo era crear una tienda web que ocultara los precios y los mostrara solo a mayoristas invitados, manteniendo la consistencia de marca. Un objetivo secundario era aplicar principios de CRO (Optimización de Tasa de Conversión) al storefront y al sitio público para reducir la fricción en el flujo de registro mayorista y convertir más visitantes en clientes.',
      'whg-ui-role-p':             'Como Diseñador UX y Desarrollador, gestioné el proyecto de principio a fin:',
      'whg-ui-role-ul':            '<li><strong>Diseño:</strong> Creé un Sistema de Diseño para unificar la marca y servir como única fuente de verdad. Diseñé prototipos en Figma para la tienda en línea y los desarrollé usando Zoho.</li><li><strong>Desarrollo:</strong> La tienda fue construida con Zoho Commerce. Para adherirme a las directrices de la marca, utilicé CSS personalizado extensivo para personalizar la plantilla prediseñada.</li><li><strong>Funcionalidad:</strong> Una vez que la tienda web cumplió con las directrices de la marca, la empresa comenzó a aceptar pedidos en línea a través de Zoho Commerce. Esto habilitó reportes automatizados, procesos optimizados y mejor gestión de inventario. También aplicamos técnicas de CRO — optimizando CTAs, simplificando el formulario de registro y mejorando el diseño de página — para aumentar la tasa de conversión mayorista.</li>',
      'whg-ui-responsibilities-ul':'<li>Creé un Sistema de Diseño para la marca para garantizar cohesión usando Figma y Zeroheight.</li><li>Diseñé la UI en Figma para alinearla con la identidad de la marca.</li><li>Desarrollé el sitio en Zoho Commerce usando CSS personalizado para adherirme a las directrices de la marca.</li>',
      'whg-ui-collab-p':           'El producto final permitió a Wind Hill Growers recibir pedidos en línea manteniendo una marca consistente en todas las plataformas y brindando una excelente experiencia al cliente. Las mejoras de CRO redujeron el abandono en el flujo de registro mayorista y contribuyeron a un aumento medible en el volumen de pedidos en línea.',
      'whg-ui-cro-h2':             'Optimización de Tasa de Conversión (CRO)',
      'whg-ui-cro-intro-p':        'Wind Hill Growers opera en dos canales distintos — un storefront <strong>DTC</strong> (directo al consumidor) público y un portal <strong>B2B</strong> mayorista para compradores comerciales invitados. Cada canal tiene objetivos de conversión, comportamientos de usuario y puntos de fricción diferentes, por lo que los tratamos por separado en nuestra estrategia de CRO.',
      'whg-ui-hotjar-p':           'Hotjar fue la principal herramienta cualitativa para entender cómo los usuarios reales navegaban tanto por la experiencia DTC como B2B. Utilizamos cuatro de sus funcionalidades principales:',
      'whg-ui-hotjar-ul':          '<li><strong>Grabación de Sesiones:</strong> Observar sesiones reales de usuarios reveló comportamientos inesperados — los visitantes DTC volvían repetidamente a la descripción del producto antes de agregar al carrito, indicando la necesidad de un texto de beneficios más claro en la parte superior. Los usuarios B2B, en cambio, abandonaban el formulario de registro a mitad, que rastreamos hasta un confuso campo "Tipo de Negocio".</li><li><strong>Mapas de Calor:</strong> Los mapas de calor de clics y desplazamiento mostraron que la mayoría de los visitantes DTC nunca llegaban al CTA de suscripción al fondo de la página de inicio. Esto impulsó la decisión de mover elementos clave de conversión más arriba. Para la página de destino B2B, los mapas de calor confirmaron que el botón "Solicitar Acceso" estaba siendo ignorado en favor de la navegación principal.</li><li><strong>Embudos:</strong> Construimos embudos separados en Hotjar para el checkout DTC y el flujo de solicitud mayorista B2B. El embudo DTC expuso una caída significativa entre el carrito y el paso de envío, mientras que el embudo B2B mostró la mayor fuga en la pantalla de confirmación de aprobación de cuenta, lo que nos llevó a rediseñar ambos pasos.</li><li><strong>Encuestas:</strong> Se desplegaron encuestas cortas de salida en ambos sitios. Los usuarios DTC que abandonaron el carrito citaron principalmente incertidumbre sobre los tiempos de envío. Los usuarios B2B que abandonaron la página de registro dijeron que el proceso de aprobación parecía poco claro. Estas citas directas se usaron para reescribir el microcopiado en ambos flujos.</li>',
      'whg-ui-ga4-p':              'GA4 se configuró con flujos de datos separados para el sitio Squarespace DTC y el portal Zoho Commerce B2B, permitiéndonos rastrear métricas de conversión de forma independiente. Los eventos clave — vistas de productos, agregar al carrito, inicios de checkout y completaciones de pedidos — se instrumentaron en ambos. Los informes de exploración de embudos de GA4 confirmaron los patrones de caída identificados por Hotjar y nos dieron una línea base cuantitativa para medir el impacto de cada cambio de diseño.',
      'whg-ui-ab-intro-p':         'Con datos tanto cualitativos como cuantitativos, ejecutamos pruebas A/B dirigidas en dos áreas:',
      'whg-ui-ab-ul':              '<li><strong>Páginas de producto:</strong> Probamos dos layouts para las tarjetas de productos DTC — uno que comenzaba con la historia de origen y notas de cata, otro con el tamaño del paquete y precio. La variante con historia primero aumentó la tasa de agregar al carrito, alineándose con el posicionamiento premium de la marca.</li><li><strong>Páginas de destino:</strong> La página de inicio DTC se probó con dos variantes de héroe — una fotografía de estilo de vida vs. un primer plano del producto. La imagen de estilo de vida produjo mayor profundidad de desplazamiento y más clics a la tienda. Para la página de destino B2B, probamos una página corta "Solicitar Acceso" contra una página más larga que explicaba los beneficios mayoristas; la variante más larga convirtió mejor, confirmando que los compradores comerciales necesitaban más contexto antes de comprometerse.</li>',
      'whg-ui-btn-website':        'Ver sitio web',

      /* ── IxDF Meet #4 ── */
      'ixdf-meet4-page-title': 'Interaction Design Foundation (IxDF) Guatemala City Meet #4: El Reto de la Accesibilidad en Guatemala',
      'ixdf-meet4-title':      'IxDF Guatemala City Meet #4: Accesibilidad en Guatemala',
      'ixdf-meet4-host':       'Rodrigo Meoño<br><span class="text-grey">Senior UX Developer</span><br><span class="text-grey">Country Manager @ IxDF Guatemala</span>',
      'ixdf-meet4-intro':      'Diseñar para más de 25 culturas: ese es el reto de la accesibilidad en Guatemala. En esta sesión del Meet #4 de IxDF Guatemala City, guié a la comunidad local de UX a través de por qué la accesibilidad merece más atención en Guatemala que en casi cualquier otro mercado. Partiendo del panal de UX clásico —útil, usable, encontrable, creíble, deseable, accesible y valioso—, expliqué que la accesibilidad significa que cualquier persona, sin importar sus capacidades, debe poder usar lo que diseñamos, y que la equidad significa ajustar nuestras herramientas para que todos, no solo la mayoría, puedan llegar realmente al mismo resultado. A partir de ahí exploramos el movimiento "The Next Billion Users" de Google y una serie de estadísticas socioeconómicas que hacen que el panorama de diseño en Guatemala sea particularmente desafiante, antes de abrir la sesión a una discusión interactiva y un ejercicio colaborativo en Jamboard sobre cómo los productos locales podrían volverse más accesibles.',
      'ixdf-meet4-about-h2':   'Sobre la Sesión',
      'ixdf-meet4-about-p':    'El objetivo de la charla era mostrar que la accesibilidad no es una casilla que se marca: es una respuesta directa a quiénes son realmente nuestros usuarios. Compartí el proceso de investigación cuantitativa que uso con cada cliente, en Guatemala o en el extranjero, antes de diseñar una sola pantalla: reunir datos demográficos concretos sobre alfabetización, idioma, ingresos, acceso bancario y tasas de discapacidad antes de asumir cómo alguien va a usar un producto. Después abrimos la sesión al grupo —diseñadores UX, desarrolladores y líderes de equipo de toda Guatemala— para compartir ejemplos reales de apps y tecnología cotidiana que sí lograron ser accesibles, y otras que claramente no.',
      'ixdf-meet4-stats-h2':   'Guatemala en Números',
      'ixdf-meet4-stats-p':    'Estas son algunas de las estadísticas que compartí para basar la conversación en datos y no en suposiciones:',
      'ixdf-meet4-stats-ul':   '<li><strong>Población e idioma:</strong> 18 millones de personas, de las cuales aproximadamente el 70% habla español. El país reconoce oficialmente 25 idiomas —español, 22 idiomas de origen maya, xinca y garífuna— hablados por unos 6 millones de personas que no se comunican principalmente en español.</li><li><strong>Alfabetización:</strong> Una tasa de alfabetización adulta estimada del 83%, lo que significa que aproximadamente 1 de cada 5 adultos —unos 3 millones de personas— todavía no sabe leer ni escribir.</li><li><strong>Educación:</strong> Solo el 54.6% de las personas mayores de 25 años completó la primaria, el 33.9% terminó los básicos y apenas el 5.1% tiene un título universitario.</li><li><strong>Conectividad:</strong> Cerca de 20.4 millones de conexiones de celular para la población, pero solo entre un 56% y 60% de penetración de internet y aproximadamente 10.4 millones de cuentas activas en redes sociales.</li><li><strong>Economía y banca:</strong> El 56% de la población se encuentra en condición de pobreza (16.2% en pobreza extrema), y solo el 65% de los adultos tiene una cuenta de banco.</li><li><strong>Discapacidad:</strong> El 22.4% de los adultos de 15 años o más reporta alguna dificultad funcional —visual, de movilidad, de autocuidado o cognitiva— es decir, unos 3.5 millones de personas, no un grupo pequeño ni marginal.</li><li><strong>Salud:</strong> 1 de cada 2 niños en Guatemala sufre algún grado de desnutrición crónica, lo cual puede afectar su desarrollo cognitivo a largo plazo.</li>',
      'ixdf-meet4-takeaways-h2': 'Aprendizajes Clave para el Diseño Accesible',
      'ixdf-meet4-takeaways-ul': '<li><strong>Diseñar primero para baja alfabetización:</strong> acompañar cada flujo crítico con iconografía clara, lenguaje sencillo y dictado por voz para que quienes no leen con fluidez puedan completar una tarea de todas formas.</li><li><strong>Tratar el soporte multi-idioma como algo esencial, no como un extra</strong> —empezando por los idiomas mayas más hablados en lugar de usar español por defecto.</li><li><strong>Seguir los estándares de contraste de color de WCAG</strong> y ofrecer modo claro y oscuro —no solo por estética, sino para personas con alta sensibilidad a la luz.</li><li><strong>Usar etiquetas de formulario reales y visibles fuera del campo</strong> en lugar de solo texto de relleno (placeholder), para que tanto los lectores de pantalla como las personas con baja alfabetización entiendan qué se les pide.</li><li><strong>Agregar texto alternativo y aria-labels</strong> a cada ícono e imagen —las herramientas de lectura por voz leen el código, no los píxeles.</li><li><strong>Publicar íconos y logos en formato SVG</strong> en lugar de JPG/PNG comprimidos, para que se mantengan legibles al hacer zoom en vez de pixelarse.</li><li><strong>Usar un lenguaje inclusivo centrado en la persona</strong> al referirse a usuarios con diferentes capacidades, en lugar de etiquetarlos por una discapacidad.</li>',
      'ixdf-meet4-examples-h2': 'Ejemplos de la Comunidad',
      'ixdf-meet4-examples-p':  'Durante la discusión, los asistentes compartieron ejemplos reales de Guatemala en ambos extremos: cajas de auto pago en una de las cadenas de supermercados más grandes que dictan las instrucciones en voz alta mientras escaneas los productos; la app de pago de recibos de una empresa eléctrica, elogiada por ser simple y funcional; y productos como Duolingo, mencionados como accesibles desde su diseño. Del otro lado, las máquinas de pago de parqueo y las cajas de registro de gimnasios salieron repetidamente como ejemplos de experiencias confusas e inconsistentes que obligan al usuario a volver a aprender la interacción cada vez.',
      'ixdf-promo-link': 'Obtén 3 meses gratis de membresía en IxDF<span class="visually-hidden"> (se abre en una pestaña nueva)</span>',
      'ixdf-promo-close': 'Cerrar aviso',
      'book-promo-link': 'Agenda una sesión de descubrimiento gratis conmigo',
      'ixdf-meet10-page-title': 'Interaction Design Foundation (IxDF) Guatemala City Meet #10: Design Systems + IA: Fundamentos que Escalan',
      'ixdf-meet10-title': 'IxDF Guatemala City Meet #10: Design Systems + IA',
      'ixdf-meet10-format': 'Masterclass Virtual · 90 min',
      'ixdf-meet10-host': 'Rodrigo Meoño<br><span class="text-grey">Sr. UX Developer</span><br><span class="text-grey">Country Manager @ IxDF Guatemala</span>',
      'ixdf-meet10-intro': 'Los sistemas de diseño son la base para construir productos consistentes, escalables y fáciles de mantener, y la IA está cambiando la forma en que los construimos. En esta masterclass virtual del Meet #10 de Interaction Design Foundation (IxDF) Guatemala City, guié a la comunidad local de UX desde las piezas más fundamentales de un sistema de diseño hasta las herramientas de IA que aceleran el proceso. La clase fue pensada para todos los niveles: cubrimos los fundamentos de un sistema de diseño, cómo conducir una auditoría de diseño, ejemplos de Sticker Sheets y sistemas de diseño en Figma, y las herramientas de IA que uso todos los días para pasar de diseño a código.',
      'ixdf-meet10-about-h2': 'Sobre la Sesión',
      'ixdf-meet10-about-p': 'La sesión de 90 minutos combinó teoría, trabajo real con clientes y práctica. Compartí el sistema de diseño detrás de la app YoTaxi de Yellow Cab of San Francisco como ejemplo, dividimos a los asistentes en dos salas de Zoom para una auditoría práctica de un producto real, y cerramos con una demo en vivo en Figma y una serie de prompts que cualquiera puede usar al día siguiente.',
      'ixdf-meet10-agenda-ul': '<li><strong>Fundamentos de un sistema de diseño</strong> — 15 principios de diseño, las cuatro capas de un sistema y los tokens de diseño.</li><li><strong>Cómo conducir una auditoría de diseño</strong> — cinco pasos, un checklist y cómo priorizar.</li><li><strong>Taller hands-on</strong> — una auditoría en equipos de un producto real en FigJam.</li><li><strong>Sticker Sheets y sistemas de diseño en Figma</strong> — estructura del archivo, variables y componentes que escalan.</li><li><strong>Herramientas de IA para acelerar el proceso</strong> — dónde ayuda la IA, el stack de herramientas y prompts listos para usar.</li>',
      'ixdf-meet10-fundamentals-h2': 'Los Fundamentos',
      'ixdf-meet10-fundamentals-p': 'Un sistema de diseño es un conjunto de decisiones compartidas —tokens, componentes, patrones y guías— que le permite a un equipo construir productos consistentes a escala. No es solo una librería de Figma: es un producto que sirve a otros productos. Empezamos con 15 principios de diseño (balance, contraste, énfasis, jerarquía, alineación, proximidad, repetición, proporción, espacio en blanco, movimiento, ritmo, unidad, variedad, cierre y simplicidad) y luego dividimos un sistema en cuatro capas, de lo abstracto a lo concreto:',
      'ixdf-meet10-layers-ul': '<li><strong>Tokens:</strong> color, tipografía, espaciado, radios, sombras y movimiento.</li><li><strong>Componentes:</strong> botones, inputs, cards y modales: piezas reutilizables con variantes y estados.</li><li><strong>Patrones:</strong> combinaciones que resuelven tareas, como formularios, navegación y estados vacíos.</li><li><strong>Documentación:</strong> guías de uso, do/don\'t, contribución y versionado.</li>',
      'ixdf-meet10-tokens-p': 'Los tokens son decisiones con nombre, en tres niveles: <strong>primitivo</strong> (el valor crudo, como gray-900 = #232323), <strong>semántico</strong> (la intención, como color.bg.default, que cambia por modo o marca sin tocar los componentes) y <strong>de componente</strong> (la decisión local de una pieza, como button.primary.bg). La regla práctica: los componentes consumen tokens semánticos o de componente, nunca valores crudos. Para aterrizarlo, mostré las variables de Figma de la app YoTaxi —31 primitivos y 19 tokens semánticos con modos Light y Dark— y cómo el Atomic Design de Brad Frost ayuda a pensar en piezas que se combinan, no en pantallas que se repiten.',
      'ixdf-meet10-audit-h2': 'Cómo Conducir una Auditoría de Diseño',
      'ixdf-meet10-audit-p': 'Una auditoría es el inventario honesto de lo que ya existe. Antes de construir un sistema hay que ver el desorden completo: cada variación, cada duplicado, cada excepción. Conviene hacerla antes de crear o renovar un sistema, al heredar un producto o un equipo, cuando el producto creció más rápido que sus reglas, o antes de un rediseño o un cambio de marca.',
      'ixdf-meet10-audit-ul': '<li><strong>Definir el alcance:</strong> qué flujos, plataformas y pantallas entran.</li><li><strong>Capturar:</strong> screenshots de cada pantalla y cada estado.</li><li><strong>Agrupar:</strong> por categoría: color, tipografía, botones, inputs, íconos.</li><li><strong>Detectar:</strong> duplicados, variaciones y fallas de accesibilidad.</li><li><strong>Priorizar:</strong> impacto vs. esfuerzo, y documentar los hallazgos. Empieza por los quick wins —alto impacto, bajo esfuerzo—, como unificar colores y botones duplicados.</li>',
      'ixdf-meet10-workshop-p': 'Después fue el turno de los asistentes: dos equipos auditaron un producto real en FigJam durante 10 minutos —uno enfocado en botones, formularios y color; el otro en tipografía, íconos y estados— y cada uno presentó sus 3 hallazgos principales y un quick win. Lo que acababan de hacer es el primer paso de cualquier sistema de diseño.',
      'ixdf-meet10-figma-h2': 'Sticker Sheets y Sistemas en Figma',
      'ixdf-meet10-figma-p': 'Un Sticker Sheet pone todo el sistema en una sola vista: cada componente con sus variantes y estados, listo para revisar, copiar y validar. Sirve para QA visual, para detectar inconsistencias y para presentar el sistema al equipo. También vimos cómo organizar una librería en Figma (portada, fundamentos, componentes, sticker sheet, patrones y changelog), cómo las variables pasan de primitivos a semánticos y a modos, y qué hace que los componentes escalen: auto layout, variantes, propiedades y nombres claros que diseño y código comparten. La regla práctica: si lo copias tres veces, conviértelo en componente. Cerré la sección con una demo en vivo, de la auditoría de YoTaxi a su sticker sheet.',
      'ixdf-meet10-ai-h2': 'IA para Acelerar el Proceso',
      'ixdf-meet10-ai-p': 'La IA puede ser un asistente en cada etapa: auditar (clasificar capturas y detectar variaciones), tokenizar (proponer escalas y nombres, y revisar contraste), construir (generar variantes y borradores de documentación), implementar (llevar Figma a código con MCP y Code Connect) y mantener (detectar desvíos y redactar changelogs). Tú decides; la IA se encarga del trabajo repetitivo. El stack que compartí:',
      'ixdf-meet10-ai-ul': '<li><strong>Figma Make:</strong> prototipos funcionales desde un prompt, usando tu sistema de diseño.</li><li><strong>Figma MCP server:</strong> da a agentes como Claude Code, Cursor o VS Code acceso a tus variables, componentes y layout.</li><li><strong>Code Connect:</strong> conecta cada componente de Figma con su versión en el código.</li><li><strong>zeroheight:</strong> documentación del sistema con IA, y un MCP que lleva ese contexto a los agentes de código.</li><li><strong>Claude, ChatGPT y Gemini:</strong> auditorías, nombres de tokens, documentación y revisión de accesibilidad.</li><li><strong>Google Stitch y v0:</strong> exploración rápida de interfaces.</li>',
      'ixdf-meet10-glue-p': 'Como ejemplo real, mostré el prompt que usé para convertir los estilos de este sitio en <a href="../../detail_project_glue_design_system.html">Glue</a>, el sistema de diseño detrás de UXRodrigo, publicado en GitHub y conectado con zeroheight y Figma Make.',
      'ixdf-meet10-takeaways-h2': 'Lo que Nos Llevamos',
      'ixdf-meet10-takeaways-ul': '<li><strong>Un sistema son decisiones compartidas:</strong> tokens, componentes, patrones y documentación.</li><li><strong>Todo empieza con una auditoría:</strong> ver el desorden completo antes de ordenar.</li><li><strong>Figma es el taller:</strong> variables, componentes y un sticker sheet como fuente de verdad.</li><li><strong>La IA amplifica tu sistema:</strong> si entra desorden, sale desorden más rápido. Primero, fundamentos sólidos; después, aceleración.</li>',
      'ixdf-meet10-download': 'Descargar la presentación (PDF)',
      'ixdf-meet10-study-h2': 'Recursos de Estudio',
      'ixdf-meet10-study-p': 'Para seguir aprendiendo después de la clase:',
      'ixdf-meet10-study-ul': '<li><strong><a href="https://ixdf.org/master-classes/design-systems-blueprint-comprehensive-strategies-for-success" target="_blank" rel="noopener">Design Systems Blueprint</a></strong> (master class · IxDF): con Jarvis Moore (Microsoft).</li><li><strong><a href="https://www.domestika.org/en/courses/1157-introduction-to-design-systems-with-figma" target="_blank" rel="noopener">Introduction to Design Systems with Figma</a></strong> (curso · Domestika): con Javier Cuello.</li><li><strong><a href="https://www.youtube.com/watch?v=JyCmacSyDY4" target="_blank" rel="noopener">Tokens, variables, and styles</a></strong> (video · YouTube): Update: Introduction to design systems.</li><li><strong><a href="https://atomicdesign.bradfrost.com/" target="_blank" rel="noopener">Atomic Design</a></strong> (libro): de Brad Frost, gratis para leer en línea.</li><li><strong><a href="https://a.co/d/09igvsJL" target="_blank" rel="noopener">The Design of Everyday Things</a></strong> (libro): de Don Norman.</li><li><strong><a href="https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma" target="_blank" rel="noopener">Guía de variables en Figma</a></strong> (Centro de Ayuda de Figma).</li><li><strong><a href="https://developers.figma.com/docs/figma-mcp-server/" target="_blank" rel="noopener">Guía del Figma MCP server</a></strong> (Figma for Developers).</li><li><strong><a href="https://sass-lang.com/" target="_blank" rel="noopener">Sass</a></strong> (herramienta · CSS): variables, mixins y módulos para estilos que escalan.</li>',
      'ixdf-meet10-tools-h2': 'Herramientas que Uso con Frecuencia',
      'ixdf-meet10-tools-ul': '<li><strong><a href="https://chromewebstore.google.com/detail/designer-tools/jiiidpmjdakhbgkbdchmhmnfbdebfnhp" target="_blank" rel="noopener">Designer Tools</a>:</strong> extensión de Chrome para medir grids, espaciado y layouts, y comparar el diseño con el desarrollo.</li><li><strong><a href="https://zeroheight.com/" target="_blank" rel="noopener">zeroheight</a>:</strong> plataforma para gestionar y documentar sistemas de diseño.</li><li><strong><a href="https://claude.ai/" target="_blank" rel="noopener">Claude</a>:</strong> herramienta de IA para acelerar el paso de diseño a código.</li><li><strong><a href="https://github.com/" target="_blank" rel="noopener">GitHub</a>:</strong> plataforma para alojar código, versionar proyectos y colaborar con el equipo de desarrollo.</li>',

      /* ── Story World (scroll animation) ── */
      "story-aria": "Mi historia, contada como una animación interactiva con scroll",
      "story-intro-kicker": "Una historia para recorrer con scroll",
      "story-intro-title": "De niño inquieto a Senior UX Developer.",
      "story-intro-body": "Siete capítulos. Un niño que nunca podía quedarse quieto.",
      "story-ch1-kicker": "Capítulo 01 · 5 años",
      "story-ch1-title": "Demasiada energía para una sola silla.",
      "story-ch1-body": "Diagnosticado con TDAH, daba vueltas y platicaba mientras mis compañeros se quedaban sentados. Siempre me regañaban por no quedarme quieto. Esa escuela simplemente no estaba hecha para mí.",
      "story-ch2-kicker": "Capítulo 02 · Una nueva escuela",
      "story-ch2-title": "Una escuela que me dejó moverme.",
      "story-ch2-body": "En una escuela para niños hiperactivos jugué fútbol, kickball y béisbol, aprendí a tocar instrumentos y descubrí un talento natural para las matemáticas, la ciencia y el arte.",
      "story-ch3-kicker": "Capítulo 03 · 12 años",
      "story-ch3-title": "Dos obsesiones.",
      "story-ch3-body": "Para enfrentar el bullying, empecé a entrenar artes marciales mixtas. Por la misma época agarré la guitarra. Me hiperenfoqué en ambas, y la escuela pasó a segundo plano.",
      "story-ch4-kicker": "Capítulo 04 · Edad universitaria",
      "story-ch4-title": "Sin mapa. Solo unos audífonos.",
      "story-ch4-body": "Quería ser peleador de MMA o guitarrista, sin apoyo para ninguna de las dos. Así que trabajé en cobros en un call center, hasta que un amigo me orientó hacia la tecnología: un técnico en redes Cisco y una licenciatura en administración de empresas con énfasis en telecomunicaciones, al mismo tiempo.",
      "story-ch5-kicker": "Capítulo 05 · Primeros trabajos en TI",
      "story-ch5-title": "De un banco a empleado #1.",
      "story-ch5-body": "Mi primer trabajo en TI: actualizar hardware y software en uno de los bancos más grandes de Guatemala. Eso me abrió la puerta para ser el primer empleado de un SaaS, donde aprendí programación, diseño web, ventas y soporte técnico.",
      "story-ch6-kicker": "Capítulo 06 · Freelance",
      "story-ch6-title": "Píxeles, fotos y JavaScript.",
      "story-ch6-body": "Trabajar como freelance en diseño web y fotografía me llevó directo al diseño UI/UX y al desarrollo con JavaScript.",
      "story-ch7-kicker": "Capítulo 07 · Hoy",
      "story-ch7-title": "Senior UX Developer.",
      "story-ch7-body": "Diseño y construyo interfaces para tecnología, fintech, hotelería, transporte, salud y alimentos, para usuarios en Guatemala, EE. UU., Colombia y Alemania.",
      "story-outro-kicker": "Rodrigo Meoño · Uxrodrigo",
      "story-outro-title": "El niño que no podía quedarse quieto ahora diseña cómo se mueve la gente.",
      "story-outro-body": "Senior UX Developer · Diseño UX · Desarrollador full-stack",
      "story-play": "Reproducir historia",
      "story-pause": "Pausar historia",
      "story-skip": "Saltar",
      "story-skip-aria": "Saltar la historia",
      "story-bubble-sit-still": "¡Quieto!",
      "story-bubble-hi": "¡¡hola!!",
      "story-bubble-payment": "Pago pendiente…",
      "story-bubble-try-tech": "¡Prueba tecnología!",
      "story-bubble-hello": "¡Hola, mundo!",
      "story-sign-bank": "BANCO",
      "story-sign-mma-sub": "ENTRENA · ENFOCA · DEFIENDE",
      "story-sign-mma": "MMA",
      "story-sign-guitar": "GUITARRA",
      "story-sign-tech": "TECNOLOGÍA",
      "story-screen-updating": "Actualizando…",
      "story-screen-employee": "empleado #1",
      "story-screen-sales": "Ventas ↑",
      "story-screen-design-system": "Sistema de diseño",
      "story-lbl-adhd": "Diagnosticado con TDAH",
      "story-lbl-sports": "Deportes",
      "story-lbl-music": "Música",
      "story-lbl-math": "Matemáticas · Ciencia · Arte",
      "story-lbl-mma": "Artes marciales mixtas",
      "story-lbl-guitar": "Guitarra",
      "story-lbl-school": "La escuela…",
      "story-lbl-callcenter": "Call center · cobros",
      "story-lbl-cisco": "Redes Cisco",
      "story-lbl-business": "Admin. de empresas · telecom",
      "story-lbl-bank": "Uno de los bancos más grandes de Guatemala",
      "story-lbl-saas": "SaaS · empleado #1",
      "story-lbl-webdesign": "Diseño web",
      "story-lbl-photo": "Fotografía",
      "story-lbl-uiux": "UI/UX · JavaScript",
      "story-country-guatemala": "Guatemala",
      "story-country-usa": "EE. UU.",
      "story-country-colombia": "Colombia",
      "story-country-germany": "Alemania",
      "story-ind-tech": "Tecnología",
      "story-ind-fintech": "Fintech",
      "story-ind-hospitality": "Hotelería",
      "story-ind-transportation": "Transporte",
      "story-ind-medical": "Salud",
      "story-ind-food": "Alimentos",
      /* ── Book a Call ── */
      "book-kicker": "Agenda una llamada",
      "book-title": "Hablemos de tu próximo gran proyecto",
      "book-lead": "Elige un horario para una videollamada gratuita de 45 minutos. Revisaremos tu producto, sitio web o design system y definiremos juntos el mejor siguiente paso.",
      "book-date-heading": "Elige una fecha",
      "book-slots-heading": "Horarios disponibles",
      "book-details-heading": "Tus datos",
      "book-prev": "Mes anterior",
      "book-next": "Mes siguiente",
      "book-pick-date": "Elige una fecha para ver los horarios disponibles.",
      "book-no-slots": "No quedan horarios disponibles este día. Por favor elige otra fecha.",
      "book-tz-note": "Los horarios se muestran en tu zona horaria ({tz}). Cada llamada dura 45 minutos.",
      "book-pick-prompt": "Elige una fecha y hora",
      "book-name-label": "Nombre completo",
      "book-email-label": "Correo electrónico",
      "book-message-label": "¿En qué estás pensando?",
      "book-name-ph": "Ana Pérez",
      "book-email-ph": "ana@empresa.com",
      "book-message-ph": "Cuéntame un poco sobre tu proyecto, producto o reto…",
      "book-guests-label": "Invitados (opcional)",
      "book-guests-ph": "luis@empresa.com, sofia@empresa.com",
      "book-guests-hint": "Separa los correos con comas. Máximo 5 invitados.",
      "book-guests-too-many": "Puedes agregar hasta 5 invitados.",
      "book-submit": "Solicitar este horario",
      "book-sending": "Enviando…",
      "book-note": "Te confirmaré por correo con una invitación de calendario en un día hábil.",
      "book-need-slot": "Por favor elige primero una fecha y hora.",
      "book-error": "Algo salió mal. Inténtalo de nuevo o escribe a hello@uxrodrigo.com.",
      "book-error-prefix": "Error:",
      "book-success-title": "¡Solicitud enviada!",
      "book-success-body": "¡Gracias! Recibí tu solicitud para el {when}. Te confirmaré en {email} con una invitación de calendario en un día hábil.",
      "book-again": "Solicitar otro horario",
      "book-feature-1-label": "Investigación y UX",
      "book-feature-1": "Diseño UX que resuelve problemas reales",
      "book-feature-2-label": "Design Systems",
      "book-feature-2": "Productos consistentes que escalan",
      "book-feature-3-label": "Web y Móvil",
      "book-feature-3": "Diseñado y desarrollado de principio a fin",
      "contact-book-call": "O agenda una llamada",
      "nav-book-call": "Agendar llamada",
      "footer-privacy": "Política de Privacidad",
      "footer-terms": "Términos del Servicio",
      "footer-glue": "Sistema de Diseño Glue",
      "legal-kicker": "Legal",
      "legal-privacy-title": "Política de Privacidad",
      "legal-terms-title": "Términos del Servicio",
      "book-loading": "Cargando horarios disponibles…",
      "book-load-error": "No se pudieron cargar los horarios. Inténtalo más tarde o escribe a hello@uxrodrigo.com.",
      "book-submit-live": "Agendar este horario",
      "book-note-live": "Recibirás por correo una invitación de calendario con el enlace de Google Meet.",
      "book-slot-taken": "Lo siento, ese horario acaba de ocuparse. Por favor elige otro.",
      "book-captcha-failed": "La verificación del captcha falló. Inténtalo de nuevo.",
      "book-success-live-body": "Tu llamada quedó agendada para el {when}. La invitación con el enlace de Google Meet va en camino a {email}.",
      "book-meet-link": "Abrir enlace de Google Meet",
      "book-snackbar-booked": "Llamada agendada: {when}",
      "book-snackbar-sent": "Solicitud enviada: {when}",
      "book-snackbar-join": "Unirse a Meet",
      "book-snackbar-close": "Cerrar",
    }
  };

  function updateLangIcon() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.lang-icon').forEach(function (icon) {
      icon.src = isDark ? LANG_ICON_DARK : LANG_ICON_LIGHT;
    });
  }

  function applyLanguage(lang) {
    var t = translations[lang];
    if (!t) return;

    // Plain text elements
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });

    // HTML elements (contain <br>, <a> etc.)
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (t[key] !== undefined) el.innerHTML = t[key];
    });

    // Accessible names (aria-label, plus the tooltip when there is one)
    document.querySelectorAll('[data-i18n-label]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-label');
      if (t[key] === undefined) return;
      el.setAttribute('aria-label', t[key]);
      if (el.hasAttribute('title')) el.setAttribute('title', t[key]);
    });

    // Language label: show the OTHER language (update all instances)
    document.querySelectorAll('.lang-label').forEach(function (label) {
      label.textContent = lang === 'en' ? 'ES' : 'EN';
    });

    // html[lang] attribute for accessibility
    document.documentElement.lang = lang;

    localStorage.setItem('language', lang);

    // Let scripted widgets (e.g. the story-world animation) re-render their text
    document.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang: lang } }));
  }

  // Lookup for scripted UI (story-world.js) — falls back to English, then the key
  window.__i18nT = function (key) {
    var lang = localStorage.getItem('language') || 'en';
    var t = translations[lang] || translations.en;
    return t[key] !== undefined ? t[key] : (translations.en[key] !== undefined ? translations.en[key] : key);
  };

  // Expose so dark-mode applyTheme can call it
  window.__updateLangIcon = updateLangIcon;

  document.addEventListener('DOMContentLoaded', function () {
    var savedLang = localStorage.getItem('language') || 'en';
    applyLanguage(savedLang);
    updateLangIcon();
    // projects.js renders before this file loads; redraw if it used another language
    if (savedLang !== 'en' && typeof window.renderCurrentProjects === 'function') {
      window.renderCurrentProjects();
    }

    document.querySelectorAll('.lang-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var current = localStorage.getItem('language') || 'en';
        var next = current === 'en' ? 'es' : 'en';
        try { localStorage.setItem('languageChosen', '1'); } catch (e) {}
        applyLanguage(next);
        updateLangIcon();
        if (typeof window.renderCurrentProjects === 'function') {
          window.renderCurrentProjects();
        }
      });
    });
  });
})();
