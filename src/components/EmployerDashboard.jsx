// src/components/EmployerDashboard.js
import React, { useState } from 'react';

// ========== DUMMY DATA ==========

const initialEmployers = [
  {
    id: 'e1', companyName: 'Google', email: 'google@gmail.com', password: '123456',
    role: 'employer', biography: 'Tech Company leading innovation in AI and cloud computing.',
    address: 'Cairo Festival City, New Cairo', contact: '+20 111111111',
    locationLink: 'https://maps.google.com/?q=Google+Egypt', taxFile: 'tax_google.pdf', logo: null,
    status: 'approved', isActive: true,
    favoriteProjects: ['p1', 'p2', 'p5', 'p6', 'p8'], favoritePortfolios: ['u1', 'u4', 'u7'],
  },
  {
    id: 'e2', companyName: 'Instabug', email: 'instabug@instabug.com', password: '123',
    role: 'employer', biography: 'Mobile debugging and performance monitoring platform.',
    address: 'Maadi, Cairo', contact: '+20 222222222', locationLink: '', taxFile: 'tax_instabug.pdf', logo: null,
    status: 'approved', isActive: true, favoriteProjects: ['p3', 'p7'], favoritePortfolios: ['u2', 'u5'],
  },
  {
    id: 'e3', companyName: 'Microsoft Egypt', email: 'ms@microsoft.com', password: 'ms123',
    role: 'employer', biography: 'Global tech company, Egyptian hub for development.',
    address: 'Nasr City, Cairo', contact: '+20 333333333', locationLink: '', taxFile: 'tax_microsoft.pdf', logo: null,
    status: 'approved', isActive: true, favoriteProjects: ['p4', 'p9'], favoritePortfolios: ['u3', 'u8'],
  },
  {
    id: 'e4', companyName: 'Valeo', email: 'valeo@valeo.com', password: '123',
    role: 'employer', biography: 'Automotive tech and embedded systems leader.',
    address: '6th October City', contact: '+20 44444444', locationLink: '', taxFile: 'tax_valeo.pdf', logo: null,
    status: 'approved', isActive: true, favoriteProjects: [], favoritePortfolios: [],
  },
  {
    id: 'e5', companyName: 'Vodafone Egypt', email: 'vodafone@vodafone.com', password: '123',
    role: 'employer', biography: 'Telecommunications giant with digital services.',
    address: 'Smart Village, Giza', contact: '+20 55555555', locationLink: '', taxFile: 'tax_vodafone.pdf', logo: null,
    status: 'pending', isActive: true, favoriteProjects: [], favoritePortfolios: [],
  },
  {
    id: 'e6', companyName: 'Orange Egypt', email: 'orange@orange.com', password: '123',
    role: 'employer', biography: 'Telecom and digital transformation.',
    address: 'Cairo', contact: '+20 66666666', locationLink: '', taxFile: 'tax_orange.pdf', logo: null,
    status: 'approved', isActive: true, favoriteProjects: [], favoritePortfolios: [],
  },
  {
    id: 'e7', companyName: 'Talabat', email: 'talabat@talabat.com', password: '123',
    role: 'employer', biography: 'Food delivery and logistics platform.',
    address: 'New Cairo', contact: '+20 77777777', locationLink: '', taxFile: 'tax_talabat.pdf', logo: null,
    status: 'approved', isActive: true, favoriteProjects: [], favoritePortfolios: [],
  },
  {
    id: 'e8', companyName: 'Careem', email: 'careem@careem.com', password: '123',
    role: 'employer', biography: 'Ride-hailing and delivery services.',
    address: 'DIFC, Cairo', contact: '+20 88888888', locationLink: '', taxFile: 'tax_careem.pdf', logo: null,
    status: 'pending', isActive: true, favoriteProjects: [], favoritePortfolios: [],
  },
  {
    id: 'e9', companyName: 'Swvl', email: 'swvl@swvl.com', password: '123',
    role: 'employer', biography: 'Mass transit and bus sharing platform.',
    address: 'Cairo', contact: '+20 99999999', locationLink: '', taxFile: 'tax_swvl.pdf', logo: null,
    status: 'pending', isActive: true, favoriteProjects: [], favoritePortfolios: [],
  },
  {
    id: 'e10', companyName: 'IBM Egypt', email: 'ibm@ibm.com', password: '123',
    role: 'employer', biography: 'IT consulting and enterprise solutions.',
    address: 'Smart Village, Giza', contact: '+20 101010101', locationLink: '', taxFile: 'tax_ibm.pdf', logo: null,
    status: 'approved', isActive: true, favoriteProjects: [], favoritePortfolios: [],
  },
];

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

