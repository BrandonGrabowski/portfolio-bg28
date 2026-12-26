// All site content lives here. Edit this file to add skills, jobs, projects or courses.
// Skill levels: 1 exposure, 2 used with guidance, 3 used independently, 4 strong, 5 expert.

window.SITE_DATA = {
  disciplines: [
    { id: "mat",   short: "Materials",   name: "Materials and testing",  color: "var(--mat)" },
    { id: "mech",  short: "Mechanics",   name: "Mechanics and analysis", color: "var(--mech)" },
    { id: "comp",  short: "Computation", name: "Computation and software", color: "var(--comp)" },
    { id: "des",   short: "Design & mfg", name: "Design and manufacturing", color: "var(--des)" },
    { id: "teach", short: "Teaching",    name: "Teaching and leadership", color: "var(--teach)" }
  ],

  // type: job | project | course
  items: [
    { id: "icode", type: "job", short: "iCode", title: "STEM Technology Instructor", org: "iCode Ann Arbor", when: "Sep 2026 – present",
      points: ["Teach and mentor students in programming, robotics, and engineering through project-based instruction.",
               "Calibrate, configure, and operate a Unitree R1 EDU humanoid robot for student programs and demonstrations."] },
    { id: "winst", type: "job", short: "W Institute", title: "Youth Coding and Electronics Camp Instructor", org: "W Institute", when: "Jun – Jul 2026",
      points: ["Taught MakeCode and micro:bit projects to elementary and middle school students."] },
    { id: "fse", type: "job", short: "Spartan Eng.", title: "Summer Engineering Programs Mentor", org: "Future Spartan Engineers, Michigan State", when: "Jun – Jul 2025",
      points: ["Mentored 140+ high school students across two MSU summer programs, including cleanroom semiconductor fabrication.",
               "Supported students in Siemens NX CAD, learning unfamiliar software independently.",
               "Monitored cleanroom safety as students performed photolithography."] },
    { id: "robot", type: "project", imgs: ["img/robot-driving.jpg", "img/robot-endmill.jpg", "img/robot-drawing-1.jpg", "img/robot-drawing-2.jpg"], short: "ME 250 robot", title: "ME 250 competition robot", org: "Team 114, University of Michigan", when: "Fall 2026",
      points: ["Designed and built a competition robot on a four-person team, from concept to finished machine in 15 weeks.",
               "Machined aluminum and steel parts on manual mills and lathes from engineering drawings."] },
    { id: "rig", type: "project", imgs: ["img/rig-imager.jpg"], short: "Equipment rig", title: "Laboratory equipment movement rig", org: "", when: "",
      points: ["Designed a restraint system for a 180 lb ImageXpress Micro imager using rigid, flexible, and foam elements.",
               "Used free-body static analysis to replace unnecessary ratchet straps with fatigue-reducing elastic cords."] },
    { id: "labs", type: "project", imgs: ["img/lab-charpy.jpg", "img/lab-micrographs.png", "img/lab-hardness-plot.png"], short: "MSU lab course", title: "Metal testing lab course", org: "Michigan State University", when: "2024 – 2026",
      points: ["Charpy impact tests to classify the ductile-to-brittle transition temperature of metals.",
               "Rockwell and Vickers hardness testing of cold-worked and annealed samples.",
               "Analyzed fracture results using optical microscopy and SEM imaging.",
               "Conducted tensile testing on a universal testing machine."] },
    { id: "me211", type: "course", short: "ME 211", title: "ME 211: Intro to Solid Mechanics", org: "University of Michigan", when: "Fall 2026",
      points: ["Axial loading, torsion, bending, and stress and strain transformation."] },
    { id: "me240", type: "course", short: "ME 240", title: "ME 240: Dynamics and Vibrations", org: "University of Michigan", when: "Fall 2026",
      points: ["Particle and rigid-body kinematics and kinetics, and vibrations."] },
    { id: "me250", type: "course", short: "ME 250", title: "ME 250: Design and Manufacturing I", org: "University of Michigan", when: "Fall 2026",
      points: ["Design process, engineering drawings and GD&T, machining, and process selection."] },
    { id: "engr161", type: "course", short: "ENGR 161", title: "ENGR 161: MATLAB", org: "University of Michigan", when: "Winter 2027",
      points: ["Programming in MATLAB."] },
    { id: "pycourse", type: "course", short: "Python course", title: "Intro to programming in Python", org: "Michigan State University", when: "2024 – 2026",
      points: ["Introductory programming in Python."] },
    { id: "statscourse", type: "course", short: "Stats course", title: "Probability and statistics", org: "Michigan State University", when: "2024 – 2026",
      points: ["Probability, distributions, estimation, and hypothesis testing."] }
  ],

  skills: [
    { id: "utm",      d: "mat",   name: "Tensile testing (UTM)",        lv: 3, used: ["labs"] },
    { id: "charpy",   d: "mat",   name: "Charpy impact / DBTT",         lv: 3, used: ["labs"] },
    { id: "hard",     d: "mat",   name: "Hardness testing",             lv: 3, used: ["labs"] },
    { id: "metallo",  d: "mat",   name: "Metallography",                lv: 3, used: ["labs"] },
    { id: "sem",      d: "mat",   name: "SEM",                          lv: 1, used: ["labs"] },
    { id: "fract",    d: "mat",   name: "Fracture surface analysis",    lv: 2, used: ["labs"] },
    { id: "coldwork", d: "mat",   name: "Cold work and annealing",      lv: 2, used: ["labs"] },
    { id: "clean",    d: "mat",   name: "Cleanroom procedures", lv: 1, used: ["fse"] },

    { id: "statics",  d: "mech",  name: "Statics / free-body analysis", lv: 4, used: ["rig", "me211"] },
    { id: "mom",      d: "mech",  name: "Mechanics of materials",       lv: 3, used: ["me211"] },
    { id: "mohr",     d: "mech",  name: "Stress transformation",        lv: 3, used: ["me211"] },
    { id: "dyn",      d: "mech",  name: "Dynamics and vibrations",      lv: 3, used: ["me240"] },

    { id: "sw",       d: "des",   name: "SolidWorks",                   lv: 3, used: ["robot"] },
    { id: "nx",       d: "des",   name: "Siemens NX",                   lv: 3, used: ["fse"] },
    { id: "draw",     d: "des",   name: "Engineering drawings",         lv: 3, used: ["robot", "me250"] },
    { id: "gdt",      d: "des",   name: "GD&T",                         lv: 2, used: ["me250"] },
    { id: "mill",     d: "des",   name: "Manual milling",               lv: 3, used: ["robot"] },
    { id: "lathe",    d: "des",   name: "Lathe / turning",              lv: 3, used: ["robot"] },
    { id: "process",  d: "des",   name: "Process selection",            lv: 2, used: ["me250", "robot"] },
    { id: "assy",     d: "des",   name: "Mechanical assembly",          lv: 3, used: ["robot"] },

    { id: "matlab",   d: "comp",  name: "MATLAB",                       lv: 2, used: ["engr161"] },
    { id: "python",   d: "comp",  name: "Python",                       lv: 2, used: ["pycourse"] },
    { id: "excel",    d: "comp",  name: "Excel",                        lv: 3, used: ["labs"] },
    { id: "stats",    d: "comp",  name: "Engineering statistics",       lv: 2, used: ["labs", "statscourse"] },
    { id: "makecode", d: "comp",  name: "MakeCode / micro:bit",         lv: 3, used: ["winst"] },
    { id: "r1",       d: "comp",  name: "Robot calibration (R1)",       lv: 2, used: ["icode"] },

    { id: "stem",     d: "teach", name: "STEM instruction",             lv: 4, used: ["icode", "winst"] },
    { id: "mentor",   d: "teach", name: "Mentoring",                    lv: 4, used: ["fse", "icode"] },
    { id: "pbl",      d: "teach", name: "Project-based curriculum",     lv: 3, used: ["icode", "winst"] },
    { id: "team",     d: "teach", name: "Team coordination",            lv: 3, used: ["robot", "fse"] },
    { id: "comm",     d: "teach", name: "Technical communication",      lv: 3, used: ["fse", "icode"] }
  ]
};

