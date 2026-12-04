// EDIT THIS FILE ONLY for your text, links, skills and projects.
export const profile = {
  name: "Jayakumar",
  role: "IT Support & Network Operations Professional",
  tagline: "Troubleshooting systems, solving network challenges, and supporting reliable IT operations.",
  location: "Bengaluru, Karnataka, India",
  email: "jaya.kumar.dev@outlook.com",
  phone: "+91 7904096302",
  resume: `${import.meta.env.BASE_URL}JAYAKUMAR_TS.pdf`, // file: public/JAYAKUMAR_TS.pdf
  photo: `${import.meta.env.BASE_URL}JK-PROFILE.png`, // file: public/JK-PROFILE.png (rename: no spaces)
  github: "https://github.com/Jayakumarjk15",
  linkedin: "https://www.linkedin.com/in/jayakumar15",
  about: [
    "I'm Jayakumar, an MCA graduate (2026) with an interest in Technical Support, IT Infrastructure, Networking and System Administration. I enjoy understanding technical problems, troubleshooting system issues and finding practical solutions.",
    "My technical foundation includes networking concepts, Windows and Linux operating systems, IT troubleshooting, application support and infrastructure fundamentals. I'm continuously developing my practical skills through hands-on learning and technical labs. I'm looking for entry-level opportunities where I can contribute, learn and grow as an IT professional.",
  ],
};

export const nav = ["About", "Skills", "Projects", "Experience", "Contact"];

export const skills = [
  { group: "Networking & Network Support", items: ["TCP/IP", "OSI Model", "IPv4 & IPv6", "Subnetting", "DNS", "DHCP", "TCP & UDP", "HTTP & HTTPS", "NAT", "LAN / WAN", "Routers & Switches", "VLAN Fundamentals", "VPN Fundamentals", "Network Troubleshooting", "Wireshark", "Ping & Traceroute"] },
  { group: "Windows & Linux Operating Systems", items: ["Windows 10/11", "Windows Troubleshooting", "Ubuntu", "Linux Fundamentals", "Linux Commands", "Command Prompt", "PowerShell Basics", "File Permissions", "Process Management", "System Administration Basics"] },
  { group: "IT Support & Service Desk", items: ["Technical Troubleshooting", "Desktop Support", "Hardware Troubleshooting", "Software Installation", "Printer Troubleshooting", "Remote Support", "Incident Management", "Ticket Management", "SLA Fundamentals", "Incident Escalation", "Root Cause Analysis Basics", "ITIL 4 Fundamentals"] },
  { group: "Technical Troubleshooting & Debugging", items: ["Systematic Troubleshooting", "Root Cause Analysis", "Error Message Analysis", "Issue Reproduction", "Log Review", "Windows Event Viewer", "Task Manager & Resource Monitor", "Command-Line Diagnostics (ipconfig, nslookup, netstat)", "Linux Logs (journalctl, /var/log)", "Browser Developer Tools", "Fix Documentation", "Escalation & Handover"] },
  { group: "Application & Production Support", items: ["Application Troubleshooting", "Login & Authentication Issues", "Application Installation", "Basic SQL", "MySQL", "Log Analysis Basics", "REST API Fundamentals", "Browser Troubleshooting", "Production Support Fundamentals"] },
  { group: "IT Infrastructure & Administration", items: ["Active Directory Fundamentals", "Windows Server Basics", "User & Group Management", "Microsoft 365 Fundamentals", "Azure Fundamentals", "Cloud Computing Basics", "Virtualization Fundamentals", "System Monitoring", "Infrastructure Troubleshooting"] },
  { group: "Tools & Technologies", items: ["PuTTY", "Ubuntu Terminal", "Git", "GitHub", "Docker Fundamentals", "Kubernetes Fundamentals", "Microsoft Office"] },
];

export const projects = [
  { title: "Networking & Connectivity Troubleshooting Lab", description: "Hands-on practice with IP configuration, DNS, DHCP, connectivity testing and network troubleshooting scenarios.", tags: ["TCP/IP", "DNS", "DHCP", "Windows", "Networking"], live: "", repo: "" },
  { title: "Linux & Ubuntu Administration Practice", description: "Practical exercises involving Linux commands, file permissions, directory management, processes and basic system administration.", tags: ["Linux", "Ubuntu", "Shell", "System Administration"], live: "", repo: "" },
  { title: "IT Support & Troubleshooting Practice", description: "Practice scenarios covering Windows login problems, application errors, hardware issues, software installation and systematic troubleshooting.", tags: ["IT Support", "Windows", "Troubleshooting", "Service Desk"], live: "", repo: "" },
];

export const experience = [
  {
    role: "IT Trainee",
    org: "Aspire Systems Pvt Ltd",
    period: "May 2026 – Jul 2026",
    points: ["Participated in training and technical learning activities."],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "", // add your college name
    period: "2024 – 2026",
    detail: "80% academic performance",
    points: ["Developing technical knowledge in networking, operating systems, IT support and software technologies."],
  },
];

// Shown highlighted at the top of Skills. Keep only items you can discuss. Empty array hides it.
export const featuredSkills = ["Network Troubleshooting", "TCP/IP", "DNS", "DHCP", "Windows Troubleshooting", "Linux Commands", "Incident Management", "Wireshark"];

// Recruiter snapshot strip under the hero. Edit, add or remove rows. Empty array hides it.
// Known labels get icons: Target role, Education, Experience, Location, Availability.
export const snapshot = [
  { label: "Target role", value: "IT Support & Network Operations" },
  { label: "Education", value: "MCA (2026) · 80%" },
  { label: "Experience", value: "IT Trainee · Aspire Systems" },
  { label: "Location", value: "Bengaluru, India" },
  { label: "Availability", value: "Open to entry-level roles" },
];

// Section order and visibility. Move lines to reorder, set show:false to hide.
export const layout = [
  { id: "about", label: "About", show: true },
  { id: "skills", label: "Skills", show: true },
  { id: "projects", label: "Projects", show: true },
  { id: "experience", label: "Experience", show: true },
  { id: "education", label: "Education", show: true },
  { id: "contact", label: "Contact", show: true },
];
