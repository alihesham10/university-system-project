// src/components/InstructorDashboard.js
import React, { useState } from 'react';

// ========== DUMMY DATA ==========
const allCourses = [
  { id: 'c1', code: 'CSEN603', name: 'Software Engineering' },
  { id: 'c2', code: 'CSEN704', name: 'Advanced Programming' },
  { id: 'c3', code: 'CSEN606', name: 'Data Visualization' },
  { id: 'c4', code: 'CSEN501', name: 'Web Development' },
  { id: 'c5', code: 'CSEN502', name: 'Mobile Development' },
  { id: 'c6', code: 'CSEN503', name: 'Database Systems' },
  { id: 'c7', code: 'CSEN504', name: 'Machine Learning' },
  { id: 'c8', code: 'CSEN505', name: 'Computer Networks' },
  { id: 'c9', code: 'CSEN506', name: 'Operating Systems' },
  { id: 'c10', code: 'BP000', name: 'Bachelor Project' },
];

const initialInstructors = [
  {
    id: 'ins1', firstName: 'Ahmed', lastName: 'Hassan', email: 'ahmed.hassan@guc.edu.eg',
    password: '123', biography: 'PhD in Computer Science from MIT. Expert in AI, software engineering, and database systems. Over 15 years of teaching experience.',
    researchInterests: 'Artificial Intelligence, Machine Learning, Software Architecture',
    educationBackground: 'PhD CS, MIT. BSc CS, Cairo University.',
    linkedCourses: ['c1', 'c2', 'c5', 'c6', 'c7', 'c10'], profilePicture: '', role: 'instructor'
  },
  {
    id: 'ins2', firstName: 'Mona', lastName: 'Lotfy', email: 'mona.lotfy@guc.edu.eg',
    password: '123', biography: 'Expert in HCI and Web Technologies.',
    researchInterests: 'Human-Computer Interaction, UI/UX',
    educationBackground: 'MSc HCI, UCL. BSc CS, AUC.',
    linkedCourses: ['c4', 'c5', 'c10'], profilePicture: '', role: 'instructor'
  },
  {
    id: 'ins3', firstName: 'Karim', lastName: 'Nabil', email: 'karim.nabil@guc.edu.eg',
    password: '123', biography: 'Embedded systems and mobile development specialist.',
    researchInterests: 'IoT, Mobile Computing',
    educationBackground: 'MSc Embedded, TU Berlin.',
    linkedCourses: ['c5', 'c8', 'c10'], profilePicture: '', role: 'instructor'
  },
  {
    id: 'ins4', firstName: 'Dina', lastName: 'Sherif', email: 'dina.sherif@guc.edu.eg',
    password: '123', biography: 'Cloud computing and distributed systems expert.',
    researchInterests: 'Cloud, Distributed Systems, Big Data',
    educationBackground: 'PhD U of Toronto.',
    linkedCourses: ['c8', 'c9'], profilePicture: '', role: 'instructor'
  },
  {
    id: 'ins5', firstName: 'Tamer', lastName: 'Adel', email: 'tamer.adel@guc.edu.eg',
    password: '123', biography: 'Cybersecurity researcher with industry experience.',
    researchInterests: 'Security, Cryptography, Network Security',
    educationBackground: 'MSc Uni of Oxford.',
    linkedCourses: ['c9', 'c10'], profilePicture: '', role: 'instructor'
  },
  {
    id: 'ins6', firstName: 'Ghada', lastName: 'Hany', email: 'ghada.hany@guc.edu.eg',
    password: '123', biography: 'Data science and machine learning lecturer.',
    researchInterests: 'Deep Learning, NLP, Computer Vision',
    educationBackground: 'PhD Stanford.',
    linkedCourses: ['c7', 'c10'], profilePicture: '', role: 'instructor'
  },
  {
    id: 'ins7', firstName: 'Walid', lastName: 'Nabil', email: 'walid.nabil@guc.edu.eg',
    password: '123', biography: 'Frontend and mobile development expert.',
    researchInterests: 'React Native, Flutter, PWA',
    educationBackground: 'MSc NTNU.',
    linkedCourses: ['c4', 'c5'], profilePicture: '', role: 'instructor'
  },
  {
    id: 'ins8', firstName: 'Heba', lastName: 'Ibrahim', email: 'heba.ibrahim@guc.edu.eg',
    password: '123', biography: 'Computer networks and IoT specialist.',
    researchInterests: 'Network Security, IoT Protocols',
    educationBackground: 'PhD Cairo University.',
    linkedCourses: ['c8'], profilePicture: '', role: 'instructor'
  },
  {
    id: 'ins9', firstName: 'Khaled', lastName: 'Ali', email: 'khaled.ali@guc.edu.eg',
    password: '123', biography: 'Software engineering and Agile methodologies.',
    researchInterests: 'Agile, DevOps, Software Quality',
    educationBackground: 'MSc UBC.',
    linkedCourses: ['c1', 'c2'], profilePicture: '', role: 'instructor'
  },
  {
    id: 'ins10', firstName: 'Eman', lastName: 'Sherif', email: 'eman.sherif@guc.edu.eg',
    password: '123', biography: 'Embedded systems and real-time OS.',
    researchInterests: 'Embedded AI, RTOS',
    educationBackground: 'PhD ASU.',
    linkedCourses: ['c10'], profilePicture: '', role: 'instructor'
  },
];

const dummyStudents = [
  // Computer Science (6)
  { id: 'u1', firstName: 'Mariam', lastName: 'Khalil', email: 'mariam.khalil@guc.edu.eg', major: 'Computer Science', skills: ['React','Java','Python'] },
  { id: 'u2', firstName: 'Ahmed', lastName: 'Ali', email: 'ahmed.ali@guc.edu.eg', major: 'Computer Science', skills: ['Java','Spring'] },
  { id: 'u3', firstName: 'Sara', lastName: 'Hassan', email: 'sara.hassan@guc.edu.eg', major: 'Computer Science', skills: ['Python','Data Science'] },
  { id: 'u4', firstName: 'Mostafa', lastName: 'Ibrahim', email: 'mostafa.ibrahim@guc.edu.eg', major: 'Computer Science', skills: ['C++','Embedded'] },
  { id: 'u5', firstName: 'Nada', lastName: 'Sherif', email: 'nada.sherif@guc.edu.eg', major: 'Computer Science', skills: ['UI/UX','Figma'] },
  { id: 'u6', firstName: 'Omar', lastName: 'Tarek', email: 'omar.tarek@guc.edu.eg', major: 'Computer Science', skills: ['React','Node.js'] },
  // Mechatronics (6)
  { id: 'u7', firstName: 'Laila', lastName: 'Said', email: 'laila.said@guc.edu.eg', major: 'Mechatronics', skills: ['C++','ROS'] },
  { id: 'u8', firstName: 'Youssef', lastName: 'Emad', email: 'youssef.emad@guc.edu.eg', major: 'Mechatronics', skills: ['Python','MATLAB'] },
  { id: 'u9', firstName: 'Nour', lastName: 'Hassan', email: 'nour.hassan@guc.edu.eg', major: 'Mechatronics', skills: ['SolidWorks','PLC'] },
  { id: 'u10', firstName: 'Karim', lastName: 'Adel', email: 'karim.adel@guc.edu.eg', major: 'Mechatronics', skills: ['C#','Unity'] },
  { id: 'u11', firstName: 'Menna', lastName: 'Tamer', email: 'menna.tamer@guc.edu.eg', major: 'Mechatronics', skills: ['ROS','Gazebo'] },
  { id: 'u12', firstName: 'Saif', lastName: 'El-Din', email: 'saif.el-din@guc.edu.eg', major: 'Mechatronics', skills: ['PCB Design'] },
  // Electronics (6)
  { id: 'u13', firstName: 'Farida', lastName: 'Ayman', email: 'farida.ayman@guc.edu.eg', major: 'Electronics', skills: ['VHDL','FPGA'] },
  { id: 'u14', firstName: 'Omar', lastName: 'Hany', email: 'omar.hany@guc.edu.eg', major: 'Electronics', skills: ['Circuit Design'] },
  { id: 'u15', firstName: 'Laila', lastName: 'Nour', email: 'laila.nour@guc.edu.eg', major: 'Electronics', skills: ['Embedded C','STM32'] },
  { id: 'u16', firstName: 'Khaled', lastName: 'Hassan', email: 'khaled.hassan@guc.edu.eg', major: 'Electronics', skills: ['PCB','Altium'] },
  { id: 'u17', firstName: 'Eman', lastName: 'Adel', email: 'eman.adel@guc.edu.eg', major: 'Electronics', skills: ['Matlab','Signal Processing'] },
  { id: 'u18', firstName: 'Ammar', lastName: 'Yasser', email: 'ammar.yasser@guc.edu.eg', major: 'Electronics', skills: ['Arduino','IoT'] },
  // Industrial (6)
  { id: 'u19', firstName: 'Salma', lastName: 'Ahmed', email: 'salma.ahmed@guc.edu.eg', major: 'Industrial', skills: ['Supply Chain','SAP'] },
  { id: 'u20', firstName: 'Rana', lastName: 'Hany', email: 'rana.hany@guc.edu.eg', major: 'Industrial', skills: ['Lean Six Sigma'] },
  { id: 'u21', firstName: 'Seif', lastName: 'Ali', email: 'seif.ali@guc.edu.eg', major: 'Industrial', skills: ['Production Planning','ERP'] },
  { id: 'u22', firstName: 'Mayar', lastName: 'Nabil', email: 'mayar.nabil@guc.edu.eg', major: 'Industrial', skills: ['Operations Research'] },
  { id: 'u23', firstName: 'Yassin', lastName: 'Ibrahim', email: 'yassin.ibrahim@guc.edu.eg', major: 'Industrial', skills: ['Quality Control'] },
  { id: 'u24', firstName: 'Heba', lastName: 'Sherif', email: 'heba.sherif@guc.edu.eg', major: 'Industrial', skills: ['Safety Management'] },
  // Business Informatics (6)
  { id: 'u25', firstName: 'Mariam', lastName: 'Adel', email: 'mariam.adel@guc.edu.eg', major: 'Business Informatics', skills: ['SQL','Tableau'] },
  { id: 'u26', firstName: 'Ahmed', lastName: 'Said', email: 'ahmed.said@guc.edu.eg', major: 'Business Informatics', skills: ['ERP','SAP'] },
  { id: 'u27', firstName: 'Nada', lastName: 'Ali', email: 'nada.ali@guc.edu.eg', major: 'Business Informatics', skills: ['Python','Data Analysis'] },
  { id: 'u28', firstName: 'George', lastName: 'Magdy', email: 'george.magdy@guc.edu.eg', major: 'Business Informatics', skills: ['Power BI','Excel'] },
  { id: 'u29', firstName: 'Magy', lastName: 'Ashraf', email: 'magy.ashraf@guc.edu.eg', major: 'Business Informatics', skills: ['CRM','Salesforce'] },
  { id: 'u30', firstName: 'Fady', lastName: 'Samy', email: 'fady.samy@guc.edu.eg', major: 'Business Informatics', skills: ['Blockchain'] },
];