// Course map. status: taken | inprogress | planned | interested
// area: mech | mat | des | therm | math | comp | lab
// MSU courses are listed mostly by their UMich transfer equivalents. Prerequisites follow the UMich ME bulletin.
window.COURSE_DATA = {
  terms: [
    { id: "msu",  label: "Michigan State", sub: "2024 – 2026" },
    { id: "f26",  label: "Fall 2026",      sub: "UMich" },
    { id: "w27",  label: "Winter 2027",    sub: "UMich" },
    { id: "f27",  label: "Fall 2027",      sub: "UMich" },
    { id: "w28",  label: "Winter 2028",    sub: "UMich" },
    { id: "grad", label: "Graduate",       sub: "SUGS / MS" }
  ],
  courses: [
    { id: "calc",     short: "Calculus",     term: "msu", status: "taken", area: "math",  code: "MATH",         title: "Calculus I–III",                desc: "Single-variable, multivariable and vector calculus." },
    { id: "diffeq",   short: "Diff eq",     term: "msu", status: "taken", area: "math",  code: "MATH 216",     title: "Differential equations",        desc: "Ordinary differential equations and linear systems." },
    { id: "stats",    short: "Stats",    term: "msu", status: "taken", area: "math",  code: "STATS 412",    title: "Probability and statistics",    desc: "Probability, distributions, estimation and hypothesis testing.", item: "statscourse" },
    { id: "physics",  short: "Physics",      term: "msu", status: "taken", area: "lab",   code: "PHYSICS",      title: "General physics I–II",          desc: "Mechanics, electricity and magnetism." },
    { id: "matsci",   short: "MSE 250",      term: "msu", status: "taken", area: "mat",   code: "MSE 250",      title: "Materials science and engineering", desc: "Structure, properties and processing of materials, with hands-on testing labs." },
    { id: "thermo",   short: "ME 235",       term: "msu", status: "taken", area: "therm", code: "ME 235",       title: "Thermodynamics I",              desc: "First and second laws, properties of pure substances, cycles." },
    { id: "eecs183",  short: "Python",       term: "msu", status: "taken", area: "comp",  code: "Python",       title: "Intro to programming in Python", desc: "Introductory programming in Python.", item: "pycourse" },

    { id: "me211", short: "ME 211",   term: "f26", status: "taken", area: "mech", code: "ME 211",   title: "Intro to solid mechanics",      desc: "Axial loading, torsion, bending, stress and strain transformation.", item: "me211" },
    { id: "me240", short: "ME 240",   term: "f26", status: "taken", area: "mech", code: "ME 240",   title: "Dynamics and vibrations",       desc: "Particle and rigid-body dynamics, vibrations.", item: "me240" },
    { id: "me250", short: "ME 250",   term: "f26", status: "taken", area: "des",  code: "ME 250",   title: "Design and manufacturing I",    desc: "Design process, machining, team competition robot.", item: "me250" },
    { id: "phys241", short: "PHYS 241", term: "f26", status: "taken", area: "lab",  code: "PHYS 241", title: "Physics lab",                   desc: "Introductory physics laboratory." },

    { id: "me382", short: "ME 382",   term: "w27", status: "inprogress", area: "mat",  code: "ME 382",  title: "Mechanical behavior of materials", desc: "Microstructure and defects; elastic, plastic and viscoelastic behavior; fracture, fatigue, creep and materials selection." },
    { id: "me320", short: "ME 320",   term: "w27", status: "inprogress", area: "therm",code: "ME 320",  title: "Fluid mechanics",              desc: "Fluid statics, control volumes, Bernoulli, dimensional analysis, laminar and turbulent flow, boundary layers, lift and drag." },
    { id: "me395", short: "ME 395",   term: "w27", status: "inprogress", area: "lab",  code: "ME 395",  title: "Laboratory I",                 desc: "Experimentation, instrumentation, data and error analysis, and technical report writing." },
    { id: "math450", short: "MATH 450", term: "w27", status: "inprogress", area: "math", code: "MATH 450",title: "Advanced math for engineers I", desc: "Vector calculus, Fourier series and PDEs." },
    { id: "engr161", short: "ENGR 161", term: "w27", status: "inprogress", area: "comp", code: "ENGR 161",title: "MATLAB",                       desc: "Programming in MATLAB.", item: "engr161" },

    { id: "me350", short: "ME 350",   term: "f27", status: "planned",    area: "des",  code: "ME 350",  title: "Design and manufacturing II",  desc: "Analysis, synthesis and selection of mechanisms, machine components and their manufacturing processes, with a semester-long team design-build-test project." },
    { id: "me360", short: "ME 360",   term: "f27", status: "planned",    area: "mech", code: "ME 360",  title: "Modeling, analysis and control of dynamic systems", desc: "Modeling and analysis of mechanical and electromechanical systems, Laplace transforms, stability and an introduction to feedback control." },
    { id: "me335", short: "ME 335",   term: "w28", status: "planned",    area: "therm",code: "ME 335",  title: "Heat transfer",                desc: "Conduction, convection and radiation; heat diffusion equation; thermal circuit modeling; extended surfaces; lumped capacitance; convection boundary layers." },
    { id: "eecs314", short: "EECS 314", term: "f27", status: "planned",    area: "lab",  code: "EECS 314", title: "Electrical circuits, systems and applications", desc: "Circuit analysis, electronics and electrical systems for non-EE majors." },
    { id: "me451", short: "ME 451",   term: "f27", status: "planned",    area: "mat",  code: "ME 451",  title: "Properties of advanced materials", desc: "Mechanical behavior and degradation of polymer-, metal- and ceramic-matrix composites in design." },
    { id: "me512", short: "ME 512",   term: "f27", status: "planned",    area: "mech", code: "ME 512",  title: "Theory of elasticity",         desc: "Airy stress functions, fields at discontinuities, dislocations, contact and crack problems, thermoelasticity." },
    { id: "me305", short: "ME 305",   term: "f27", status: "interested", area: "comp", code: "ME 305",  title: "Intro to finite elements",     desc: "Finite element theory and practice in 1D, 2D and 3D, applied to stress analysis and vibrations, with commercial FEA software." },
    { id: "me311", short: "ME 311",   term: "f27", status: "interested", area: "mech", code: "ME 311",  title: "Strength of materials",        desc: "Energy methods, buckling, asymmetric bending, thin-walled torsion, shells, elastic-plastic bending and plates." },

    { id: "me450", short: "ME 450",   term: "w28", status: "planned",    area: "des",  code: "ME 450",  title: "Design and manufacturing III", desc: "Senior capstone design." },
    { id: "me495", short: "ME 495",   term: "w28", status: "planned",    area: "lab",  code: "ME 495",  title: "Laboratory II",                desc: "Advanced laboratory." },
    { id: "me511", short: "ME 511",   term: "w28", status: "planned",    area: "mech", code: "ME 511",  title: "Theory of solid continua",     desc: "Kinematics of large deformation, stress tensors, balance laws, and constitutive equations for elasticity, viscoelasticity and plasticity." },
    { id: "me412", short: "ME 412",   term: "w28", status: "interested", area: "mech", code: "ME 412",  title: "Advanced strength of materials", desc: "Thick cylinders and rotating discs, plates, beams on elastic foundations, shells and torsion of prismatic bars." },

    { id: "me516", short: "ME 516",   term: "grad", status: "interested", area: "mech", code: "ME 516", title: "Thin films and layered structures", desc: "Energy-release rates and delamination, interfacial and mixed-mode fracture, cracking of thin films." },
    { id: "me519", short: "ME 519",   term: "grad", status: "interested", area: "mech", code: "ME 519", title: "Theory of plasticity",        desc: "Yield criteria and plastic flow, applied to bending, torsion, plane strain and plane stress." },
    { id: "me505", short: "ME 505",   term: "grad", status: "interested", area: "comp", code: "ME 505", title: "Finite element methods",      desc: "Theory and computation of finite element methods across thermal, fluid and structural problems." }
  ],
  // [from, to]: from is a prerequisite of to (approximate)
  prereqs: [
    ["physics","me211"],["calc","me211"],
    ["physics","me240"],["diffeq","me240"],
    ["calc","me250"],["eecs183","me250"],
    ["calc","me320"],["thermo","me320"],["me240","me320"],
    ["me211","me382"],
    ["physics","me395"],["phys241","me395"],["me211","me395"],["thermo","me395"],["me240","me395"],
    ["diffeq","math450"],
    ["me211","me305"],["me211","me311"],["diffeq","me311"],["me382","me451"],
    ["me311","me412"],["me311","me512"],["me311","me516"],["me311","me505"],
    ["me211","me511"],["math450","me511"],["me511","me519"],
    ["me250","me350"],["me240","me350"],["me211","me350"],["me350","me450"],["me240","me360"],["eecs314","me360"],["physics","eecs314"],["diffeq","me360"],["me360","me450"],["me320","me335"],["thermo","me335"],["me320","me450"],["me395","me450"],["me395","me495"]
  ]
};
