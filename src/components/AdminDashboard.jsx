// src/components/AdminDashboard.js
import React, { useState } from 'react';

// ========== DUMMY DATA ==========

const initialAdmins = [
  { id: 'a1', username: 'admin', email: 'admin@guc.edu.eg', password: 'admin123', role: 'admin', isActive: true }
];

const initialStudents = [
  // Computer Science (6)
  { id: 'u1', firstName: 'Mariam', lastName: 'Khalil', email: 'mariam.khalil@guc.edu.eg', role: 'student', isActive: true, major: 'Computer Science', skills: ['React','Java','Python'], completedInternships: [] },
  { id: 'u2', firstName: 'Ahmed', lastName: 'Ali', email: 'ahmed.ali@guc.edu.eg', role: 'student', isActive: true, major: 'Computer Science', skills: ['Java','Spring'], completedInternships: [] },
  { id: 'u3', firstName: 'Sara', lastName: 'Hassan', email: 'sara.hassan@guc.edu.eg', role: 'student', isActive: true, major: 'Computer Science', skills: ['Python','Data Science'], completedInternships: [] },
  { id: 'u4', firstName: 'Mostafa', lastName: 'Ibrahim', email: 'mostafa.ibrahim@guc.edu.eg', role: 'student', isActive: true, major: 'Computer Science', skills: ['C++','Embedded'], completedInternships: [] },
  { id: 'u5', firstName: 'Nada', lastName: 'Sherif', email: 'nada.sherif@guc.edu.eg', role: 'student', isActive: true, major: 'Computer Science', skills: ['UI/UX','Figma'], completedInternships: [] },
  { id: 'u6', firstName: 'Omar', lastName: 'Tarek', email: 'omar.tarek@guc.edu.eg', role: 'student', isActive: true, major: 'Computer Science', skills: ['React','Node.js'], completedInternships: [] },
  // Mechatronics (6)
  { id: 'u7', firstName: 'Laila', lastName: 'Said', email: 'laila.said@guc.edu.eg', role: 'student', isActive: false, major: 'Mechatronics', skills: ['C++','ROS'], completedInternships: [] },
  { id: 'u8', firstName: 'Youssef', lastName: 'Emad', email: 'youssef.emad@guc.edu.eg', role: 'student', isActive: true, major: 'Mechatronics', skills: ['Python','MATLAB'], completedInternships: [] },
  { id: 'u9', firstName: 'Nour', lastName: 'Hassan', email: 'nour.hassan@guc.edu.eg', role: 'student', isActive: true, major: 'Mechatronics', skills: ['SolidWorks','PLC'], completedInternships: [] },
  { id: 'u10', firstName: 'Karim', lastName: 'Adel', email: 'karim.adel@guc.edu.eg', role: 'student', isActive: true, major: 'Mechatronics', skills: ['C#','Unity'], completedInternships: [] },
  { id: 'u11', firstName: 'Menna', lastName: 'Tamer', email: 'menna.tamer@guc.edu.eg', role: 'student', isActive: true, major: 'Mechatronics', skills: ['ROS','Gazebo'], completedInternships: [] },
  { id: 'u12', firstName: 'Saif', lastName: 'El-Din', email: 'saif.el-din@guc.edu.eg', role: 'student', isActive: true, major: 'Mechatronics', skills: ['PCB Design'], completedInternships: [] },
  // Electronics (6)
  { id: 'u13', firstName: 'Farida', lastName: 'Ayman', email: 'farida.ayman@guc.edu.eg', role: 'student', isActive: true, major: 'Electronics', skills: ['VHDL','FPGA'], completedInternships: [] },
  { id: 'u14', firstName: 'Omar', lastName: 'Hany', email: 'omar.hany@guc.edu.eg', role: 'student', isActive: true, major: 'Electronics', skills: ['Circuit Design'], completedInternships: [] },
  { id: 'u15', firstName: 'Laila', lastName: 'Nour', email: 'laila.nour@guc.edu.eg', role: 'student', isActive: true, major: 'Electronics', skills: ['Embedded C','STM32'], completedInternships: [] },
  { id: 'u16', firstName: 'Khaled', lastName: 'Hassan', email: 'khaled.hassan@guc.edu.eg', role: 'student', isActive: true, major: 'Electronics', skills: ['PCB','Altium'], completedInternships: [] },
  { id: 'u17', firstName: 'Eman', lastName: 'Adel', email: 'eman.adel@guc.edu.eg', role: 'student', isActive: true, major: 'Electronics', skills: ['Matlab','Signal Processing'], completedInternships: [] },
  { id: 'u18', firstName: 'Ammar', lastName: 'Yasser', email: 'ammar.yasser@guc.edu.eg', role: 'student', isActive: true, major: 'Electronics', skills: ['Arduino','IoT'], completedInternships: [] },
  // Industrial (6)
  { id: 'u19', firstName: 'Salma', lastName: 'Ahmed', email: 'salma.ahmed@guc.edu.eg', role: 'student', isActive: true, major: 'Industrial', skills: ['Supply Chain','SAP'], completedInternships: [] },
  { id: 'u20', firstName: 'Rana', lastName: 'Hany', email: 'rana.hany@guc.edu.eg', role: 'student', isActive: true, major: 'Industrial', skills: ['Lean Six Sigma'], completedInternships: [] },
  { id: 'u21', firstName: 'Seif', lastName: 'Ali', email: 'seif.ali@guc.edu.eg', role: 'student', isActive: true, major: 'Industrial', skills: ['Production Planning','ERP'], completedInternships: [] },
  { id: 'u22', firstName: 'Mayar', lastName: 'Nabil', email: 'mayar.nabil@guc.edu.eg', role: 'student', isActive: true, major: 'Industrial', skills: ['Operations Research'], completedInternships: [] },
  { id: 'u23', firstName: 'Yassin', lastName: 'Ibrahim', email: 'yassin.ibrahim@guc.edu.eg', role: 'student', isActive: true, major: 'Industrial', skills: ['Quality Control'], completedInternships: [] },
  { id: 'u24', firstName: 'Heba', lastName: 'Sherif', email: 'heba.sherif@guc.edu.eg', role: 'student', isActive: true, major: 'Industrial', skills: ['Safety Management'], completedInternships: [] },
  // Business Informatics (6)
  { id: 'u25', firstName: 'Mariam', lastName: 'Adel', email: 'mariam.adel@guc.edu.eg', role: 'student', isActive: true, major: 'Business Informatics', skills: ['SQL','Tableau'], completedInternships: [] },
  { id: 'u26', firstName: 'Ahmed', lastName: 'Said', email: 'ahmed.said@guc.edu.eg', role: 'student', isActive: true, major: 'Business Informatics', skills: ['ERP','SAP'], completedInternships: [] },
  { id: 'u27', firstName: 'Nada', lastName: 'Ali', email: 'nada.ali@guc.edu.eg', role: 'student', isActive: true, major: 'Business Informatics', skills: ['Python','Data Analysis'], completedInternships: [] },
  { id: 'u28', firstName: 'George', lastName: 'Magdy', email: 'george.magdy@guc.edu.eg', role: 'student', isActive: true, major: 'Business Informatics', skills: ['Power BI','Excel'], completedInternships: [] },
  { id: 'u29', firstName: 'Magy', lastName: 'Ashraf', email: 'magy.ashraf@guc.edu.eg', role: 'student', isActive: true, major: 'Business Informatics', skills: ['CRM','Salesforce'], completedInternships: [] },
  { id: 'u30', firstName: 'Fady', lastName: 'Samy', email: 'fady.samy@guc.edu.eg', role: 'student', isActive: true, major: 'Business Informatics', skills: ['Blockchain'], completedInternships: [] },
];

