// IT 110 lesson list (from IT110_Syllabus_AY2627). status: 'live' (on the site) or 'soon' (not built yet). preview: true = a 'soon' lesson that is still clickable in npm run dev only (draft review).
// Same shape as data/itc120.js, so the course page works the same way. Built in course order of need (chat 41):
// software first, then input and output, then networks (midterm), then prelim lessons and the finals.
export const course = {
  code: 'IT 110',
  title: 'Introduction to Computing',
  who: 'BSIT 1st Year · A.Y. 2026–2027, 1st Semester',
  href: '/it110/',
};

export const terms = [
  {
    id: 'prelim',
    name: 'Prelim topics',
    note: 'Weeks 1 to 6. You had these in class; the site versions are coming.',
    units: [
      { name: 'Computing and the IT profession', icon: 'people', lessons: [
        { title: 'Computing disciplines and the IT profession', href: '/it110/it-profession/', status: 'soon' },
        { title: 'IT research, applications, and impact on society', href: '/it110/it-impact/', status: 'soon' },
      ] },
      { name: 'The world of computers', icon: 'pc', lessons: [
        { title: 'Introduction to the world of computers', href: '/it110/world-of-computers/', status: 'soon' },
      ] },
      { name: 'Computer hardware: inside the box', icon: 'chip', lessons: [
        { title: 'Processing and memory', href: '/it110/processing-memory/', status: 'soon' },
        { title: 'Storage', href: '/it110/storage/', status: 'soon' },
      ] },
    ],
  },
  {
    id: 'midterm',
    name: 'Midterm topics',
    note: 'Weeks 8 to 12. Everything you need for the midterm exam.',
    units: [
      { name: 'Computer hardware: input and output', icon: 'io', lessons: [
        { title: 'Input devices', href: '/it110/input-devices/', status: 'live', blurb: 'Keyboards, mice, touchscreens, and pens; barcode, QR, RFID, and biometric readers; scanners; cameras and microphones.' },
        { title: 'Output devices', href: '/it110/output-devices/', status: 'live', blurb: 'Monitors and projectors and what their specs mean, LCD vs. OLED, printers from inkjet to 3D, and speakers and headphones.' },
      ] },
      { name: 'Software', icon: 'app', lessons: [
        { title: 'System software: operating systems and utility programs', href: '/it110/system-software/', status: 'live', blurb: 'What an operating system does, how it makes the computer faster, which OS runs on which device, and the utility programs that keep it healthy.' },
        { title: 'Application software', href: '/it110/application-software/', status: 'live', blurb: 'Who owns the software, installed vs. cloud apps, and the apps you will use most: word processors, spreadsheets, databases, slides, and more.' },
      ] },
      { name: 'Networks and the Internet', icon: 'net', lessons: [
        { title: 'Computer networks', href: '/it110/networks/', status: 'live', blurb: 'What networks are for, topologies, PAN to WAN, how data travels, cables and wireless, protocols like TCP/IP and Wi-Fi, and networking hardware.' },
        { title: 'The Internet and the World Wide Web', href: '/it110/internet/', status: 'live', blurb: 'How the Internet began, who runs it, IP addresses and DNS, ways to connect and choosing an ISP, searching and citing in APA, and privacy and censorship.' },
      ] },
    ],
  },
  {
    id: 'final',
    open: true,
    name: 'Final topics',
    note: 'After the midterm: security, information systems, databases, and ethics.',
    units: [
      { name: 'Security and information systems', icon: 'shield', lessons: [
        { series: 'Network and Internet security · Lesson 1 of 2', title: 'Keeping intruders out', href: '/it110/net-security/', status: 'live', blurb: 'Why security matters, hacking, war driving and Wi-Fi piggybacking, and the safeguards: passwords, MFA and passkeys, biometrics, firewalls, encryption, and VPNs.' },
        { series: 'Network and Internet security · Lesson 2 of 2', title: 'Malware, scams, and staying safe', href: '/it110/online-threats/', status: 'live', blurb: 'Viruses, worms, Trojan horses, ransomware, and botnets; phishing and other scams and their red flags; cyberbullying and staying safe; Philippine laws and hotline 1326.' },
        { series: 'Information systems and system development · Lesson 1 of 2', title: 'Information systems', href: '/it110/info-systems/', status: 'live', blurb: 'What an information system is and its six parts; who uses it at each level of an organization; and the common types, such as TPS, MIS, DSS, EIS, ERP, CAD, and AI systems.' },
        { series: 'Information systems and system development · Lesson 2 of 2', title: 'System development', href: '/it110/sys-dev/', status: 'live', blurb: 'The people who build information systems; the six stages of the SDLC and the Phoenix pay system case; and today\'s approaches, such as Agile, Scrum, Kanban, and DevOps.' },
        { series: 'Databases and database management systems · Lesson 1 of 2', title: 'Databases and data concepts', href: '/it110/databases/', status: 'soon', preview: true, blurb: 'What a database and a DBMS are and who works with them; the data hierarchy, entities, relationships, and keys; data definition; and data integrity, security, and privacy, with the Comeleak case.' },
        { title: 'Security, privacy, intellectual property, and ethics', href: '/it110/ethics/', status: 'soon' },
      ] },
    ],
  },
];
