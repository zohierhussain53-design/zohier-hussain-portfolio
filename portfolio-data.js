/*
 * Profile drafted from details and screenshots supplied by Zohier Hussain.
 * Please verify project ownership, wording, location, units, and internship dates before publishing.
 */
window.PORTFOLIO = {
  name: "Zohier Hussain",
  initials: "ZH",
  role: "Mechanical Design Engineer",
  location: "Indore, India",
  focus: "MECHANICAL / HVAC / ROBOTICS / AEROSPACE",
  openTo: "Mechanical design and CAD opportunities",
  experience: "Junior Design Engineer • Designwala Techcluster • 5 months teaching 3D modeling",
  heroIntro: "Hands-on mechanical design across CAD, HVAC, manufacturing, robotics, and aerospace.",
  about: "I hold a Diploma in Mechanical Engineering from Shri Vaishnav Polytechnic College, Indore, with a CGPA currently reported as 7.8–7.9. I have worked as a Junior Design Engineer at Designwala Techcluster and taught 3D modeling for five months. My internships covered CNC machining, plastic molding, and jig and fixture design; at MSME IGTR, my role was Application Engineering Intern. I also designed a shopping mall HVAC layout, including duct and ventilation placement. My technical interests include thermal engineering and materials.",
  email: "Zohierhussain53@gmail.com",
  phone: "",
  linkedin: "",
  resume: "",
  tools: ["AutoCAD", "SolidWorks", "Creo", "CATIA", "ANSYS", "Python", "GitHub Agent", "CNC Machine Operation"],
  expertise: [
    { number: "01", title: "Mechanical CAD & assemblies", description: "3D part and assembly modeling, engineering drawing concepts, and mechanical design work for industry through a design institute." },
    { number: "02", title: "Manufacturing & tooling", description: "CNC machine operation, jig and fixture design, die and mold design, and plastic molding knowledge supported by related internships." },
    { number: "03", title: "HVAC, thermal & materials", description: "Mall HVAC planning alongside working knowledge of thermal engineering and engineering materials." },
    { number: "04", title: "Robotics & aerospace", description: "Knowledge of robotics and aerospace engineering alongside mechanical design, thermal systems, and engineering materials." },
    { number: "05", title: "AI-assisted CAD automation", description: "Python code and a GitHub agent drive SolidWorks through a command-line workflow to create a heat exchanger assembly." },
    { number: "06", title: "AI drawing review & failure prediction", description: "AI-assisted drawing enhancement, point-by-point issue finding, and crack/failure prediction workflows." }
  ],
  projects: [
    { number: "01", type: "AI-ASSISTED CAD / SOLIDWORKS", title: "Python + GitHub agent heat exchanger", description: "I wrote Python code and configured a GitHub agent to drive SolidWorks from command-line instructions. The workflow generated a shell-and-tube heat exchanger assembly. The model includes a shell, tube bundle, supports, flanges, and nozzles.", tags: ["Python", "GitHub agent", "SolidWorks"], image: "assets/heat-exchanger-solidworks.png", imageAlt: "SolidWorks assembly view of a shell-and-tube heat exchanger" },
    { number: "02", type: "MECHANICAL ANALYSIS SYSTEM", title: "Stress analysis application", description: "I developed an analysis system that accepts a 3D CAD model and material inputs, then visualizes stress results. The supplied crankshaft example uses a Young's modulus input of 205 GPa and shows von Mises and principal-stress plots.", tags: ["Analysis tool", "CAD import", "Stress visualization"], image: "assets/analysis-von-mises-focus.png", imageAlt: "Von Mises stress result visualization for a crankshaft in a mechanical analysis application", gallery: [{ src: "assets/analysis-principal-focus.png", alt: "Principal-stress result view for the crankshaft analysis" }] },
    { number: "03", type: "BUILDING SERVICES / HVAC", title: "Shopping mall HVAC plan", description: "I designed the mall HVAC layout by mapping duct routes and vent placement onto the floor plan. The drawing shows where air-distribution points and duct runs sit across the planned spaces.", tags: ["HVAC planning", "Duct layout", "Mall design"], image: "assets/mall-hvac-plan.png", imageAlt: "HVAC duct plan over a commercial building floor plan" },
    { number: "04", type: "SOLIDWORKS / EXCAVATOR", title: "Tracked excavator assembly + 2D GA", description: "I modeled and assembled the excavator components in SolidWorks. The assembly includes the boom, arm, bucket, cab, upper structure, and track system. The 2D general-arrangement concept is awaiting the source dimensions before it can be dimensioned.", tags: ["Self-modeled assembly", "2D GA concept", "Dimensions pending"], image: "assets/excavator-solidworks.png", imageAlt: "Tracked excavator assembly shown in SolidWorks", gallery: [{ src: "assets/excavator-cab-detail.png", alt: "Close view of the excavator cab and track assembly in SolidWorks" }, { src: "assets/excavator-ga-concept.svg", alt: "Undimensioned side, top, and front views of the excavator general arrangement concept" }] },
    { number: "05", type: "SOLIDWORKS / VEHICLE ASSEMBLY", title: "400+ part truck assembly", description: "I modeled and assembled more than 400 parts for a multi-axle truck. The assembly brings the vehicle structure, cab, running gear, and raised rear platform with its support members into one SolidWorks model.", tags: ["400+ modeled parts", "Full assembly", "SolidWorks"], image: "assets/truck-assembly.png", imageAlt: "Multi-axle truck assembly with raised rear platform in SolidWorks" },
    { number: "06", type: "MECHANICAL LINKAGE / SUBASSEMBLY", title: "Excavator arm and bucket", description: "A closer view of the excavator arm and bucket subassembly. It shows the linked structural members and hydraulic-cylinder arrangement within the larger machine assembly.", tags: ["Arm linkage", "Hydraulic cylinders", "Assembly"], image: "assets/jcb-arm-assembly.png", imageAlt: "Excavator arm and bucket subassembly in SolidWorks" }
  ],
  process: [
    { number: "01", title: "Understand the brief", text: "Confirm the people, performance targets, site conditions, boundaries, and constraints." },
    { number: "02", title: "Set the design basis", text: "Record assumptions, criteria, calculations, and decisions so the design can be reviewed." },
    { number: "03", title: "Design and coordinate", text: "Develop the system and resolve interfaces with architecture, structure, manufacturing, and other services." },
    { number: "04", title: "Detail for delivery", text: "Issue clear drawings, schedules, and notes that support installation and production." },
    { number: "05", title: "Verify and improve", text: "Use review, site feedback, and measured results to close the loop." }
  ],
  education: "Diploma in Mechanical Engineering • Shri Vaishnav Polytechnic College, Indore • CGPA 7.8–7.9",
  internships: "Application Engineering Intern • MSME IGTR",
  offers: "4+ offers across 3 industries • FAIPL, GNS + others",
};