const initialInstructors = [
  { id: 'ins1', firstName: 'Ahmed', lastName: 'Hassan', email: 'ahmed.hassan@guc.edu.eg', role: 'instructor', isActive: true, biography: 'PhD in CS from MIT. Expert in AI.', researchInterests: 'AI, ML', educationBackground: 'PhD CS MIT', linkedCourses: ['c1','c5'], linkRequests: [] },
  { id: 'ins2', firstName: 'Mona', lastName: 'Lotfy', email: 'mona.lotfy@guc.edu.eg', role: 'instructor', isActive: true, biography: 'Expert in HCI.', researchInterests: 'HCI, UI/UX', educationBackground: 'MSc HCI UCL', linkedCourses: ['c4','c5'], linkRequests: [{ id: 'lr1', courseId: 'c3', action: 'link', date: '2026-04-10' }] },
  { id: 'ins3', firstName: 'Karim', lastName: 'Nabil', email: 'karim.nabil@guc.edu.eg', role: 'instructor', isActive: true, biography: 'Embedded systems specialist.', researchInterests: 'IoT', educationBackground: 'MSc TU Berlin', linkedCourses: ['c5'], linkRequests: [{ id: 'lr2', courseId: 'c2', action: 'unlink', date: '2026-04-11' }] },
  { id: 'ins4', firstName: 'Dina', lastName: 'Sherif', email: 'dina.sherif@guc.edu.eg', role: 'instructor', isActive: true, biography: 'Expert in cloud computing.', researchInterests: 'Cloud, Distributed Systems', educationBackground: 'PhD U of Toronto', linkedCourses: ['c8'], linkRequests: [] },
  { id: 'ins5', firstName: 'Tamer', lastName: 'Adel', email: 'tamer.adel@guc.edu.eg', role: 'instructor', isActive: true, biography: 'Cybersecurity researcher.', researchInterests: 'Security, Cryptography', educationBackground: 'MSc Uni of Oxford', linkedCourses: ['c9'], linkRequests: [] },
  { id: 'ins6', firstName: 'Ghada', lastName: 'Hany', email: 'ghada.hany@guc.edu.eg', role: 'instructor', isActive: true, biography: 'Data science and ML lecturer.', researchInterests: 'Deep Learning', educationBackground: 'PhD Stanford', linkedCourses: ['c7'], linkRequests: [{ id: 'lr3', courseId: 'c6', action: 'link', date: '2026-04-12' }] },
  { id: 'ins7', firstName: 'Walid', lastName: 'Nabil', email: 'walid.nabil@guc.edu.eg', role: 'instructor', isActive: true, biography: 'Mobile development expert.', researchInterests: 'Flutter, React Native', educationBackground: 'MSc NTNU', linkedCourses: ['c5'], linkRequests: [] },
  { id: 'ins8', firstName: 'Heba', lastName: 'Ibrahim', email: 'heba.ibrahim@guc.edu.eg', role: 'instructor', isActive: true, biography: 'Computer networks specialist.', researchInterests: 'Network Security', educationBackground: 'PhD Cairo University', linkedCourses: ['c8'], linkRequests: [] },
  { id: 'ins9', firstName: 'Khaled', lastName: 'Ali', email: 'khaled.ali@guc.edu.eg', role: 'instructor', isActive: true, biography: 'Software engineering professor.', researchInterests: 'Agile, Devops', educationBackground: 'MSc UBC', linkedCourses: ['c1'], linkRequests: [] },
  { id: 'ins10', firstName: 'Eman', lastName: 'Sherif', email: 'eman.sherif@guc.edu.eg', role: 'instructor', isActive: true, biography: 'Embedded systems and IoT.', researchInterests: 'Embedded AI', educationBackground: 'PhD ASU', linkedCourses: ['c10'], linkRequests: [] },
];

const initialCompanies = [
  { id: 'e1', companyName: 'Google', email: 'google@gmail.com', password: '123456', role: 'employer', biography: 'Tech Company', address: 'Cairo', contact: '+20 111111111', locationLink: 'https://maps.google.com', taxFile: 'tax_google.pdf', logo: '🏢', status: 'approved', isActive: true },
  { id: 'e2', companyName: 'Instabug', email: 'instabug@instabug.com', password: '123', role: 'employer', biography: 'Mobile debugging platform', address: 'Maadi, Cairo', contact: '+20 22222222', locationLink: '', taxFile: 'tax_instabug.pdf', logo: '', status: 'approved', isActive: true },
  { id: 'e3', companyName: 'Microsoft Egypt', email: 'ms@microsoft.com', password: 'ms123', role: 'employer', biography: 'Global tech company', address: 'Cairo', contact: '+20 333333333', locationLink: '', taxFile: 'tax_microsoft.pdf', logo: '', status: 'pending', isActive: true },
  { id: 'e4', companyName: 'Valeo', email: 'valeo@valeo.com', password: '123', role: 'employer', biography: 'Automotive tech', address: '6th October City', contact: '+20 44444444', locationLink: '', taxFile: 'tax_valeo.pdf', logo: '', status: 'approved', isActive: true },
  { id: 'e5', companyName: 'Vodafone Egypt', email: 'vodafone@vodafone.com', password: '123', role: 'employer', biography: 'Telecoms', address: 'Smart Village', contact: '+20 55555555', locationLink: '', taxFile: 'tax_vodafone.pdf', logo: '', status: 'pending', isActive: true },
  { id: 'e6', companyName: 'Orange Egypt', email: 'orange@orange.com', password: '123', role: 'employer', biography: 'Telecoms', address: 'Cairo', contact: '+20 66666666', locationLink: '', taxFile: 'tax_orange.pdf', logo: '', status: 'approved', isActive: true },
  { id: 'e7', companyName: 'Talabat', email: 'talabat@talabat.com', password: '123', role: 'employer', biography: 'Food delivery', address: 'New Cairo', contact: '+20 77777777', locationLink: '', taxFile: 'tax_talabat.pdf', logo: '', status: 'approved', isActive: true },
  { id: 'e8', companyName: 'Careem', email: 'careem@careem.com', password: '123', role: 'employer', biography: 'Ride-hailing', address: 'DIFC', contact: '+20 88888888', locationLink: '', taxFile: 'tax_careem.pdf', logo: '', status: 'pending', isActive: true },
  { id: 'e9', companyName: 'Swvl', email: 'swvl@swvl.com', password: '123', role: 'employer', biography: 'Mass transit', address: 'Cairo', contact: '+20 99999999', locationLink: '', taxFile: 'tax_swvl.pdf', logo: '', status: 'pending', isActive: true },
  { id: 'e10', companyName: 'IBM Egypt', email: 'ibm@ibm.com', password: '123', role: 'employer', biography: 'Tech consulting', address: 'Smart Village', contact: '+20 101010101', locationLink: '', taxFile: 'tax_ibm.pdf', logo: '', status: 'approved', isActive: true },
];

const initialCourses = [
  { id: 'c1', code: 'CSEN603', name: 'Software Engineering', isActive: true },
  { id: 'c2', code: 'CSEN704', name: 'Advanced Programming', isActive: true },
  { id: 'c3', code: 'CSEN606', name: 'Data Visualization', isActive: true },
  { id: 'c4', code: 'CSEN501', name: 'Web Development', isActive: true },
  { id: 'c5', code: 'CSEN502', name: 'Mobile Development', isActive: true },
  { id: 'c6', code: 'CSEN503', name: 'Database Systems', isActive: true },
  { id: 'c7', code: 'CSEN504', name: 'Machine Learning', isActive: true },
  { id: 'c8', code: 'CSEN505', name: 'Computer Networks', isActive: true },
  { id: 'c9', code: 'CSEN506', name: 'Operating Systems', isActive: true },
  { id: 'c10', code: 'BP000', name: 'Bachelor Project', isActive: true },
];