const initialStudents = [
  // Computer Science (6)
  { id: 'u1', firstName: 'Mariam', lastName: 'Khalil', email: 'mariam.khalil@guc.edu.eg', major: 'Computer Science', skills: ['React', 'Java', 'Python'], linkedinLink: 'https://linkedin.com/in/mariam', profilePicture: '', completedInternships: [] },
  { id: 'u2', firstName: 'Ahmed', lastName: 'Ali', email: 'ahmed.ali@guc.edu.eg', major: 'Computer Science', skills: ['Java', 'Spring'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u3', firstName: 'Sara', lastName: 'Hassan', email: 'sara.hassan@guc.edu.eg', major: 'Computer Science', skills: ['Python', 'Data Science'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u4', firstName: 'Mostafa', lastName: 'Ibrahim', email: 'mostafa.ibrahim@guc.edu.eg', major: 'Computer Science', skills: ['C++', 'Embedded'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u5', firstName: 'Nada', lastName: 'Sherif', email: 'nada.sherif@guc.edu.eg', major: 'Computer Science', skills: ['UI/UX', 'Figma'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u6', firstName: 'Omar', lastName: 'Tarek', email: 'omar.tarek@guc.edu.eg', major: 'Computer Science', skills: ['React', 'Node.js'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  // Mechatronics (6)
  { id: 'u7', firstName: 'Laila', lastName: 'Said', email: 'laila.said@guc.edu.eg', major: 'Mechatronics', skills: ['C++', 'ROS'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u8', firstName: 'Youssef', lastName: 'Emad', email: 'youssef.emad@guc.edu.eg', major: 'Mechatronics', skills: ['Python', 'MATLAB'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u9', firstName: 'Nour', lastName: 'Hassan', email: 'nour.hassan@guc.edu.eg', major: 'Mechatronics', skills: ['SolidWorks', 'PLC'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u10', firstName: 'Karim', lastName: 'Adel', email: 'karim.adel@guc.edu.eg', major: 'Mechatronics', skills: ['C#', 'Unity'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u11', firstName: 'Menna', lastName: 'Tamer', email: 'menna.tamer@guc.edu.eg', major: 'Mechatronics', skills: ['ROS', 'Gazebo'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u12', firstName: 'Saif', lastName: 'El-Din', email: 'saif.el-din@guc.edu.eg', major: 'Mechatronics', skills: ['PCB Design'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  // Electronics (6)
  { id: 'u13', firstName: 'Farida', lastName: 'Ayman', email: 'farida.ayman@guc.edu.eg', major: 'Electronics', skills: ['VHDL', 'FPGA'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u14', firstName: 'Omar', lastName: 'Hany', email: 'omar.hany@guc.edu.eg', major: 'Electronics', skills: ['Circuit Design'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u15', firstName: 'Laila', lastName: 'Nour', email: 'laila.nour@guc.edu.eg', major: 'Electronics', skills: ['Embedded C', 'STM32'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u16', firstName: 'Khaled', lastName: 'Hassan', email: 'khaled.hassan@guc.edu.eg', major: 'Electronics', skills: ['PCB', 'Altium'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u17', firstName: 'Eman', lastName: 'Adel', email: 'eman.adel@guc.edu.eg', major: 'Electronics', skills: ['Matlab', 'Signal Processing'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u18', firstName: 'Ammar', lastName: 'Yasser', email: 'ammar.yasser@guc.edu.eg', major: 'Electronics', skills: ['Arduino', 'IoT'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  // Industrial (6)
  { id: 'u19', firstName: 'Salma', lastName: 'Ahmed', email: 'salma.ahmed@guc.edu.eg', major: 'Industrial', skills: ['Supply Chain', 'SAP'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u20', firstName: 'Rana', lastName: 'Hany', email: 'rana.hany@guc.edu.eg', major: 'Industrial', skills: ['Lean Six Sigma'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u21', firstName: 'Seif', lastName: 'Ali', email: 'seif.ali@guc.edu.eg', major: 'Industrial', skills: ['Production Planning', 'ERP'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u22', firstName: 'Mayar', lastName: 'Nabil', email: 'mayar.nabil@guc.edu.eg', major: 'Industrial', skills: ['Operations Research'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u23', firstName: 'Yassin', lastName: 'Ibrahim', email: 'yassin.ibrahim@guc.edu.eg', major: 'Industrial', skills: ['Quality Control'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u24', firstName: 'Heba', lastName: 'Sherif', email: 'heba.sherif@guc.edu.eg', major: 'Industrial', skills: ['Safety Management'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  // Business Informatics (6)
  { id: 'u25', firstName: 'Mariam', lastName: 'Adel', email: 'mariam.adel@guc.edu.eg', major: 'Business Informatics', skills: ['SQL', 'Tableau'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u26', firstName: 'Ahmed', lastName: 'Said', email: 'ahmed.said@guc.edu.eg', major: 'Business Informatics', skills: ['ERP', 'SAP'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u27', firstName: 'Nada', lastName: 'Ali', email: 'nada.ali@guc.edu.eg', major: 'Business Informatics', skills: ['Python', 'Data Analysis'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u28', firstName: 'George', lastName: 'Magdy', email: 'george.magdy@guc.edu.eg', major: 'Business Informatics', skills: ['Power BI', 'Excel'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u29', firstName: 'Magy', lastName: 'Ashraf', email: 'magy.ashraf@guc.edu.eg', major: 'Business Informatics', skills: ['CRM', 'Salesforce'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u30', firstName: 'Fady', lastName: 'Samy', email: 'fady.samy@guc.edu.eg', major: 'Business Informatics', skills: ['Blockchain'], linkedinLink: '', profilePicture: '', completedInternships: [] },
];

const initialInstructors = [
  { id: 'ins1', firstName: 'Ahmed', lastName: 'Hassan', email: 'ahmed.hassan@guc.edu.eg', biography: 'PhD in CS from MIT. Expert in AI and software engineering.', researchInterests: 'AI, ML', educationBackground: 'PhD CS MIT', linkedCourses: ['c1', 'c5', 'c6', 'c7'] },
  { id: 'ins2', firstName: 'Mona', lastName: 'Lotfy', email: 'mona.lotfy@guc.edu.eg', biography: 'Expert in HCI and web technologies.', researchInterests: 'HCI, UI/UX', educationBackground: 'MSc HCI UCL', linkedCourses: ['c4', 'c5'] },
  { id: 'ins3', firstName: 'Karim', lastName: 'Nabil', email: 'karim.nabil@guc.edu.eg', biography: 'Embedded systems and IoT specialist.', researchInterests: 'IoT', educationBackground: 'MSc TU Berlin', linkedCourses: ['c5', 'c8'] },
  { id: 'ins4', firstName: 'Dina', lastName: 'Sherif', email: 'dina.sherif@guc.edu.eg', biography: 'Cloud computing expert.', researchInterests: 'Cloud, Distributed Systems', educationBackground: 'PhD U of Toronto', linkedCourses: ['c8', 'c9'] },
  { id: 'ins5', firstName: 'Tamer', lastName: 'Adel', email: 'tamer.adel@guc.edu.eg', biography: 'Cybersecurity researcher.', researchInterests: 'Security, Cryptography', educationBackground: 'MSc Uni of Oxford', linkedCourses: ['c9'] },
  { id: 'ins6', firstName: 'Ghada', lastName: 'Hany', email: 'ghada.hany@guc.edu.eg', biography: 'Machine learning lecturer.', researchInterests: 'Deep Learning', educationBackground: 'PhD Stanford', linkedCourses: ['c7', 'c10'] },
  { id: 'ins7', firstName: 'Walid', lastName: 'Nabil', email: 'walid.nabil@guc.edu.eg', biography: 'Mobile development expert.', researchInterests: 'Flutter, React Native', educationBackground: 'MSc NTNU', linkedCourses: ['c5'] },
  { id: 'ins8', firstName: 'Heba', lastName: 'Ibrahim', email: 'heba.ibrahim@guc.edu.eg', biography: 'Computer networks specialist.', researchInterests: 'Network Security', educationBackground: 'PhD Cairo University', linkedCourses: ['c8'] },
  { id: 'ins9', firstName: 'Khaled', lastName: 'Ali', email: 'khaled.ali@guc.edu.eg', biography: 'Software engineering professor.', researchInterests: 'Agile, DevOps', educationBackground: 'MSc UBC', linkedCourses: ['c1', 'c2'] },
  { id: 'ins10', firstName: 'Eman', lastName: 'Sherif', email: 'eman.sherif@guc.edu.eg', biography: 'Embedded systems and RTOS.', researchInterests: 'Embedded AI', educationBackground: 'PhD ASU', linkedCourses: ['c10'] },
];

const initialProjects = [
  { id: 'p1', title: 'DB Engine', description: 'A high-performance database engine', courseId: 'c1', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Java', 'SQL'], githubLink: 'https://github.com/mariam/db', creationDate: '2026-04-10', rating: 4.2, isFlagged: false, isActive: true, instructorComments: [{ id: 'com1', text: 'Good work!', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-12' }], collaborators: [{ email: 'omar.tarek@guc.edu.eg', status: 'accepted' }], instructors: [{ email: 'ahmed.hassan@guc.edu.eg', status: 'accepted' }] },
  { id: 'p2', title: 'Smart Robot', description: 'Autonomous navigation robot', courseId: 'c10', creator: 'omar.tarek@guc.edu.eg', visibility: 'Public', languages: ['Python', 'C++'], githubLink: '', creationDate: '2026-03-15', rating: 4.8, isFlagged: false, isActive: true, instructorComments: [{ id: 'com2', text: 'Excellent hardware integration!', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-01' }], collaborators: [], instructors: [] },
  { id: 'p3', title: 'E-Learning Platform', description: 'Online course management system', courseId: 'c2', creator: 'laila.said@guc.edu.eg', visibility: 'Public', languages: ['React', 'Node.js'], githubLink: 'https://github.com/laila/elearning', creationDate: '2026-02-20', rating: 4.5, isFlagged: false, isActive: true, instructorComments: [], collaborators: [], instructors: [] },
  { id: 'p4', title: 'COVID-19 Dashboard', description: 'Real-time data visualisation', courseId: 'c3', creator: 'youssef.emad@guc.edu.eg', visibility: 'Public', languages: ['Python', 'Dash'], githubLink: '', creationDate: '2026-01-05', rating: 3.9, isFlagged: true, isActive: false, instructorComments: [], collaborators: [], instructors: [] },
  { id: 'p5', title: 'Fitness Tracker App', description: 'Mobile app for workouts', courseId: 'c10', creator: 'nour.hassan@guc.edu.eg', visibility: 'Public', languages: ['Flutter', 'Firebase'], githubLink: 'https://github.com/nour/fitness', creationDate: '2026-04-01', rating: 4.9, isFlagged: false, isActive: true, instructorComments: [], collaborators: [], instructors: [] },
  { id: 'p6', title: 'AI-Powered Code Reviewer', description: 'GPT-based code review tool', courseId: 'c7', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Python', 'OpenAI'], githubLink: 'https://github.com/mariam/code-reviewer', creationDate: '2026-03-01', rating: 4.9, isFlagged: false, isActive: true, instructorComments: [{ id: 'com3', text: 'Innovative idea!', author: 'ahmed.hassan@guc.edu.eg', date: '2026-03-10' }], collaborators: [{ email: 'ahmed.ali@guc.edu.eg', status: 'accepted' }], instructors: [{ email: 'ahmed.hassan@guc.edu.eg', status: 'accepted' }] },
  { id: 'p7', title: 'Real-Time Chat App', description: 'WebSocket chat with React', courseId: 'c4', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['React', 'Socket.io'], githubLink: 'https://github.com/mariam/chat', creationDate: '2026-02-10', rating: 4.7, isFlagged: false, isActive: true, instructorComments: [], collaborators: [{ email: 'youssef.emad@guc.edu.eg', status: 'accepted' }], instructors: [] },
  { id: 'p8', title: 'Blockchain Voting System', description: 'Ethereum DApp', courseId: 'c6', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Private', languages: ['Solidity', 'Web3.js'], githubLink: 'https://github.com/mariam/blockchain-vote', creationDate: '2026-03-15', rating: 4.8, isFlagged: false, isActive: true, instructorComments: [{ id: 'com4', text: 'Smart contract logic is solid.', author: 'ahmed.hassan@guc.edu.eg', date: '2026-03-20' }], collaborators: [], instructors: [] },
  { id: 'p9', title: 'Fitness Tracker Backend', description: 'REST API for fitness app', courseId: 'c10', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Node.js', 'MongoDB'], githubLink: 'https://github.com/mariam/fitness-api', creationDate: '2026-04-05', rating: 4.5, isFlagged: false, isActive: true, instructorComments: [], collaborators: [], instructors: [] },
  { id: 'p10', title: 'Smart Home Dashboard', description: 'IoT dashboard for home automation', courseId: 'c8', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['React', 'MQTT'], githubLink: 'https://github.com/mariam/smart-home', creationDate: '2026-03-20', rating: 4.6, isFlagged: false, isActive: true, instructorComments: [{ id: 'com5', text: 'Great IoT integration.', author: 'heba.ibrahim@guc.edu.eg', date: '2026-03-25' }], collaborators: [], instructors: [] },
  { id: 'p11', title: 'Inventory Management System', description: 'ERP module for warehouses', courseId: 'c1', creator: 'salma.ahmed@guc.edu.eg', visibility: 'Private', languages: ['Java', 'Spring', 'MySQL'], githubLink: '', creationDate: '2026-03-10', rating: 4.0, isFlagged: false, isActive: true, instructorComments: [{ id: 'com6', text: 'Good use of Spring Boot.', author: 'khaled.ali@guc.edu.eg', date: '2026-03-15' }], collaborators: [], instructors: [] },
  { id: 'p12', title: 'Autonomous Drone Navigation', description: 'Simulation in Gazebo', courseId: 'c10', creator: 'saif.el-din@guc.edu.eg', visibility: 'Public', languages: ['Python', 'ROS'], githubLink: 'https://github.com/saif/drone', creationDate: '2026-02-01', rating: 4.7, isFlagged: false, isActive: true, instructorComments: [{ id: 'com7', text: 'Great simulation.', author: 'karim.nabil@guc.edu.eg', date: '2026-02-10' }], collaborators: [], instructors: [] },
  { id: 'p13', title: 'Stock Market Predictor', description: 'ML-based stock forecasting', courseId: 'c7', creator: 'sara.hassan@guc.edu.eg', visibility: 'Public', languages: ['Python', 'TensorFlow'], githubLink: 'https://github.com/sara/stock-predictor', creationDate: '2026-04-12', rating: 4.3, isFlagged: false, isActive: true, instructorComments: [{ id: 'com8', text: 'Model accuracy can be improved.', author: 'ghada.hany@guc.edu.eg', date: '2026-04-15' }], collaborators: [], instructors: [] },
  { id: 'p14', title: 'Library Management System', description: 'Web app for library', courseId: 'c1', creator: 'ahmed.ali@guc.edu.eg', visibility: 'Public', languages: ['PHP', 'MySQL'], githubLink: '', creationDate: '2026-01-20', rating: 3.8, isFlagged: false, isActive: true, instructorComments: [], collaborators: [], instructors: [] },
  { id: 'p15', title: 'Medical Diagnosis Assistant', description: 'AI for symptom checking', courseId: 'c7', creator: 'nada.ali@guc.edu.eg', visibility: 'Public', languages: ['Python', 'Flask'], githubLink: 'https://github.com/nada/medical-assistant', creationDate: '2026-03-25', rating: 4.4, isFlagged: false, isActive: true, instructorComments: [], collaborators: [], instructors: [] },
];

const initialInternships = [
  { id: 'i1', employerId: 'e1', title: 'React Developer Intern', details: 'Build modern React UIs for Google products including search and ads dashboards.', skills: ['React', 'JavaScript', 'TypeScript'], languages: ['JavaScript', 'TypeScript'], duration: '3 months', deadline: '2026-06-01', datePosted: '2026-04-01', status: 'hiring', isArchived: false, applications: [{ id: 'app1', studentEmail: 'mariam.khalil@guc.edu.eg', status: 'accepted', date: '2026-04-05', coverLetter: 'I am a passionate React developer with 2 years of experience.' }] },
  { id: 'i2', employerId: 'e1', title: 'Backend Engineer Intern', details: 'Build scalable microservices using Java and Spring for Google Cloud.', skills: ['Java', 'Spring', 'Kubernetes'], languages: ['Java', 'Python'], duration: '4 months', deadline: '2026-06-10', datePosted: '2026-04-10', status: 'hiring', isArchived: false, applications: [{ id: 'app2', studentEmail: 'omar.tarek@guc.edu.eg', status: 'pending', date: '2026-04-12', coverLetter: 'I have backend experience with Spring Boot.' }] },
  { id: 'i3', employerId: 'e1', title: 'Cloud Intern', details: 'Work on Google Cloud Platform (GCP) services and infrastructure.', skills: ['Google Cloud', 'Docker', 'Kubernetes'], languages: ['Python', 'Go'], duration: '3 months', deadline: '2026-05-20', datePosted: '2026-03-20', status: 'hiring', isArchived: false, applications: [] },
  { id: 'i4', employerId: 'e1', title: 'Data Science Intern', details: 'Analyse large datasets and build ML models for product insights.', skills: ['Python', 'Pandas', 'Scikit-learn'], languages: ['Python', 'SQL'], duration: '6 months', deadline: '2026-05-30', datePosted: '2026-03-15', status: 'filled', isArchived: false, applications: [] },
  { id: 'i5', employerId: 'e1', title: 'Product Management Intern', details: 'Assist PM team in defining features and tracking metrics.', skills: ['Agile', 'Analytics', 'Communication'], languages: [], duration: '2 months', deadline: '2026-06-05', datePosted: '2026-04-22', status: 'hiring', isArchived: false, applications: [] },
  { id: 'i6', employerId: 'e2', title: 'Mobile Dev Intern', details: 'Flutter mobile development for Instabug SDK.', skills: ['Flutter', 'Firebase', 'Dart'], languages: ['Dart'], duration: '2 months', deadline: '2026-05-15', datePosted: '2026-04-05', status: 'hiring', isArchived: false, applications: [] },
  { id: 'i7', employerId: 'e2', title: 'Backend Intern', details: 'Node.js microservices for Instabug backend.', skills: ['Node.js', 'MongoDB', 'Express'], languages: ['JavaScript'], duration: '3 months', deadline: '2026-05-10', datePosted: '2026-03-10', status: 'filled', isArchived: false, applications: [] },
  { id: 'i8', employerId: 'e3', title: 'Data Science Intern', details: 'ML pipelines for Microsoft Egypt AI initiatives.', skills: ['Python', 'ML', 'SQL'], languages: ['Python', 'R'], duration: '6 months', deadline: '2026-05-30', datePosted: '2026-03-15', status: 'filled', isArchived: false, applications: [] },
  { id: 'i9', employerId: 'e3', title: 'Security Intern', details: 'Cybersecurity and threat analysis.', skills: ['Security', 'Python', 'Network Security'], languages: ['Python'], duration: '4 months', deadline: '2026-06-15', datePosted: '2026-04-15', status: 'hiring', isArchived: false, applications: [] },
  { id: 'i10', employerId: 'e4', title: 'Embedded Systems Intern', details: 'C programming for Valeo automotive ECUs.', skills: ['C', 'Embedded Systems', 'CAN Bus'], languages: ['C'], duration: '3 months', deadline: '2026-05-25', datePosted: '2026-03-25', status: 'hiring', isArchived: false, applications: [] },
  { id: 'i11', employerId: 'e4', title: 'Frontend Intern', details: 'React components for Valeo dashboard UI.', skills: ['React', 'CSS', 'JavaScript'], languages: ['JavaScript'], duration: '3 months', deadline: '2026-06-12', datePosted: '2026-04-12', status: 'hiring', isArchived: false, applications: [] },
  { id: 'i12', employerId: 'e5', title: 'Network Engineering Intern', details: 'Support network infrastructure at Vodafone.', skills: ['Networking', 'TCP/IP', 'Cisco'], languages: [], duration: '2 months', deadline: '2026-06-08', datePosted: '2026-04-08', status: 'hiring', isArchived: false, applications: [] },
  { id: 'i13', employerId: 'e6', title: 'Data Analyst Intern', details: 'Analyse customer data for Orange Egypt.', skills: ['SQL', 'Tableau', 'Excel'], languages: [], duration: '3 months', deadline: '2026-06-01', datePosted: '2026-04-01', status: 'hiring', isArchived: false, applications: [] },
  { id: 'i14', employerId: 'e7', title: 'Backend Intern', details: 'Node.js microservices for Talabat logistics.', skills: ['Node.js', 'MongoDB', 'RabbitMQ'], languages: ['JavaScript'], duration: '3 months', deadline: '2026-05-10', datePosted: '2026-03-10', status: 'filled', isArchived: false, applications: [] },
  { id: 'i15', employerId: 'e10', title: 'AI Research Intern', details: 'Research in NLP and LLMs at IBM Egypt.', skills: ['Python', 'LLMs', 'Transformers'], languages: ['Python'], duration: '6 months', deadline: '2026-04-30', datePosted: '2026-03-01', status: 'filled', isArchived: false, applications: [] },
];

const initialMessages = [
  { id: 1, from: 'mariam.khalil@guc.edu.eg', to: 'google@gmail.com', content: 'Hello! I am very interested in the React Developer position. Here is my portfolio link.', timestamp: '2026-04-10T10:00:00' },
  { id: 2, from: 'google@gmail.com', to: 'mariam.khalil@guc.edu.eg', content: 'Thanks for applying! We will review your profile and get back to you soon.', timestamp: '2026-04-10T11:00:00' },
  { id: 3, from: 'omar.tarek@guc.edu.eg', to: 'google@gmail.com', content: 'Hi, I applied for the Backend Intern role. Do you need any additional info?', timestamp: '2026-04-12T09:30:00' },
  { id: 4, from: 'google@gmail.com', to: 'omar.tarek@guc.edu.eg', content: 'Your application is under review. We will contact you next week.', timestamp: '2026-04-12T10:00:00' },
  { id: 5, from: 'mariam.khalil@guc.edu.eg', to: 'google@gmail.com', content: 'Thank you for the update! Looking forward to hearing from you.', timestamp: '2026-04-12T10:15:00' },
  { id: 6, from: 'youssef.emad@guc.edu.eg', to: 'instabug@instabug.com', content: 'I am very interested in the Mobile Dev Intern role. My Flutter experience includes...', timestamp: '2026-04-11T14:00:00' },
  { id: 7, from: 'instabug@instabug.com', to: 'youssef.emad@guc.edu.eg', content: 'Thank you, we will check your profile.', timestamp: '2026-04-11T15:00:00' },
  { id: 8, from: 'nour.hassan@guc.edu.eg', to: 'ms@microsoft.com', content: 'Hello, I applied for the Data Science Intern. Could you tell me when I can expect a decision?', timestamp: '2026-04-13T09:00:00' },
  { id: 9, from: 'ms@microsoft.com', to: 'nour.hassan@guc.edu.eg', content: 'We will finalize selections by the end of the month.', timestamp: '2026-04-13T10:00:00' },
  { id: 10, from: 'google@gmail.com', to: 'mariam.khalil@guc.edu.eg', content: 'Congratulations! You have been accepted for the React Developer Intern.', timestamp: '2026-04-14T09:00:00' },
  { id: 11, from: 'mariam.khalil@guc.edu.eg', to: 'google@gmail.com', content: 'Thank you so much! I am thrilled to join.', timestamp: '2026-04-14T09:30:00' },
  { id: 12, from: 'google@gmail.com', to: 'mariam.khalil@guc.edu.eg', content: 'We will send the onboarding materials next week.', timestamp: '2026-04-14T10:00:00' },
];

const initialNotifications = [
  { id: 1, text: 'Mariam Khalil applied for React Developer Intern.', read: false, date: '2026-04-05', type: 'application' },
  { id: 2, text: 'Omar Tarek applied for Backend Engineer Intern.', read: false, date: '2026-04-12', type: 'application' },
  { id: 3, text: 'New message from Mariam Khalil.', read: true, date: '2026-04-10', type: 'message' },
  { id: 4, text: 'Youssef Emad applied for Mobile Dev Intern at Instabug.', read: false, date: '2026-04-11', type: 'application' },
  { id: 5, text: 'Nour Hassan applied for Data Science Intern at Microsoft.', read: false, date: '2026-04-13', type: 'application' },
  { id: 6, text: 'Your internship "React Developer Intern" received 5 new applicants.', read: false, date: '2026-04-15', type: 'batch' },
  { id: 7, text: 'New message from Omar Tarek.', read: false, date: '2026-04-12', type: 'message' },
  { id: 8, text: 'Mariam Khalil accepted your internship offer.', read: false, date: '2026-04-14', type: 'acceptance' },
  { id: 9, text: 'Your internship "Cloud Intern" deadline is approaching (2026-05-20).', read: false, date: '2026-04-16', type: 'reminder' },
  { id: 10, text: 'A student viewed your company profile: Mariam Khalil.', read: false, date: '2026-04-09', type: 'profile_view' },
  { id: 11, text: 'Instabug posted a new internship: Mobile Dev Intern.', read: true, date: '2026-04-05', type: 'new_internship' },
  { id: 12, text: 'Microsoft Egypt posted a new internship: Data Science Intern.', read: true, date: '2026-03-15', type: 'new_internship' },
];

// ========== STAR RATING ==========
const StarRating = ({ rating }) => (
  <span>
    {[1, 2, 3, 4, 5].map(i => (
      <span key={i} style={{ color: '#f59e0b', fontSize: 16 }}>
        {i <= Math.floor(rating) ? '★' : '☆'}
      </span>
    ))}
  </span>
);

// ========== MAIN COMPONENT ==========
export default function EmployerDashboard({ currentUser, onLogout }) {

 // ---- Current employer (injected by App.jsx) ----
  const matchedEmployer = initialEmployers.find(e => e.email === currentUser?.email);
  const [currentEmployer, setCurrentEmployer] = useState(matchedEmployer || null);

  // ---- Data State ----
  const [employers, setEmployers] = useState(initialEmployers);
  const [toast, setToast] = useState(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [projects, setProjects]                     = useState(initialProjects);
  const [internships, setInternships]               = useState(initialInternships);
  const [messages, setMessages]                     = useState(initialMessages);
  const [notifications, setNotifications]           = useState(initialNotifications);

  // ---- UI State ----
  const [activeTab, setActiveTab] = useState('dashboard');

  // ---- Profile ----
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileEdit, setProfileEdit] = useState({ biography: '', address: '', contact: '', locationLink: '' });

  // ---- Internships ----
  const [showInternForm, setShowInternForm] = useState(false);
  const [editingIntern, setEditingIntern] = useState(null);
  const [internForm, setInternForm] = useState({ title: '', details: '', skills: '', languages: '', duration: '', deadline: '', status: 'hiring' });
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  // ---- Explore Projects ----
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCourseFilter, setProjectCourseFilter] = useState('');
  const [projectDateFilter, setProjectDateFilter] = useState('');
  const [projectSortBy, setProjectSortBy] = useState('date');
  const [selectedProject, setSelectedProject] = useState(null);

  // ---- Portfolios ----
  const [portfolioSearch, setPortfolioSearch] = useState('');
  const [portfolioMajorFilter, setPortfolioMajorFilter] = useState('');
  const [portfolioSkillFilter, setPortfolioSkillFilter] = useState('');
  const [portfolioSortBy, setPortfolioSortBy] = useState('count');
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);

  // ---- Instructors ----
  const [instructorSearch, setInstructorSearch] = useState('');
  const [selectedInstructor, setSelectedInstructor] = useState(null);

  // ---- Messages ----
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [newMessageText, setNewMessageText] = useState('');
  const [chatSearch, setChatSearch] = useState('');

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

  const syncCurrentEmployer = (updated) => {
    setCurrentEmployer(updated);
    setEmployers(prev => prev.map(e => e.id === updated.id ? updated : e));
  };

  const getCourse = (id) => allCourses.find(c => c.id === id);

  // ========== PROFILE ==========
  const startEditProfile = () => {
    setProfileEdit({
      biography: currentEmployer.biography || '',
      address: currentEmployer.address || '',
      contact: currentEmployer.contact || '',
      locationLink: currentEmployer.locationLink || '',
    });
    setEditingProfile(true);
  };

  const saveProfile = () => {
    const updated = { ...currentEmployer, ...profileEdit };
    syncCurrentEmployer(updated);
    setEditingProfile(false);
    addNotif('Company profile updated');
  };

  const removeProfileField = (field) => {
    const updated = { ...currentEmployer, [field]: '' };
    syncCurrentEmployer(updated);
    addNotif(`${field} removed`);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const updated = { ...currentEmployer, logo: ev.target.result };
      syncCurrentEmployer(updated);
      addNotif('Company logo updated');
    };
    reader.readAsDataURL(file);
  };

  // ========== INTERNSHIPS ==========
  const myInternships = internships.filter(i => i.employerId === currentEmployer?.id);
  const activeInternships = myInternships.filter(i => !i.isArchived);
  const archivedInternships = myInternships.filter(i => i.isArchived);

  const openCreateIntern = () => {
    setEditingIntern(null);
    setInternForm({ title: '', details: '', skills: '', languages: '', duration: '', deadline: '', status: 'hiring' });
    setShowInternForm(true);
  };

  const openEditIntern = (i) => {
    setEditingIntern(i);
    setInternForm({
      title: i.title, details: i.details,
      skills: i.skills.join(', '), languages: i.languages.join(', '),
      duration: i.duration, deadline: i.deadline, status: i.status,
    });
    setShowInternForm(true);
  };

  const saveIntern = () => {
    if (!internForm.title || !internForm.deadline || !internForm.duration) return showToast('Title, duration and deadline required', 'error');
    if (editingIntern) {
      setInternships(prev => prev.map(i => i.id === editingIntern.id ? {
        ...i,
        title: internForm.title, details: internForm.details,
        skills: internForm.skills.split(',').map(s => s.trim()).filter(Boolean),
        languages: internForm.languages.split(',').map(l => l.trim()).filter(Boolean),
        duration: internForm.duration, deadline: internForm.deadline, status: internForm.status,
      } : i));
      addNotif(`Internship "${internForm.title}" updated`);
    } else {
      const newIntern = {
        id: 'i' + Date.now(),
        employerId: currentEmployer.id,
        title: internForm.title, details: internForm.details,
        skills: internForm.skills.split(',').map(s => s.trim()).filter(Boolean),
        languages: internForm.languages.split(',').map(l => l.trim()).filter(Boolean),
        duration: internForm.duration, deadline: internForm.deadline,
        datePosted: new Date().toISOString().split('T')[0],
        status: internForm.status,
        isArchived: false, applications: [],
      };
      setInternships(prev => [...prev, newIntern]);
      addNotif(`Internship "${internForm.title}" posted`);
    }
    setShowInternForm(false);
    setEditingIntern(null);
  };

  const deleteIntern = (id) => {
    setInternships(prev => prev.filter(i => i.id !== id));
    if (selectedInternship?.id === id) setSelectedInternship(null);
    showToast('Internship deleted', 'info');
  };

  const setInternStatus = (id, status) => {
    setInternships(prev => prev.map(i => i.id === id ? { ...i, status } : i));
    addNotif(`Internship status set to "${status}"`);
  };

  const toggleArchive = (id) => {
    const intern = internships.find(i => i.id === id);
    if (!intern) return;
    const now = new Date();
    const deadline = new Date(intern.deadline);
    if (!intern.isArchived && deadline > now) return showToast('Can only archive internships past their deadline', 'error');
    setInternships(prev => prev.map(i => i.id === id ? { ...i, isArchived: !i.isArchived } : i));
    addNotif(`Internship ${intern.isArchived ? 'unarchived' : 'archived'}`);
  };

  const updateApplicantStatus = (internId, appId, status) => {
    setInternships(prev => prev.map(i => {
      if (i.id !== internId) return i;
      return { ...i, applications: i.applications.map(a => a.id === appId ? { ...a, status } : a) };
    }));
    if (selectedInternship?.id === internId) {
      setSelectedInternship(prev => ({ ...prev, applications: prev.applications.map(a => a.id === appId ? { ...a, status } : a) }));
    }
    addNotif(`Applicant status updated to "${status}"`);
  };

  // ---- Sort applicants by top contributors ----
  const getSortedApplicants = (applications) => {
    return [...applications].sort((a, b) => {
      const aProjects = initialProjects.filter(p => p.creator === a.studentEmail).length;
      const bProjects = initialProjects.filter(p => p.creator === b.studentEmail).length;
      return bProjects - aProjects;
    });
  };

  // ---- Top suggested applicants based on favorite portfolios ----
  const getSuggestedApplicants = () => {
    const favPortfolios = currentEmployer?.favoritePortfolios || [];
    return initialStudents.filter(s => favPortfolios.includes(s.id));
  };

  // ========== EXPLORE PROJECTS ==========
  const publicProjects = initialProjects.filter(p => p.visibility === 'Public' && p.isActive);

  const filteredProjects = publicProjects.filter(p => {
    if (projectSearch && !p.title.toLowerCase().includes(projectSearch.toLowerCase())) return false;
    if (projectCourseFilter && getCourse(p.courseId)?.name !== projectCourseFilter) return false;
    if (projectDateFilter && p.creationDate !== projectDateFilter) return false;
    return true;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) =>
    projectSortBy === 'date'
      ? new Date(b.creationDate) - new Date(a.creationDate)
      : b.rating - a.rating
  );

  const recommendedProjects = [...publicProjects].filter(p => p.rating >= 4.5).sort((a, b) => b.rating - a.rating);

  // ========== PORTFOLIOS ==========
  const allPortfolios = initialStudents.map(s => ({
    ...s,
    projectCount: initialProjects.filter(p => p.creator === s.email && p.visibility === 'Public').length,
  }));

  const filteredPortfolios = allPortfolios.filter(s => {
    if (portfolioSearch && !`${s.firstName} ${s.lastName}`.toLowerCase().includes(portfolioSearch.toLowerCase()) && !s.email.toLowerCase().includes(portfolioSearch.toLowerCase())) return false;
    if (portfolioMajorFilter && s.major !== portfolioMajorFilter) return false;
    if (portfolioSkillFilter && !(s.skills || []).some(sk => sk.toLowerCase().includes(portfolioSkillFilter.toLowerCase()))) return false;
    return true;
  });

  const sortedPortfolios = [...filteredPortfolios].sort((a, b) =>
    portfolioSortBy === 'count' ? b.projectCount - a.projectCount : a.firstName.localeCompare(b.firstName)
  );

  // ========== FAVORITES ==========
  const toggleFavoriteProject = (projectId) => {
    const favs = currentEmployer.favoriteProjects || [];
    const updated = favs.includes(projectId) ? favs.filter(id => id !== projectId) : [...favs, projectId];
    syncCurrentEmployer({ ...currentEmployer, favoriteProjects: updated });
    showToast(updated.includes(projectId) ? 'Added to favorites' : 'Removed from favorites');
  };

  const toggleFavoritePortfolio = (studentId) => {
    const favs = currentEmployer.favoritePortfolios || [];
    const updated = favs.includes(studentId) ? favs.filter(id => id !== studentId) : [...favs, studentId];
    syncCurrentEmployer({ ...currentEmployer, favoritePortfolios: updated });
    showToast(updated.includes(studentId) ? 'Portfolio saved to favorites' : 'Portfolio removed from favorites');
  };

  const favoriteProjectsList = initialProjects.filter(p => (currentEmployer?.favoriteProjects || []).includes(p.id));
  const favoritePortfoliosList = allPortfolios.filter(s => (currentEmployer?.favoritePortfolios || []).includes(s.id));

  // ========== MESSAGES ==========
  const getConversations = () => {
    const msgs = messages.filter(m => m.from === currentEmployer?.email || m.to === currentEmployer?.email);
    const others = new Set();
    msgs.forEach(m => {
      if (m.from === currentEmployer?.email) others.add(m.to);
      if (m.to === currentEmployer?.email) others.add(m.from);
    });
    return Array.from(others).map(email => {
      const person = [...initialStudents, ...initialInstructors].find(u => u.email === email);
      return { email, name: person ? `${person.firstName} ${person.lastName}` : email.split('@')[0] };
    });
  };

  const getChatHistory = (otherEmail) =>
    messages.filter(m =>
      (m.from === currentEmployer?.email && m.to === otherEmail) ||
      (m.from === otherEmail && m.to === currentEmployer?.email)
    ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  const sendMessage = (toEmail) => {
    if (!newMessageText.trim()) return;
    setMessages(prev => [...prev, {
      id: Date.now(), from: currentEmployer.email, to: toEmail,
      content: newMessageText, timestamp: new Date().toISOString(),
    }]);
    setNewMessageText('');
    addNotif(`Message sent to ${toEmail}`);
  };

  // ========== STATISTICS ==========
  const stats = {
    totalInternships: myInternships.length,
    activeInternships: activeInternships.length,
    hiringInternships: myInternships.filter(i => i.status === 'hiring').length,
    totalApplications: myInternships.reduce((sum, i) => sum + i.applications.length, 0),
    acceptedApplications: myInternships.reduce((sum, i) => sum + i.applications.filter(a => a.status === 'accepted').length, 0),
    studentsWhoInterned: new Set(
      myInternships.flatMap(i => i.applications.filter(a => a.status === 'accepted').map(a => a.studentEmail))
    ).size,
  };

  // ========== NOTIFICATIONS ==========
  const toggleRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  const unreadCount = notificationsEnabled ? notifications.filter(n => !n.read).length : 0;

  

  const conversations = getConversations();

  // ========== DASHBOARD VIEW ==========
  return (
    <div style={styles.app}>
      {toast && <div style={{ ...styles.toast, backgroundColor: toast.type === 'error' ? '#ef4444' : toast.type === 'success' ? '#10b981' : '#10b981' }}>{toast.text}</div>}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div style={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
          <div style={{ ...styles.modalContent, maxWidth: 640, maxHeight: '85vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <h2 style={{ color: '#1e293b', margin: 0 }}>{selectedProject.title}</h2>
              <button style={styles.btnSecondary} onClick={() => setSelectedProject(null)}>✕ Close</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
              <div><strong>Course:</strong> {getCourse(selectedProject.courseId)?.name}</div>
              <div><strong>Creator:</strong> {selectedProject.creator}</div>
              <div><strong>Date:</strong> {selectedProject.creationDate}</div>
              <div><strong>Languages:</strong> {selectedProject.languages.join(', ')}</div>
            </div>
            <p><strong>Description:</strong> {selectedProject.description}</p>
            {selectedProject.githubLink && <p><strong>GitHub:</strong> <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer">{selectedProject.githubLink}</a></p>}
            <div style={{ marginTop: 8 }}>
              <strong>Rating: </strong><StarRating rating={selectedProject.rating} />
              <span style={{ color: '#64748b', marginLeft: 6, fontSize: 13 }}>({selectedProject.rating}/5)</span>
            </div>
            {selectedProject.instructorComments?.length > 0 && (
              <div style={{ marginTop: 12, background: '#f0fdf4', borderRadius: 8, padding: 12 }}>
                <strong>Instructor Feedback:</strong>
                {selectedProject.instructorComments.map(c => (
                  <div key={c.id} style={{ marginTop: 6, fontSize: 13, color: '#334155' }}>
                    <em>{c.author}:</em> {c.text} <span style={{ color: '#94a3b8' }}>({c.date})</span>
                  </div>
                ))}
              </div>
            )}
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <button
                style={{ ...styles.btnSmallBlue, fontSize: 13, padding: '6px 14px' }}
                onClick={() => toggleFavoriteProject(selectedProject.id)}
              >
                {(currentEmployer.favoriteProjects || []).includes(selectedProject.id) ? '★ Unfavorite' : '☆ Favorite'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Detail Modal */}
      {selectedPortfolio && (
        <div style={styles.modalOverlay} onClick={() => setSelectedPortfolio(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3>{selectedPortfolio.firstName} {selectedPortfolio.lastName}</h3>
            <p><strong>Email:</strong> {selectedPortfolio.email}</p>
            <p><strong>Major:</strong> {selectedPortfolio.major || 'Not set'}</p>
            <p><strong>Skills:</strong> {(selectedPortfolio.skills || []).join(', ') || 'None listed'}</p>
            {selectedPortfolio.linkedinLink && <p><strong>LinkedIn (CV):</strong> <a href={selectedPortfolio.linkedinLink} target="_blank" rel="noopener noreferrer">{selectedPortfolio.linkedinLink}</a></p>}
            <strong>Public Projects:</strong>
            {initialProjects.filter(p => p.creator === selectedPortfolio.email && p.visibility === 'Public').map(p => (
              <div key={p.id} style={{ padding: '6px 0', borderBottom: '1px solid #f1f5f9', fontSize: 14 }}>
                📁 {p.title} <span style={{ color: '#64748b', fontSize: 12 }}>({getCourse(p.courseId)?.name})</span>
              </div>
            ))}
            {initialProjects.filter(p => p.creator === selectedPortfolio.email && p.visibility === 'Public').length === 0 && (
              <p style={{ color: '#94a3b8', fontSize: 13 }}>No public projects.</p>
            )}
            <strong>Completed Internships:</strong>
            {(selectedPortfolio.completedInternships || []).length === 0
              ? <p style={{ color: '#94a3b8', fontSize: 13 }}>None yet.</p>
              : (selectedPortfolio.completedInternships || []).map((ci, i) => <div key={i} style={{ fontSize: 14 }}>💼 {ci}</div>)
            }
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <button
                style={{ ...styles.btnSmallBlue, fontSize: 13, padding: '6px 14px' }}
                onClick={() => { toggleFavoritePortfolio(selectedPortfolio.id); setSelectedPortfolio(null); }}
              >
                {(currentEmployer.favoritePortfolios || []).includes(selectedPortfolio.id) ? '★ Unfavorite' : '☆ Favorite'}
              </button>
              <button style={styles.btnSecondary} onClick={() => setSelectedPortfolio(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Instructor Detail Modal */}
      {selectedInstructor && (
        <div style={styles.modalOverlay} onClick={() => setSelectedInstructor(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3>{selectedInstructor.firstName} {selectedInstructor.lastName}</h3>
            <p><strong>Email:</strong> {selectedInstructor.email}</p>
            <p><strong>Biography:</strong> {selectedInstructor.biography || 'Not provided'}</p>
            <p><strong>Research Interests:</strong> {selectedInstructor.researchInterests || 'Not provided'}</p>
            <p><strong>Education:</strong> {selectedInstructor.educationBackground || 'Not provided'}</p>
            <strong>Linked Courses:</strong>
            <ul style={{ marginLeft: 20, marginTop: 6 }}>
              {selectedInstructor.linkedCourses.map(cid => {
                const c = getCourse(cid);
                return c ? <li key={cid}>{c.name} ({c.code})</li> : null;
              })}
            </ul>
            <button style={{ ...styles.btnPrimary, marginTop: 16 }} onClick={() => setSelectedInstructor(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Applicant Detail Modal */}
      {selectedApplicant && (
        <div style={styles.modalOverlay} onClick={() => setSelectedApplicant(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3>Applicant: {selectedApplicant.student?.firstName} {selectedApplicant.student?.lastName}</h3>
            <p><strong>Email:</strong> {selectedApplicant.app.studentEmail}</p>
            <p><strong>Major:</strong> {selectedApplicant.student?.major || 'N/A'}</p>
            <p><strong>Skills:</strong> {(selectedApplicant.student?.skills || []).join(', ') || 'N/A'}</p>
            {selectedApplicant.student?.linkedinLink && <p><strong>LinkedIn:</strong> <a href={selectedApplicant.student.linkedinLink} target="_blank" rel="noopener noreferrer">{selectedApplicant.student.linkedinLink}</a></p>}
            <p><strong>Applied:</strong> {selectedApplicant.app.date}</p>
            <div style={{ background: '#f8fafc', borderRadius: 8, padding: 12, marginBottom: 16 }}>
              <strong>Cover Letter:</strong>
              <p style={{ marginTop: 6, fontSize: 14, lineHeight: 1.6 }}>{selectedApplicant.app.coverLetter || 'No cover letter submitted.'}</p>
            </div>
            <p><strong>Projects by this student:</strong> {initialProjects.filter(p => p.creator === selectedApplicant.app.studentEmail).length}</p>
            <strong>Set Application Status:</strong>
            <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
              {['pending', 'nominated', 'accepted', 'rejected'].map(s => (
                <button
                  key={s}
                  style={{ ...styles.btnSmallBlue, fontSize: 13, padding: '6px 14px', backgroundColor: selectedApplicant.app.status === s ? '#0f172a' : s === 'accepted' ? '#10b981' : s === 'rejected' ? '#ef4444' : s === 'nominated' ? '#8b5cf6' : '#6366f1' }}
                  onClick={() => {
                    updateApplicantStatus(selectedApplicant.internId, selectedApplicant.app.id, s);
                    setSelectedApplicant({ ...selectedApplicant, app: { ...selectedApplicant.app, status: s } });
                  }}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
            <button style={{ ...styles.btnSecondary, marginTop: 16, width: '100%' }} onClick={() => setSelectedApplicant(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          {currentEmployer?.logo
            ? <img src={currentEmployer.logo} style={{ width: 52, height: 52, borderRadius: 10, objectFit: 'cover', marginBottom: 8 }} alt="logo" />
            : <div style={styles.sidebarAvatar}>{currentEmployer?.companyName?.[0]}</div>
          }
          <h3 style={styles.sidebarTitle}>Employer Portal</h3>
          <p style={styles.sidebarName}>{currentEmployer?.companyName}</p>
          <p style={styles.sidebarEmail}>{currentEmployer?.email}</p>
        </div>
        {[
          { key: 'dashboard', label: '📊 Dashboard' },
          { key: 'profile', label: '🏢 Company Profile' },
          { key: 'internships', label: '💼 My Internships' },
          { key: 'explore_projects', label: '🔭 Explore Projects' },
          { key: 'recommended', label: '⭐ Recommended' },
          { key: 'portfolios', label: '👥 Portfolios' },
          { key: 'instructors', label: '🎓 Instructors' },
          { key: 'favorites', label: '★ Favorites' },
          { key: 'messages', label: '💬 Messages' },
          { key: 'notifications', label: `🔔 Notifications${unreadCount > 0 ? ` (${unreadCount})` : ''}` },
          { key: 'settings', label: '⚙️ Settings' },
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

        {/* ===== DASHBOARD ===== */}
        {activeTab === 'dashboard' && (
          <div>
            <h1 style={styles.pageTitle}>Welcome, {currentEmployer.companyName}!</h1>

            <div style={styles.statsGrid}>
              {[
                { label: 'Total Internships', value: stats.totalInternships, color: '#10b981', icon: '💼' },
                { label: 'Active Listings', value: stats.activeInternships, color: '#3b82f6', icon: '📋' },
                { label: 'Currently Hiring', value: stats.hiringInternships, color: '#8b5cf6', icon: '🟢' },
                { label: 'Total Applications', value: stats.totalApplications, color: '#f59e0b', icon: '📩' },
                { label: 'Accepted Students', value: stats.acceptedApplications, color: '#10b981', icon: '✅' },
                { label: 'Students Interned', value: stats.studentsWhoInterned, color: '#06b6d4', icon: '🎒' },
              ].map(stat => (
                <div key={stat.label} style={{ ...styles.statCard, borderTop: `4px solid ${stat.color}` }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{stat.icon}</div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                  <div style={{ fontWeight: 600, color: '#1e293b', fontSize: 14 }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Stats charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div style={styles.card}>
                <h3 style={styles.sectionTitle}>📊 Internships Over Time</h3>
                {myInternships.length === 0
                  ? <p style={{ color: '#94a3b8' }}>No internships posted yet.</p>
                  : myInternships.map(i => (
                    <div key={i.id} style={{ marginBottom: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                        <span style={{ fontWeight: 500 }}>{i.title}</span>
                        <span style={{ color: '#64748b' }}>{i.applications.length} applicants</span>
                      </div>
                      <div style={{ height: 8, backgroundColor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ width: `${Math.min(i.applications.length * 25, 100)}%`, height: '100%', backgroundColor: '#10b981', borderRadius: 4 }} />
                      </div>
                    </div>
                  ))
                }
              </div>
              <div style={styles.card}>
                <h3 style={styles.sectionTitle}>📈 Application Status Breakdown</h3>
                {(['pending', 'nominated', 'accepted', 'rejected']).map(status => {
                  const count = myInternships.reduce((sum, i) => sum + i.applications.filter(a => a.status === status).length, 0);
                  const total = stats.totalApplications;
                  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                  const colors = { pending: '#f59e0b', nominated: '#8b5cf6', accepted: '#10b981', rejected: '#ef4444' };
                  return (
                    <div key={status} style={{ marginBottom: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                        <span style={{ textTransform: 'capitalize' }}>{status}</span>
                        <span style={{ color: '#64748b' }}>{count} ({pct}%)</span>
                      </div>
                      <div style={{ height: 8, backgroundColor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', backgroundColor: colors[status], borderRadius: 4 }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Suggested Applicants */}
            {getSuggestedApplicants().length > 0 && (
              <div style={{ ...styles.card, borderLeft: '5px solid #8b5cf6' }}>
                <h3 style={styles.sectionTitle}>⭐ Suggested Applicants (from Favorite Portfolios)</h3>
                {getSuggestedApplicants().map(s => (
                  <div key={s.id} style={styles.listRow}>
                    <div>
                      <strong>{s.firstName} {s.lastName}</strong>
                      <div style={{ fontSize: 13, color: '#64748b' }}>{s.email} | Major: {s.major}</div>
                      <div style={{ fontSize: 12, color: '#94a3b8' }}>Skills: {s.skills.join(', ')}</div>
                    </div>
                    <button style={styles.btnSmallBlue} onClick={() => setSelectedPortfolio(s)}>View Portfolio</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== PROFILE ===== */}
        {activeTab === 'profile' && (
          <div>
            <h1 style={styles.pageTitle}>Company Profile</h1>

            {/* Logo */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Company Logo</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                {currentEmployer.logo
                  ? <img src={currentEmployer.logo} style={{ width: 80, height: 80, borderRadius: 10, objectFit: 'cover' }} alt="logo" />
                  : <div style={styles.avatarPlaceholder}>{currentEmployer.companyName[0]}</div>
                }
                <label style={{ cursor: 'pointer' }}>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ display: 'none' }} />
                  <span style={{ ...styles.btnSmallBlue, padding: '8px 16px', fontSize: 13 }}>Upload Logo</span>
                </label>
              </div>
            </div>

            {/* Company Info */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Company Information</h3>
              {!editingProfile ? (
                <>
                  <div style={styles.infoRow}>
                    <span><strong>Company Name:</strong> {currentEmployer.companyName}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Email:</strong> {currentEmployer.email}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Status:</strong> <span style={{ fontWeight: 600, color: currentEmployer.status === 'approved' ? '#10b981' : '#f59e0b' }}>{currentEmployer.status.toUpperCase()}</span></span>
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Biography:</strong> {currentEmployer.biography || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>
                    {currentEmployer.biography && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('biography')}>Remove</button>}
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Address:</strong> {currentEmployer.address || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>
                    {currentEmployer.address && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('address')}>Remove</button>}
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Contact:</strong> {currentEmployer.contact || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>
                    {currentEmployer.contact && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('contact')}>Remove</button>}
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Google Maps Location:</strong> {currentEmployer.locationLink
                      ? <a href={currentEmployer.locationLink} target="_blank" rel="noopener noreferrer">View on Maps</a>
                      : <em style={{ color: '#94a3b8' }}>Not set</em>}
                    </span>
                    {currentEmployer.locationLink && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('locationLink')}>Remove</button>}
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Tax Document:</strong> {currentEmployer.taxFile || <em style={{ color: '#94a3b8' }}>None</em>}</span>
                  </div>
                  <button style={styles.btnGreen} onClick={startEditProfile}>Edit Profile</button>
                </>
              ) : (
                <div>
                  <label style={styles.label}>Company Biography</label>
                  <textarea rows="3" style={styles.input} placeholder="Short company description..." value={profileEdit.biography} onChange={e => setProfileEdit({ ...profileEdit, biography: e.target.value })} />
                  <label style={styles.label}>Address</label>
                  <input style={styles.input} placeholder="e.g., Cairo Festival City, Cairo" value={profileEdit.address} onChange={e => setProfileEdit({ ...profileEdit, address: e.target.value })} />
                  <label style={styles.label}>Contact</label>
                  <input style={styles.input} placeholder="e.g., +20 111111111" value={profileEdit.contact} onChange={e => setProfileEdit({ ...profileEdit, contact: e.target.value })} />
                  <label style={styles.label}>Google Maps Location Link</label>
                  <input style={styles.input} placeholder="https://maps.google.com/?q=..." value={profileEdit.locationLink} onChange={e => setProfileEdit({ ...profileEdit, locationLink: e.target.value })} />
                  {profileEdit.locationLink && (
                    <div style={{ marginBottom: 12 }}>
                      <a href={profileEdit.locationLink} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: '#10b981' }}>📍 Preview on Maps</a>
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={styles.btnGreen} onClick={saveProfile}>Save Changes</button>
                    <button style={styles.btnSecondary} onClick={() => setEditingProfile(false)}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===== INTERNSHIPS ===== */}
        {activeTab === 'internships' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h1 style={styles.pageTitle}>My Internships</h1>
              <button style={styles.btnGreen} onClick={openCreateIntern}>+ Post Internship</button>
            </div>

            {/* Create/Edit Form */}
            {showInternForm && (
              <div style={{ ...styles.card, border: '2px solid #10b981' }}>
                <h3 style={styles.sectionTitle}>{editingIntern ? 'Edit Internship' : 'Post New Internship'}</h3>
                <label style={styles.label}>Internship Title *</label>
                <input style={styles.input} placeholder="e.g., React Developer Intern" value={internForm.title} onChange={e => setInternForm({ ...internForm, title: e.target.value })} />
                <label style={styles.label}>Details / Responsibilities</label>
                <textarea rows="3" style={styles.input} placeholder="Describe the role and responsibilities..." value={internForm.details} onChange={e => setInternForm({ ...internForm, details: e.target.value })} />
                <label style={styles.label}>Required Skills (comma separated)</label>
                <input style={styles.input} placeholder="e.g., React, JavaScript, CSS" value={internForm.skills} onChange={e => setInternForm({ ...internForm, skills: e.target.value })} />
                <label style={styles.label}>Programming Languages (comma separated)</label>
                <input style={styles.input} placeholder="e.g., JavaScript, TypeScript" value={internForm.languages} onChange={e => setInternForm({ ...internForm, languages: e.target.value })} />
                <label style={styles.label}>Duration *</label>
                <input style={styles.input} placeholder="e.g., 3 months" value={internForm.duration} onChange={e => setInternForm({ ...internForm, duration: e.target.value })} />
                <label style={styles.label}>Application Deadline *</label>
                <input type="date" style={styles.input} value={internForm.deadline} onChange={e => setInternForm({ ...internForm, deadline: e.target.value })} />
                <label style={styles.label}>Status</label>
                <select style={styles.input} value={internForm.status} onChange={e => setInternForm({ ...internForm, status: e.target.value })}>
                  <option value="hiring">Currently Hiring</option>
                  <option value="filled">Position Filled</option>
                </select>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button style={styles.btnGreen} onClick={saveIntern}>{editingIntern ? 'Save Changes' : 'Post Internship'}</button>
                  <button style={styles.btnSecondary} onClick={() => { setShowInternForm(false); setEditingIntern(null); }}>Cancel</button>
                </div>
              </div>
            )}

            {/* Active Internships */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>📋 Active Internships ({activeInternships.length})</h3>
              {activeInternships.length === 0 && !showInternForm && (
                <p style={{ color: '#94a3b8' }}>No active internships. Click "+ Post Internship" to add one.</p>
              )}
              {activeInternships.map(i => (
                <div key={i.id} style={{ ...styles.card, borderLeft: i.status === 'hiring' ? '5px solid #10b981' : '5px solid #94a3b8', marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ margin: '0 0 4px', color: '#1e293b' }}>{i.title}</h3>
                      <p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>
                        Duration: {i.duration} | Posted: {i.datePosted} | Deadline: {i.deadline}
                      </p>
                      <p style={{ margin: 0, fontSize: 13 }}>{i.details}</p>
                      {i.skills.length > 0 && <p style={{ margin: '4px 0 0', fontSize: 12, color: '#64748b' }}>Skills: {i.skills.join(', ')}</p>}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end', marginLeft: 12, flexShrink: 0 }}>
                      <span style={{ ...styles.badgePill, backgroundColor: i.status === 'hiring' ? '#dcfce7' : '#f1f5f9', color: i.status === 'hiring' ? '#166534' : '#64748b' }}>
                        {i.status === 'hiring' ? '🟢 Hiring' : '🔴 Filled'}
                      </span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#10b981' }}>{i.applications.length} applicant{i.applications.length !== 1 ? 's' : ''}</span>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        <button style={styles.btnSmallBlue} onClick={() => setSelectedInternship(i)}>View Applicants</button>
                        <button style={styles.btnSmallGreen} onClick={() => openEditIntern(i)}>Edit</button>
                        <button style={styles.btnSmallDanger} onClick={() => deleteIntern(i.id)}>Delete</button>
                      </div>
                      <select
                        style={{ fontSize: 12, padding: '3px 6px', borderRadius: 6, border: '1px solid #cbd5e1' }}
                        value={i.status}
                        onChange={e => setInternStatus(i.id, e.target.value)}
                      >
                        <option value="hiring">🟢 Currently Hiring</option>
                        <option value="filled">🔴 Position Filled</option>
                      </select>
                      <button style={{ ...styles.btnSmallBlue, backgroundColor: '#64748b' }} onClick={() => toggleArchive(i.id)}>📦 Archive</button>
                    </div>
                  </div>

                  {/* Applicants Panel */}
                  {selectedInternship?.id === i.id && (
                    <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid #e2e8f0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <strong>Applicants ({i.applications.length}) — sorted by top contributors</strong>
                        <button style={styles.btnSecondary} onClick={() => setSelectedInternship(null)}>Close ✕</button>
                      </div>
                      {i.applications.length === 0
                        ? <p style={{ color: '#94a3b8' }}>No applications yet.</p>
                        : getSortedApplicants(i.applications).map(app => {
                          const student = initialStudents.find(s => s.email === app.studentEmail);
                          const projectCount = initialProjects.filter(p => p.creator === app.studentEmail).length;
                          return (
                            <div key={app.id} style={{ background: '#f8fafc', padding: 12, borderRadius: 8, marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <div>
                                <strong>{student ? `${student.firstName} ${student.lastName}` : app.studentEmail}</strong>
                                <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                                  {student?.major} | {projectCount} project{projectCount !== 1 ? 's' : ''} | Applied: {app.date}
                                </div>
                                <span style={{
                                  ...styles.badgePill, marginTop: 4, display: 'inline-flex',
                                  backgroundColor: app.status === 'accepted' ? '#dcfce7' : app.status === 'rejected' ? '#fee2e2' : app.status === 'nominated' ? '#ede9fe' : '#fef9c3',
                                  color: app.status === 'accepted' ? '#166534' : app.status === 'rejected' ? '#991b1b' : app.status === 'nominated' ? '#6d28d9' : '#854d0e',
                                }}>{app.status}</span>
                              </div>
                              <div style={{ display: 'flex', gap: 6 }}>
                                <button style={styles.btnSmallBlue} onClick={() => setSelectedApplicant({ app, student, internId: i.id })}>Details</button>
                              </div>
                            </div>
                          );
                        })
                      }
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Archived Internships */}
            {archivedInternships.length > 0 && (
              <div style={styles.card}>
                <h3 style={styles.sectionTitle}>📦 Archived Internships ({archivedInternships.length})</h3>
                {archivedInternships.map(i => (
                  <div key={i.id} style={styles.listRow}>
                    <div>
                      <strong>{i.title}</strong>
                      <div style={{ fontSize: 13, color: '#64748b' }}>Deadline: {i.deadline} | {i.applications.length} applicants</div>
                    </div>
                    <button style={{ ...styles.btnSmallBlue, backgroundColor: '#64748b' }} onClick={() => toggleArchive(i.id)}>Unarchive</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== EXPLORE PROJECTS ===== */}
        {activeTab === 'explore_projects' && (
          <div>
            <h1 style={styles.pageTitle}>Explore Projects</h1>
            <div style={{ ...styles.card, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input style={{ ...styles.input, flex: 2, marginBottom: 0 }} placeholder="Search by title..." value={projectSearch} onChange={e => setProjectSearch(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectCourseFilter} onChange={e => setProjectCourseFilter(e.target.value)}>
                <option value="">All Courses</option>
                {allCourses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              <input type="date" style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectDateFilter} onChange={e => setProjectDateFilter(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectSortBy} onChange={e => setProjectSortBy(e.target.value)}>
                <option value="date">Sort by Date (newest)</option>
                <option value="rating">Sort by Rating (highest)</option>
              </select>
            </div>

            <div style={{ ...styles.card, backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <h4 style={{ margin: '0 0 10px', color: '#166534' }}>📌 Project Titles ({sortedProjects.length} results)</h4>
              {sortedProjects.length === 0
                ? <p style={{ color: '#64748b' }}>No projects match your criteria.</p>
                : <ul style={{ marginLeft: 20, marginBottom: 0 }}>
                  {sortedProjects.map(p => (
                    <li key={p.id}><strong>{p.title}</strong> — {getCourse(p.courseId)?.name}</li>
                  ))}
                </ul>
              }
            </div>

            <h3 style={{ color: '#1e293b', marginBottom: 12 }}>Project Details</h3>
            {sortedProjects.map(p => (
              <div key={p.id} style={{ ...styles.card, borderLeft: '5px solid #10b981' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ margin: '0 0 4px', color: '#1e293b' }}>{p.title}</h3>
                    <p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>{getCourse(p.courseId)?.name} | {p.creationDate} | by {p.creator}</p>
                    <p style={{ margin: 0, fontSize: 13 }}>{p.description}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end', marginLeft: 12 }}>
                    <StarRating rating={p.rating} />
                    <span style={{ fontSize: 12, color: '#64748b' }}>({p.rating}/5)</span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedProject(p)}>View Details</button>
                      <button
                        style={{ ...styles.btnSmallBlue, backgroundColor: (currentEmployer.favoriteProjects || []).includes(p.id) ? '#f59e0b' : '#94a3b8' }}
                        onClick={() => toggleFavoriteProject(p.id)}
                      >
                        {(currentEmployer.favoriteProjects || []).includes(p.id) ? '★' : '☆'}
                      </button>
                    </div>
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
                  <div key={p.id} style={{ borderBottom: '1px solid #e2e8f0', padding: '14px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{p.title}</strong>
                      <div style={{ fontSize: 12, color: '#64748b' }}>{getCourse(p.courseId)?.name} | {p.creationDate}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <StarRating rating={p.rating} />
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedProject(p)}>Details</button>
                      <button
                        style={{ ...styles.btnSmallBlue, backgroundColor: (currentEmployer.favoriteProjects || []).includes(p.id) ? '#f59e0b' : '#94a3b8' }}
                        onClick={() => toggleFavoriteProject(p.id)}
                      >
                        {(currentEmployer.favoriteProjects || []).includes(p.id) ? '★' : '☆'}
                      </button>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        {/* ===== PORTFOLIOS ===== */}
        {activeTab === 'portfolios' && (
          <div>
            <h1 style={styles.pageTitle}>Student Portfolios</h1>
            <div style={{ ...styles.card, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input style={{ ...styles.input, flex: 2, marginBottom: 0 }} placeholder="Search by name or email..." value={portfolioSearch} onChange={e => setPortfolioSearch(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={portfolioMajorFilter} onChange={e => setPortfolioMajorFilter(e.target.value)}>
                <option value="">All Majors</option>
                {[...new Set(initialStudents.map(s => s.major).filter(Boolean))].map(m => <option key={m}>{m}</option>)}
              </select>
              <input style={{ ...styles.input, flex: 1, marginBottom: 0 }} placeholder="Filter by skill..." value={portfolioSkillFilter} onChange={e => setPortfolioSkillFilter(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={portfolioSortBy} onChange={e => setPortfolioSortBy(e.target.value)}>
                <option value="count">Sort by Project Count</option>
                <option value="name">Sort by Name (A-Z)</option>
              </select>
            </div>

            <div style={{ ...styles.card, backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <h4 style={{ margin: '0 0 10px', color: '#166534' }}>📌 Portfolios ({sortedPortfolios.length} results)</h4>
              {sortedPortfolios.length === 0
                ? <p style={{ color: '#64748b' }}>No portfolios match your criteria.</p>
                : <ul style={{ marginLeft: 20, marginBottom: 0 }}>
                  {sortedPortfolios.map(s => (
                    <li key={s.id}><strong>{s.firstName} {s.lastName}</strong> ({s.major}) — {s.projectCount} projects</li>
                  ))}
                </ul>
              }
            </div>

            {sortedPortfolios.map(s => (
              <div key={s.id} style={{ ...styles.card, borderLeft: '5px solid #10b981' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ margin: '0 0 4px', color: '#1e293b' }}>{s.firstName} {s.lastName}</h3>
                    <p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>Major: {s.major || 'Not set'} | {s.email}</p>
                    <p style={{ margin: 0, fontSize: 13 }}>Skills: {(s.skills || []).join(', ') || 'None listed'}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#10b981' }}>{s.projectCount}<span style={{ fontSize: 12, fontWeight: 'normal', color: '#64748b' }}> projects</span></div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedPortfolio(s)}>View Portfolio</button>
                      <button
                        style={{ ...styles.btnSmallBlue, backgroundColor: (currentEmployer.favoritePortfolios || []).includes(s.id) ? '#f59e0b' : '#94a3b8' }}
                        onClick={() => toggleFavoritePortfolio(s.id)}
                      >
                        {(currentEmployer.favoritePortfolios || []).includes(s.id) ? '★' : '☆'}
                      </button>
                    </div>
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
              <input style={styles.input} placeholder="Search by name or course..." value={instructorSearch} onChange={e => setInstructorSearch(e.target.value)} />
              {initialInstructors
                .filter(ins =>
                  `${ins.firstName} ${ins.lastName}`.toLowerCase().includes(instructorSearch.toLowerCase()) ||
                  ins.email.toLowerCase().includes(instructorSearch.toLowerCase()) ||
                  ins.linkedCourses.some(cid => getCourse(cid)?.name.toLowerCase().includes(instructorSearch.toLowerCase()))
                )
                .map(ins => (
                  <div key={ins.id} style={{ ...styles.listRow, borderLeft: '4px solid #10b981' }}>
                    <div>
                      <strong>{ins.firstName} {ins.lastName}</strong>
                      <div style={{ fontSize: 13, color: '#64748b' }}>{ins.email}</div>
                      <div style={{ fontSize: 12, marginTop: 2 }}>
                        Courses: {ins.linkedCourses.map(cid => getCourse(cid)?.name).filter(Boolean).join(', ')}
                      </div>
                    </div>
                    <button style={styles.btnSmallBlue} onClick={() => setSelectedInstructor(ins)}>View Profile</button>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        {/* ===== FAVORITES ===== */}
        {activeTab === 'favorites' && (
          <div>
            <h1 style={styles.pageTitle}>My Favorites</h1>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>★ Favorite Projects ({favoriteProjectsList.length})</h3>
              {favoriteProjectsList.length === 0
                ? <p style={{ color: '#94a3b8' }}>No favorite projects yet. Browse projects and click ☆ to add them.</p>
                : favoriteProjectsList.map(p => (
                  <div key={p.id} style={styles.listRow}>
                    <div>
                      <strong>{p.title}</strong>
                      <div style={{ fontSize: 13, color: '#64748b' }}>{getCourse(p.courseId)?.name} | by {p.creator}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedProject(p)}>View</button>
                      <button style={styles.btnSmallDanger} onClick={() => toggleFavoriteProject(p.id)}>Remove</button>
                    </div>
                  </div>
                ))
              }
            </div>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>★ Favorite Portfolios ({favoritePortfoliosList.length})</h3>
              {favoritePortfoliosList.length === 0
                ? <p style={{ color: '#94a3b8' }}>No favorite portfolios yet. Browse portfolios and click ☆ to add them.</p>
                : favoritePortfoliosList.map(s => (
                  <div key={s.id} style={styles.listRow}>
                    <div>
                      <strong>{s.firstName} {s.lastName}</strong>
                      <div style={{ fontSize: 13, color: '#64748b' }}>Major: {s.major} | {s.projectCount} projects</div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedPortfolio(s)}>View</button>
                      <button style={styles.btnSmallDanger} onClick={() => toggleFavoritePortfolio(s.id)}>Remove</button>
                    </div>
                  </div>
                ))
              }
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
                    style={{ ...styles.conversationItem, backgroundColor: selectedChatUser?.email === conv.email ? '#dcfce7' : 'transparent' }}
                    onClick={() => setSelectedChatUser(conv)}
                  >
                    <div style={styles.convAvatar}>{conv.name[0]?.toUpperCase()}</div>
                    <span style={{ fontWeight: 500, fontSize: 14 }}>{conv.name}</span>
                  </div>
                ))
              }
              {/* Start a new chat with any student or instructor */}
              {chatSearch.trim() !== '' && (() => {
                const allPeople = [...initialStudents, ...initialInstructors];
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
                        style={{ ...styles.conversationItem, backgroundColor: selectedChatUser?.email === p.email ? '#dcfce7' : '#f8fafc' }}
                        onClick={() => setSelectedChatUser({ email: p.email, name: `${p.firstName} ${p.lastName}` })}
                      >
                        <div style={{ ...styles.convAvatar, backgroundColor: '#3b82f6' }}>{p.firstName[0]?.toUpperCase()}</div>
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
                    {getChatHistory(selectedChatUser.email).map(msg => (
                      <div key={msg.id} style={{
                        ...styles.messageBubble,
                        alignSelf: msg.from === currentEmployer.email ? 'flex-end' : 'flex-start',
                        backgroundColor: msg.from === currentEmployer.email ? '#10b981' : '#334155',
                      }}>
                        <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 2 }}>
                          {msg.from === currentEmployer.email ? 'You' : selectedChatUser.name}
                        </div>
                        <div>{msg.content}</div>
                        <div style={{ fontSize: 10, marginTop: 4, color: '#d1fae5' }}>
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
              <div key={n.id} style={{ ...styles.card, borderLeft: n.read ? '4px solid #cbd5e1' : '4px solid #10b981', backgroundColor: n.read ? 'white' : '#f0fdf4' }}>
                <p style={{ fontWeight: n.read ? 'normal' : 600, marginBottom: 6 }}>{n.text}</p>
                <p style={{ fontSize: 12, color: '#64748b', marginBottom: 10 }}>{n.date}</p>
                <button style={styles.btnSmallBlue} onClick={() => toggleRead(n.id)}>
                  {n.read ? 'Mark Unread' : 'Mark Read'}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* ===== SETTINGS ===== */}
        {activeTab === 'settings' && (
          <div>
            <h1 style={styles.pageTitle}>Settings</h1>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Account</h3>
              <p><strong>Company:</strong> {currentEmployer.companyName}</p>
              <p><strong>Email:</strong> {currentEmployer.email}</p>
              <p><strong>Status:</strong> <span style={{ color: '#10b981', fontWeight: 600 }}>{currentEmployer.status.toUpperCase()}</span></p>
            </div>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Notifications</h3>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input type="checkbox" checked={notificationsEnabled} onChange={() => setNotificationsEnabled(!notificationsEnabled)} style={{ width: 16, height: 16 }} />
                <span>Enable notifications</span>
              </label>
              <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 8 }}>Turn off to stop receiving all notifications.</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// ========== STYLES ==========
const styles = {
  center: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f0fdf8' },
  cardSmall: { width: 420, padding: 36, backgroundColor: 'white', borderRadius: 16, boxShadow: '0 10px 40px -5px rgba(0,0,0,0.12)' },
  authHeader: { textAlign: 'center', marginBottom: 24 },
  authIcon: { fontSize: 40, marginBottom: 8 },
  authTitle: { margin: '0 0 4px', color: '#1e293b', fontSize: 24, fontWeight: 700 },
  authSub: { margin: 0, color: '#64748b', fontSize: 14 },
  app: { display: 'flex', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' },
  sidebar: { width: 260, backgroundColor: '#064e3b', padding: '0', display: 'flex', flexDirection: 'column', flexShrink: 0, overflowY: 'auto' },
  sidebarHeader: { padding: '24px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' },
  sidebarAvatar: { width: 52, height: 52, borderRadius: 10, backgroundColor: '#10b981', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700, margin: '0 auto 8px' },
  sidebarTitle: { margin: '0 0 2px', color: 'white', fontSize: 15, fontWeight: 700 },
  sidebarName: { margin: '0 0 2px', color: '#6ee7b7', fontSize: 13 },
  sidebarEmail: { margin: 0, color: '#34d399', fontSize: 11 },
  sidebarBtn: { backgroundColor: 'transparent', color: '#a7f3d0', border: 'none', padding: '10px 20px', textAlign: 'left', fontSize: 13, cursor: 'pointer', fontWeight: 500 },
  sidebarActive: { backgroundColor: '#10b981', color: 'white', border: 'none', padding: '10px 20px', textAlign: 'left', fontSize: 13, cursor: 'pointer', fontWeight: 600 },
  content: { flex: 1, padding: 32, backgroundColor: '#f8fafc', overflowY: 'auto' },
  pageTitle: { fontSize: 26, fontWeight: 700, color: '#1e293b', marginBottom: 24, borderLeft: '5px solid #10b981', paddingLeft: 16, marginTop: 0 },
  sectionTitle: { fontSize: 15, fontWeight: 700, color: '#1e293b', marginBottom: 16, marginTop: 0 },
  card: { backgroundColor: 'white', padding: 24, borderRadius: 16, marginBottom: 24, border: '1px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  input: { width: '100%', padding: 11, marginBottom: 12, borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#1e293b', fontSize: 14, boxSizing: 'border-box' },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#475569', marginBottom: 4 },
  btnPrimary: { backgroundColor: '#10b981', color: 'white', padding: '10px 20px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 600, width: '100%', fontSize: 15 },
  btnGreen: { backgroundColor: '#10b981', color: 'white', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 500 },
  btnSecondary: { backgroundColor: '#e2e8f0', color: '#1e293b', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 500 },
  btnSmallBlue: { backgroundColor: '#10b981', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6, fontWeight: 500 },
  btnSmallGreen: { backgroundColor: '#06b6d4', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6 },
  btnSmallDanger: { backgroundColor: '#ef4444', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6 },
  link: { color: '#10b981', cursor: 'pointer', textDecoration: 'underline', marginTop: 12, textAlign: 'center', fontSize: 14 },
  toast: { position: 'fixed', bottom: 24, right: 24, padding: '12px 24px', borderRadius: 10, color: 'white', zIndex: 2000, boxShadow: '0 4px 20px rgba(0,0,0,0.2)', fontWeight: 500 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 16, marginBottom: 24 },
  statCard: { backgroundColor: 'white', padding: '18px 14px', borderRadius: 14, border: '1px solid #e2e8f0', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  badgePill: { display: 'inline-flex', alignItems: 'center', padding: '2px 8px', borderRadius: 999, fontSize: 11, fontWeight: 500, backgroundColor: '#f1f5f9', color: '#64748b' },
  listRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f5f9', gap: 8, flexWrap: 'wrap' },
  infoRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: 12, paddingBottom: 12, borderBottom: '1px solid #f1f5f9' },
  avatarPlaceholder: { width: 80, height: 80, borderRadius: 10, backgroundColor: '#10b981', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700 },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.55)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modalContent: { backgroundColor: 'white', padding: 28, borderRadius: 16, maxWidth: 500, width: '90%', maxHeight: '80vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
  messagesContainer: { display: 'flex', height: 'calc(100vh - 180px)', gap: 20 },
  conversationsList: { width: 240, backgroundColor: 'white', borderRadius: 16, padding: 16, overflowY: 'auto', border: '1px solid #e2e8f0', flexShrink: 0 },
  conversationItem: { padding: '10px 8px', borderRadius: 8, marginBottom: 4, cursor: 'pointer', display: 'flex', alignItems: 'center' },
  chatArea: { flex: 1, backgroundColor: 'white', borderRadius: 16, display: 'flex', flexDirection: 'column', border: '1px solid #e2e8f0', overflow: 'hidden' },
  chatHeader: { padding: 16, borderBottom: '1px solid #e2e8f0', backgroundColor: '#f0fdf4' },
  chatHistory: { flex: 1, padding: 16, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 },
  messageBubble: { maxWidth: '70%', padding: '10px 14px', borderRadius: 14, wordBreak: 'break-word', color: 'white' },
  messageInputArea: { display: 'flex', gap: 8, padding: 16, borderTop: '1px solid #e2e8f0', backgroundColor: '#f0fdf4' },
  convAvatar: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#10b981', color: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, marginRight: 8, flexShrink: 0 },
};
