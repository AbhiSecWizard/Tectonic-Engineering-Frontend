/*
  All 7 services of Tectonic Engineering Solution LLP.

  WHERE THE TEXT COMES FROM
  - From the company profile PDF (2026): the service names and groups, the summaries, the
    list of sectors, the software (STAAD Pro, ETABS, SAFE, AutoCAD, Tekla Structure,
    IDEA StatiCa), the design work procedure, the three steel detailing offerings, the
    steel detailing team roles (modeler, detailer, checker, editor, QA/QC) and all projects.
  - Written from standard structural engineering practice (NOT in the PDF): the longer
    `highlights`, `deliverables`, `benefits`, `faqs` and the process steps of services other
    than Design & Drafting and Steel Detailing. Read these once and edit anything that does
    not match how Tectonic Engineering really works. No numbers, clients or codes were invented.

  Every field except slug, name, group, summary, intro, image and imageAlt is optional.
  The detail page shows a section only when its data exists.
*/

// Photos live in  public/images/services/services-images/
// In Vite, files in /public are served from the root, so the URL has no "/public".
const IMG = "/images/services/services-images";

export const SERVICE_GROUPS = [
  "Structural Design Consultancy",
  "Structural Steel Detailing",
];

export const services = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "structural-design-drafting",
    name: "Structural Design & Drafting",
    group: "Structural Design Consultancy",
    summary:
      "Structural design and drafting for high-rise residential buildings, industrial sheds, PEB structures, hospitals, railway structures, statues and more.",
    intro: [
      "Tectonic Engineering has extensive expertise in the design of new buildings and industrial structures. For design we are compatible with STAAD Pro, ETABS and SAFE, and drawings are drafted in AutoCAD.",
      "Our work ranges from high-rise residential buildings and industrial sheds to hospitals, railway structures, sewerage treatment plants and gigantic concrete and steel statues. Whatever the structure, we begin by understanding how it will be used and then choose a structural system that is safe, practical and economical.",
      "With our past experience and research, a number of worksheets have been prepared to expedite analysis and design. The structural designs and details we issue are entirely within the limitations of Indian Standards. Where Indian Standards are silent, we consult International Standards.",
    ],
    listTitle: "Sectors We Design For",
    list: [
      "High Rise Residential Buildings",
      "Industrial Sheds",
      "PEB Structures",
      "Hospitals & Medical Facilities",
      "Railway Structures",
      "Sports Facilities",
      "Gigantic Concrete and Steel Statues",
      "Earth / Liquid Retention Structures",
      "Sewerage Treatment Plants",
      "Hoarding Design",
      "Machine Foundations",
    ],
    highlightsTitle: "What Is Included",
    highlights: [
      {
        title: "Structural Scheme",
        text: "We study the architectural layout and loads, then propose a structural system with column grid, framing and lateral load resisting system suited to the building.",
      },
      {
        title: "Analysis & Design",
        text: "A three-dimensional model of the structure is analysed in STAAD Pro, ETABS or SAFE, and members are designed for the governing load combinations.",
      },
      {
        title: "Foundation Design",
        text: "Foundations are designed to suit the structure and the soil conditions, including special cases such as machine foundations and earth or liquid retaining structures.",
      },
      {
        title: "RCC & Steel Design",
        text: "We design both reinforced concrete and structural steel buildings, from residential towers to PEB sheds and railway structures.",
      },
      {
        title: "Drawings & Details",
        text: "Drawings are drafted in AutoCAD with clear reinforcement and member details, so that the contractor can build directly from them.",
      },
      {
        title: "Documentation",
        text: "Every piece of design information is properly documented, following the practice of our ISO 9001:2008 based quality system.",
      },
    ],
    processTitle: "Our Work Procedure",
    process: [
      {
        title: "Structural scheme",
        text: "At the beginning of every project, a structural scheme is formulated. It is discussed extensively in-house, and academicians are consulted if required.",
      },
      {
        title: "Approval",
        text: "The proposed structural system is forwarded to the architects or clients for approval.",
      },
      {
        title: "3D model",
        text: "A three-dimensional structural system is generated in the design software, simulating the structure the way it behaves in actual buildings.",
      },
      {
        title: "Analysis review",
        text: "The results from the analysis are thoroughly investigated and studied, with special consideration to the codal requirements.",
      },
      {
        title: "Drawings & issue",
        text: "Design and details are prepared as drawings, checked, and issued for construction.",
      },
    ],
    deliverablesTitle: "What You Receive",
    deliverables: [
      "Structural scheme and design basis",
      "Analysis and design calculations",
      "Structural general arrangement drawings",
      "Foundation drawings",
      "Reinforcement and member detail drawings",
      "BOQ & Bar Bending Schedule on request",
    ],
    benefits: [
      "Designs within Indian Standards, with International Standards as reference where needed",
      "Ready worksheets that speed up analysis and design",
      "Experience across buildings, industrial structures and special structures",
      "Complete documentation of every design",
    ],
    tools: ["STAAD Pro", "ETABS", "SAFE", "AutoCAD"],
    projects: [
      "351 ft Statue of Dr. Babasaheb Ambedkar, Mumbai (ongoing)",
      "Hoarding 8 m x 6 m, 36 m tall",
      "7.5 MLD STP-SBR Basin",
      "Technological Park, Cape Verde, Africa",
      "Assam Police Headquarters, PEB structure (G+2+T)",
      "Platinum Greens, High End Luxury Apartments, Patna, Bihar",
    ],
    faqs: [
      {
        q: "Which software do you use for design?",
        a: "We design in STAAD Pro, ETABS and SAFE, and draft the drawings in AutoCAD.",
      },
      {
        q: "Which standards do you follow?",
        a: "Our designs and details are entirely within the limitations of Indian Standards. Where Indian Standards are silent, we consult International Standards.",
      },
      {
        q: "Can you design special structures like statues or hoardings?",
        a: "Yes. Gigantic concrete and steel statues, hoardings, machine foundations and retention structures are all part of our work.",
      },
      {
        q: "Do you work on projects outside India?",
        a: "Yes. Our portfolio includes projects across India and in Africa, such as the Technological Park in Cape Verde.",
      },
    ],
    image: `${IMG}/structural-design.jpg`,
    imageAlt: "Building structure under construction with tower cranes",
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "structural-peer-review",
    name: "Structural Peer Review",
    group: "Structural Design Consultancy",
    summary: "Proof checking and value engineering.",
    intro: [
      "Our Structural Peer Review service covers proof checking and value engineering. A second set of expert eyes looks at a structural design before it goes to construction, so that problems are found on paper and not on site.",
      "We review designs prepared by others, and we apply the same discipline to our own work: the structural system, the analysis model, the design and the drawings are all checked against each other and against the codal requirements.",
    ],
    highlightsTitle: "What We Review",
    highlights: [
      {
        title: "Design Basis",
        text: "Loads, load combinations, material grades and the codes that were adopted for the design.",
      },
      {
        title: "Analysis Model",
        text: "Geometry, supports, assumptions and the results of the analysis, to confirm the model behaves like the real structure.",
      },
      {
        title: "Member Design",
        text: "Sizes and reinforcement or steel sections of beams, columns, slabs, walls and foundations, checked against the code.",
      },
      {
        title: "Drawings",
        text: "Structural drawings are compared with the design so that what is built matches what was calculated.",
      },
      {
        title: "Value Engineering Scope",
        text: "Where the review shows scope for a lighter or simpler solution, we suggest it along with the review comments.",
      },
    ],
    process: [
      {
        title: "Receive documents",
        text: "We collect the drawings, design reports and analysis files of the project.",
      },
      {
        title: "Independent check",
        text: "The design is checked independently, with attention to code compliance and the safety of the structural system.",
      },
      {
        title: "Review comments",
        text: "Our findings are issued as clear comments, with suggested corrections where needed.",
      },
      {
        title: "Closure",
        text: "We re-check the revised design and confirm that the comments have been addressed.",
      },
    ],
    processTitle: "How a Review Works",
    deliverables: [
      "Written review report with comments",
      "Marked-up drawings where required",
      "Suggested corrections and alternatives",
      "Confirmation after the revised design is re-checked",
    ],
    benefits: [
      "Errors are caught before construction starts",
      "Confidence for clients, architects and approving authorities",
      "Opportunities for savings are identified at the same time",
    ],
    faqs: [
      {
        q: "What is proof checking?",
        a: "Proof checking is an independent check of a structural design by an engineer who was not involved in preparing it.",
      },
      {
        q: "Can you review a design made by another firm?",
        a: "Yes. Peer review is meant for designs prepared by others as well as our own.",
      },
      {
        q: "Is peer review the same as value engineering?",
        a: "No. Peer review checks that a design is correct and safe. Value engineering looks for cost-effective alternatives. We offer both, and they often go together.",
      },
    ],
    image: `${IMG}/peer-review.jpg`,
    imageAlt: "Engineers reviewing documents together",
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "value-engineering",
    name: "Value Engineering",
    group: "Structural Design Consultancy",
    summary:
      "Cost-effective alternatives and innovative solutions without compromising quality.",
    intro: [
      "We offer cost-effective alternatives and innovative solutions without compromising quality. Value engineering asks one question of every part of a structure: can the same job be done in a simpler, lighter or cheaper way?",
      "We look at the structure as a whole, compare options, and recommend the one that gives the best balance of cost, strength and ease of construction.",
    ],
    highlightsTitle: "Where We Find Value",
    highlights: [
      {
        title: "Structural System",
        text: "Comparing different framing and floor systems to find the one that suits the span, loads and use of the building.",
      },
      {
        title: "Materials",
        text: "Choosing material types and grades that meet the requirement without over-specifying.",
      },
      {
        title: "Construction Method",
        text: "Looking for solutions that are quicker and simpler to build on site.",
      },
      {
        title: "Innovative Solutions",
        text: "Proposing new ideas that reduce cost or time while the structure remains safe and functional.",
      },
    ],
    process: [
      {
        title: "Understand the design",
        text: "We study the existing design, drawings and the needs of the client.",
      },
      {
        title: "Find alternatives",
        text: "We develop alternative structural solutions for the parts where savings are possible.",
      },
      {
        title: "Compare",
        text: "Options are compared on cost, strength, serviceability and ease of construction.",
      },
      {
        title: "Recommend",
        text: "We recommend the best option and update the design and drawings if the client accepts.",
      },
    ],
    processTitle: "How We Do It",
    deliverables: [
      "Comparison of alternative solutions",
      "Recommended option with reasoning",
      "Revised design and drawings, if accepted",
    ],
    benefits: [
      "Lower project cost",
      "Quality and safety are not reduced",
      "Simpler and faster construction",
    ],
    faqs: [
      {
        q: "Does value engineering reduce quality?",
        a: "No. The aim is cost-effective alternatives without compromising quality.",
      },
      {
        q: "When is the best time for value engineering?",
        a: "Early in the project, before construction begins, because changes are easier and savings are larger at that stage.",
      },
    ],
    image: `${IMG}/value-engineering.jpg`,
    imageAlt: "Engineers discussing analysis on a screen",
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "structural-audit",
    name: "Structural Audit",
    group: "Structural Design Consultancy",
    summary:
      "Strength assessment and rehabilitation of distressed buildings, repair and retrofitting.",
    intro: [
      "Tectonic Engineering has extensive expertise in the evaluation, renovation and repair of existing structures.",
      "Our structural audit service covers strength assessment and rehabilitation of distressed buildings, including repair and retrofitting. We first find out what condition a structure is really in, and then plan the repair that it needs.",
    ],
    listTitle: "What It Covers",
    list: [
      "Strength assessment",
      "Rehabilitation of distressed buildings",
      "Repair",
      "Retrofitting",
    ],
    highlightsTitle: "What an Audit Involves",
    highlights: [
      {
        title: "Inspection",
        text: "A careful site inspection to record the condition of the structure, including cracks, deflections, corrosion and other signs of distress.",
      },
      {
        title: "Investigation",
        text: "Field and laboratory testing where required, to understand the strength and quality of the existing materials.",
      },
      {
        title: "Strength Assessment",
        text: "The existing structure is analysed for the loads it has to carry, to see how much capacity it really has.",
      },
      {
        title: "Diagnosis",
        text: "We identify the causes of the distress, not only the symptoms, so that the repair lasts.",
      },
      {
        title: "Repair & Retrofitting Scheme",
        text: "A practical scheme to repair damaged members and strengthen the structure where it falls short.",
      },
    ],
    process: [
      {
        title: "Survey",
        text: "We inspect the structure and collect the available drawings and history.",
      },
      {
        title: "Test & assess",
        text: "Tests and analysis show the present strength and condition.",
      },
      {
        title: "Report",
        text: "The findings are given in a clear audit report with recommendations.",
      },
      {
        title: "Repair design",
        text: "Repair and retrofitting details are prepared for the contractor.",
      },
    ],
    processTitle: "Audit Process",
    deliverables: [
      "Structural audit report",
      "Assessment of present strength and condition",
      "Repair and retrofitting recommendations",
      "Repair details and drawings",
    ],
    benefits: [
      "Safer buildings for the people who use them",
      "Repair money is spent where it is actually needed",
      "Longer useful life for existing structures",
    ],
    faqs: [
      {
        q: "When is a structural audit needed?",
        a: "When a building is ageing, shows cracks or other distress, has been damaged, or is planned for renovation or a change of use.",
      },
      {
        q: "Does an audit always lead to repair?",
        a: "No. If the structure is found sound, the audit report says so. Repair and retrofitting are recommended only where needed.",
      },
      {
        q: "Do you also prepare the repair details?",
        a: "Yes. We cover repair and retrofitting along with the assessment.",
      },
    ],
    image: `${IMG}/structural-audit.jpg`,
    imageAlt: "Reinforced concrete culvert structure on site",
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "cost-optimisation",
    name: "Cost Optimisation",
    group: "Structural Design Consultancy",
    summary:
      "Optimising the structure to reduce material and construction cost while meeting the codes.",
    intro: [
      "Cost Optimisation is part of our Structural Design Consultancy. Our engineering services are based on thorough investigations, analysis, design, economic considerations and functional requirements, and cost is considered from the first scheme and not only at the end.",
      "We refine the structure so that it uses material where it is needed and not where it is not, while the design still meets the codal requirements for strength and serviceability.",
    ],
    highlightsTitle: "What We Optimise",
    highlights: [
      {
        title: "Structural Layout",
        text: "Column positions, spans and framing arrangement that reduce the amount of material needed.",
      },
      {
        title: "Member Sizes",
        text: "Beams, columns and slabs sized to the actual demand, not rounded up without need.",
      },
      {
        title: "Material Grades",
        text: "Concrete and steel grades matched to where higher strength is really useful.",
      },
      {
        title: "Foundations",
        text: "Foundation type and size chosen to suit the loads and the soil, avoiding over-design.",
      },
      {
        title: "Quantities",
        text: "Concrete, steel and formwork quantities are compared before and after optimisation, so the saving is clear.",
      },
    ],
    process: [
      {
        title: "Review the design",
        text: "We study the current structural scheme and its quantities.",
      },
      {
        title: "Refine",
        text: "Layout, sizes, grades and foundations are refined in the analysis model.",
      },
      {
        title: "Check the code",
        text: "Every change is checked for strength and serviceability.",
      },
      {
        title: "Compare",
        text: "The saving in quantities and cost is shown against the original design.",
      },
    ],
    processTitle: "How We Optimise",
    deliverables: [
      "Optimised structural design",
      "Comparison of quantities before and after",
      "Updated drawings",
    ],
    benefits: [
      "Lower material and construction cost",
      "Structure stays safe and functional",
      "Savings shown clearly in quantities",
    ],
    faqs: [
      {
        q: "Will optimisation make the structure weaker?",
        a: "No. Every optimised design is still checked against the codal requirements for strength and serviceability.",
      },
      {
        q: "How is it different from value engineering?",
        a: "Cost optimisation refines the structure you already have. Value engineering looks for alternative solutions. The two often work together.",
      },
    ],
    image: `${IMG}/cost-optimisation.jpg`,
    imageAlt: "Team planning around a presentation board",
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "boq-bar-bending-schedule",
    name: "BOQ & Bar Bending Schedule",
    group: "Structural Design Consultancy",
    summary:
      "Quantity take-off and bar bending schedules prepared from the structural drawings.",
    intro: [
      "BOQ & Bar Bending Schedule is part of our Structural Design Consultancy, offered along with our structural design and drafting work.",
      "From the structural drawings we calculate the quantities of concrete, reinforcement and formwork, and prepare a bar bending schedule that tells the site exactly how each bar is to be cut and bent.",
    ],
    highlightsTitle: "What It Includes",
    highlights: [
      {
        title: "Quantity Take-off",
        text: "Concrete, reinforcement steel and formwork quantities taken from the structural drawings.",
      },
      {
        title: "Bill of Quantities",
        text: "Quantities arranged item by item, ready for estimating, tendering and billing.",
      },
      {
        title: "Bar Bending Schedule",
        text: "For each bar: mark, diameter, shape, cutting length, number and weight.",
      },
      {
        title: "Steel Summary",
        text: "Total reinforcement weight by diameter, to help in ordering and checking steel at site.",
      },
      {
        title: "Revisions",
        text: "Schedules are updated when the drawings change, so the site always works from matching documents.",
      },
    ],
    process: [
      {
        title: "Drawings",
        text: "We start from the issued structural drawings.",
      },
      {
        title: "Take-off",
        text: "Quantities are measured member by member.",
      },
      {
        title: "Schedule",
        text: "Bars are scheduled with shape, length and weight.",
      },
      {
        title: "Check & issue",
        text: "The BOQ and BBS are checked against the drawings and issued.",
      },
    ],
    processTitle: "How We Prepare It",
    deliverables: [
      "Bill of Quantities",
      "Bar Bending Schedule",
      "Reinforcement weight summary",
    ],
    benefits: [
      "Better control over material and cost",
      "Less steel wastage at site",
      "Ready reference for ordering and billing",
    ],
    faqs: [
      {
        q: "Do you prepare BOQ and BBS for drawings made by others?",
        a: "We offer BOQ & Bar Bending Schedule together with our design and drafting work. Please contact us if you want it for an existing set of drawings.",
      },
      {
        q: "What does a bar bending schedule contain?",
        a: "For each bar it gives the mark, diameter, shape, cutting length, number of bars and weight.",
      },
    ],
    image: `${IMG}/boq-bar-bending-schedule.jpg`,
    imageAlt: "Building under construction with scaffolding",
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "structural-steel-detailing",
    name: "Structural Steel Detailing",
    group: "Structural Steel Detailing",
    summary:
      "Detail fabrication drawings, general arrangement drawings and connection design.",
    intro: [
      "For steel detailing work we use Tekla Structure software with AutoCAD. Structural Steel Detailing is one of the two main service lines of Tectonic Engineering, led by a dedicated head of steel detailing.",
      "We turn the engineer's design into drawings and data that a fabrication shop can work from directly: every member, plate, bolt and weld shown clearly, with material lists to match.",
      "Our steel detailing team works in a defined chain of roles: modeler, detailer, checker, editor and QA/QC, so that each drawing is checked before it leaves the office.",
    ],
    offeringsTitle: "What We Deliver",
    offerings: [
      {
        title: "Detail Fabrication Drawing",
        text: "CAM data for the manufacturing process and material supply, with detailed material lists.",
      },
      {
        title: "General Arrangement Drawing",
        text: "Prepared using advanced detailing software like Tekla and AutoCAD.",
      },
      {
        title: "Connection Design",
        text: "Using FEM on IDEA StatiCa, and manual design calculation spreadsheets.",
      },
    ],
    highlightsTitle: "Why Our Detailing Works on Site",
    highlights: [
      {
        title: "3D Modelling",
        text: "The steel structure is modelled in Tekla Structure, so members and connections fit before anything is cut.",
      },
      {
        title: "Fabrication-ready Drawings",
        text: "Detail drawings give the shop everything needed to cut, drill, assemble and weld.",
      },
      {
        title: "Material Lists",
        text: "Detailed material lists support purchasing and material supply.",
      },
      {
        title: "CAM Data",
        text: "Data for the manufacturing process, so fabrication machines can use the model directly.",
      },
      {
        title: "Engineered Connections",
        text: "Connections are checked with FEM in IDEA StatiCa and backed by manual calculation spreadsheets.",
      },
      {
        title: "Co-ordination",
        text: "We co-ordinate with the client and the site team, so that questions are settled quickly.",
      },
    ],
    processTitle: "Our Detailing Workflow",
    process: [
      {
        title: "Modelling",
        text: "The modeler builds the structure in Tekla from the design drawings.",
      },
      {
        title: "Detailing",
        text: "The detailer prepares the general arrangement and fabrication drawings.",
      },
      {
        title: "Checking",
        text: "The checker verifies the model and drawings against the design.",
      },
      {
        title: "Editing",
        text: "The editor finalises the drawings and lists.",
      },
      {
        title: "QA / QC",
        text: "Quality assurance review before the drawings are issued.",
      },
    ],
    deliverables: [
      "General arrangement drawings",
      "Detail fabrication drawings",
      "Detailed material lists",
      "CAM data for manufacturing",
      "Connection design with calculations",
    ],
    benefits: [
      "Fewer fit-up problems at site",
      "Smooth hand-over from design to fabrication",
      "Every drawing checked before issue",
    ],
    tools: ["Tekla Structure", "AutoCAD", "IDEA StatiCa"],
    projects: [
      "77 ft Statue of Lord Ram, Goa",
      "51 ft Statue of Lord Ram, Bareilly, U.P.",
      "125 ft Statue of Lachit Borphukam, Jorhat, Assam",
      "91 ft Statue of Chhatrapati Shivaji Maharaj, Malvan, Maharashtra",
      "351 ft Statue of Dr. Babasaheb Ambedkar, Mumbai, Maharashtra",
      "CWPH & RWPH unit, Khurja Super Thermal Power Project (THDCIL)",
    ],
    projectsNote:
      "Structural connection design and fabrication detail drawing.",
    faqs: [
      {
        q: "Which software do you use for steel detailing?",
        a: "We use Tekla Structure with AutoCAD, and IDEA StatiCa for connection design.",
      },
      {
        q: "What is CAM data?",
        a: "CAM data is information taken from the detailed model that machines in the fabrication shop use for the manufacturing process.",
      },
      {
        q: "Can you detail large and unusual steel structures?",
        a: "Yes. We have done structural connection design and fabrication detail drawings for gigantic statues up to 351 ft, and for power plant structures.",
      },
    ],
    image: `${IMG}/steel-detailing.jpg`,
    imageAlt: "Dr. Babasaheb Ambedkar statue project, Mumbai",
  },
];

export const getServiceBySlug = (slug) =>
  services.find((service) => service.slug === slug);

export const servicePath = (service) => `/services/${service.slug}`;