const initialProjects = [
  {
    id: 'p1', title: 'DB Engine', description: 'A high-performance database engine', course: 'CSEN603',
    creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Java','SQL'],
    githubLink: 'https://github.com/mariam/db', demoVideo: '', creationDate: '2026-04-10',
    rating: 4.2, isFlagged: true, flagReason: 'Missing citations', isActive: true,
    instructorComments: [{ id: 'com1', text: 'Please add proper citations.', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-12', type: 'project' }],
    taskComments: {},
    thesisDrafts: [],
    appeals: [{ id: 'ap1', message: 'Citations added in bibliography.', date: '2026-04-13' }]
  },
  {
    id: 'p2', title: 'Smart Robot', description: 'Autonomous navigation robot', course: 'Bachelor Project',
    creator: 'omar.tarek@guc.edu.eg', visibility: 'Public', languages: ['Python','C++'],
    githubLink: '', demoVideo: '', creationDate: '2026-03-15', rating: 4.8,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [
      { id: 'com2', text: 'Excellent hardware integration!', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-01', type: 'project' },
      { id: 'com3', text: 'Consider adding more test cases.', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-05', type: 'project' }
    ],
    taskComments: {},
    thesisDrafts: [
      { id: 'd1', title: 'Literature Review', content: 'Review of robot navigation methods...', isFinal: false, uploadDate: '2026-03-20' },
      { id: 'd2', title: 'Simulation Results', content: 'Simulated in Gazebo...', isFinal: true, uploadDate: '2026-04-01' }
    ],
    appeals: []
  },
  {
    id: 'p3', title: 'E-Learning Platform', description: 'Online course management system', course: 'CSEN704',
    creator: 'laila.said@guc.edu.eg', visibility: 'Public', languages: ['React','Node.js'],
    githubLink: 'https://github.com/laila/elearning', demoVideo: '', creationDate: '2026-02-20', rating: 4.5,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [{ id: 'com4', text: 'Good UI, backend needs optimization.', author: 'mona.lotfy@guc.edu.eg', date: '2026-02-25', type: 'project' }],
    taskComments: {}, thesisDrafts: [], appeals: []
  },
  {
    id: 'p4', title: 'COVID-19 Dashboard', description: 'Real-time data visualisation', course: 'CSEN606',
    creator: 'youssef.emad@guc.edu.eg', visibility: 'Public', languages: ['Python','Dash'],
    githubLink: '', demoVideo: '', creationDate: '2026-01-05', rating: 3.9,
    isFlagged: true, flagReason: 'Plagiarism detected', isActive: false,
    instructorComments: [], taskComments: {}, thesisDrafts: [],
    appeals: [{ id: 'ap2', message: 'I cited the source but not correctly.', date: '2026-01-10' }]
  },
  {
    id: 'p5', title: 'Fitness Tracker App', description: 'Mobile app for workouts', course: 'Bachelor Project',
    creator: 'nour.hassan@guc.edu.eg', visibility: 'Public', languages: ['Flutter','Firebase'],
    githubLink: 'https://github.com/nour/fitness', demoVideo: '', creationDate: '2026-04-01', rating: 4.9,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [{ id: 'com5', text: 'Great use of Firebase!', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-05', type: 'project' }],
    taskComments: {}, thesisDrafts: [
      { id: 'd3', title: 'Initial UI Design', content: 'Figma prototypes...', isFinal: false, uploadDate: '2026-04-10' }
    ], appeals: []
  },
  {
    id: 'p6', title: 'AI-Powered Code Reviewer', description: 'GPT-based code review tool', course: 'CSEN504',
    creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Python','OpenAI API'],
    githubLink: 'https://github.com/mariam/code-reviewer', demoVideo: '', creationDate: '2026-03-01', rating: 4.9,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [{ id: 'com6', text: 'Innovative idea!', author: 'ahmed.hassan@guc.edu.eg', date: '2026-03-10', type: 'project' }],
    taskComments: {}, thesisDrafts: [], appeals: []
  },
  {
    id: 'p7', title: 'Real-Time Chat App', description: 'WebSocket chat with React', course: 'CSEN501',
    creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['React','Socket.io'],
    githubLink: 'https://github.com/mariam/chat', demoVideo: '', creationDate: '2026-02-10', rating: 4.7,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [], taskComments: {}, thesisDrafts: [], appeals: []
  },
  {
    id: 'p8', title: 'Blockchain Voting System', description: 'Ethereum DApp', course: 'CSEN503',
    creator: 'mariam.khalil@guc.edu.eg', visibility: 'Private', languages: ['Solidity','Web3.js'],
    githubLink: 'https://github.com/mariam/blockchain-vote', demoVideo: '', creationDate: '2026-03-15', rating: 4.8,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [{ id: 'com7', text: 'Smart contract logic is solid.', author: 'ahmed.hassan@guc.edu.eg', date: '2026-03-20', type: 'project' }],
    taskComments: {}, thesisDrafts: [], appeals: []
  },
  {
    id: 'p9', title: 'Fitness Tracker Backend', description: 'REST API for fitness app', course: 'Bachelor Project',
    creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Node.js','MongoDB'],
    githubLink: 'https://github.com/mariam/fitness-api', demoVideo: '', creationDate: '2026-04-05', rating: 4.5,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [], taskComments: {}, thesisDrafts: [], appeals: []
  },
  {
    id: 'p10', title: 'Smart Home Dashboard', description: 'IoT dashboard for home automation', course: 'CSEN505',
    creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['React','MQTT'],
    githubLink: 'https://github.com/mariam/smart-home', demoVideo: '', creationDate: '2026-03-20', rating: 4.6,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [{ id: 'com8', text: 'MQTT integration works well.', author: 'heba.ibrahim@guc.edu.eg', date: '2026-03-25', type: 'project' }],
    taskComments: {}, thesisDrafts: [], appeals: []
  },
  {
    id: 'p11', title: 'Inventory Management System', description: 'ERP module for warehouses', course: 'CSEN603',
    creator: 'salma.ahmed@guc.edu.eg', visibility: 'Private', languages: ['Java','Spring','MySQL'],
    githubLink: '', demoVideo: '', creationDate: '2026-03-10', rating: 4.0,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [{ id: 'com9', text: 'Good use of Spring Boot.', author: 'khaled.ali@guc.edu.eg', date: '2026-03-15', type: 'project' }],
    taskComments: {}, thesisDrafts: [], appeals: []
  },
  {
    id: 'p12', title: 'Autonomous Drone Navigation', description: 'Simulation in Gazebo', course: 'Bachelor Project',
    creator: 'saif.el-din@guc.edu.eg', visibility: 'Public', languages: ['Python','ROS'],
    githubLink: 'https://github.com/saif/drone', demoVideo: '', creationDate: '2026-02-01', rating: 4.7,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [{ id: 'com10', text: 'Great simulation environment.', author: 'karim.nabil@guc.edu.eg', date: '2026-02-10', type: 'project' }],
    taskComments: {}, thesisDrafts: [{ id: 'd4', title: 'Thesis Draft', content: 'First draft', isFinal: false, uploadDate: '2026-03-01' }], appeals: []
  },
  {
    id: 'p13', title: 'Stock Market Predictor', description: 'ML-based stock forecasting', course: 'CSEN504',
    creator: 'sara.hassan@guc.edu.eg', visibility: 'Public', languages: ['Python','TensorFlow'],
    githubLink: 'https://github.com/sara/stock-predictor', demoVideo: '', creationDate: '2026-04-12', rating: 4.3,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [{ id: 'com11', text: 'Model accuracy can be improved.', author: 'ghada.hany@guc.edu.eg', date: '2026-04-15', type: 'project' }],
    taskComments: {}, thesisDrafts: [], appeals: []
  },
  {
    id: 'p14', title: 'Library Management System', description: 'Web app for library', course: 'CSEN603',
    creator: 'ahmed.ali@guc.edu.eg', visibility: 'Public', languages: ['PHP','MySQL'],
    githubLink: '', demoVideo: '', creationDate: '2026-01-20', rating: 3.8,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [], taskComments: {}, thesisDrafts: [], appeals: []
  },
  {
    id: 'p15', title: 'Medical Diagnosis Assistant', description: 'AI for symptom checking', course: 'CSEN504',
    creator: 'nada.ali@guc.edu.eg', visibility: 'Public', languages: ['Python','Flask'],
    githubLink: 'https://github.com/nada/medical-assistant', demoVideo: '', creationDate: '2026-03-25', rating: 4.4,
    isFlagged: false, flagReason: '', isActive: true,
    instructorComments: [], taskComments: {}, thesisDrafts: [], appeals: []
  },
];

const initialTasks = {
  'p1': [
    { id: 't1', title: 'Design DB Schema', description: 'Define all tables', assignedTo: 'omar.tarek@guc.edu.eg', status: 'completed', deadline: '2026-04-20', order: 1, comments: [{ id: 'tc1', text: 'Good design, but add indexes.', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-15' }] },
    { id: 't2', title: 'Implement Query Engine', description: 'Core SQL parser', assignedTo: 'mariam.khalil@guc.edu.eg', status: 'in-progress', deadline: '2026-05-01', order: 2, comments: [] }
  ],
  'p2': [
    { id: 't3', title: 'Sensor Integration', description: 'Connect LIDAR sensors', assignedTo: 'omar.tarek@guc.edu.eg', status: 'in-progress', deadline: '2026-05-10', order: 1, comments: [{ id: 'tc2', text: 'Check the ROS documentation for calibration.', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-05' }, { id: 'tc3', text: 'Update after testing.', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-08' }] }
  ],
  'p5': [
    { id: 't4', title: 'Authentication', description: 'Firebase auth setup', assignedTo: 'nour.hassan@guc.edu.eg', status: 'completed', deadline: '2026-04-10', order: 1, comments: [{ id: 'tc4', text: 'Great!', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-12' }] }
  ],
  'p6': [
    { id: 't5', title: 'Integrate GPT API', description: 'OpenAI calls', assignedTo: 'mariam.khalil@guc.edu.eg', status: 'completed', deadline: '2026-03-10', order: 1, comments: [] },
    { id: 't6', title: 'Build Frontend', description: 'React dashboard', assignedTo: 'ahmed.ali@guc.edu.eg', status: 'pending', deadline: '2026-03-25', order: 2, comments: [] }
  ],
  'p7': [
    { id: 't7', title: 'WebSocket Server', description: 'Socket.io setup', assignedTo: 'mariam.khalil@guc.edu.eg', status: 'completed', deadline: '2026-02-20', order: 1, comments: [] },
    { id: 't8', title: 'UI Components', description: 'Chat interface', assignedTo: 'youssef.emad@guc.edu.eg', status: 'in-progress', deadline: '2026-03-05', order: 2, comments: [] }
  ],
  'p8': [
    { id: 't9', title: 'Smart Contract', description: 'Vote logic', assignedTo: 'mariam.khalil@guc.edu.eg', status: 'completed', deadline: '2026-03-20', order: 1, comments: [{ id: 'tc5', text: 'Check gas costs.', author: 'ahmed.hassan@guc.edu.eg', date: '2026-03-22' }] }
  ],
  'p9': [
    { id: 't10', title: 'API Endpoints', description: 'CRUD for workouts', assignedTo: 'mariam.khalil@guc.edu.eg', status: 'pending', deadline: '2026-04-25', order: 1, comments: [] }
  ],
  'p10': [
    { id: 't11', title: 'MQTT Integration', description: 'Connect to IoT devices', assignedTo: 'mariam.khalil@guc.edu.eg', status: 'pending', deadline: '2026-04-30', order: 1, comments: [] }
  ],
  'p4': [
    { id: 't12', title: 'Fix Data Sources', description: 'Correct citation issues', assignedTo: 'youssef.emad@guc.edu.eg', status: 'pending', deadline: '2026-01-20', order: 1, comments: [] }
  ],
};

const initialInvitations = [
  { id: 'inv1', projectId: 'p2', projectTitle: 'Smart Robot', from: 'omar.tarek@guc.edu.eg', to: 'ahmed.hassan@guc.edu.eg', status: 'accepted' },
  { id: 'inv2', projectId: 'p5', projectTitle: 'Fitness Tracker App', from: 'nour.hassan@guc.edu.eg', to: 'ahmed.hassan@guc.edu.eg', status: 'pending' },
  { id: 'inv3', projectId: 'p3', projectTitle: 'E-Learning Platform', from: 'laila.said@guc.edu.eg', to: 'mona.lotfy@guc.edu.eg', status: 'pending' },
  { id: 'inv4', projectId: 'p6', projectTitle: 'AI-Powered Code Reviewer', from: 'mariam.khalil@guc.edu.eg', to: 'ahmed.hassan@guc.edu.eg', status: 'accepted' },
  { id: 'inv5', projectId: 'p8', projectTitle: 'Blockchain Voting System', from: 'mariam.khalil@guc.edu.eg', to: 'ahmed.hassan@guc.edu.eg', status: 'pending' },
  { id: 'inv6', projectId: 'p12', projectTitle: 'Autonomous Drone Navigation', from: 'saif.el-din@guc.edu.eg', to: 'karim.nabil@guc.edu.eg', status: 'pending' },
];

const initialMessages = [
  { id: 1, from: 'mariam.khalil@guc.edu.eg', to: 'ahmed.hassan@guc.edu.eg', content: 'Hello Dr. Ahmed, can we discuss the DB project?', timestamp: '2026-04-10T10:00:00' },
  { id: 2, from: 'ahmed.hassan@guc.edu.eg', to: 'mariam.khalil@guc.edu.eg', content: 'Sure, let\'s meet Thursday at 2pm.', timestamp: '2026-04-10T10:30:00' },
  { id: 3, from: 'omar.tarek@guc.edu.eg', to: 'ahmed.hassan@guc.edu.eg', content: 'Dr. Ahmed, can you review my latest thesis draft?', timestamp: '2026-04-11T14:00:00' },
  { id: 4, from: 'ahmed.hassan@guc.edu.eg', to: 'omar.tarek@guc.edu.eg', content: 'I will review it by tomorrow.', timestamp: '2026-04-11T14:15:00' },
  { id: 5, from: 'nour.hassan@guc.edu.eg', to: 'ahmed.hassan@guc.edu.eg', content: 'Thank you for accepting my project invitation!', timestamp: '2026-04-12T09:00:00' },
  { id: 6, from: 'ahmed.hassan@guc.edu.eg', to: 'nour.hassan@guc.edu.eg', content: 'You’re welcome. Keep up the good work.', timestamp: '2026-04-12T09:30:00' },
  { id: 7, from: 'laila.said@guc.edu.eg', to: 'mona.lotfy@guc.edu.eg', content: 'Dr. Mona, I need help with the frontend architecture.', timestamp: '2026-04-13T11:00:00' },
  { id: 8, from: 'mona.lotfy@guc.edu.eg', to: 'laila.said@guc.edu.eg', content: 'Sure, let’s discuss after class.', timestamp: '2026-04-13T11:20:00' },
  { id: 9, from: 'saif.el-din@guc.edu.eg', to: 'karim.nabil@guc.edu.eg', content: 'Dr. Karim, can you check my ROS simulation?', timestamp: '2026-04-14T12:00:00' },
  { id: 10, from: 'karim.nabil@guc.edu.eg', to: 'saif.el-din@guc.edu.eg', content: 'Send me the link, I’ll take a look.', timestamp: '2026-04-14T12:15:00' },
  { id: 11, from: 'sara.hassan@guc.edu.eg', to: 'ghada.hany@guc.edu.eg', content: 'Professor Ghada, I have a question about the stock predictor model.', timestamp: '2026-04-15T10:00:00' },
  { id: 12, from: 'ghada.hany@guc.edu.eg', to: 'sara.hassan@guc.edu.eg', content: 'Please send me your code.', timestamp: '2026-04-15T10:20:00' },
];

const initialNotifications = [
  { id: 1, text: 'Omar Tarek invited you to join "Smart Robot" project.', read: false, date: '2026-04-10', type: 'invitation' },
  { id: 2, text: 'Nour Hassan invited you to join "Fitness Tracker App" project.', read: false, date: '2026-04-12', type: 'invitation' },
  { id: 3, text: 'New message from Mariam Khalil.', read: true, date: '2026-04-10', type: 'message' },
  { id: 4, text: 'Mariam Khalil invited you to join "AI-Powered Code Reviewer" project.', read: false, date: '2026-04-01', type: 'invitation' },
  { id: 5, text: 'Mariam Khalil invited you to join "Blockchain Voting System" project.', read: false, date: '2026-04-15', type: 'invitation' },
  { id: 6, text: 'New comment from Ahmed Hassan on task "Design DB Schema".', read: false, date: '2026-04-15', type: 'comment' },
  { id: 7, text: 'Project "DB Engine" was flagged: Missing citations.', read: true, date: '2026-04-12', type: 'flag' },
  { id: 8, text: 'Omar Tarek submitted a new thesis draft for "Smart Robot".', read: false, date: '2026-04-14', type: 'submission' },
  { id: 9, text: 'Nour Hassan requested a project review for "Fitness Tracker App".', read: false, date: '2026-04-13', type: 'review' },
  { id: 10, text: 'You have been linked to the course "Data Visualization (CSEN606)".', read: false, date: '2026-04-11', type: 'system' },
  { id: 11, text: 'New message from Omar Tarek.', read: false, date: '2026-04-11', type: 'message' },
  { id: 12, text: 'Project "COVID-19 Dashboard" was flagged: Plagiarism detected.', read: true, date: '2026-01-06', type: 'flag' },
];

// ========== STAR RATING ==========
const StarRating = ({ rating, onRate }) => {
  const [hover, setHover] = useState(0);
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span
        key={i}
        style={{ color: '#f59e0b', cursor: onRate ? 'pointer' : 'default', fontSize: 20 }}
        onClick={() => onRate && onRate(i)}
        onMouseEnter={() => onRate && setHover(i)}
        onMouseLeave={() => onRate && setHover(0)}
      >
        {i <= (hover || Math.floor(rating)) ? '★' : '☆'}
      </span>
    );
  }
  return <>{stars}</>;
};

// ========== MAIN COMPONENT ==========
export default function InstructorDashboard({ currentUser, onLogout }) {

  // ---- Current instructor (injected by App.jsx) ----
  const matchedInstructor = initialInstructors.find(i => i.email === currentUser?.email);
  const [currentInstructor, setCurrentInstructor] = useState(matchedInstructor || {
    id: 'new_' + Date.now(),
    firstName: currentUser?.firstName || currentUser?.email?.split('@')[0] || 'Instructor',
    lastName: currentUser?.lastName || '',
    email: currentUser?.email || '',
    biography: '',
    researchInterests: '',
    educationBackground: '',
    profilePicture: '',
    linkedCourses: [],
  });

  // ---- Data State ----
  const [instructors, setInstructors] = useState(
    initialInstructors.some(i => i.email === currentUser?.email)
      ? initialInstructors
      : [...initialInstructors, {
          id: 'new_' + currentUser?.email,
          firstName: currentUser?.firstName || currentUser?.email?.split('@')[0] || 'Instructor',
          lastName: currentUser?.lastName || '',
          email: currentUser?.email || '',
          biography: '',
          researchInterests: '',
          educationBackground: '',
          profilePicture: '',
          linkedCourses: [],
        }]
  );

  // ---- Profile Edit State ----
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileEditData, setProfileEditData] = useState({ biography: '', researchInterests: '', educationBackground: '' });

  // ---- UI State ----
  const [activeTab, setActiveTab] = useState('profile');

  // ---- Course Linking State ----
  const [linkRequestCourseId, setLinkRequestCourseId] = useState('');

  // ---- Project Explore State ----
  const [searchProjectTerm, setSearchProjectTerm] = useState('');
  const [projectCourseFilter, setProjectCourseFilter] = useState('');
  const [projectInstructorFilter, setProjectInstructorFilter] = useState(''); // NEW: instructor filter
  const [projectDateFilter, setProjectDateFilter] = useState('');
  const [projectSortBy, setProjectSortBy] = useState('date');
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectCommentTexts, setProjectCommentTexts] = useState({});
  const [editingComment, setEditingComment] = useState(null);
  const [taskCommentTexts, setTaskCommentTexts] = useState({});
  const [flagModal, setFlagModal] = useState({ open: false, projectId: null, reason: '' });
  const [ratingProjectId, setRatingProjectId] = useState(null);

  // ---- Portfolio Explore State ----
  const [searchPortfolioTerm, setSearchPortfolioTerm] = useState('');
  const [portfolioMajorFilter, setPortfolioMajorFilter] = useState('');
  const [portfolioSkillFilter, setPortfolioSkillFilter] = useState('');
  const [portfolioSortBy, setPortfolioSortBy] = useState('count');
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);

  // ---- Instructor Search ----
  const [searchInstructorTerm, setSearchInstructorTerm] = useState('');
  const [selectedInstructor, setSelectedInstructor] = useState(null);

  // ---- Messaging State ----
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [newMessageText, setNewMessageText] = useState('');
  const [chatSearch, setChatSearch] = useState('');

  // ---- Invitations ----
  const [selectedInviteProject, setSelectedInviteProject] = useState(null);
  const [toast, setToast] = useState(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState(initialTasks);
  const [messages, setMessages] = useState(initialMessages);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [invitations, setInvitations] = useState(initialInvitations);

  // ========== HELPERS ==========
  const showToast = (text, type = 'info') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3000);
  };
  const addNotif = (text) => {
    if (!notificationsEnabled) return;
    setNotifications(prev => [{ id: Date.now(), text, read: false, date: new Date().toISOString().split('T')[0] }, ...prev]);
    showToast(text, 'notification');
  };

  const getCourseById = (id) => allCourses.find(c => c.id === id);

  // Build list of all instructors (for filter dropdown)
  const allInstructorsList = instructors.map(ins => `${ins.firstName} ${ins.lastName}`);

  // ========== PROFILE ==========
  const startEditProfile = () => {
    setProfileEditData({
      biography: currentInstructor.biography || '',
      researchInterests: currentInstructor.researchInterests || '',
      educationBackground: currentInstructor.educationBackground || ''
    });
    setEditingProfile(true);
  };

  const saveProfile = () => {
    const updated = { ...currentInstructor, ...profileEditData };
    setCurrentInstructor(updated);
    setInstructors(prev => prev.map(i => i.id === currentInstructor.id ? updated : i));
    setEditingProfile(false);
    addNotif('Profile updated');
  };

  const removeProfileField = (field) => {
    const updated = { ...currentInstructor, [field]: '' };
    setCurrentInstructor(updated);
    setInstructors(prev => prev.map(i => i.id === currentInstructor.id ? updated : i));
    addNotif(`${field} removed`);
  };

  const handleProfilePictureUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const updated = { ...currentInstructor, profilePicture: event.target.result };
        setCurrentInstructor(updated);
        setInstructors(prev => prev.map(i => i.id === currentInstructor.id ? updated : i));
        addNotif('Profile picture updated');
      };
      reader.readAsDataURL(file);
    }
  };

  // ========== COURSE LINKING ==========
  const handleLinkCourse = () => {
    if (!linkRequestCourseId) return showToast('Select a course', 'error');
    if (currentInstructor.linkedCourses.includes(linkRequestCourseId)) return showToast('Already linked to this course', 'error');
    const updated = { ...currentInstructor, linkedCourses: [...currentInstructor.linkedCourses, linkRequestCourseId] };
    setCurrentInstructor(updated);
    setInstructors(prev => prev.map(i => i.id === currentInstructor.id ? updated : i));
    addNotif(`Link request sent for ${getCourseById(linkRequestCourseId)?.name}`);
    setLinkRequestCourseId('');
  };

  const handleUnlinkCourse = (courseId) => {
    if (courseId === 'c5') return showToast('Cannot unlink from Bachelor Project', 'error');
    const updated = { ...currentInstructor, linkedCourses: currentInstructor.linkedCourses.filter(c => c !== courseId) };
    setCurrentInstructor(updated);
    setInstructors(prev => prev.map(i => i.id === currentInstructor.id ? updated : i));
    addNotif(`Unlinked from ${getCourseById(courseId)?.name}`);
  };

  // ========== PROJECTS ==========
  const filteredProjects = projects.filter(p => {
    if (p.visibility !== 'Public' && p.creator !== currentInstructor?.email) return false;
    if (searchProjectTerm && !p.title.toLowerCase().includes(searchProjectTerm.toLowerCase())) return false;
    if (projectCourseFilter && p.course !== projectCourseFilter) return false;
    if (projectDateFilter && p.creationDate !== projectDateFilter) return false;
    // NEW: filter by instructor
    if (projectInstructorFilter) {
      const targetInstructor = instructors.find(ins => `${ins.firstName} ${ins.lastName}` === projectInstructorFilter);
      if (targetInstructor) {
        // Get courses taught by this instructor
        const instructorCourses = targetInstructor.linkedCourses.map(cid => getCourseById(cid)?.name).filter(Boolean);
        if (!instructorCourses.includes(p.course)) return false;
      }
    }
    return true;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (projectSortBy === 'date') return new Date(b.creationDate) - new Date(a.creationDate);
    return b.rating - a.rating;
  });

  const recommendedProjects = [...projects]
    .filter(p => p.rating >= 4.5 && p.isActive)
    .sort((a, b) => b.rating - a.rating);

  // ---- Rating ----
  const rateProject = (projectId, rating) => {
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, rating } : p));
    addNotif(`You rated project ${rating} stars`);
    setRatingProjectId(null);
  };

  // ---- Flagging ----
  const flagProject = () => {
    if (!flagModal.reason.trim()) return showToast('Reason required', 'error');
    setProjects(prev => prev.map(p =>
      p.id === flagModal.projectId ? { ...p, isFlagged: true, flagReason: flagModal.reason, isActive: false } : p
    ));
    addNotif('Project flagged');
    setFlagModal({ open: false, projectId: null, reason: '' });
  };

  // ---- Instructor Comments on Projects ----
  const addProjectComment = (projectId) => {
    const text = projectCommentTexts[projectId] || '';
    if (!text.trim()) return showToast('Comment cannot be empty', 'error');
    const newComment = { id: 'com' + Date.now(), text, author: currentInstructor.email, date: new Date().toISOString().split('T')[0], type: 'project' };
    setProjects(prev => prev.map(p =>
      p.id === projectId ? { ...p, instructorComments: [...p.instructorComments, newComment] } : p
    ));
    if (selectedProject?.id === projectId) {
      setSelectedProject(prev => ({ ...prev, instructorComments: [...prev.instructorComments, newComment] }));
    }
    setProjectCommentTexts({ ...projectCommentTexts, [projectId]: '' });
    addNotif('Comment added to project');
  };

  const editProjectComment = (projectId, commentId, newText) => {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? {
        ...p,
        instructorComments: p.instructorComments.map(c => c.id === commentId ? { ...c, text: newText } : c)
      } : p
    ));
    if (selectedProject?.id === projectId) {
      setSelectedProject(prev => ({
        ...prev,
        instructorComments: prev.instructorComments.map(c => c.id === commentId ? { ...c, text: newText } : c)
      }));
    }
    setEditingComment(null);
    addNotif('Comment updated');
  };

  const removeProjectComment = (projectId, commentId) => {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? { ...p, instructorComments: p.instructorComments.filter(c => c.id !== commentId) } : p
    ));
    if (selectedProject?.id === projectId) {
      setSelectedProject(prev => ({
        ...prev,
        instructorComments: prev.instructorComments.filter(c => c.id !== commentId)
      }));
    }
    addNotif('Comment removed');
  };

  // ---- Task Comments ----
  const addTaskComment = (projectId, taskId) => {
    const key = `${projectId}_${taskId}`;
    const text = taskCommentTexts[key] || '';
    if (!text.trim()) return showToast('Comment cannot be empty', 'error');
    const newComment = { id: 'tc' + Date.now(), text, author: currentInstructor.email, date: new Date().toISOString().split('T')[0] };
    setTasks(prev => ({
      ...prev,
      [projectId]: prev[projectId].map(t =>
        t.id === taskId ? { ...t, comments: [...t.comments, newComment] } : t
      )
    }));
    setTaskCommentTexts({ ...taskCommentTexts, [key]: '' });
    addNotif('Task comment added');
  };

  const editTaskComment = (projectId, taskId, commentId, newText) => {
    setTasks(prev => ({
      ...prev,
      [projectId]: prev[projectId].map(t =>
        t.id === taskId ? { ...t, comments: t.comments.map(c => c.id === commentId ? { ...c, text: newText } : c) } : t
      )
    }));
    setEditingComment(null);
    addNotif('Task comment updated');
  };

  const removeTaskComment = (projectId, taskId, commentId) => {
    setTasks(prev => ({
      ...prev,
      [projectId]: prev[projectId].map(t =>
        t.id === taskId ? { ...t, comments: t.comments.filter(c => c.id !== commentId) } : t
      )
    }));
    addNotif('Task comment removed');
  };

  // ========== PORTFOLIOS ==========
  const filteredPortfolios = dummyStudents.filter(s => {
    if (searchPortfolioTerm && !s.firstName.toLowerCase().includes(searchPortfolioTerm.toLowerCase()) &&
      !s.lastName.toLowerCase().includes(searchPortfolioTerm.toLowerCase()) &&
      !s.email.toLowerCase().includes(searchPortfolioTerm.toLowerCase())) return false;
    if (portfolioMajorFilter && s.major !== portfolioMajorFilter) return false;
    if (portfolioSkillFilter && !s.skills.some(sk => sk.toLowerCase().includes(portfolioSkillFilter.toLowerCase()))) return false;
    return true;
  });

  const sortedPortfolios = [...filteredPortfolios].sort((a, b) => {
    if (portfolioSortBy === 'count') {
      const aCount = projects.filter(p => p.creator === a.email).length;
      const bCount = projects.filter(p => p.creator === b.email).length;
      return bCount - aCount;
    }
    return a.firstName.localeCompare(b.firstName);
  });

  // ========== INSTRUCTOR SEARCH ==========
  const filteredInstructors = instructors.filter(i =>
    i.firstName.toLowerCase().includes(searchInstructorTerm.toLowerCase()) ||
    i.lastName.toLowerCase().includes(searchInstructorTerm.toLowerCase()) ||
    i.linkedCourses.some(cid => getCourseById(cid)?.name.toLowerCase().includes(searchInstructorTerm.toLowerCase()))
  );

  // ========== INVITATIONS ==========
  const myPendingInvites = invitations.filter(inv => inv.to === currentInstructor?.email && inv.status === 'pending');

  const respondToInvite = (invId, accept) => {
    setInvitations(invitations.map(inv => inv.id === invId ? { ...inv, status: accept ? 'accepted' : 'rejected' } : inv));
    addNotif(accept ? 'Invitation accepted' : 'Invitation rejected');
  };

  // ========== MESSAGING ==========
  const getConversations = () => {
    const msgs = messages.filter(m => m.from === currentInstructor?.email || m.to === currentInstructor?.email);
    const others = new Set();
    msgs.forEach(m => {
      if (m.from === currentInstructor?.email) others.add(m.to);
      if (m.to === currentInstructor?.email) others.add(m.from);
    });
    return Array.from(others).map(email => ({ email, name: email.split('@')[0] }));
  };

  const getChatHistory = (otherEmail) => messages.filter(m =>
    (m.from === currentInstructor?.email && m.to === otherEmail) ||
    (m.from === otherEmail && m.to === currentInstructor?.email)
  ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  const sendMessage = (toEmail) => {
    if (!newMessageText.trim()) return;
    const newMsg = { id: Date.now(), from: currentInstructor.email, to: toEmail, content: newMessageText, timestamp: new Date().toISOString() };
    setMessages([...messages, newMsg]);
    setNewMessageText('');
    addNotif(`Message sent to ${toEmail}`);
  };

  // ========== NOTIFICATIONS ==========
  const toggleRead = (id) => setNotifications(notifications.map(n => n.id === id ? { ...n, read: !n.read } : n));
  const unreadCount = notificationsEnabled ? notifications.filter(n => !n.read).length : 0;

  const conversations = getConversations();
  const chatHistory = selectedChatUser ? getChatHistory(selectedChatUser.email) : [];

  // ========== RENDER ==========
  return (
    <div style={styles.app}>
      {toast && <div style={{ ...styles.toast, backgroundColor: toast.type === 'error' ? '#ef4444' : '#10b981' }}>{toast.text}</div>}

      {/* Flag Modal */}
      {flagModal.open && (
        <div style={styles.modalOverlay} onClick={() => setFlagModal({ open: false, projectId: null, reason: '' })}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: '#dc2626', marginBottom: 16 }}>⚠️ Flag Project</h3>
            <p>Please provide a reason for flagging this project:</p>
            <textarea
              rows="4" style={styles.input}
              placeholder="e.g., Plagiarism detected, inappropriate content..."
              value={flagModal.reason}
              onChange={e => setFlagModal({ ...flagModal, reason: e.target.value })}
            />
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ ...styles.btnPrimary, backgroundColor: '#dc2626' }} onClick={flagProject}>Flag Project</button>
              <button style={styles.btnSecondary} onClick={() => setFlagModal({ open: false, projectId: null, reason: '' })}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div style={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
          <div style={{ ...styles.modalContent, maxWidth: 700, width: '95%', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <h2 style={{ color: '#1e293b' }}>{selectedProject.title}</h2>
              <button style={styles.btnSecondary} onClick={() => setSelectedProject(null)}>✕ Close</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              <div><strong>Course:</strong> {selectedProject.course}</div>
              <div><strong>Creator:</strong> {selectedProject.creator}</div>
              <div><strong>Date:</strong> {selectedProject.creationDate}</div>
              <div><strong>Visibility:</strong> {selectedProject.visibility}</div>
              <div><strong>Languages:</strong> {selectedProject.languages.join(', ')}</div>
              <div><strong>Status:</strong> {selectedProject.isActive ? '✅ Active' : '❌ Inactive'}</div>
            </div>
            <p><strong>Description:</strong> {selectedProject.description}</p>
            {selectedProject.githubLink && <p><strong>GitHub:</strong> <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer">{selectedProject.githubLink}</a></p>}

            {/* Rating */}
            <div style={{ ...styles.card, margin: '16px 0' }}>
              <strong>Rating: </strong><StarRating rating={selectedProject.rating} />
              <span style={{ marginLeft: 8, color: '#64748b' }}>({selectedProject.rating}/5)</span>
              {ratingProjectId === selectedProject.id ? (
                <div style={{ marginTop: 8 }}>
                  <p style={{ fontSize: 13, marginBottom: 6 }}>Select your rating:</p>
                  <StarRating rating={selectedProject.rating} onRate={(val) => rateProject(selectedProject.id, val)} />
                </div>
              ) : (
                <button style={{ ...styles.btnSmallBlue, marginLeft: 12 }} onClick={() => setRatingProjectId(selectedProject.id)}>Rate Project</button>
              )}
            </div>

            {/* Flagging */}
            {!selectedProject.isFlagged && (
              <button
                style={{ ...styles.btnSmallDanger, marginBottom: 16 }}
                onClick={() => { setFlagModal({ open: true, projectId: selectedProject.id, reason: '' }); setSelectedProject(null); }}
              >⚑ Flag Project</button>
            )}
            {selectedProject.isFlagged && (
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: 12, marginBottom: 16 }}>
                <strong style={{ color: '#dc2626' }}>⚠️ Flagged:</strong> {selectedProject.flagReason}
              </div>
            )}

            {/* Appeals */}
            {selectedProject.appeals && selectedProject.appeals.length > 0 && (
              <div style={{ ...styles.card, background: '#fefce8', marginBottom: 16 }}>
                <strong>Student Appeals:</strong>
                {selectedProject.appeals.map(ap => (
                  <div key={ap.id} style={{ marginTop: 8, padding: 8, background: 'white', borderRadius: 6 }}>
                    <p style={{ margin: 0 }}>{ap.message}</p>
                    <small style={{ color: '#64748b' }}>{ap.date}</small>
                  </div>
                ))}
              </div>
            )}

            {/* Thesis Drafts (Bachelor Projects) */}
            {selectedProject.course === 'Bachelor Project' && selectedProject.thesisDrafts?.length > 0 && (
              <div style={styles.card}>
                <strong>Thesis Drafts:</strong>
                {selectedProject.thesisDrafts.map(d => (
                  <div key={d.id} style={{ padding: 8, background: '#f8fafc', borderRadius: 6, marginTop: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>{d.title} {d.isFinal && '⭐ FINAL'}</strong>
                      <small>{d.uploadDate}</small>
                    </div>
                    <p style={{ fontSize: 13, color: '#475569', marginTop: 4 }}>{d.content}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Tasks */}
            <div style={styles.card}>
              <strong>Tasks:</strong>
              {(tasks[selectedProject.id] || []).map(t => (
                <div key={t.id} style={{ background: '#f8fafc', padding: 12, marginTop: 8, borderRadius: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <strong>{t.title}</strong>
                    <span style={{ ...styles.statusBadge, backgroundColor: t.status === 'completed' ? '#dcfce7' : t.status === 'in-progress' ? '#fef9c3' : '#f1f5f9', color: t.status === 'completed' ? '#166534' : t.status === 'in-progress' ? '#854d0e' : '#475569' }}>
                      {t.status}
                    </span>
                  </div>
                  <small style={{ color: '#64748b' }}>Assigned: {t.assignedTo || 'Unassigned'} | Deadline: {t.deadline}</small>

                  {/* Task Comments */}
                  <div style={{ marginTop: 8 }}>
                    <strong style={{ fontSize: 13 }}>Task Comments:</strong>
                    {t.comments.map(c => (
                      <div key={c.id} style={{ background: 'white', padding: 8, borderRadius: 6, marginTop: 4, fontSize: 13 }}>
                        {editingComment?.type === 'task' && editingComment?.id === c.id ? (
                          <div style={{ display: 'flex', gap: 6 }}>
                            <input style={{ flex: 1, ...styles.input, marginBottom: 0, padding: 6 }} value={editingComment.text} onChange={e => setEditingComment({ ...editingComment, text: e.target.value })} />
                            <button style={styles.btnSmallBlue} onClick={() => editTaskComment(selectedProject.id, t.id, c.id, editingComment.text)}>Save</button>
                            <button style={styles.btnSmallGrey} onClick={() => setEditingComment(null)}>Cancel</button>
                          </div>
                        ) : (
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span><strong>{c.author === currentInstructor.email ? 'You' : c.author}:</strong> {c.text}</span>
                            {c.author === currentInstructor.email && (
                              <div>
                                <button style={styles.btnSmallBlue} onClick={() => setEditingComment({ type: 'task', id: c.id, text: c.text })}>Edit</button>
                                <button style={styles.btnSmallDanger} onClick={() => removeTaskComment(selectedProject.id, t.id, c.id)}>Remove</button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                    <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                      <input
                        style={{ flex: 1, ...styles.input, marginBottom: 0, padding: 8, fontSize: 13 }}
                        placeholder="Add task comment..."
                        value={taskCommentTexts[`${selectedProject.id}_${t.id}`] || ''}
                        onChange={e => setTaskCommentTexts({ ...taskCommentTexts, [`${selectedProject.id}_${t.id}`]: e.target.value })}
                      />
                      <button style={styles.btnSmallBlue} onClick={() => addTaskComment(selectedProject.id, t.id)}>Add</button>
                    </div>
                  </div>
                </div>
              ))}
              {(tasks[selectedProject.id] || []).length === 0 && <p style={{ color: '#64748b', marginTop: 8 }}>No tasks yet.</p>}
            </div>

            {/* Project Comments */}
            <div style={styles.card}>
              <strong>Project Comments & Feedback:</strong>
              {selectedProject.instructorComments.map(c => (
                <div key={c.id} style={{ background: '#f8fafc', padding: 10, marginTop: 8, borderRadius: 8 }}>
                  {editingComment?.type === 'project' && editingComment?.id === c.id ? (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <input style={{ flex: 1, ...styles.input, marginBottom: 0 }} value={editingComment.text} onChange={e => setEditingComment({ ...editingComment, text: e.target.value })} />
                      <button style={styles.btnSmallBlue} onClick={() => editProjectComment(selectedProject.id, c.id, editingComment.text)}>Save</button>
                      <button style={styles.btnSmallGrey} onClick={() => setEditingComment(null)}>Cancel</button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <p style={{ margin: 0 }}>{c.text}</p>
                        <small style={{ color: '#64748b' }}>by {c.author === currentInstructor.email ? 'You' : c.author} on {c.date}</small>
                      </div>
                      {c.author === currentInstructor.email && (
                        <div>
                          <button style={styles.btnSmallBlue} onClick={() => setEditingComment({ type: 'project', id: c.id, text: c.text })}>Edit</button>
                          <button style={styles.btnSmallDanger} onClick={() => removeProjectComment(selectedProject.id, c.id)}>Remove</button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <input
                  style={{ flex: 1, ...styles.input, marginBottom: 0 }}
                  placeholder="Add a comment or feedback..."
                  value={projectCommentTexts[selectedProject.id] || ''}
                  onChange={e => setProjectCommentTexts({ ...projectCommentTexts, [selectedProject.id]: e.target.value })}
                />
                <button style={styles.btnGreen} onClick={() => addProjectComment(selectedProject.id)}>Add Comment</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Detail Modal */}
      {selectedPortfolio && (
        <div style={styles.modalOverlay} onClick={() => setSelectedPortfolio(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: '#1e293b' }}>{selectedPortfolio.firstName} {selectedPortfolio.lastName}</h3>
            <p><strong>Email:</strong> {selectedPortfolio.email}</p>
            <p><strong>Major:</strong> {selectedPortfolio.major}</p>
            <p><strong>Skills:</strong> {selectedPortfolio.skills.join(', ')}</p>
            <p><strong>Projects:</strong> {projects.filter(p => p.creator === selectedPortfolio.email).length}</p>
            <div style={{ marginTop: 12 }}>
              <strong>Projects List:</strong>
              {projects.filter(p => p.creator === selectedPortfolio.email && p.visibility === 'Public').map(p => (
                <div key={p.id} style={{ padding: '6px 0', borderBottom: '1px solid #f1f5f9' }}>
                  📁 {p.title} <span style={{ color: '#64748b', fontSize: 12 }}>({p.course})</span>
                </div>
              ))}
            </div>
            <button style={{ ...styles.btnPrimary, marginTop: 16 }} onClick={() => setSelectedPortfolio(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Instructor Detail Modal */}
      {selectedInstructor && (
        <div style={styles.modalOverlay} onClick={() => setSelectedInstructor(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: '#1e293b' }}>Dr. {selectedInstructor.firstName} {selectedInstructor.lastName}</h3>
            <p><strong>Email:</strong> {selectedInstructor.email}</p>
            <p><strong>Biography:</strong> {selectedInstructor.biography || 'Not provided'}</p>
            <p><strong>Research Interests:</strong> {selectedInstructor.researchInterests || 'Not provided'}</p>
            <p><strong>Education:</strong> {selectedInstructor.educationBackground || 'Not provided'}</p>
            <p><strong>Linked Courses:</strong></p>
            <ul style={{ marginLeft: 20 }}>
              {selectedInstructor.linkedCourses.map(cid => {
                const c = getCourseById(cid);
                return c ? <li key={cid}>{c.name} ({c.code})</li> : null;
              })}
            </ul>
            <button style={{ ...styles.btnPrimary, marginTop: 16 }} onClick={() => setSelectedInstructor(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div style={styles.sidebarIcon}>🎓</div>
          <h3 style={styles.sidebarTitle}>Instructor Portal</h3>
          <p style={styles.sidebarName}>{currentInstructor?.firstName} {currentInstructor?.lastName}</p>
        </div>
        {[
          { key: 'profile', label: '👤 Profile' },
          { key: 'courses', label: '📚 My Courses' },
          { key: 'invitations', label: '📩 Invitations' },
          { key: 'explore_projects', label: '🔭 Explore Projects' },
          { key: 'recommended', label: '⭐ Recommended' },
          { key: 'explore_portfolios', label: '👥 Portfolios' },
          { key: 'instructors', label: '🎓 Instructors' },
          { key: 'messages', label: '💬 Messages' },
          { key: 'notifications', label: `🔔 Notifications${unreadCount > 0 ? ` (${unreadCount})` : ''}` },
        ].map(tab => (
          <button
            key={tab.key}
            style={activeTab === tab.key ? styles.sidebarActive : styles.sidebarBtn}
            onClick={() => { setActiveTab(tab.key); setSelectedChatUser(null); }}
          >
            {tab.label}
          </button>
        ))}
        <button style={{ ...styles.sidebarBtn, marginTop: 'auto', color: '#fca5a5' }} onClick={onLogout}>
          🚪 Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.content}>

        {/* ===== PROFILE ===== */}
        {activeTab === 'profile' && (
          <div>
            <h1 style={styles.pageTitle}>My Profile</h1>

            {/* Profile Picture */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Profile Picture</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={styles.avatarContainer}>
                  {currentInstructor.profilePicture
                    ? <img src={currentInstructor.profilePicture} style={styles.avatar} alt="profile" />
                    : <div style={styles.avatarPlaceholder}>{currentInstructor.firstName[0]}{currentInstructor.lastName[0]}</div>
                  }
                </div>
                <label style={styles.fileInputLabel}>
                  <input type="file" accept="image/*" onChange={handleProfilePictureUpload} style={{ display: 'none' }} />
                  <span style={styles.fileInputSpan}>Upload Picture</span>
                </label>
              </div>
            </div>

            {/* Basic Info */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Profile Information</h3>
              {!editingProfile ? (
                <>
                  <div style={styles.infoRow}>
                    <span><strong>Name:</strong> {currentInstructor.firstName} {currentInstructor.lastName}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Email:</strong> {currentInstructor.email}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Biography:</strong> {currentInstructor.biography || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>
                    {currentInstructor.biography && (
                      <button style={styles.btnSmallDanger} onClick={() => removeProfileField('biography')}>Remove</button>
                    )}
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Research Interests:</strong> {currentInstructor.researchInterests || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>
                    {currentInstructor.researchInterests && (
                      <button style={styles.btnSmallDanger} onClick={() => removeProfileField('researchInterests')}>Remove</button>
                    )}
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Education Background:</strong> {currentInstructor.educationBackground || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>
                    {currentInstructor.educationBackground && (
                      <button style={styles.btnSmallDanger} onClick={() => removeProfileField('educationBackground')}>Remove</button>
                    )}
                  </div>
                  <button style={styles.btnGreen} onClick={startEditProfile}>Edit Profile</button>
                </>
              ) : (
                <div>
                  <label style={styles.label}>Biography</label>
                  <textarea rows="3" style={styles.input} placeholder="Short biography..." value={profileEditData.biography} onChange={e => setProfileEditData({ ...profileEditData, biography: e.target.value })} />
                  <label style={styles.label}>Research Interests</label>
                  <input style={styles.input} placeholder="e.g., AI, Machine Learning..." value={profileEditData.researchInterests} onChange={e => setProfileEditData({ ...profileEditData, researchInterests: e.target.value })} />
                  <label style={styles.label}>Education Background</label>
                  <textarea rows="2" style={styles.input} placeholder="e.g., PhD CS, MIT..." value={profileEditData.educationBackground} onChange={e => setProfileEditData({ ...profileEditData, educationBackground: e.target.value })} />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={styles.btnGreen} onClick={saveProfile}>Save Changes</button>
                    <button style={styles.btnSecondary} onClick={() => setEditingProfile(false)}>Cancel</button>
                  </div>
                </div>
              )}
            </div>

            {/* Settings */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Settings</h3>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" checked={notificationsEnabled} onChange={() => setNotificationsEnabled(!notificationsEnabled)} />
                Enable notifications
              </label>
            </div>
          </div>
        )}

        {/* ===== COURSES ===== */}
        {activeTab === 'courses' && (
          <div>
            <h1 style={styles.pageTitle}>My Courses</h1>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Linked Courses</h3>
              {currentInstructor.linkedCourses.length === 0
                ? <p style={{ color: '#64748b' }}>No linked courses.</p>
                : currentInstructor.linkedCourses.map(cid => {
                  const course = getCourseById(cid);
                  return course ? (
                    <div key={cid} style={styles.courseRow}>
                      <div>
                        <strong>{course.name}</strong>
                        <span style={styles.courseCode}>{course.code}</span>
                        {cid === 'c5' && <span style={styles.badgePill}>Permanent</span>}
                      </div>
                      {cid !== 'c5' && (
                        <button style={styles.btnSmallDanger} onClick={() => handleUnlinkCourse(cid)}>Unlink</button>
                      )}
                    </div>
                  ) : null;
                })
              }
            </div>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Link to a New Course</h3>
              <div style={{ display: 'flex', gap: 8 }}>
                <select style={{ ...styles.input, marginBottom: 0 }} value={linkRequestCourseId} onChange={e => setLinkRequestCourseId(e.target.value)}>
                  <option value="">Select a course...</option>
                  {allCourses.filter(c => !currentInstructor.linkedCourses.includes(c.id)).map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
                  ))}
                </select>
                <button style={styles.btnGreen} onClick={handleLinkCourse}>Send Link Request</button>
              </div>
            </div>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>All Available Courses</h3>
              <table style={styles.table}>
                <thead>
                  <tr><th style={styles.th}>Course Name</th><th style={styles.th}>Course Code</th><th style={styles.th}>Status</th></tr>
                </thead>
                <tbody>
                  {allCourses.map(c => (
                    <tr key={c.id} style={styles.tr}>
                      <td style={styles.td}>{c.name}</td>
                      <td style={styles.td}>{c.code}</td>
                      <td style={styles.td}>
                        {currentInstructor.linkedCourses.includes(c.id)
                          ? <span style={{ color: '#10b981', fontWeight: 600 }}>✓ Linked</span>
                          : <span style={{ color: '#94a3b8' }}>Not linked</span>
                        }
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===== INVITATIONS ===== */}
        {activeTab === 'invitations' && (
          <div>
            <h1 style={styles.pageTitle}>Project Invitations</h1>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Pending Invitations</h3>
              {myPendingInvites.length === 0
                ? <p style={{ color: '#64748b' }}>No pending invitations.</p>
                : myPendingInvites.map(inv => (
                  <div key={inv.id} style={styles.inviteRow}>
                    <div>
                      <strong>{inv.projectTitle}</strong>
                      <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: 13 }}>From: {inv.from}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button style={styles.btnGreen} onClick={() => respondToInvite(inv.id, true)}>Accept</button>
                      <button style={styles.btnSmallDanger} onClick={() => respondToInvite(inv.id, false)}>Reject</button>
                    </div>
                  </div>
                ))
              }
            </div>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>All Invitations History</h3>
              {invitations.filter(inv => inv.to === currentInstructor.email).length === 0
                ? <p style={{ color: '#64748b' }}>No invitations received.</p>
                : invitations.filter(inv => inv.to === currentInstructor.email).map(inv => (
                  <div key={inv.id} style={{ ...styles.inviteRow, opacity: inv.status !== 'pending' ? 0.7 : 1 }}>
                    <div>
                      <strong>{inv.projectTitle}</strong>
                      <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: 13 }}>From: {inv.from}</p>
                    </div>
                    <span style={{
                      ...styles.badgePill,
                      backgroundColor: inv.status === 'accepted' ? '#dcfce7' : inv.status === 'rejected' ? '#fee2e2' : '#fef9c3',
                      color: inv.status === 'accepted' ? '#166534' : inv.status === 'rejected' ? '#991b1b' : '#854d0e'
                    }}>
                      {inv.status}
                    </span>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        {/* ===== EXPLORE PROJECTS (with instructor filter) ===== */}
        {activeTab === 'explore_projects' && (
          <div>
            <h1 style={styles.pageTitle}>Explore Projects</h1>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Search & Filter</h3>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input style={{ ...styles.input, flex: 2, marginBottom: 0 }} placeholder="Search by title..." value={searchProjectTerm} onChange={e => setSearchProjectTerm(e.target.value)} />
                <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectCourseFilter} onChange={e => setProjectCourseFilter(e.target.value)}>
                  <option value="">All Courses</option>
                  {allCourses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
                {/* NEW: Instructor filter dropdown */}
                <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectInstructorFilter} onChange={e => setProjectInstructorFilter(e.target.value)}>
                  <option value="">All Instructors</option>
                  {allInstructorsList.map(ins => <option key={ins} value={ins}>{ins}</option>)}
                </select>
                <input type="date" style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectDateFilter} onChange={e => setProjectDateFilter(e.target.value)} />
                <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectSortBy} onChange={e => setProjectSortBy(e.target.value)}>
                  <option value="date">Sort by Date (newest)</option>
                  <option value="rating">Sort by Rating (highest)</option>
                </select>
              </div>
            </div>

            {/* Project Titles List */}
            <div style={{ ...styles.card, backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <h4 style={{ margin: '0 0 12px', color: '#166534' }}>📌 Project Titles ({sortedProjects.length} results)</h4>
              {sortedProjects.length === 0
                ? <p style={{ color: '#64748b' }}>No projects match your criteria.</p>
                : <ul style={{ marginLeft: 20, marginBottom: 0 }}>
                  {sortedProjects.map(p => <li key={p.id}><strong>{p.title}</strong> — {p.course}</li>)}
                </ul>
              }
            </div>

            {/* Project Cards */}
            <h3 style={{ color: '#1e293b', marginBottom: 16 }}>Project Details</h3>
            {sortedProjects.map(p => (
              <div key={p.id} style={{ ...styles.card, borderLeft: p.isFlagged ? '5px solid #f97316' : '5px solid #8b5cf6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ margin: '0 0 4px', color: '#1e293b' }}>{p.title}</h3>
                    <p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>{p.course} | {p.creationDate} | By {p.creator}</p>
                    <p style={{ margin: 0, fontSize: 13 }}>{p.description}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
                    <div><StarRating rating={p.rating} /> <span style={{ fontSize: 12, color: '#64748b' }}>({p.rating})</span></div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedProject(p)}>View Details</button>
                      {!p.isFlagged && (
                        <button style={styles.btnSmallDanger} onClick={() => setFlagModal({ open: true, projectId: p.id, reason: '' })}>
                          ⚑ Flag
                        </button>
                      )}
                    </div>
                    {p.isFlagged && <span style={{ ...styles.badgePill, backgroundColor: '#fee2e2', color: '#991b1b' }}>⚠️ Flagged</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== RECOMMENDED ===== */}
        {activeTab === 'recommended' && (
          <div>
            <h1 style={styles.pageTitle}>Recommended Projects</h1>
            <div style={styles.card}>
              <p style={{ color: '#64748b', marginBottom: 16 }}>⭐ Projects rated 4.5 and above</p>
              {recommendedProjects.length === 0
                ? <p>No recommended projects at the moment.</p>
                : recommendedProjects.map(p => (
                  <div key={p.id} style={{ borderBottom: '1px solid #e2e8f0', padding: '12px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{p.title}</strong>
                      <div style={{ fontSize: 12, color: '#64748b' }}>{p.course} | {p.creationDate}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <StarRating rating={p.rating} />
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedProject(p)}>Details</button>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        {/* ===== EXPLORE PORTFOLIOS ===== */}
        {activeTab === 'explore_portfolios' && (
          <div>
            <h1 style={styles.pageTitle}>Student Portfolios</h1>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Search & Filter</h3>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input style={{ ...styles.input, flex: 2, marginBottom: 0 }} placeholder="Search by name or email..." value={searchPortfolioTerm} onChange={e => setSearchPortfolioTerm(e.target.value)} />
                <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={portfolioMajorFilter} onChange={e => setPortfolioMajorFilter(e.target.value)}>
                  <option value="">All Majors</option>
                  <option>CS</option><option>Mechatronics</option><option>Data Science</option>
                </select>
                <input style={{ ...styles.input, flex: 1, marginBottom: 0 }} placeholder="Filter by skill..." value={portfolioSkillFilter} onChange={e => setPortfolioSkillFilter(e.target.value)} />
                <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={portfolioSortBy} onChange={e => setPortfolioSortBy(e.target.value)}>
                  <option value="count">Sort by Project Count</option>
                  <option value="name">Sort by Name (A-Z)</option>
                </select>
              </div>
            </div>

            {/* Portfolio titles list */}
            <div style={{ ...styles.card, backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <h4 style={{ margin: '0 0 12px', color: '#166534' }}>📌 Portfolios ({sortedPortfolios.length} results)</h4>
              {sortedPortfolios.length === 0
                ? <p style={{ color: '#64748b' }}>No portfolios match your criteria.</p>
                : <ul style={{ marginLeft: 20, marginBottom: 0 }}>
                  {sortedPortfolios.map(s => (
                    <li key={s.id}><strong>{s.firstName} {s.lastName}</strong> ({s.major}) — {projects.filter(p => p.creator === s.email).length} projects</li>
                  ))}
                </ul>
              }
            </div>

            {/* Portfolio Cards */}
            <h3 style={{ color: '#1e293b', marginBottom: 16 }}>Portfolio Details</h3>
            {sortedPortfolios.map(s => (
              <div key={s.id} style={{ ...styles.card, borderLeft: '5px solid #8b5cf6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ margin: '0 0 4px', color: '#1e293b' }}>{s.firstName} {s.lastName}</h3>
                    <p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>Major: {s.major} | {s.email}</p>
                    <p style={{ margin: 0, fontSize: 13 }}>Skills: {s.skills.join(', ')}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 18, fontWeight: 'bold', color: '#8b5cf6' }}>
                      {projects.filter(p => p.creator === s.email).length} <span style={{ fontSize: 12, color: '#64748b', fontWeight: 'normal' }}>projects</span>
                    </div>
                    <button style={{ ...styles.btnSmallBlue, marginTop: 8 }} onClick={() => setSelectedPortfolio(s)}>View Portfolio</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== INSTRUCTORS ===== */}
        {activeTab === 'instructors' && (
          <div>
            <h1 style={styles.pageTitle}>Course Instructors</h1>
            <div style={styles.card}>
              <input style={styles.input} placeholder="Search by name or course..." value={searchInstructorTerm} onChange={e => setSearchInstructorTerm(e.target.value)} />
              {filteredInstructors.map(ins => (
                <div key={ins.id} style={{ ...styles.inviteRow, borderLeft: ins.id === currentInstructor?.id ? '4px solid #8b5cf6' : '4px solid transparent', paddingLeft: 12 }}>
                  <div>
                    <strong>{ins.firstName} {ins.lastName}</strong>
                    {ins.id === currentInstructor?.id && <span style={{ ...styles.badgePill, marginLeft: 8, backgroundColor: '#ede9fe', color: '#6d28d9' }}>You</span>}
                    <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: 13 }}>
                      {ins.linkedCourses.map(cid => getCourseById(cid)?.name).filter(Boolean).join(', ')}
                    </p>
                  </div>
                  <button style={styles.btnSmallBlue} onClick={() => setSelectedInstructor(ins)}>View Profile</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== MESSAGES ===== */}
        {activeTab === 'messages' && (
          <div style={styles.messagesContainer}>
            <div style={styles.conversationsList}>
              <h3 style={{ margin: '0 0 8px', fontSize: 16, color: '#1e293b' }}>Conversations</h3>
              <input
                style={{ width: '100%', padding: '7px 10px', marginBottom: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13, boxSizing: 'border-box', outline: 'none' }}
                placeholder="🔍 Search by name..."
                value={chatSearch}
                onChange={e => setChatSearch(e.target.value)}
              />
              {conversations.length === 0 && !chatSearch && <p style={{ color: '#64748b', fontSize: 13 }}>No conversations yet.</p>}
              {conversations
                .filter(conv => conv.name.toLowerCase().includes(chatSearch.toLowerCase()))
                .map(conv => (
                  <div
                    key={conv.email}
                    style={{ ...styles.conversationItem, backgroundColor: selectedChatUser?.email === conv.email ? '#ede9fe' : 'transparent' }}
                    onClick={() => setSelectedChatUser(conv)}
                  >
                    <div style={styles.convAvatar}>{conv.name[0].toUpperCase()}</div>
                    <span style={{ fontWeight: 500 }}>{conv.name}</span>
                  </div>
                ))
              }
              {/* Start a new chat with any student or other instructor */}
              {chatSearch.trim() !== '' && (() => {
                const allPeople = [
                  ...dummyStudents,
                  ...initialInstructors.filter(i => i.email !== currentInstructor?.email),
                ];
                const newContacts = allPeople.filter(p =>
                  `${p.firstName} ${p.lastName}`.toLowerCase().includes(chatSearch.toLowerCase()) &&
                  !conversations.some(c => c.email === p.email)
                );
                return newContacts.length > 0 ? (
                  <>
                    <p style={{ fontSize: 11, color: '#94a3b8', margin: '8px 0 4px' }}>Start new chat:</p>
                    {newContacts.map(p => (
                      <div
                        key={p.email}
                        style={{ ...styles.conversationItem, backgroundColor: selectedChatUser?.email === p.email ? '#ede9fe' : '#f8fafc' }}
                        onClick={() => setSelectedChatUser({ email: p.email, name: `${p.firstName} ${p.lastName}` })}
                      >
                        <div style={{ ...styles.convAvatar, backgroundColor: '#8b5cf6' }}>{p.firstName[0]?.toUpperCase()}</div>
                        <span style={{ fontWeight: 500, fontSize: 14 }}>{p.firstName} {p.lastName}</span>
                      </div>
                    ))}
                  </>
                ) : null;
              })()}
            </div>
            <div style={styles.chatArea}>
              {selectedChatUser ? (
                <>
                  <div style={styles.chatHeader}>
                    <h3 style={{ margin: 0 }}>💬 {selectedChatUser.name}</h3>
                  </div>
                  <div style={styles.chatHistory}>
                    {chatHistory.map(msg => (
                      <div key={msg.id} style={{
                        ...styles.messageBubble,
                        alignSelf: msg.from === currentInstructor.email ? 'flex-end' : 'flex-start',
                        backgroundColor: msg.from === currentInstructor.email ? '#8b5cf6' : '#334155'
                      }}>
                        <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 2 }}>
                          {msg.from === currentInstructor.email ? 'You' : selectedChatUser.name}
                        </div>
                        <div>{msg.content}</div>
                        <div style={{ fontSize: 10, marginTop: 4, color: '#c4b5fd' }}>
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={styles.messageInputArea}>
                    <input
                      style={{ flex: 1, ...styles.input, marginBottom: 0 }}
                      placeholder="Type a message..."
                      value={newMessageText}
                      onChange={e => setNewMessageText(e.target.value)}
                      onKeyPress={e => e.key === 'Enter' && sendMessage(selectedChatUser.email)}
                    />
                    <button style={styles.btnGreen} onClick={() => sendMessage(selectedChatUser.email)}>Send</button>
                  </div>
                </>
              ) : (
                <div style={{ textAlign: 'center', marginTop: 80, color: '#94a3b8' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>💬</div>
                  <p>Select a conversation to start messaging</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===== NOTIFICATIONS ===== */}
        {activeTab === 'notifications' && (
          <div>
            <h1 style={styles.pageTitle}>Notifications</h1>
            {notifications.length === 0 && <p style={{ color: '#64748b' }}>No notifications.</p>}
            {notifications.map(n => (
              <div key={n.id} style={{ ...styles.card, borderLeft: n.read ? '4px solid #cbd5e1' : '4px solid #8b5cf6', backgroundColor: n.read ? 'white' : '#faf5ff' }}>
                <p style={{ fontWeight: n.read ? 'normal' : '600', marginBottom: 6 }}>{n.text}</p>
                <p style={{ fontSize: 12, color: '#64748b', marginBottom: 10 }}>{n.date}</p>
                <button style={styles.btnSmallBlue} onClick={() => toggleRead(n.id)}>
                  {n.read ? 'Mark Unread' : 'Mark Read'}
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

// ========== STYLES ==========
const styles = {
  center: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f1f5f9' },
  cardSmall: { width: 420, padding: 36, backgroundColor: 'white', borderRadius: 16, boxShadow: '0 10px 40px -5px rgba(0,0,0,0.12)' },
  authHeader: { textAlign: 'center', marginBottom: 24 },
  authIcon: { fontSize: 40, marginBottom: 8 },
  authTitle: { margin: '0 0 4px', color: '#1e293b', fontSize: 24, fontWeight: 700 },
  authSub: { margin: 0, color: '#64748b', fontSize: 14 },
  app: { display: 'flex', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' },
  sidebar: { width: 260, backgroundColor: '#1e1b4b', padding: '0', display: 'flex', flexDirection: 'column', flexShrink: 0 },
  sidebarHeader: { padding: '28px 20px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' },
  sidebarIcon: { fontSize: 36, marginBottom: 8 },
  sidebarTitle: { margin: '0 0 4px', color: 'white', fontSize: 16, fontWeight: 700 },
  sidebarName: { margin: 0, color: '#a5b4fc', fontSize: 13 },
  sidebarBtn: { backgroundColor: 'transparent', color: '#c7d2fe', border: 'none', padding: '12px 20px', textAlign: 'left', fontSize: 14, cursor: 'pointer', fontWeight: 500, transition: 'all 0.15s' },
  sidebarActive: { backgroundColor: '#8b5cf6', color: 'white', border: 'none', padding: '12px 20px', textAlign: 'left', fontSize: 14, cursor: 'pointer', fontWeight: 600 },
  content: { flex: 1, padding: 32, backgroundColor: '#f8fafc', overflowY: 'auto' },
  pageTitle: { fontSize: 28, fontWeight: 700, color: '#1e293b', marginBottom: 24, borderLeft: '5px solid #8b5cf6', paddingLeft: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 700, color: '#1e293b', marginBottom: 16, marginTop: 0 },
  card: { backgroundColor: 'white', padding: 24, borderRadius: 16, marginBottom: 24, border: '1px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  input: { width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#1e293b', fontSize: 14, boxSizing: 'border-box' },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#475569', marginBottom: 4 },
  btnPrimary: { backgroundColor: '#8b5cf6', color: 'white', padding: '10px 20px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 600, width: '100%', fontSize: 15 },
  btnGreen: { backgroundColor: '#10b981', color: 'white', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 500 },
  btnSecondary: { backgroundColor: '#e2e8f0', color: '#1e293b', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 500 },
  btnSmallBlue: { backgroundColor: '#8b5cf6', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6, fontWeight: 500 },
  btnSmallGreen: { backgroundColor: '#10b981', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6 },
  btnSmallDanger: { backgroundColor: '#ef4444', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6 },
  btnSmallGrey: { backgroundColor: '#e2e8f0', color: '#475569', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6 },
  link: { color: '#8b5cf6', cursor: 'pointer', textDecoration: 'underline', marginTop: 12, textAlign: 'center', fontSize: 14 },
  toast: { position: 'fixed', bottom: 24, right: 24, padding: '12px 24px', borderRadius: 10, color: 'white', zIndex: 2000, boxShadow: '0 4px 20px rgba(0,0,0,0.2)', fontWeight: 500 },
  infoRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: 12, paddingBottom: 12, borderBottom: '1px solid #f1f5f9' },
  courseRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f5f9' },
  courseCode: { display: 'inline-block', marginLeft: 8, padding: '2px 8px', backgroundColor: '#ede9fe', color: '#6d28d9', borderRadius: 4, fontSize: 12, fontWeight: 600 },
  badgePill: { display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 999, fontSize: 12, fontWeight: 500, backgroundColor: '#dcfce7', color: '#166534' },
  statusBadge: { display: 'inline-block', padding: '3px 10px', borderRadius: 999, fontSize: 12, fontWeight: 500 },
  inviteRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f1f5f9' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { backgroundColor: '#f1f5f9', padding: '10px 12px', textAlign: 'left', fontWeight: 600, color: '#475569', fontSize: 13 },
  td: { padding: '10px 12px', borderBottom: '1px solid #f1f5f9', fontSize: 14, color: '#1e293b' },
  tr: { cursor: 'default' },
  avatarContainer: { flexShrink: 0 },
  avatar: { width: 80, height: 80, borderRadius: 40, objectFit: 'cover' },
  avatarPlaceholder: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#8b5cf6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700 },
  convAvatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#8b5cf6', color: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, marginRight: 8, flexShrink: 0 },
  fileInputLabel: { display: 'inline-block', cursor: 'pointer' },
  fileInputSpan: { backgroundColor: '#8b5cf6', color: 'white', padding: '8px 16px', borderRadius: 8, fontSize: 14, cursor: 'pointer', fontWeight: 500 },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.55)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modalContent: { backgroundColor: 'white', padding: 28, borderRadius: 16, maxWidth: 500, width: '90%', maxHeight: '80vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
  messagesContainer: { display: 'flex', height: 'calc(100vh - 180px)', gap: 20 },
  conversationsList: { width: 240, backgroundColor: 'white', borderRadius: 16, padding: 16, overflowY: 'auto', border: '1px solid #e2e8f0', flexShrink: 0 },
  conversationItem: { padding: '10px 8px', borderRadius: 8, marginBottom: 4, cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'background 0.15s' },
  chatArea: { flex: 1, backgroundColor: 'white', borderRadius: 16, display: 'flex', flexDirection: 'column', border: '1px solid #e2e8f0', overflow: 'hidden' },
  chatHeader: { padding: 16, borderBottom: '1px solid #e2e8f0', backgroundColor: '#faf5ff' },
  chatHistory: { flex: 1, padding: 16, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 },
  messageBubble: { maxWidth: '70%', padding: '10px 14px', borderRadius: 14, wordBreak: 'break-word', color: 'white' },
  messageInputArea: { display: 'flex', gap: 8, padding: 16, borderTop: '1px solid #e2e8f0', backgroundColor: '#faf5ff' },
};