const initialProjects = [
  { id: 'p1', title: 'DB Engine', description: 'High-performance database engine', course: 'CSEN603', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Java','SQL'], creationDate: '2026-04-10', rating: 4.2, isFlagged: true, flagReason: 'Missing citations', isActive: false, appeals: [{ id: 'ap1', message: 'Citations were included in bibliography. Please review.', date: '2026-04-13' }] },
  { id: 'p2', title: 'Smart Robot', description: 'Autonomous navigation robot', course: 'Bachelor Project', creator: 'omar.tarek@guc.edu.eg', visibility: 'Public', languages: ['Python','C++'], creationDate: '2026-03-15', rating: 4.8, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p3', title: 'E-Learning Platform', description: 'Online course management system', course: 'CSEN704', creator: 'laila.said@guc.edu.eg', visibility: 'Public', languages: ['React','Node.js'], creationDate: '2026-02-20', rating: 4.5, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p4', title: 'COVID-19 Dashboard', description: 'Real-time data visualisation', course: 'CSEN606', creator: 'youssef.emad@guc.edu.eg', visibility: 'Public', languages: ['Python','Dash'], creationDate: '2026-01-05', rating: 3.9, isFlagged: true, flagReason: 'Plagiarism detected', isActive: false, appeals: [] },
  { id: 'p5', title: 'Fitness Tracker App', description: 'Mobile app for workouts', course: 'Bachelor Project', creator: 'nour.hassan@guc.edu.eg', visibility: 'Public', languages: ['Flutter','Firebase'], creationDate: '2026-04-01', rating: 4.9, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p6', title: 'AI-Powered Code Reviewer', description: 'GPT-based code review tool', course: 'CSEN504', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Python','OpenAI'], creationDate: '2026-03-01', rating: 4.9, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p7', title: 'Real-Time Chat App', description: 'WebSocket chat with React', course: 'CSEN501', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['React','Socket.io'], creationDate: '2026-02-10', rating: 4.7, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p8', title: 'Blockchain Voting System', description: 'Ethereum DApp', course: 'CSEN503', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Private', languages: ['Solidity','Web3'], creationDate: '2026-03-15', rating: 4.8, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p9', title: 'Fitness Tracker Backend', description: 'REST API for fitness app', course: 'Bachelor Project', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Node.js','MongoDB'], creationDate: '2026-04-05', rating: 4.5, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p10', title: 'Smart Home Dashboard', description: 'IoT dashboard for home automation', course: 'CSEN505', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['React','MQTT'], creationDate: '2026-03-20', rating: 4.6, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p11', title: 'Inventory Management System', description: 'ERP module for warehouses', course: 'CSEN603', creator: 'salma.ahmed@guc.edu.eg', visibility: 'Private', languages: ['Java','Spring'], creationDate: '2026-03-10', rating: 4.0, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p12', title: 'Autonomous Drone Navigation', description: 'Simulation in Gazebo', course: 'Bachelor Project', creator: 'saif.el-din@guc.edu.eg', visibility: 'Public', languages: ['Python','ROS'], creationDate: '2026-02-01', rating: 4.7, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p13', title: 'Stock Market Predictor', description: 'ML-based stock forecasting', course: 'CSEN504', creator: 'sara.hassan@guc.edu.eg', visibility: 'Public', languages: ['Python','TensorFlow'], creationDate: '2026-04-12', rating: 4.3, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p14', title: 'Library Management System', description: 'Web app for library', course: 'CSEN603', creator: 'ahmed.ali@guc.edu.eg', visibility: 'Public', languages: ['PHP','MySQL'], creationDate: '2026-01-20', rating: 3.8, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
  { id: 'p15', title: 'Medical Diagnosis Assistant', description: 'AI for symptom checking', course: 'CSEN504', creator: 'nada.ali@guc.edu.eg', visibility: 'Public', languages: ['Python','Flask'], creationDate: '2026-03-25', rating: 4.4, isFlagged: false, flagReason: '', isActive: true, appeals: [] },
];

const initialInternships = [
  { id: 'i1', title: 'React Developer Intern', company: 'Google', employerId: 'e1', duration: '3 months', datePosted: '2026-04-01', deadline: '2026-06-01', status: 'hiring', applications: [{ id: 'app1', studentEmail: 'mariam.khalil@guc.edu.eg', status: 'accepted', date: '2026-04-05' }] },
  { id: 'i2', title: 'Backend Engineer Intern', company: 'Google', employerId: 'e1', duration: '4 months', datePosted: '2026-04-10', deadline: '2026-06-10', status: 'hiring', applications: [{ id: 'app2', studentEmail: 'omar.tarek@guc.edu.eg', status: 'pending', date: '2026-04-12' }] },
  { id: 'i3', title: 'Cloud Intern', company: 'Google', employerId: 'e1', duration: '3 months', datePosted: '2026-03-20', deadline: '2026-05-20', status: 'hiring', applications: [] },
  { id: 'i4', title: 'Data Science Intern', company: 'Microsoft Egypt', employerId: 'e3', duration: '6 months', datePosted: '2026-03-15', deadline: '2026-05-30', status: 'filled', applications: [] },
  { id: 'i5', title: 'Mobile Dev Intern', company: 'Instabug', employerId: 'e2', duration: '2 months', datePosted: '2026-04-05', deadline: '2026-05-15', status: 'hiring', applications: [] },
  { id: 'i6', title: 'Frontend Intern', company: 'Valeo', employerId: 'e4', duration: '3 months', datePosted: '2026-04-12', deadline: '2026-06-12', status: 'hiring', applications: [] },
  { id: 'i7', title: 'Embedded Systems Intern', company: 'Valeo', employerId: 'e4', duration: '3 months', datePosted: '2026-03-25', deadline: '2026-05-25', status: 'hiring', applications: [] },
  { id: 'i8', title: 'Network Engineering Intern', company: 'Vodafone Egypt', employerId: 'e5', duration: '2 months', datePosted: '2026-04-08', deadline: '2026-06-08', status: 'hiring', applications: [] },
  { id: 'i9', title: 'Data Analyst Intern', company: 'Orange Egypt', employerId: 'e6', duration: '3 months', datePosted: '2026-04-01', deadline: '2026-06-01', status: 'hiring', applications: [] },
  { id: 'i10', title: 'Backend Intern', company: 'Talabat', employerId: 'e7', duration: '3 months', datePosted: '2026-03-10', deadline: '2026-05-10', status: 'filled', applications: [] },
  { id: 'i11', title: 'Security Intern', company: 'IBM Egypt', employerId: 'e10', duration: '4 months', datePosted: '2026-04-15', deadline: '2026-06-15', status: 'hiring', applications: [] },
  { id: 'i12', title: 'UI/UX Intern', company: 'Instabug', employerId: 'e2', duration: '2 months', datePosted: '2026-04-18', deadline: '2026-05-30', status: 'hiring', applications: [] },
  { id: 'i13', title: 'DevOps Intern', company: 'Google', employerId: 'e1', duration: '3 months', datePosted: '2026-03-20', deadline: '2026-05-20', status: 'hiring', applications: [] },
  { id: 'i14', title: 'Product Management Intern', company: 'Google', employerId: 'e1', duration: '2 months', datePosted: '2026-04-22', deadline: '2026-06-05', status: 'hiring', applications: [] },
  { id: 'i15', title: 'AI Research Intern', company: 'Microsoft Egypt', employerId: 'e3', duration: '6 months', datePosted: '2026-03-01', deadline: '2026-04-30', status: 'filled', applications: [] },
];

const initialNotifications = [
  { id: 1, text: 'StartupX has applied to use the platform.', read: false, date: '2026-04-12', type: 'employer' },
  { id: 2, text: 'Microsoft Egypt has applied to use the platform.', read: false, date: '2026-04-11', type: 'employer' },
  { id: 3, text: 'Dr. Mona Lotfy requests to link to Data Visualization (CSEN606).', read: false, date: '2026-04-10', type: 'link_request' },
  { id: 4, text: 'Dr. Karim Nabil requests to unlink from Advanced Programming (CSEN704).', read: true, date: '2026-04-09', type: 'link_request' },
  { id: 5, text: 'Project "DB Engine" was flagged: Missing citations.', read: true, date: '2026-04-08', type: 'flag' },
  { id: 6, text: 'Project "COVID-19 Dashboard" was flagged: Plagiarism detected.', read: false, date: '2026-04-07', type: 'flag' },
  { id: 7, text: 'Careem has applied to use the platform.', read: false, date: '2026-04-13', type: 'employer' },
  { id: 8, text: 'Swvl has applied to use the platform.', read: false, date: '2026-04-14', type: 'employer' },
  { id: 9, text: 'Dr. Ghada Hany requests to link to Database Systems (CSEN503).', read: false, date: '2026-04-12', type: 'link_request' },
  { id: 10, text: 'New appeal on "DB Engine": Citations were included in bibliography.', read: false, date: '2026-04-13', type: 'appeal' },
  { id: 11, text: 'Vodafone Egypt has applied to use the platform.', read: true, date: '2026-04-10', type: 'employer' },
  { id: 12, text: 'Orange Egypt has applied to use the platform.', read: true, date: '2026-04-11', type: 'employer' },
];

// ========== STAR RATING COMPONENT ==========
const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(<span key={i} style={{ color: '#f59e0b', fontSize: 16 }}>{i <= Math.floor(rating) ? '★' : '☆'}</span>);
  }
  return <>{stars}</>;
};

