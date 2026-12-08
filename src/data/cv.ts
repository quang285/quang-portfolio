// Web copy of the CV. Source: NguyenDuyQuang_CV.pdf. No phone number on purpose.
export type Entry = { h: string; sub: string; d: string; loc?: string; pts: string[] };

export const cv = {
  updated: 'Nov 2026',
  contact: [
    { label: 'Singapore' },
    { label: 'quang.nguyend02@gmail.com', href: 'mailto:quang.nguyend02@gmail.com' },
    { label: 'linkedin.com/in/duyquangnguyen285', href: 'https://www.linkedin.com/in/duyquangnguyen285' },
  ],
  profile: 'Mechanical engineer finishing an MSc in Engineering Design and Innovation. Takes ideas from user needs to concept, then designs, simulates, prototypes, and tests them.',
  education: [
    { h: 'National University of Singapore', sub: 'MSc in Engineering Design and Innovation', d: 'Aug 2025 to Jan 2027 (expected)', loc: 'Singapore', pts: [
      'CGPA: 4.44/5.0. NUS ASEAN Tuition Fee Study Award',
      'Relevant coursework: Ideas to Market, Design Thinking and Product Development, Engineering System Design, Innovation by Design, AI Sensors and VR/AR Technologies',
    ] },
    { h: 'VinUniversity', sub: 'BSc in Mechanical Engineering, Concentration in Mechatronics', d: 'Oct 2020 to Jun 2025', loc: 'Hanoi, Vietnam', pts: [
      'CGPA: 3.23/4.0. 90% Merit-based Scholarship',
      'Relevant coursework: Embedded Systems, Sensors & Actuators, Robotics & Automation',
    ] },
    { h: 'Pohang University of Science and Technology', sub: 'Exchange Student, Mechanical Engineering', d: 'Aug 2023 to Jun 2024', loc: 'Pohang, South Korea', pts: [
      'POSCO Global Young Leaders Scholarship Program',
    ] },
  ] as Entry[],
  experience: [
    { h: 'A*STAR Singapore Institute of Manufacturing Technology', sub: 'Research Intern (Student Attachment Programme)', d: 'May 2026 to Jan 2027 (expected)', loc: 'Singapore', pts: [
      'Working on two additive manufacturing projects for industry clients: ceramic binder jet printing of cores for metal casting, and a feasibility study of polymer inkjet printing',
      'Running daily print-and-test cycles to find and fix print defects. Finding defect causes with optical microscopy, measurement and test data, and literature',
      'Designed and built custom hardware, including an IR heater and CAD parts, to work around printer problems',
      'Discussing findings with the team and suggesting next experiments. Documenting test data and writing reports and SOPs',
    ] },
    { h: 'ARIS, Student-Led AR/XR Venture', sub: 'Technical Artist & XR Developer', d: 'Oct 2022 to Oct 2024', loc: 'Hanoi, Vietnam', pts: [
      'Made 3D models and AR/XR experiences in Blender, Spark AR, and Unity for university projects',
    ] },
    { h: 'SMC Corporation Vietnam', sub: 'Student Manufacturing Intern', d: 'Mar 2023 to Jul 2023', loc: 'Bac Ninh & Dong Nai, Vietnam', pts: [
      'Rebuilt 3D CAD models in Autodesk Inventor and Fusion 360 from engineering drawings and physical training kits',
      'Studied a recurring CNC coolant tank cleaning problem and existing solutions. Designed a concept cleaning machine that works within the CNC’s limits',
    ] },
  ] as Entry[],
  projects: [
    { h: 'Human-Centered Lorry Canopy Redesign', sub: 'Graduate Design Project, 5-Person Team. SolidWorks, ANSYS Fluent, MATLAB', d: 'Aug 2025 to Apr 2026', pts: [
      'Interviewed construction workers, SME owners, and a canopy maker, and reviewed papers and regulations, to define user needs and design requirements for a low-cost add-on canopy',
      'Ran ANSYS Fluent airflow and thermal simulations to compare concepts. Used MATLAB to convert the Fluent data into feels-like temperature for a more human-centered comparison',
      'Refined the design for airflow, weather protection, manufacturability, and ease of fitting. Ended with a 1:5 visual model',
    ] },
    { h: 'XR Hand Teleoperation Prototype', sub: 'Short Robotics Course Project, 3-Person Team. Unity, Meta Quest 3, Python, Arduino', d: 'May 2025', pts: [
      'Owned the Quest 3 teleoperation pipeline. Built it end to end: Unity hand tracking, streamed through Python to an Arduino',
      'Delivered a working 3D-printed robotic hand that copies the user’s fingers live or replays recorded movements',
    ] },
    { h: 'EMG-Driven Knee Exoskeleton for Assistive Rehabilitation', sub: 'Undergraduate Capstone Project, 4-Person Team. SolidWorks, ANSYS Mechanical, MATLAB', d: 'Oct 2024 to Jun 2025', pts: [
      'Owned the mechanical design, developing a dual-motor variable-stiffness actuation mechanism for adaptive knee assistance',
      'Calculated and simulated torque with a quasi-static model in MATLAB, designed in SolidWorks, and checked strength in ANSYS Mechanical',
      'Assembled two prototypes from laser-cut acrylic, 3D-printed, and CNC-machined parts, motors, and springs. Fixed loose fits, cracked acrylic, and slipping springs by redesigning parts between versions',
      'Designed a test setup to measure torque. Tested 5 knee angles and 25 motor settings each, reaching 8.3 N·m with no structural failure',
    ] },
  ] as Entry[],
  skills: [
    { k: 'CAD', v: 'SolidWorks, Autodesk Inventor, Fusion 360' },
    { k: 'Simulation', v: 'ANSYS Mechanical, ANSYS Fluent, MATLAB, Simulink (Onramp)' },
    { k: 'Prototyping & Manufacturing', v: '3D printing, laser cutting, binder jet printing, inkjet printing' },
    { k: 'Electronics & Code', v: 'Arduino, Python, C/C++' },
    { k: 'Research & Design', v: 'User interviews, literature review, iterative experimentation, technical documentation' },
    { k: 'Languages', v: 'Vietnamese (Native), English (Professional, IELTS 8.0), Mandarin (Beginner)' },
  ],
};