// ========== MAIN COMPONENT ==========
export default function AdminDashboard({ currentUser, onLogout }) {

  
 // ---- Current admin (injected by App.jsx) ----
  const matchedAdmin = initialAdmins.find(a => a.email === currentUser?.email);
  const [currentAdmin, setCurrentAdmin] = useState(matchedAdmin || null);

  // ---- Data State ----
  const [admins, setAdmins] = useState(initialAdmins);
  const [students, setStudents] = useState(initialStudents);
  const [instructors, setInstructors] = useState(initialInstructors);
  const [companies, setCompanies] = useState(initialCompanies);
  const [courses, setCourses] = useState(initialCourses);
  const [projects, setProjects] = useState(initialProjects);
  const [internships] = useState(initialInternships);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [toast, setToast] = useState(null);

  // ---- UI State ----
  const [activeTab, setActiveTab] = useState('dashboard');

  // ---- Users Tab ----
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [newAdminForm, setNewAdminForm] = useState({ username: '', email: '', password: '' });
  const [showAdminForm, setShowAdminForm] = useState(false);

  // ---- Employers Tab ----
  const [selectedEmployer, setSelectedEmployer] = useState(null);

  // ---- Courses Tab ----
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseForm, setCourseForm] = useState({ name: '', code: '' });

  // ---- Projects Tab ----
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCourseFilter, setProjectCourseFilter] = useState('');
  const [projectDateFilter, setProjectDateFilter] = useState('');
  const [projectSortBy, setProjectSortBy] = useState('date');
  const [selectedProject, setSelectedProject] = useState(null);
  const [flagModal, setFlagModal] = useState({ open: false, projectId: null, reason: '' });
  const [projectView, setProjectView] = useState('all'); // 'all' | 'flagged' | 'appeals'

  // ---- Portfolios Tab ----
  const [portfolioSearch, setPortfolioSearch] = useState('');
  const [portfolioMajorFilter, setPortfolioMajorFilter] = useState('');
  const [portfolioSkillFilter, setPortfolioSkillFilter] = useState('');
  const [portfolioSortBy, setPortfolioSortBy] = useState('count');
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);

  // ---- Instructors Tab ----
  const [instructorSearch, setInstructorSearch] = useState('');
  const [selectedInstructor, setSelectedInstructor] = useState(null);

  // ========== HELPERS ==========
  const showToast = (text, type = 'info') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3000);
  };

  const addNotif = (text, type = 'info') => {
    if (!notificationsEnabled) return;
    setNotifications(prev => [{ id: Date.now(), text, read: false, date: new Date().toISOString().split('T')[0], type }, ...prev]);
    showToast(text, 'notification');
  };

  const getCourseById = (id) => courses.find(c => c.id === id);
  const getCourseByName = (name) => courses.find(c => c.name === name || c.code === name);

  // ========== AUTH ==========
  const handleLogin = () => {
    const admin = admins.find(a => a.email === loginEmail && a.password === loginPass && a.isActive);
    if (admin) {
      setCurrentAdmin(admin);
      setView('dashboard');
      addNotif(`Welcome back, ${admin.username}!`);
    } else {
      showToast('Invalid credentials or account inactive', 'error');
    }
  };

  const requestOtp = () => {
    const admin = admins.find(a => a.email === resetEmail);
    if (!admin) return showToast('Email not found', 'error');
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setOtpCode(code);
    setOtpSent(true);
    showToast(`OTP sent (demo: ${code})`, 'info');
  };

  const verifyOtp = () => {
    if (otpInput !== otpCode) return showToast('Invalid OTP', 'error');
    setShowNewPassword(true);
    showToast('OTP verified. Set new password.', 'success');
  };

  const resetPassword = () => {
    if (!newPassword.trim()) return showToast('Password required', 'error');
    setAdmins(admins.map(a => a.email === resetEmail ? { ...a, password: newPassword } : a));
    showToast('Password updated. Please login.', 'success');
    setView('login');
    setOtpSent(false);
    setShowNewPassword(false);
  };

  // ========== EMPLOYER MANAGEMENT ==========
  const acceptEmployer = (id) => {
    setCompanies(companies.map(c => c.id === id ? { ...c, status: 'approved' } : c));
    addNotif(`Company approved`, 'employer');
    setSelectedEmployer(null);
  };

  const rejectEmployer = (id) => {
    setCompanies(companies.map(c => c.id === id ? { ...c, status: 'rejected' } : c));
    addNotif(`Company rejected`, 'employer');
    setSelectedEmployer(null);
  };

  const downloadDocument = (fileName) => {
    showToast(`Downloading ${fileName} (simulated)`, 'info');
  };

  // ========== USER MANAGEMENT ==========
  const allUsers = [
    ...admins.map(a => ({ ...a, role: 'admin', fullName: a.username })),
    ...students.map(s => ({ ...s, fullName: `${s.firstName} ${s.lastName}` })),
    ...instructors.map(i => ({ ...i, fullName: `${i.firstName} ${i.lastName}` })),
    ...companies.filter(c => c.status === 'approved').map(c => ({ ...c, fullName: c.companyName }))
  ];

  const filteredUsers = allUsers.filter(u => {
    if (userSearch && !u.fullName.toLowerCase().includes(userSearch.toLowerCase()) && !u.email.toLowerCase().includes(userSearch.toLowerCase())) return false;
    if (userRoleFilter && u.role !== userRoleFilter) return false;
    return true;
  });

  const toggleAccountActive = (userId, role) => {
    if (role === 'student') {
      setStudents(students.map(s => s.id === userId ? { ...s, isActive: !s.isActive } : s));
    } else if (role === 'instructor') {
      setInstructors(instructors.map(i => i.id === userId ? { ...i, isActive: !i.isActive } : i));
    } else if (role === 'employer') {
      setCompanies(companies.map(c => c.id === userId ? { ...c, isActive: !c.isActive } : c));
    } else if (role === 'admin') {
      if (userId === currentAdmin.id) return showToast('Cannot deactivate your own account', 'error');
      setAdmins(admins.map(a => a.id === userId ? { ...a, isActive: !a.isActive } : a));
    }
    addNotif('Account status updated');
  };

  const createAdmin = () => {
    if (!newAdminForm.username || !newAdminForm.email || !newAdminForm.password) return showToast('All fields required', 'error');
    if (!newAdminForm.email.endsWith('@guc.edu.eg')) return showToast('Admin must use @guc.edu.eg email', 'error');
    if (admins.find(a => a.email === newAdminForm.email)) return showToast('Email already in use', 'error');
    const newAdmin = {
      id: 'a' + Date.now(),
      username: newAdminForm.username,
      email: newAdminForm.email,
      password: newAdminForm.password,
      role: 'admin',
      isActive: true
    };
    setAdmins([...admins, newAdmin]);
    setNewAdminForm({ username: '', email: '', password: '' });
    setShowAdminForm(false);
    addNotif(`Admin account created for ${newAdminForm.username}`);
    showToast('Admin created successfully', 'success');
  };

  // ========== COURSE MANAGEMENT ==========
  const saveCourse = () => {
    if (!courseForm.name || !courseForm.code) return showToast('Name and code required', 'error');
    if (editingCourse) {
      setCourses(courses.map(c => c.id === editingCourse.id ? { ...c, name: courseForm.name, code: courseForm.code } : c));
      addNotif(`Course "${courseForm.name}" updated`);
    } else {
      const existing = courses.find(c => c.code === courseForm.code);
      if (existing) return showToast('Course code already exists', 'error');
      const newCourse = { id: 'c' + Date.now(), name: courseForm.name, code: courseForm.code, isActive: true };
      setCourses([...courses, newCourse]);
      addNotif(`Course "${courseForm.name}" created`);
    }
    setCourseForm({ name: '', code: '' });
    setEditingCourse(null);
    setShowCourseForm(false);
  };

  const deleteCourse = (id) => {
    const course = courses.find(c => c.id === id);
    if (course?.code === 'BP000') return showToast('Cannot delete Bachelor Project course', 'error');
    setCourses(courses.filter(c => c.id !== id));
    addNotif('Course deleted');
  };

  // ========== LINK/UNLINK REQUESTS ==========
  const allLinkRequests = instructors.flatMap(ins =>
    (ins.linkRequests || []).map(req => ({ ...req, instructorId: ins.id, instructorName: `${ins.firstName} ${ins.lastName}` }))
  );

  const acceptLinkRequest = (instructorId, reqId, courseId, action) => {
    setInstructors(instructors.map(ins => {
      if (ins.id !== instructorId) return ins;
      const updatedReqs = ins.linkRequests.filter(r => r.id !== reqId);
      let updatedLinked = [...ins.linkedCourses];
      if (action === 'link' && !updatedLinked.includes(courseId)) {
        updatedLinked.push(courseId);
      } else if (action === 'unlink') {
        updatedLinked = updatedLinked.filter(c => c !== courseId);
      }
      return { ...ins, linkedCourses: updatedLinked, linkRequests: updatedReqs };
    }));
    const courseName = getCourseById(courseId)?.name;
    const ins = instructors.find(i => i.id === instructorId);
    addNotif(`${action === 'link' ? 'Link' : 'Unlink'} request from ${ins?.firstName} ${ins?.lastName} for "${courseName}" accepted`);
    showToast(`Request accepted`, 'success');
  };

  const rejectLinkRequest = (instructorId, reqId) => {
    setInstructors(instructors.map(ins => {
      if (ins.id !== instructorId) return ins;
      return { ...ins, linkRequests: ins.linkRequests.filter(r => r.id !== reqId) };
    }));
    addNotif('Link request rejected');
    showToast('Request rejected', 'info');
  };

  // ========== PROJECT MANAGEMENT ==========
  const filteredProjects = projects.filter(p => {
    if (projectSearch && !p.title.toLowerCase().includes(projectSearch.toLowerCase())) return false;
    if (projectCourseFilter && p.course !== projectCourseFilter) return false;
    if (projectDateFilter && p.creationDate !== projectDateFilter) return false;
    if (projectView === 'flagged' && !p.isFlagged) return false;
    if (projectView === 'appeals' && p.appeals.length === 0) return false;
    return true;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) =>
    projectSortBy === 'date'
      ? new Date(b.creationDate) - new Date(a.creationDate)
      : b.rating - a.rating
  );

  const flagProject = () => {
    if (!flagModal.reason.trim()) return showToast('Reason required', 'error');
    setProjects(projects.map(p =>
      p.id === flagModal.projectId
        ? { ...p, isFlagged: true, flagReason: flagModal.reason, isActive: false }
        : p
    ));
    addNotif('Project flagged and deactivated');
    setFlagModal({ open: false, projectId: null, reason: '' });
  };

  const toggleProjectActive = (id) => {
    const p = projects.find(pr => pr.id === id);
    setProjects(projects.map(pr => pr.id === id ? { ...pr, isActive: !pr.isActive } : pr));
    addNotif(`Project "${p.title}" ${p.isActive ? 'deactivated' : 'activated'}`);
  };

  // ========== PORTFOLIOS ==========
  const allPortfolios = students.map(s => ({
    ...s,
    projectCount: projects.filter(p => p.creator === s.email && p.visibility === 'Public').length
  }));

  const filteredPortfolios = allPortfolios.filter(s => {
    if (portfolioSearch && !`${s.firstName} ${s.lastName}`.toLowerCase().includes(portfolioSearch.toLowerCase()) && !s.email.toLowerCase().includes(portfolioSearch.toLowerCase())) return false;
    if (portfolioMajorFilter && s.major !== portfolioMajorFilter) return false;
    if (portfolioSkillFilter && !s.skills.some(sk => sk.toLowerCase().includes(portfolioSkillFilter.toLowerCase()))) return false;
    return true;
  });

  const sortedPortfolios = [...filteredPortfolios].sort((a, b) =>
    portfolioSortBy === 'count' ? b.projectCount - a.projectCount : a.firstName.localeCompare(b.firstName)
  );

  // ========== INSTRUCTORS ==========
  const filteredInstructors = instructors.filter(ins =>
    `${ins.firstName} ${ins.lastName}`.toLowerCase().includes(instructorSearch.toLowerCase()) ||
    ins.email.toLowerCase().includes(instructorSearch.toLowerCase()) ||
    ins.linkedCourses.some(cid => getCourseById(cid)?.name.toLowerCase().includes(instructorSearch.toLowerCase()))
  );

  // ========== NOTIFICATIONS ==========
  const toggleRead = (id) => setNotifications(notifications.map(n => n.id === id ? { ...n, read: !n.read } : n));
  const unreadCount = notificationsEnabled ? notifications.filter(n => !n.read).length : 0;

  // ========== STATISTICS ==========
  const stats = {
    totalStudents: students.length,
    activeStudents: students.filter(s => s.isActive).length,
    totalInstructors: instructors.length,
    totalEmployers: companies.filter(c => c.status === 'approved').length,
    pendingEmployers: companies.filter(c => c.status === 'pending').length,
    totalProjects: projects.length,
    activeProjects: projects.filter(p => p.isActive).length,
    flaggedProjects: projects.filter(p => p.isFlagged).length,
    totalCourses: courses.length,
    totalInternships: internships.length,
    totalApplications: internships.reduce((sum, i) => sum + i.applications.length, 0),
    totalAdmins: admins.length
  };

  

  // ========== DASHBOARD VIEW ==========
  return (
    <div style={styles.app}>
      {toast && <div style={{ ...styles.toast, backgroundColor: toast.type === 'error' ? '#ef4444' : toast.type === 'success' ? '#10b981' : '#6366f1' }}>{toast.text}</div>}

      {/* Flag Project Modal */}
      {flagModal.open && (
        <div style={styles.modalOverlay} onClick={() => setFlagModal({ open: false, projectId: null, reason: '' })}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: '#dc2626', marginBottom: 16 }}>⚠️ Flag Project</h3>
            <p>Provide a reason for flagging. This will deactivate the project.</p>
            <textarea rows="4" style={styles.input} placeholder="e.g., Plagiarism detected, inappropriate content..."
              value={flagModal.reason} onChange={e => setFlagModal({ ...flagModal, reason: e.target.value })} />
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ ...styles.btnDanger, flex: 1 }} onClick={flagProject}>Flag & Deactivate</button>
              <button style={{ ...styles.btnSecondary, flex: 1 }} onClick={() => setFlagModal({ open: false, projectId: null, reason: '' })}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div style={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
          <div style={{ ...styles.modalContent, maxWidth: 680, maxHeight: '85vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <h2 style={{ color: '#1e293b', margin: 0 }}>{selectedProject.title}</h2>
              <button style={styles.btnSecondary} onClick={() => setSelectedProject(null)}>✕ Close</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
              <div><strong>Course:</strong> {selectedProject.course}</div>
              <div><strong>Creator:</strong> {selectedProject.creator}</div>
              <div><strong>Date:</strong> {selectedProject.creationDate}</div>
              <div><strong>Visibility:</strong> {selectedProject.visibility}</div>
              <div><strong>Languages:</strong> {selectedProject.languages.join(', ')}</div>
              <div><strong>Status:</strong> <span style={{ color: selectedProject.isActive ? '#10b981' : '#ef4444', fontWeight: 600 }}>{selectedProject.isActive ? '✅ Active' : '❌ Inactive'}</span></div>
            </div>
            <p><strong>Description:</strong> {selectedProject.description}</p>
            <div><strong>Rating:</strong> <StarRating rating={selectedProject.rating} /> <span style={{ color: '#64748b', fontSize: 13 }}>({selectedProject.rating}/5)</span></div>

            {selectedProject.isFlagged && (
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: 12, margin: '12px 0' }}>
                <strong style={{ color: '#dc2626' }}>⚠️ Flagged:</strong> {selectedProject.flagReason}
              </div>
            )}
            {selectedProject.appeals.length > 0 && (
              <div style={{ background: '#fefce8', border: '1px solid #fef08a', borderRadius: 8, padding: 12, margin: '12px 0' }}>
                <strong>📩 Student Appeals:</strong>
                {selectedProject.appeals.map(ap => (
                  <div key={ap.id} style={{ marginTop: 8, background: 'white', padding: 8, borderRadius: 6 }}>
                    <p style={{ margin: 0 }}>{ap.message}</p>
                    <small style={{ color: '#64748b' }}>{ap.date}</small>
                  </div>
                ))}
              </div>
            )}
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              <button
                style={selectedProject.isActive ? styles.btnDanger : styles.btnSuccess}
                onClick={() => { toggleProjectActive(selectedProject.id); setSelectedProject({ ...selectedProject, isActive: !selectedProject.isActive }); }}
              >
                {selectedProject.isActive ? '⏹ Deactivate' : '▶ Activate'}
              </button>
              {!selectedProject.isFlagged && (
                <button style={{ ...styles.btnDanger, backgroundColor: '#f97316' }}
                  onClick={() => { setFlagModal({ open: true, projectId: selectedProject.id, reason: '' }); setSelectedProject(null); }}>
                  ⚑ Flag Project
                </button>
              )}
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
            <p><strong>Major:</strong> {selectedPortfolio.major}</p>
            <p><strong>Skills:</strong> {selectedPortfolio.skills.join(', ')}</p>
            <p><strong>Account Status:</strong> <span style={{ color: selectedPortfolio.isActive ? '#10b981' : '#ef4444', fontWeight: 600 }}>{selectedPortfolio.isActive ? 'Active' : 'Inactive'}</span></p>
            <strong>Public Projects:</strong>
            {projects.filter(p => p.creator === selectedPortfolio.email && p.visibility === 'Public').map(p => (
              <div key={p.id} style={{ padding: '6px 0', borderBottom: '1px solid #f1f5f9', fontSize: 14 }}>
                📁 {p.title} <span style={{ color: '#64748b', fontSize: 12 }}>({p.course})</span>
              </div>
            ))}
            {projects.filter(p => p.creator === selectedPortfolio.email && p.visibility === 'Public').length === 0 && (
              <p style={{ color: '#94a3b8', fontSize: 13 }}>No public projects.</p>
            )}
            <button style={{ ...styles.btnPrimary, marginTop: 16 }} onClick={() => setSelectedPortfolio(null)}>Close</button>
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
            <p><strong>Account Status:</strong> <span style={{ color: selectedInstructor.isActive ? '#10b981' : '#ef4444', fontWeight: 600 }}>{selectedInstructor.isActive ? 'Active' : 'Inactive'}</span></p>
            <strong>Linked Courses:</strong>
            <ul style={{ marginLeft: 20, marginTop: 6 }}>
              {selectedInstructor.linkedCourses.map(cid => {
                const c = getCourseById(cid);
                return c ? <li key={cid}>{c.name} ({c.code})</li> : null;
              })}
            </ul>
            <button style={{ ...styles.btnPrimary, marginTop: 16 }} onClick={() => setSelectedInstructor(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Employer Detail Modal */}
      {selectedEmployer && (
        <div style={styles.modalOverlay} onClick={() => setSelectedEmployer(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3>{selectedEmployer.companyName}</h3>
            <p><strong>Email:</strong> {selectedEmployer.email}</p>
            <p><strong>Biography:</strong> {selectedEmployer.biography || 'Not provided'}</p>
            <p><strong>Address:</strong> {selectedEmployer.address || 'Not provided'}</p>
            <p><strong>Contact:</strong> {selectedEmployer.contact || 'Not provided'}</p>
            <p><strong>Status:</strong> <span style={{ fontWeight: 600, color: selectedEmployer.status === 'approved' ? '#10b981' : selectedEmployer.status === 'rejected' ? '#ef4444' : '#f59e0b' }}>{selectedEmployer.status.toUpperCase()}</span></p>
            {selectedEmployer.taxFile && (
              <div style={{ marginBottom: 12 }}>
                <strong>Tax Document:</strong> {selectedEmployer.taxFile}
                <button style={styles.btnSmallBlue} onClick={() => downloadDocument(selectedEmployer.taxFile)}>⬇ Download</button>
              </div>
            )}
            {selectedEmployer.status === 'pending' && (
              <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                <button style={{ ...styles.btnSuccess, flex: 1 }} onClick={() => acceptEmployer(selectedEmployer.id)}>✅ Accept</button>
                <button style={{ ...styles.btnDanger, flex: 1 }} onClick={() => rejectEmployer(selectedEmployer.id)}>❌ Reject</button>
              </div>
            )}
            <button style={{ ...styles.btnSecondary, marginTop: 8, width: '100%' }} onClick={() => setSelectedEmployer(null)}>Close</button>
          </div>
        </div>
      )}

      {/* User Detail Modal */}
      {selectedUser && (
        <div style={styles.modalOverlay} onClick={() => setSelectedUser(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3>{selectedUser.fullName}</h3>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Role:</strong> {selectedUser.role}</p>
            <p><strong>Status:</strong> <span style={{ color: selectedUser.isActive ? '#10b981' : '#ef4444', fontWeight: 600 }}>{selectedUser.isActive ? 'Active' : 'Inactive'}</span></p>
            {selectedUser.role === 'student' && <p><strong>Major:</strong> {selectedUser.major}</p>}
            {selectedUser.role === 'instructor' && <p><strong>Linked Courses:</strong> {selectedUser.linkedCourses.map(cid => getCourseById(cid)?.name).filter(Boolean).join(', ')}</p>}
            <button
              style={selectedUser.isActive ? styles.btnDanger : styles.btnSuccess}
              onClick={() => { toggleAccountActive(selectedUser.id, selectedUser.role); setSelectedUser(null); }}>
              {selectedUser.isActive ? 'Deactivate Account' : 'Activate Account'}
            </button>
            <button style={{ ...styles.btnSecondary, marginLeft: 8 }} onClick={() => setSelectedUser(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div style={styles.sidebarIcon}>🛡️</div>
          <h3 style={styles.sidebarTitle}>Admin Portal</h3>
          <p style={styles.sidebarName}>{currentAdmin?.username}</p>
        </div>
        {[
          { key: 'dashboard', label: '📊 Dashboard' },
          { key: 'employers', label: '🏢 Employers' },
          { key: 'users', label: '👥 All Users' },
          { key: 'courses', label: '📚 Courses' },
          { key: 'link_requests', label: `🔗 Link Requests${allLinkRequests.length > 0 ? ` (${allLinkRequests.length})` : ''}` },
          { key: 'projects', label: '📁 Projects' },
          { key: 'portfolios', label: '🗂️ Portfolios' },
          { key: 'instructors', label: '🎓 Instructors' },
          { key: 'notifications', label: `🔔 Notifications${unreadCount > 0 ? ` (${unreadCount})` : ''}` },
          { key: 'settings', label: '⚙️ Settings' },
        ].map(tab => (
          <button
            key={tab.key}
            style={activeTab === tab.key ? styles.sidebarActive : styles.sidebarBtn}
            onClick={() => setActiveTab(tab.key)}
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

        {/* ===== DASHBOARD / STATISTICS ===== */}
        {activeTab === 'dashboard' && (
          <div>
            <h1 style={styles.pageTitle}>Dashboard Overview</h1>

            {/* Stat Cards */}
            <div style={styles.statsGrid}>
              {[
                { label: 'Total Students', value: stats.totalStudents, sub: `${stats.activeStudents} active`, color: '#3b82f6', icon: '🎒' },
                { label: 'Total Instructors', value: stats.totalInstructors, sub: 'faculty members', color: '#8b5cf6', icon: '🎓' },
                { label: 'Approved Employers', value: stats.totalEmployers, sub: `${stats.pendingEmployers} pending`, color: '#10b981', icon: '🏢' },
                { label: 'Total Projects', value: stats.totalProjects, sub: `${stats.activeProjects} active`, color: '#f59e0b', icon: '📁' },
                { label: 'Flagged Projects', value: stats.flaggedProjects, sub: 'need review', color: '#ef4444', icon: '⚠️' },
                { label: 'Total Courses', value: stats.totalCourses, sub: 'in system', color: '#06b6d4', icon: '📚' },
                { label: 'Internships', value: stats.totalInternships, sub: `${stats.totalApplications} applications`, color: '#84cc16', icon: '💼' },
                { label: 'Admin Accounts', value: stats.totalAdmins, sub: 'admins', color: '#6366f1', icon: '🛡️' },
              ].map(stat => (
                <div key={stat.label} style={{ ...styles.statCard, borderTop: `4px solid ${stat.color}` }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{stat.icon}</div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                  <div style={{ fontWeight: 600, color: '#1e293b', fontSize: 14 }}>{stat.label}</div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* Platform Summary */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 8 }}>
              <div style={styles.card}>
                <h3 style={styles.sectionTitle}>📩 Pending Actions</h3>
                <div style={styles.pendingRow}>
                  <span>Employer Applications</span>
                  <span style={{ ...styles.badge, backgroundColor: '#fef3c7', color: '#b45309' }}>{stats.pendingEmployers}</span>
                </div>
                <div style={styles.pendingRow}>
                  <span>Link/Unlink Requests</span>
                  <span style={{ ...styles.badge, backgroundColor: '#ede9fe', color: '#6d28d9' }}>{allLinkRequests.length}</span>
                </div>
                <div style={styles.pendingRow}>
                  <span>Flagged Projects</span>
                  <span style={{ ...styles.badge, backgroundColor: '#fee2e2', color: '#991b1b' }}>{stats.flaggedProjects}</span>
                </div>
                <div style={styles.pendingRow}>
                  <span>Unread Notifications</span>
                  <span style={{ ...styles.badge, backgroundColor: '#dbeafe', color: '#1e40af' }}>{unreadCount}</span>
                </div>
              </div>
              <div style={styles.card}>
                <h3 style={styles.sectionTitle}>📈 User Distribution</h3>
                {[
                  { role: 'Students', count: stats.totalStudents, color: '#3b82f6' },
                  { role: 'Instructors', count: stats.totalInstructors, color: '#8b5cf6' },
                  { role: 'Employers', count: stats.totalEmployers, color: '#10b981' },
                  { role: 'Admins', count: stats.totalAdmins, color: '#6366f1' },
                ].map(item => {
                  const total = stats.totalStudents + stats.totalInstructors + stats.totalEmployers + stats.totalAdmins;
                  const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;
                  return (
                    <div key={item.role} style={{ marginBottom: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 13 }}>
                        <span style={{ fontWeight: 500 }}>{item.role}</span>
                        <span style={{ color: '#64748b' }}>{item.count} ({pct}%)</span>
                      </div>
                      <div style={{ height: 8, backgroundColor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', backgroundColor: item.color, borderRadius: 4 }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ===== EMPLOYERS ===== */}
        {activeTab === 'employers' && (
          <div>
            <h1 style={styles.pageTitle}>Employer Management</h1>

            {/* Pending */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>⏳ Pending Applications ({companies.filter(c => c.status === 'pending').length})</h3>
              {companies.filter(c => c.status === 'pending').length === 0
                ? <p style={{ color: '#64748b' }}>No pending employer applications.</p>
                : companies.filter(c => c.status === 'pending').map(emp => (
                  <div key={emp.id} style={{ ...styles.listRow, borderLeft: '4px solid #f59e0b' }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{emp.companyName}</div>
                      <div style={{ fontSize: 13, color: '#64748b' }}>{emp.email}</div>
                      {emp.taxFile && <div style={{ fontSize: 12, color: '#94a3b8' }}>📄 {emp.taxFile}</div>}
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedEmployer(emp)}>View Details</button>
                      {emp.taxFile && <button style={styles.btnSmallGreen} onClick={() => downloadDocument(emp.taxFile)}>⬇ Download Doc</button>}
                      <button style={styles.btnSmallGreen} onClick={() => acceptEmployer(emp.id)}>✅ Accept</button>
                      <button style={styles.btnSmallDanger} onClick={() => rejectEmployer(emp.id)}>❌ Reject</button>
                    </div>
                  </div>
                ))
              }
            </div>

            {/* All Companies */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>🏢 All Companies</h3>
              {companies.map(emp => (
                <div key={emp.id} style={styles.listRow}>
                  <div>
                    <span style={{ fontWeight: 600 }}>{emp.companyName}</span>
                    <span style={{ fontSize: 12, marginLeft: 8, color: '#64748b' }}>{emp.email}</span>
                    <div style={{ marginTop: 4 }}>
                      <span style={{ ...styles.badgePill, backgroundColor: emp.status === 'approved' ? '#dcfce7' : emp.status === 'rejected' ? '#fee2e2' : '#fef9c3', color: emp.status === 'approved' ? '#166534' : emp.status === 'rejected' ? '#991b1b' : '#854d0e' }}>
                        {emp.status}
                      </span>
                      <span style={{ ...styles.badgePill, marginLeft: 6, backgroundColor: emp.isActive ? '#dbeafe' : '#f1f5f9', color: emp.isActive ? '#1e40af' : '#64748b' }}>
                        {emp.isActive ? 'active' : 'inactive'}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={styles.btnSmallBlue} onClick={() => setSelectedEmployer(emp)}>Details</button>
                    <button style={emp.isActive ? styles.btnSmallDanger : styles.btnSmallGreen} onClick={() => toggleAccountActive(emp.id, 'employer')}>
                      {emp.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== ALL USERS ===== */}
        {activeTab === 'users' && (
          <div>
            <h1 style={styles.pageTitle}>User Management</h1>

            {/* Filters */}
            <div style={{ ...styles.card, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input style={{ ...styles.input, flex: 2, marginBottom: 0 }} placeholder="Search by name or email..."
                value={userSearch} onChange={e => setUserSearch(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={userRoleFilter} onChange={e => setUserRoleFilter(e.target.value)}>
                <option value="">All Roles</option>
                <option value="student">Students</option>
                <option value="instructor">Instructors</option>
                <option value="employer">Employers</option>
                <option value="admin">Admins</option>
              </select>
            </div>

            {/* Create Admin */}
            <div style={styles.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: showAdminForm ? 16 : 0 }}>
                <h3 style={styles.sectionTitle}>➕ Create Admin Account</h3>
                <button style={styles.btnSmallBlue} onClick={() => setShowAdminForm(!showAdminForm)}>
                  {showAdminForm ? 'Cancel' : '+ New Admin'}
                </button>
              </div>
              {showAdminForm && (
                <div>
                  <input style={styles.input} placeholder="Username" value={newAdminForm.username} onChange={e => setNewAdminForm({ ...newAdminForm, username: e.target.value })} />
                  <input style={styles.input} placeholder="Email (@guc.edu.eg)" value={newAdminForm.email} onChange={e => setNewAdminForm({ ...newAdminForm, email: e.target.value })} />
                  <input style={styles.input} type="password" placeholder="Password" value={newAdminForm.password} onChange={e => setNewAdminForm({ ...newAdminForm, password: e.target.value })} />
                  <button style={styles.btnSuccess} onClick={createAdmin}>Create Admin</button>
                </div>
              )}
            </div>

            {/* User List */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>👥 User List ({filteredUsers.length} results)</h3>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Email</th>
                    <th style={styles.th}>Role</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u.id + u.role} style={styles.tr}>
                      <td style={styles.td}>{u.fullName}</td>
                      <td style={styles.td}>{u.email}</td>
                      <td style={styles.td}>
                        <span style={{ ...styles.badgePill, backgroundColor: { student: '#dbeafe', instructor: '#ede9fe', employer: '#dcfce7', admin: '#fef3c7' }[u.role] || '#f1f5f9', color: { student: '#1e40af', instructor: '#6d28d9', employer: '#166534', admin: '#b45309' }[u.role] || '#64748b' }}>
                          {u.role}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <span style={{ color: u.isActive ? '#10b981' : '#ef4444', fontWeight: 600, fontSize: 13 }}>
                          {u.isActive ? '● Active' : '○ Inactive'}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <button style={styles.btnSmallBlue} onClick={() => setSelectedUser(u)}>Details</button>
                        <button style={u.isActive ? styles.btnSmallDanger : styles.btnSmallGreen} onClick={() => toggleAccountActive(u.id, u.role)}>
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===== COURSES ===== */}
        {activeTab === 'courses' && (
          <div>
            <h1 style={styles.pageTitle}>Course Management</h1>

            <div style={styles.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: showCourseForm ? 16 : 0 }}>
                <h3 style={styles.sectionTitle}>📚 All Courses ({courses.length})</h3>
                <button style={styles.btnSmallBlue} onClick={() => { setShowCourseForm(!showCourseForm); setEditingCourse(null); setCourseForm({ name: '', code: '' }); }}>
                  {showCourseForm ? 'Cancel' : '+ Add Course'}
                </button>
              </div>

              {showCourseForm && (
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 10, marginBottom: 16 }}>
                  <h4 style={{ marginTop: 0, color: '#1e293b' }}>{editingCourse ? 'Edit Course' : 'New Course'}</h4>
                  <input style={styles.input} placeholder="Course Name (e.g., Mobile Development)" value={courseForm.name} onChange={e => setCourseForm({ ...courseForm, name: e.target.value })} />
                  <input style={styles.input} placeholder="Course Code (e.g., CSEN605)" value={courseForm.code} onChange={e => setCourseForm({ ...courseForm, code: e.target.value })} />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={styles.btnSuccess} onClick={saveCourse}>{editingCourse ? 'Save Changes' : 'Create Course'}</button>
                    <button style={styles.btnSecondary} onClick={() => { setShowCourseForm(false); setEditingCourse(null); }}>Cancel</button>
                  </div>
                </div>
              )}

              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Course Name</th>
                    <th style={styles.th}>Course Code</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map(c => (
                    <tr key={c.id} style={styles.tr}>
                      <td style={styles.td}>{c.name}</td>
                      <td style={styles.td}><span style={styles.courseCodeBadge}>{c.code}</span></td>
                      <td style={styles.td}>
                        <button style={styles.btnSmallBlue} onClick={() => { setEditingCourse(c); setCourseForm({ name: c.name, code: c.code }); setShowCourseForm(true); }}>Edit</button>
                        {c.code !== 'BP000' && <button style={styles.btnSmallDanger} onClick={() => deleteCourse(c.id)}>Delete</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===== LINK REQUESTS ===== */}
        {activeTab === 'link_requests' && (
          <div>
            <h1 style={styles.pageTitle}>Link / Unlink Requests</h1>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>📩 Pending Requests ({allLinkRequests.length})</h3>
              {allLinkRequests.length === 0
                ? <p style={{ color: '#64748b' }}>No pending link/unlink requests.</p>
                : allLinkRequests.map(req => {
                  const course = getCourseById(req.courseId);
                  return (
                    <div key={req.id} style={{ ...styles.listRow, borderLeft: `4px solid ${req.action === 'link' ? '#10b981' : '#f59e0b'}` }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{req.instructorName}</div>
                        <div style={{ fontSize: 13, color: '#64748b' }}>
                          Requests to <strong>{req.action.toUpperCase()}</strong> course: <strong>{course?.name}</strong> ({course?.code})
                        </div>
                        <div style={{ fontSize: 12, color: '#94a3b8' }}>{req.date}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button style={styles.btnSmallGreen} onClick={() => acceptLinkRequest(req.instructorId, req.id, req.courseId, req.action)}>✅ Accept</button>
                        <button style={styles.btnSmallDanger} onClick={() => rejectLinkRequest(req.instructorId, req.id)}>❌ Reject</button>
                      </div>
                    </div>
                  );
                })
              }
            </div>
          </div>
        )}

        {/* ===== PROJECTS ===== */}
        {activeTab === 'projects' && (
          <div>
            <h1 style={styles.pageTitle}>Project Management</h1>

            {/* View Toggle */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              {[{ key: 'all', label: '📁 All Projects' }, { key: 'flagged', label: `⚠️ Flagged (${projects.filter(p => p.isFlagged).length})` }, { key: 'appeals', label: `📩 With Appeals (${projects.filter(p => p.appeals.length > 0).length})` }].map(v => (
                <button key={v.key} style={projectView === v.key ? styles.btnPrimary : styles.btnSecondary} onClick={() => setProjectView(v.key)}>
                  {v.label}
                </button>
              ))}
            </div>

            {/* Filters */}
            <div style={{ ...styles.card, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input style={{ ...styles.input, flex: 2, marginBottom: 0 }} placeholder="Search by project title..." value={projectSearch} onChange={e => setProjectSearch(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectCourseFilter} onChange={e => setProjectCourseFilter(e.target.value)}>
                <option value="">All Courses</option>
                {courses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              <input type="date" style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectDateFilter} onChange={e => setProjectDateFilter(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectSortBy} onChange={e => setProjectSortBy(e.target.value)}>
                <option value="date">Sort by Date (newest)</option>
                <option value="rating">Sort by Rating (highest)</option>
              </select>
            </div>

            {/* Title List */}
            <div style={{ ...styles.card, backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <h4 style={{ margin: '0 0 10px', color: '#166534' }}>📌 Project Titles ({sortedProjects.length})</h4>
              {sortedProjects.length === 0
                ? <p style={{ color: '#64748b' }}>No projects match the current filters.</p>
                : <ul style={{ marginLeft: 20, marginBottom: 0 }}>
                  {sortedProjects.map(p => (
                    <li key={p.id}>
                      <strong>{p.title}</strong> — {p.course}
                      {p.isFlagged && <span style={{ marginLeft: 6, color: '#ef4444', fontSize: 12 }}>⚠️ Flagged</span>}
                      {!p.isActive && <span style={{ marginLeft: 6, color: '#94a3b8', fontSize: 12 }}>❌ Inactive</span>}
                    </li>
                  ))}
                </ul>
              }
            </div>

            {/* Project Cards */}
            <h3 style={{ color: '#1e293b', marginBottom: 12 }}>Project Details</h3>
            {sortedProjects.map(p => (
              <div key={p.id} style={{ ...styles.card, borderLeft: p.isFlagged ? '5px solid #ef4444' : p.isActive ? '5px solid #6366f1' : '5px solid #94a3b8' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ margin: '0 0 4px', color: '#1e293b' }}>{p.title}</h3>
                    <p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>{p.course} | {p.creationDate} | {p.creator}</p>
                    <p style={{ margin: 0, fontSize: 13 }}>{p.description}</p>
                    {p.isFlagged && (
                      <div style={{ marginTop: 6, fontSize: 13, color: '#dc2626' }}>⚠️ Flagged: {p.flagReason}</div>
                    )}
                    {p.appeals.length > 0 && (
                      <div style={{ marginTop: 4, fontSize: 13, color: '#d97706' }}>📩 {p.appeals.length} appeal(s) pending</div>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end', flexShrink: 0, marginLeft: 12 }}>
                    <div><StarRating rating={p.rating} /> <span style={{ fontSize: 12, color: '#64748b' }}>({p.rating})</span></div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedProject(p)}>View Details</button>
                      <button style={p.isActive ? styles.btnSmallDanger : styles.btnSmallGreen} onClick={() => toggleProjectActive(p.id)}>
                        {p.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      {!p.isFlagged && (
                        <button style={{ ...styles.btnSmallDanger, backgroundColor: '#f97316' }} onClick={() => setFlagModal({ open: true, projectId: p.id, reason: '' })}>
                          ⚑ Flag
                        </button>
                      )}
                    </div>
                    <span style={{ ...styles.badgePill, backgroundColor: p.isActive ? '#dcfce7' : '#f1f5f9', color: p.isActive ? '#166534' : '#64748b' }}>
                      {p.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== PORTFOLIOS ===== */}
        {activeTab === 'portfolios' && (
          <div>
            <h1 style={styles.pageTitle}>Student Portfolios</h1>
            <div style={{ ...styles.card, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input style={{ ...styles.input, flex: 2, marginBottom: 0 }} placeholder="Search by student name or email..."
                value={portfolioSearch} onChange={e => setPortfolioSearch(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={portfolioMajorFilter} onChange={e => setPortfolioMajorFilter(e.target.value)}>
                <option value="">All Majors</option>
                {[...new Set(students.map(s => s.major).filter(Boolean))].map(m => <option key={m}>{m}</option>)}
              </select>
              <input style={{ ...styles.input, flex: 1, marginBottom: 0 }} placeholder="Filter by skill..." value={portfolioSkillFilter} onChange={e => setPortfolioSkillFilter(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={portfolioSortBy} onChange={e => setPortfolioSortBy(e.target.value)}>
                <option value="count">Sort by Project Count</option>
                <option value="name">Sort by Name (A-Z)</option>
              </select>
            </div>

            {/* Titles List */}
            <div style={{ ...styles.card, backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
              <h4 style={{ margin: '0 0 10px', color: '#166534' }}>📌 Portfolios ({sortedPortfolios.length})</h4>
              {sortedPortfolios.length === 0
                ? <p style={{ color: '#64748b' }}>No portfolios match your criteria.</p>
                : <ul style={{ marginLeft: 20, marginBottom: 0 }}>
                  {sortedPortfolios.map(s => (
                    <li key={s.id}><strong>{s.firstName} {s.lastName}</strong> ({s.major}) — {s.projectCount} projects</li>
                  ))}
                </ul>
              }
            </div>

            <h3 style={{ color: '#1e293b', marginBottom: 12 }}>Portfolio Details</h3>
            {sortedPortfolios.map(s => (
              <div key={s.id} style={{ ...styles.card, borderLeft: '5px solid #6366f1' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ margin: '0 0 4px', color: '#1e293b' }}>{s.firstName} {s.lastName}</h3>
                    <p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>Major: {s.major} | {s.email}</p>
                    <p style={{ margin: 0, fontSize: 13 }}>Skills: {s.skills.join(', ')}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#6366f1' }}>{s.projectCount}<span style={{ fontSize: 12, color: '#64748b', fontWeight: 'normal' }}> projects</span></div>
                    <span style={{ ...styles.badgePill, marginBottom: 6, display: 'inline-block', backgroundColor: s.isActive ? '#dcfce7' : '#fee2e2', color: s.isActive ? '#166534' : '#991b1b' }}>
                      {s.isActive ? 'Active' : 'Inactive'}
                    </span>
                    <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedPortfolio(s)}>View Portfolio</button>
                      <button style={s.isActive ? styles.btnSmallDanger : styles.btnSmallGreen} onClick={() => toggleAccountActive(s.id, 'student')}>
                        {s.isActive ? 'Deactivate' : 'Activate'}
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
              <input style={styles.input} placeholder="Search by name, email or course..."
                value={instructorSearch} onChange={e => setInstructorSearch(e.target.value)} />
              {filteredInstructors.length === 0
                ? <p style={{ color: '#64748b' }}>No instructors found.</p>
                : filteredInstructors.map(ins => (
                  <div key={ins.id} style={{ ...styles.listRow, borderLeft: '4px solid #8b5cf6' }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{ins.firstName} {ins.lastName}</div>
                      <div style={{ fontSize: 13, color: '#64748b' }}>{ins.email}</div>
                      <div style={{ fontSize: 12, marginTop: 2 }}>
                        Courses: {ins.linkedCourses.map(cid => getCourseById(cid)?.name).filter(Boolean).join(', ')}
                      </div>
                      {(ins.linkRequests || []).length > 0 && (
                        <span style={{ ...styles.badgePill, backgroundColor: '#fef3c7', color: '#b45309', marginTop: 4 }}>
                          {ins.linkRequests.length} pending request(s)
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedInstructor(ins)}>View Profile</button>
                      <button style={ins.isActive ? styles.btnSmallDanger : styles.btnSmallGreen} onClick={() => toggleAccountActive(ins.id, 'instructor')}>
                        {ins.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        {/* ===== NOTIFICATIONS ===== */}
        {activeTab === 'notifications' && (
          <div>
            <h1 style={styles.pageTitle}>Notifications</h1>
            {notifications.length === 0 && <p style={{ color: '#64748b' }}>No notifications.</p>}
            {notifications.map(n => (
              <div key={n.id} style={{ ...styles.card, borderLeft: n.read ? '4px solid #cbd5e1' : '4px solid #6366f1', backgroundColor: n.read ? 'white' : '#eef2ff' }}>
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
              <p><strong>Username:</strong> {currentAdmin?.username}</p>
              <p><strong>Email:</strong> {currentAdmin?.email}</p>
            </div>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Notifications</h3>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input type="checkbox" checked={notificationsEnabled} onChange={() => setNotificationsEnabled(!notificationsEnabled)} style={{ width: 16, height: 16 }} />
                <span>Enable notifications</span>
              </label>
            </div>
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
  sidebarBtn: { backgroundColor: 'transparent', color: '#c7d2fe', border: 'none', padding: '12px 20px', textAlign: 'left', fontSize: 14, cursor: 'pointer', fontWeight: 500 },
  sidebarActive: { backgroundColor: '#6366f1', color: 'white', border: 'none', padding: '12px 20px', textAlign: 'left', fontSize: 14, cursor: 'pointer', fontWeight: 600 },
  content: { flex: 1, padding: 32, backgroundColor: '#f8fafc', overflowY: 'auto' },
  pageTitle: { fontSize: 28, fontWeight: 700, color: '#1e293b', marginBottom: 24, borderLeft: '5px solid #6366f1', paddingLeft: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 700, color: '#1e293b', marginBottom: 16, marginTop: 0 },
  card: { backgroundColor: 'white', padding: 24, borderRadius: 16, marginBottom: 24, border: '1px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  input: { width: '100%', padding: 12, marginBottom: 12, borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#1e293b', fontSize: 14, boxSizing: 'border-box' },
  btnPrimary: { backgroundColor: '#6366f1', color: 'white', padding: '10px 20px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 600, width: '100%', fontSize: 15 },
  btnSuccess: { backgroundColor: '#10b981', color: 'white', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 500 },
  btnDanger: { backgroundColor: '#ef4444', color: 'white', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 500 },
  btnSecondary: { backgroundColor: '#e2e8f0', color: '#1e293b', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 500 },
  btnSmallBlue: { backgroundColor: '#6366f1', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6, fontWeight: 500 },
  btnSmallGreen: { backgroundColor: '#10b981', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6 },
  btnSmallDanger: { backgroundColor: '#ef4444', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6 },
  link: { color: '#6366f1', cursor: 'pointer', textDecoration: 'underline', marginTop: 12, textAlign: 'center', fontSize: 14 },
  toast: { position: 'fixed', bottom: 24, right: 24, padding: '12px 24px', borderRadius: 10, color: 'white', zIndex: 2000, boxShadow: '0 4px 20px rgba(0,0,0,0.2)', fontWeight: 500 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 16, marginBottom: 24 },
  statCard: { backgroundColor: 'white', padding: '20px 16px', borderRadius: 14, border: '1px solid #e2e8f0', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  pendingRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9', fontSize: 14 },
  badge: { display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 999, fontSize: 13, fontWeight: 600 },
  badgePill: { display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 999, fontSize: 12, fontWeight: 500, backgroundColor: '#f1f5f9', color: '#64748b' },
  courseCodeBadge: { display: 'inline-block', padding: '2px 8px', backgroundColor: '#ede9fe', color: '#6d28d9', borderRadius: 4, fontSize: 12, fontWeight: 600 },
  listRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f5f9', gap: 8, flexWrap: 'wrap' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { backgroundColor: '#f1f5f9', padding: '10px 12px', textAlign: 'left', fontWeight: 600, color: '#475569', fontSize: 13 },
  td: { padding: '10px 12px', borderBottom: '1px solid #f1f5f9', fontSize: 14, color: '#1e293b', verticalAlign: 'middle' },
  tr: { cursor: 'default' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.55)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modalContent: { backgroundColor: 'white', padding: 28, borderRadius: 16, maxWidth: 500, width: '90%', maxHeight: '80vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
  infoRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' },
};
