import React, { useState } from 'react';

// ============================================
// DUMMY DATA (ENHANCED with more examples)
// ============================================

// 1. More students (now 5)
const initialUsers = [
  { id: 'u1', firstName: 'Mariam', lastName: 'Khalil', email: 'mariam.khalil@guc.edu.eg', password: '123', role: 'student',
    major: 'Computer Science', skills: ['React', 'Java', 'Python'], linkedIn: 'https://linkedin.com/in/mariam',
    completedInternships: [{ id: 'int1', title: 'Frontend Dev at TechCorp', date: '2025-12-01' }],
    profilePicture: '' },
  { id: 'u2', firstName: 'Omar', lastName: 'Tarek', email: 'omar.tarek@guc.edu.eg', password: '123', role: 'student',
    major: 'Mechatronics', skills: ['C++', 'ROS'], linkedIn: '', completedInternships: [], profilePicture: '' },
  { id: 'u3', firstName: 'Laila', lastName: 'Said', email: 'laila.said@guc.edu.eg', password: '123', role: 'student',
    major: 'CS', skills: ['UI/UX'], linkedIn: '', completedInternships: [], profilePicture: '' },
  { id: 'u4', firstName: 'Youssef', lastName: 'Emad', email: 'youssef.emad@guc.edu.eg', password: '123', role: 'student',
    major: 'Data Science', skills: ['Python', 'Pandas', 'SQL'], linkedIn: '', completedInternships: [], profilePicture: '' },
  { id: 'u5', firstName: 'Nour', lastName: 'Hassan', email: 'nour.hassan@guc.edu.eg', password: '123', role: 'student',
    major: 'Computer Science', skills: ['Flutter', 'Firebase'], linkedIn: '', completedInternships: [], profilePicture: '' }
];

// 2. More projects (now 5)
const initialProjects = [
  { id: 'p1', title: 'DB Engine', description: 'A high‑performance database engine', course: 'CSEN603', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public',
    languages: ['Java','SQL'], githubLink: 'https://github.com/...', demoVideo: '', creationDate: '2026-04-10',
    rating: 4.2, isFlagged: true, flagReason: 'Missing citations', isActive: true, comments: [], appeals: [] },
  { id: 'p2', title: 'Smart Robot', description: 'Autonomous navigation robot', course: 'Bachelor Project', creator: 'omar.tarek@guc.edu.eg', visibility: 'Public',
    languages: ['Python','C++'], githubLink: '', demoVideo: '', creationDate: '2026-03-15', rating: 4.8,
    isFlagged: false, isActive: true, comments: [], appeals: [] },
  { id: 'p3', title: 'E‑Learning Platform', description: 'Online course management system', course: 'CSEN704', creator: 'laila.said@guc.edu.eg', visibility: 'Public',
    languages: ['React','Node.js','MongoDB'], githubLink: 'https://github.com/laila/elearning', demoVideo: '', creationDate: '2026-02-20', rating: 4.5,
    isFlagged: false, isActive: true, comments: [], appeals: [] },
  { id: 'p4', title: 'COVID‑19 Dashboard', description: 'Real‑time data visualisation', course: 'CSEN606', creator: 'youssef.emad@guc.edu.eg', visibility: 'Private',
    languages: ['Python','Dash'], githubLink: '', demoVideo: '', creationDate: '2026-01-05', rating: 3.9,
    isFlagged: false, isActive: true, comments: [], appeals: [] },
  { id: 'p5', title: 'Fitness Tracker App', description: 'Mobile app for workouts', course: 'Bachelor Project', creator: 'nour.hassan@guc.edu.eg', visibility: 'Public',
    languages: ['Flutter','Firebase'], githubLink: 'https://github.com/nour/fitness', demoVideo: '', creationDate: '2026-04-01', rating: 4.9,
    isFlagged: false, isActive: true, comments: [], appeals: [] }
];

// 3. More tasks (for new projects)
const initialTasks = {
  'p1': [{ id: 't1', title: 'Design DB', status: 'pending', assignedTo: 'omar.tarek@guc.edu.eg', deadline: '2026-04-20', order: 1, comments: [] }],
  'p2': [{ id: 't2', title: 'Sensor Integration', status: 'in-progress', assignedTo: 'mariam.khalil@guc.edu.eg', deadline: '2026-05-10', order: 1, comments: [] }],
  'p3': [{ id: 't3', title: 'User Authentication', status: 'completed', assignedTo: 'youssef.emad@guc.edu.eg', deadline: '2026-02-25', order: 1, comments: [] }],
  'p4': [],
  'p5': []
};

// 4. More thesis drafts (for bachelor projects)
const initialThesis = {
  'p2': [{ id: 'd1', title: 'Literature Review', content: 'Review of existing robot navigation methods...', isFinal: false, uploadDate: '2026-03-20' },
         { id: 'd2', title: 'Simulation Results', content: 'Simulated the robot in Gazebo...', isFinal: false, uploadDate: '2026-04-01' }],
  'p5': [{ id: 'd3', title: 'Initial UI Design', content: 'Figma prototypes...', isFinal: false, uploadDate: '2026-04-10' }]
};

// 5. More invitations (pending and accepted)
const initialInvites = [
  { id: 'inv1', projectId: 'p1', projectTitle: 'DB Engine', from: 'mariam.khalil@guc.edu.eg', to: 'omar.tarek@guc.edu.eg', status: 'accepted' },
  { id: 'inv2', projectId: 'p1', projectTitle: 'DB Engine', from: 'mariam.khalil@guc.edu.eg', to: 'laila.said@guc.edu.eg', status: 'pending' },
  { id: 'inv3', projectId: 'p3', projectTitle: 'E‑Learning Platform', from: 'laila.said@guc.edu.eg', to: 'youssef.emad@guc.edu.eg', status: 'pending' },
  { id: 'inv4', projectId: 'p5', projectTitle: 'Fitness Tracker App', from: 'nour.hassan@guc.edu.eg', to: 'mariam.khalil@guc.edu.eg', status: 'pending' }
];

// 6. More internships (with different deadlines and statuses)
const initialInternships = [
  { id: 'i1', title: 'React Dev', company: 'Google', duration: '3 months', datePosted: '2026-04-01', deadline: '2026-05-01', status: 'hiring', applications: [] },
  { id: 'i2', title: 'Data Science Intern', company: 'Microsoft', duration: '6 months', datePosted: '2026-03-15', deadline: '2026-04-20', status: 'hiring', applications: [] },
  { id: 'i3', title: 'Backend Engineer', company: 'Amazon', duration: '4 months', datePosted: '2026-04-10', deadline: '2026-05-10', status: 'hiring', applications: [] },
  { id: 'i4', title: 'Mobile Developer (Flutter)', company: 'Careem', duration: '3 months', datePosted: '2026-02-01', deadline: '2026-03-01', status: 'filled', applications: [] }
];

// 7. More messages (conversations between different students)
const initialMessages = [
  { id: 1, from: 'omar.tarek@guc.edu.eg', to: 'mariam.khalil@guc.edu.eg', content: 'Hey, nice project!', timestamp: '2026-04-10T10:00:00' },
  { id: 2, from: 'mariam.khalil@guc.edu.eg', to: 'omar.tarek@guc.edu.eg', content: 'Thanks! Want to collaborate?', timestamp: '2026-04-10T10:05:00' },
  { id: 3, from: 'laila.said@guc.edu.eg', to: 'mariam.khalil@guc.edu.eg', content: 'Can you help me with UI?', timestamp: '2026-04-11T14:00:00' },
  { id: 4, from: 'youssef.emad@guc.edu.eg', to: 'mariam.khalil@guc.edu.eg', content: 'Your DB Engine is impressive!', timestamp: '2026-04-12T09:30:00' },
  { id: 5, from: 'nour.hassan@guc.edu.eg', to: 'mariam.khalil@guc.edu.eg', content: 'Are you going to the tech event?', timestamp: '2026-04-12T16:20:00' },
  { id: 6, from: 'mariam.khalil@guc.edu.eg', to: 'nour.hassan@guc.edu.eg', content: 'Yes, see you there!', timestamp: '2026-04-12T17:00:00' }
];

// 8. More notifications (including internship acceptance/rejection)
const initialNotifications = [
  { id: 1, text: 'Your project "DB Engine" was flagged due to missing citations.', read: false, date: '2026-04-12' },
  { id: 2, text: 'Your application for "React Dev" at Google has been ACCEPTED!', read: false, date: '2026-04-15' },
  { id: 3, text: 'Your application for "Data Science Intern" at Microsoft has been REJECTED.', read: false, date: '2026-04-14' },
  { id: 4, text: 'New invitation from Laila Said to join "E‑Learning Platform".', read: true, date: '2026-04-11' },
  { id: 5, text: 'Your project "Smart Robot" received a rating of 4.8 from instructor.', read: false, date: '2026-04-13' }
];

// The rest of the code remains exactly as in the previous version (no changes to logic)
// ... (the entire component function and styles follow, unchanged)

const StarRating = ({ rating, onRate }) => {
  const fullStars = Math.floor(rating);
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} style={{ color: '#f59e0b', cursor: onRate ? 'pointer' : 'default', fontSize: 18 }} onClick={() => onRate && onRate(i)}>
        {i <= fullStars ? '★' : '☆'}
      </span>
    );
  }
  return <>{stars}</>;
};

export default function StudentDashboard() {
  // Auth
  const [view, setView] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [regForm, setRegForm] = useState({ fname:'', lname:'', email:'', pass:'' });
  // Forgot password (step by step)
  const [resetEmail, setResetEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');

  // Data
  const [users, setUsers] = useState(initialUsers);
  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState(initialTasks);
  const [thesisDrafts, setThesisDrafts] = useState(initialThesis);
  const [invitations, setInvitations] = useState(initialInvites);
  const [internships, setInternships] = useState(initialInternships);
  const [messages, setMessages] = useState(initialMessages);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [favorites, setFavorites] = useState({ projects: ['p2'], portfolios: [] });
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [toast, setToast] = useState(null);

  // UI
  const [activeTab, setActiveTab] = useState('portfolio');
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [showFavOnly, setShowFavOnly] = useState(false);
  const [showFavPortfoliosOnly, setShowFavPortfoliosOnly] = useState(false);
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [newProject, setNewProject] = useState({ title:'', description:'', course:'', github:'', languages:'', demo:'', visibility:'Public' });
  const [newTask, setNewTask] = useState({ title:'', desc:'', assigned:'', deadline:'' });
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [draftContent, setDraftContent] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [applyingTo, setApplyingTo] = useState(null);
  const [commentText, setCommentText] = useState({});

  // Chat
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [newMessageText, setNewMessageText] = useState('');

  // Internship filters
  const [internshipFilter, setInternshipFilter] = useState({ company: '', duration: '', date: '' });

  // Collaborators
  const [projectCollaborators, setProjectCollaborators] = useState({
    'p1': [{ email: 'omar.tarek@guc.edu.eg', status: 'accepted', invitedBy: 'mariam.khalil@guc.edu.eg', invitedDate: '2026-04-01' }],
    'p2': []
  });

  // Modal states (replace all prompts)
  const [modal, setModal] = useState({ open: false, title: '', onConfirm: null, inputValue: '', inputLabel: '', isTextarea: false });

  // Toast helper
  const showToast = (text, type = 'info') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3000);
  };
  const addNotif = (text) => {
    if (!notificationsEnabled) return;
    setNotifications([{ id: Date.now(), text, read: false, date: new Date().toISOString().split('T')[0] }, ...notifications]);
    showToast(text, 'notification');
  };

  // ==================== AUTH ====================
  const handleLogin = () => {
    const u = users.find(u => u.email === loginEmail && u.password === loginPass);
    if (u && u.email.endsWith('@guc.edu.eg')) {
      setCurrentUser(u);
      setView('app');
      addNotif(`Welcome ${u.firstName}`);
    } else showToast('Invalid GUC email or password', 'error');
  };
  const handleRegister = () => {
    if (!regForm.email.endsWith('@guc.edu.eg')) return showToast('Use @guc.edu.eg', 'error');
    if (users.find(u => u.email === regForm.email)) return showToast('Email exists', 'error');
    const newUser = { id: 'u'+Date.now(), firstName: regForm.fname, lastName: regForm.lname, email: regForm.email, password: regForm.pass,
      role: 'student', major:'', skills:[], linkedIn:'', completedInternships:[], profilePicture:'' };
    setUsers([...users, newUser]);
    showToast('Registered! Please login.', 'success');
    setView('login');
  };
  
  // Forgot password – step 1: send OTP (alert for testing)
  const requestOtp = () => {
    const user = users.find(u => u.email === resetEmail);
    if (!user) return showToast('Email not found', 'error');
    const code = Math.floor(100000+Math.random()*900000).toString();
    setOtpCode(code);
    setOtpSent(true);
    alert(`Your OTP is: ${code}`);   // Alert for easy testing
    showToast(`OTP sent to ${resetEmail} (demo: ${code})`, 'info');
  };
  // Step 2: verify OTP
  const verifyOtp = () => {
    if (otpInput !== otpCode) return showToast('Invalid OTP', 'error');
    setShowNewPassword(true);
    showToast('OTP verified. Now enter new password.', 'success');
  };
  // Step 3: reset password
  const resetPassword = () => {
    if (!newPassword.trim()) return showToast('New password required', 'error');
    setUsers(users.map(u => u.email === resetEmail ? { ...u, password: newPassword } : u));
    showToast('Password updated. Please login.', 'success');
    setView('login');
  };

  // ==================== PROFILE UPDATE ====================
  const updateProfile = (field, value) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, [field]: value };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
    addNotif(`${field} updated`);
  };

  const handleProfilePictureUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => updateProfile('profilePicture', event.target.result);
      reader.readAsDataURL(file);
    }
  };

  // ==================== PROJECTS ====================
  const createProject = () => {
    if (!newProject.title || !newProject.course) return showToast('Title & course required', 'error');
    const proj = {
      id: 'p'+Date.now(),
      title: newProject.title,
      description: newProject.description,
      course: newProject.course,
      creator: currentUser.email,
      visibility: newProject.visibility,
      languages: newProject.languages.split(',').map(s=>s.trim()),
      githubLink: newProject.github,
      demoVideo: newProject.demo,
      creationDate: new Date().toISOString().split('T')[0],
      rating: 0, isFlagged: false, isActive: true, comments: [], appeals: []
    };
    setProjects([...projects, proj]);
    setTasks({ ...tasks, [proj.id]: [] });
    setNewProject({ title:'', description:'', course:'', github:'', languages:'', demo:'', visibility:'Public' });
    setShowCreateProject(false);
    addNotif(`Project ${proj.title} created`);
  };
  const deleteProject = (id) => {
    setModal({
      open: true,
      title: 'Delete Project',
      inputLabel: 'Type "DELETE" to confirm:',
      inputValue: '',
      isTextarea: false,
      onConfirm: (value) => {
        if (value === 'DELETE') {
          setProjects(projects.filter(p => p.id !== id));
          addNotif('Project deleted');
        } else {
          showToast('Confirmation failed. Project not deleted.', 'error');
        }
        setModal({ ...modal, open: false });
      }
    });
  };
  const toggleVisibility = (id) => {
    setProjects(projects.map(p => p.id === id ? { ...p, visibility: p.visibility === 'Public' ? 'Private' : 'Public' } : p));
    addNotif('Visibility toggled');
  };
  const addTask = (projectId) => {
    if (!newTask.title) return showToast('Task title required', 'error');
    const existing = tasks[projectId] || [];
    const task = { id: 't'+Date.now(), title: newTask.title, description: newTask.desc, assignedTo: newTask.assigned, status: 'pending', deadline: newTask.deadline, order: existing.length+1, comments: [] };
    setTasks({ ...tasks, [projectId]: [...existing, task] });
    setNewTask({ title:'', desc:'', assigned:'', deadline:'' });
    setSelectedProjectId(null);
    addNotif(`Task ${task.title} added`);
  };
  const updateTaskStatus = (projectId, taskId, newStatus) => {
    const updated = tasks[projectId].map(t => t.id === taskId ? { ...t, status: newStatus } : t);
    setTasks({ ...tasks, [projectId]: updated });
    addNotif('Task status updated');
  };
  const reorderTask = (projectId, taskId, direction) => {
    const taskList = [...(tasks[projectId] || [])];
    const idx = taskList.findIndex(t => t.id === taskId);
    if (direction === 'up' && idx > 0) {
      [taskList[idx], taskList[idx-1]] = [taskList[idx-1], taskList[idx]];
    } else if (direction === 'down' && idx < taskList.length-1) {
      [taskList[idx], taskList[idx+1]] = [taskList[idx+1], taskList[idx]];
    }
    taskList.forEach((t, i) => t.order = i+1);
    setTasks({ ...tasks, [projectId]: taskList });
    addNotif('Task order updated');
  };
  const addTaskComment = (projectId, taskId) => {
    const text = commentText[taskId] || '';
    if (!text.trim()) return;
    const newComment = { id: Date.now(), text, author: currentUser.email, date: new Date().toISOString() };
    const updatedTasks = tasks[projectId].map(t => t.id === taskId ? { ...t, comments: [...t.comments, newComment] } : t);
    setTasks({ ...tasks, [projectId]: updatedTasks });
    setCommentText({ ...commentText, [taskId]: '' });
    addNotif('Comment added');
  };
  const deleteTaskComment = (projectId, taskId, commentId) => {
    const updatedTasks = tasks[projectId].map(t => t.id === taskId ? { ...t, comments: t.comments.filter(c => c.id !== commentId) } : t);
    setTasks({ ...tasks, [projectId]: updatedTasks });
    addNotif('Comment deleted');
  };
  const uploadDraft = (projectId) => {
    if (!draftContent.trim()) return showToast('Enter content', 'error');
    const drafts = thesisDrafts[projectId] || [];
    const newD = { id: 'd'+Date.now(), title: `Draft ${drafts.length+1}`, content: draftContent, isFinal: false, uploadDate: new Date().toISOString().split('T')[0] };
    setThesisDrafts({ ...thesisDrafts, [projectId]: [...drafts, newD] });
    setDraftContent('');
    addNotif('Draft uploaded');
  };
  const setFinalDraft = (projectId, draftId) => {
    const drafts = thesisDrafts[projectId].map(d => ({ ...d, isFinal: d.id === draftId }));
    setThesisDrafts({ ...thesisDrafts, [projectId]: drafts });
    addNotif('Final draft selected');
  };
  const sendInvite = (projectId) => {
    if (!inviteEmail) return showToast('Enter email', 'error');
    const proj = projects.find(p => p.id === projectId);
    const newInv = { id: 'inv'+Date.now(), projectId, projectTitle: proj.title, from: currentUser.email, to: inviteEmail, status: 'pending' };
    setInvitations([...invitations, newInv]);
    setInviteEmail('');
    addNotif(`Invitation sent to ${inviteEmail}`);
  };
  const pendingInvites = invitations.filter(i => i.to === currentUser?.email && i.status === 'pending');
  const respondToInvite = (invId, accept) => {
    setInvitations(invitations.map(i => i.id === invId ? { ...i, status: accept ? 'accepted' : 'rejected' } : i));
    addNotif(accept ? 'Invitation accepted' : 'Invitation rejected');
  };
  const removeCollaborator = (projectId, collaboratorEmail) => {
    const project = projects.find(p => p.id === projectId);
    if (project.creator !== currentUser.email) return showToast('Only creator can remove collaborators', 'error');
    const collaborators = projectCollaborators[projectId] || [];
    setProjectCollaborators({ ...projectCollaborators, [projectId]: collaborators.filter(c => c.email !== collaboratorEmail) });
    addNotif(`Removed ${collaboratorEmail}`);
  };
  const submitAppeal = (projectId) => {
    setModal({
      open: true,
      title: 'Submit Appeal',
      inputLabel: 'Enter your appeal message:',
      inputValue: '',
      isTextarea: true,
      onConfirm: (msg) => {
        if (msg && msg.trim()) {
          setProjects(projects.map(p => p.id === projectId ? { ...p, appeals: [...p.appeals, { id: Date.now(), message: msg, date: new Date().toISOString() }] } : p));
          addNotif('Appeal submitted');
        }
        setModal({ ...modal, open: false });
      }
    });
  };

  // Internships
  const filteredInternships = internships.filter(i => {
    if (i.status !== 'hiring') return false;
    if (internshipFilter.company && !i.company.toLowerCase().includes(internshipFilter.company.toLowerCase())) return false;
    if (internshipFilter.duration && !i.duration.toLowerCase().includes(internshipFilter.duration.toLowerCase())) return false;
    if (internshipFilter.date && !i.datePosted.includes(internshipFilter.date)) return false;
    return true;
  });
  const applyInternship = (internId) => {
    if (!coverLetter.trim()) return showToast('Cover letter required', 'error');
    const intern = internships.find(i => i.id === internId);
    const app = { id: Date.now(), studentEmail: currentUser.email, coverLetter, date: new Date().toISOString().split('T')[0], status: 'pending' };
    setInternships(internships.map(i => i.id === internId ? { ...i, applications: [...i.applications, app] } : i));
    addNotif(`Applied for ${intern.title}. Awaiting response.`);
    setCoverLetter('');
    setApplyingTo(null);
    // No fake congratulations
  };

  // Messages (exactly as EmployerDashboard, but no notification on sent message)
  const getConversations = () => {
    const userMessages = messages.filter(m => m.from === currentUser.email || m.to === currentUser.email);
    const otherUsers = new Set();
    userMessages.forEach(m => {
      if (m.from === currentUser.email) otherUsers.add(m.to);
      if (m.to === currentUser.email) otherUsers.add(m.from);
    });
    return Array.from(otherUsers).map(email => ({ email, name: email.split('@')[0] }));
  };
  const getChatHistory = (otherEmail) => {
    return messages.filter(m => 
      (m.from === currentUser.email && m.to === otherEmail) ||
      (m.from === otherEmail && m.to === currentUser.email)
    ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  };
  const sendMessageTo = (toEmail) => {
    if (!newMessageText.trim()) return;
    const newMsg = { id: Date.now(), from: currentUser.email, to: toEmail, content: newMessageText, timestamp: new Date().toISOString(), read: false };
    setMessages([...messages, newMsg]);
    setNewMessageText('');
    // No notification when I send a message
  };

  // Favorites
  const toggleFavProject = (id) => {
    const list = favorites.projects;
    if (list.includes(id)) {
      setFavorites({ ...favorites, projects: list.filter(i => i !== id) });
      addNotif('Removed from favorites');
    } else {
      setFavorites({ ...favorites, projects: [...list, id] });
      addNotif('Added to favorites');
    }
  };
  const toggleFavPortfolio = (id) => {
    const list = favorites.portfolios;
    if (list.includes(id)) {
      setFavorites({ ...favorites, portfolios: list.filter(i => i !== id) });
      addNotif('Removed from favorites');
    } else {
      setFavorites({ ...favorites, portfolios: [...list, id] });
      addNotif('Added to favorites');
    }
  };
  const rateProject = (projectId, rating) => {
    setProjects(projects.map(p => p.id === projectId ? { ...p, rating } : p));
    addNotif(`You rated this project ${rating} stars`);
  };
  const toggleRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  // Stats
  const userProjects = projects.filter(p => p.creator === currentUser?.email);
  const langStats = () => {
    const all = userProjects.flatMap(p => p.languages);
    const counts = all.reduce((acc,l) => { acc[l] = (acc[l]||0)+1; return acc; }, {});
    const total = all.length;
    return Object.entries(counts).map(([l,c]) => `${l}: ${((c/total)*100).toFixed(0)}%`).join(', ');
  };
  const recommendedProjects = projects.filter(p => p.rating >= 4 && p.creator !== currentUser?.email);

  // Unread count – only shown if notifications are enabled
  const unreadCount = notificationsEnabled ? notifications.filter(n => !n.read).length : 0;

  // Helper for edit modals
  const openEditModal = (field, currentValue, onSave) => {
    setModal({
      open: true,
      title: `Edit ${field}`,
      inputLabel: `Enter new ${field.toLowerCase()}:`,
      inputValue: currentValue,
      isTextarea: false,
      onConfirm: (val) => {
        if (val !== null && val.trim() !== '') onSave(val.trim());
        setModal({ ...modal, open: false });
      }
    });
  };

  // ==================== RENDER ====================
  if (view !== 'app') {
    return (
      <div style={styles.center}>
        <div style={styles.cardSmall}>
          {view === 'login' && (
            <>
              <h2 style={{color:'#1e3a8a'}}>Student Login</h2>
              <input style={styles.input} placeholder="GUC Email" value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} />
              <input style={styles.input} type="password" placeholder="Password" value={loginPass} onChange={e=>setLoginPass(e.target.value)} />
              <button style={styles.btnPrimary} onClick={handleLogin}>Login</button>
              <p style={styles.link} onClick={()=>setView('register')}>Create account</p>
              <p style={styles.link} onClick={()=>setView('forgot')}>Forgot password?</p>
            </>
          )}
          {view === 'register' && (
            <>
              <h2 style={{color:'#1e3a8a'}}>Register</h2>
              <input style={styles.input} placeholder="First name" onChange={e=>setRegForm({...regForm, fname:e.target.value})} />
              <input style={styles.input} placeholder="Last name" onChange={e=>setRegForm({...regForm, lname:e.target.value})} />
              <input style={styles.input} placeholder="GUC Email (@guc.edu.eg)" onChange={e=>setRegForm({...regForm, email:e.target.value})} />
              <input style={styles.input} type="password" placeholder="Password" onChange={e=>setRegForm({...regForm, pass:e.target.value})} />
              <button style={styles.btnPrimary} onClick={handleRegister}>Sign Up</button>
              <p style={styles.link} onClick={()=>setView('login')}>Back to login</p>
            </>
          )}
          {view === 'forgot' && (
            <>
              <h2 style={{color:'#1e3a8a'}}>Reset Password</h2>
              {!otpSent ? (
                <>
                  <input style={styles.input} placeholder="Your email" value={resetEmail} onChange={e=>setResetEmail(e.target.value)} />
                  <button style={styles.btnPrimary} onClick={requestOtp}>Send OTP</button>
                </>
              ) : !showNewPassword ? (
                <>
                  <input style={styles.input} placeholder="OTP code" value={otpInput} onChange={e=>setOtpInput(e.target.value)} />
                  <button style={styles.btnPrimary} onClick={verifyOtp}>Verify OTP</button>
                </>
              ) : (
                <>
                  <input style={styles.input} type="password" placeholder="New password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} />
                  <button style={styles.btnPrimary} onClick={resetPassword}>Reset Password</button>
                </>
              )}
              <p style={styles.link} onClick={() => { setView('login'); setOtpSent(false); setShowNewPassword(false); }}>Back to login</p>
            </>
          )}
        </div>
      </div>
    );
  }

  const conversations = getConversations();
  const chatHistory = selectedChatUser ? getChatHistory(selectedChatUser.email) : [];

  return (
    <div style={styles.app}>
      {toast && <div style={{...styles.toast, backgroundColor: toast.type === 'error' ? '#ef4444' : toast.type === 'success' ? '#10b981' : '#3b82f6'}}>{toast.text}</div>}
      {/* Modal overlay for prompts */}
      {modal.open && (
        <div style={styles.modalOverlay} onClick={() => setModal({ ...modal, open: false })}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h3>{modal.title}</h3>
            {modal.isTextarea ? (
              <textarea rows="4" style={styles.input} placeholder={modal.inputLabel} value={modal.inputValue} onChange={e => setModal({...modal, inputValue: e.target.value})} />
            ) : (
              <input style={styles.input} placeholder={modal.inputLabel} value={modal.inputValue} onChange={e => setModal({...modal, inputValue: e.target.value})} />
            )}
            <div style={{display:'flex', gap:8, marginTop:12}}>
              <button style={styles.btnPrimary} onClick={() => modal.onConfirm(modal.inputValue)}>Confirm</button>
              <button style={styles.btnSecondary} onClick={() => setModal({...modal, open: false})}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      <div style={styles.sidebar}>
        <h2 style={{color:'white', marginBottom:30}}>🎓 GUC Portal</h2>
        {['portfolio','my_projects','invitations','explore_projects','explore_portfolios','internships','messages','notifications'].map(tab => (
          <button key={tab} style={activeTab===tab ? styles.sidebarActive : styles.sidebarBtn} onClick={() => { setActiveTab(tab); setSelectedChatUser(null); }}>
            {tab.replace('_',' ').toUpperCase()}
            {tab === 'notifications' && unreadCount > 0 && (
              <span style={styles.badge}>{unreadCount}</span>
            )}
          </button>
        ))}
        <button style={{...styles.sidebarBtn, marginTop:'auto', backgroundColor:'#dc2626', color:'white'}} onClick={()=>setView('login')}>LOGOUT</button>
      </div>
      <div style={styles.content}>
        {/* PORTFOLIO */}
        {activeTab === 'portfolio' && (
          <div>
            <h1 style={styles.pageTitle}>My Portfolio</h1>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Profile Picture</h3>
              {currentUser.profilePicture && <img src={currentUser.profilePicture} style={{width:80,height:80,borderRadius:40, marginBottom:10}} alt="profile" />}
              <label style={styles.fileInputLabel}>
                <input type="file" accept="image/*" onChange={handleProfilePictureUpload} style={{display: 'none'}} />
                <span style={styles.fileInputSpan}>Choose File</span>
              </label>
              <p style={{fontSize:12, color:'#4b5563'}}>Upload an image from your computer.</p>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Basic Information</h3>
              <div style={styles.infoRow}><strong>Name:</strong> {currentUser.firstName} {currentUser.lastName}</div>
              <div style={styles.infoRow}>
                <strong>Major:</strong> {currentUser.major || 'Not set'}
                <button style={styles.btnSmallBlue} onClick={() => openEditModal('Major', currentUser.major || '', (val) => updateProfile('major', val))}>Edit</button>
              </div>
              <div style={styles.infoRow}>
                <strong>Skills:</strong> {currentUser.skills.join(', ') || 'None'}
                <button style={styles.btnSmallBlue} onClick={() => openEditModal('Skills', currentUser.skills.join(', '), (val) => updateProfile('skills', val.split(',').map(s=>s.trim()).filter(s=>s)))}>Edit</button>
              </div>
              <div style={styles.infoRow}>
                <strong>LinkedIn (CV):</strong> {currentUser.linkedIn || 'None'}
                <button style={styles.btnSmallBlue} onClick={() => openEditModal('LinkedIn URL', currentUser.linkedIn || '', (val) => updateProfile('linkedIn', val))}>Edit</button>
              </div>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Statistics</h3>
              <p>Total projects: {userProjects.length}</p>
              <p>Languages used: {langStats() || 'None'}</p>
              <p>Completed internships: {currentUser.completedInternships.length}</p>
              <p>List: {currentUser.completedInternships.map(i => i.title).join(', ') || 'None'}</p>
            </div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Settings</h3>
              <label><input type="checkbox" checked={notificationsEnabled} onChange={()=>setNotificationsEnabled(!notificationsEnabled)} /> Enable notifications</label>
            </div>
          </div>
        )}

        {/* MY PROJECTS - with "Toggle Visibility" button text */}
        {activeTab === 'my_projects' && (
          <div>
            <h1 style={styles.pageTitle}>My Projects</h1>
            <button style={styles.btnPrimary} onClick={() => setShowCreateProject(!showCreateProject)}>
              {showCreateProject ? '− Cancel' : '+ Create New Project'}
            </button>
            {showCreateProject && (
              <div style={{...styles.card, marginTop: 20}}>
                <h3 style={styles.cardTitle}>New Project Details</h3>
                <input style={styles.input} placeholder="Project Title" value={newProject.title} onChange={e=>setNewProject({...newProject, title:e.target.value})} />
                <input style={styles.input} placeholder="Short description (1 line)" value={newProject.description} onChange={e=>setNewProject({...newProject, description:e.target.value})} />
                <input style={styles.input} placeholder="Course Name" value={newProject.course} onChange={e=>setNewProject({...newProject, course:e.target.value})} />
                <input style={styles.input} placeholder="GitHub Link" value={newProject.github} onChange={e=>setNewProject({...newProject, github:e.target.value})} />
                <input style={styles.input} placeholder="Demo Video URL" value={newProject.demo} onChange={e=>setNewProject({...newProject, demo:e.target.value})} />
                <input style={styles.input} placeholder="Languages (comma)" value={newProject.languages} onChange={e=>setNewProject({...newProject, languages:e.target.value})} />
                <select style={styles.input} value={newProject.visibility} onChange={e=>setNewProject({...newProject, visibility:e.target.value})}>
                  <option>Public</option><option>Private</option>
                </select>
                <button style={styles.btnPrimary} onClick={createProject}>Create Project</button>
              </div>
            )}
            {userProjects.length === 0 && !showCreateProject && <p>You haven't created any projects. Click the button above to add one.</p>}
            {userProjects.map(p => {
              const isPublic = p.visibility === 'Public';
              return (
                <div key={p.id} style={{...styles.card, marginTop: 20, borderLeft: p.isFlagged ? '6px solid #f97316' : '6px solid #3b82f6'}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', marginBottom:12}}>
                    <div style={{display:'flex', alignItems:'center', gap:8}}>
                      <h3 style={styles.cardTitle}>{p.title} <span style={{fontSize:14, fontWeight:'normal', color:'#4b5563'}}>({p.course})</span></h3>
                      <span style={{...styles.badgePill, backgroundColor: isPublic ? '#10b98120' : '#e2e8f0', color: isPublic ? '#0a5c2e' : '#4b5563', border: `1px solid ${isPublic ? '#10b981' : '#cbd5e1'}`}}>
                        {isPublic ? '🟢 Public' : '🔒 Private'}
                      </span>
                    </div>
                    <div style={{display:'flex', gap:8, alignItems:'center'}}>
                      <button style={styles.btnSmallGreen} onClick={()=>toggleVisibility(p.id)}>Toggle Visibility</button>
                      <button style={styles.btnSmallDanger} onClick={() => deleteProject(p.id)}>Delete</button>
                    </div>
                  </div>
                  <p><strong>Description:</strong> {p.description || 'No description'}</p>
                  {p.isFlagged && (
                    <div style={{background:'#fef3c7', padding:12, borderRadius:8, marginBottom:12}}>
                      <strong style={{color:'#d97706'}}>⚠️ Flagged:</strong> {p.flagReason}
                      <button style={{...styles.btnSmall, backgroundColor:'#f97316', color:'white', marginLeft:12}} onClick={() => submitAppeal(p.id)}>Appeal</button>
                    </div>
                  )}
                  <div style={{marginBottom:12}}>
                    <strong style={{color:'#1e293b'}}>Tasks:</strong>
                    {(tasks[p.id]||[]).sort((a,b) => a.order - b.order).map(t => (
                      <div key={t.id} style={{background:'#f8fafc', padding:12, marginTop:8, borderRadius:8}}>
                        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:8}}>
                          <div>
                            <strong>{t.title}</strong>
                            <div style={{fontSize:12, color:'#4b5563'}}>Assigned: {t.assignedTo || 'unassigned'}</div>
                          </div>
                          <div style={{display:'flex', alignItems:'center', gap:8}}>
                            <button style={styles.btnIcon} onClick={()=>reorderTask(p.id, t.id, 'up')}>▲</button>
                            <button style={styles.btnIcon} onClick={()=>reorderTask(p.id, t.id, 'down')}>▼</button>
                            <select value={t.status} onChange={e=>updateTaskStatus(p.id, t.id, e.target.value)} style={styles.statusSelect}>
                              <option>pending</option>
                              <option>in-progress</option>
                              <option>completed</option>
                            </select>
                          </div>
                        </div>
                        <div style={{marginTop:8}}>
                          <strong>Comments:</strong>
                          {t.comments.map(c => (
                            <div key={c.id} style={{marginLeft:16, fontSize:12, background:'white', padding:6, borderRadius:6, marginTop:4}}>
                              <strong>{c.author}:</strong> {c.text}
                              <button style={styles.btnSmall} onClick={()=>deleteTaskComment(p.id, t.id, c.id)}>Delete</button>
                            </div>
                          ))}
                          <div style={{display:'flex', gap:8, marginTop:8}}>
                            <input style={{flex:1, backgroundColor: 'white', border: '1px solid #cbd5e1', borderRadius: 8, padding: 8}} placeholder="Add comment" value={commentText[t.id] || ''} onChange={e=>setCommentText({...commentText, [t.id]: e.target.value})} />
                            <button style={styles.btnSmallBlue} onClick={()=>addTaskComment(p.id, t.id)}>Add</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{marginTop:12}}>
                    {selectedProjectId === p.id ? (
                      <div style={{padding:12, background:'#f1f5f9', borderRadius:8}}>
                        <input style={styles.input} placeholder="Task title" value={newTask.title} onChange={e=>setNewTask({...newTask, title:e.target.value})} />
                        <input style={styles.input} placeholder="Description" value={newTask.desc} onChange={e=>setNewTask({...newTask, desc:e.target.value})} />
                        <input style={styles.input} placeholder="Assign to (email)" value={newTask.assigned} onChange={e=>setNewTask({...newTask, assigned:e.target.value})} />
                        <input style={styles.input} type="date" value={newTask.deadline} onChange={e=>setNewTask({...newTask, deadline:e.target.value})} />
                        <div style={{display:'flex', gap:8, marginTop:8}}>
                          <button style={styles.btnPrimary} onClick={()=>addTask(p.id)}>Save Task</button>
                          <button style={styles.btnSecondary} onClick={()=>setSelectedProjectId(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <button style={styles.btnPrimary} onClick={()=>setSelectedProjectId(p.id)}>+ Add Task</button>
                    )}
                  </div>
                  {p.course === 'Bachelor Project' && (
                    <div style={{marginTop:16}}>
                      <strong style={{color:'#1e293b'}}>Thesis Drafts:</strong>
                      {(thesisDrafts[p.id]||[]).map(d => (
                        <div key={d.id} style={{background:'#f8fafc', padding:8, marginTop:6, borderRadius:6, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                          <span>{d.title} {d.isFinal && '⭐ FINAL'}</span>
                          {!d.isFinal && <button style={styles.btnSmall} onClick={()=>setFinalDraft(p.id, d.id)}>Set as Final</button>}
                        </div>
                      ))}
                      <textarea rows="2" style={styles.input} placeholder="New draft content" value={draftContent} onChange={e=>setDraftContent(e.target.value)} />
                      <button style={styles.btnSmall} onClick={()=>uploadDraft(p.id)}>Upload Draft</button>
                    </div>
                  )}
                  <div style={{marginTop:16}}>
                    <strong style={{color:'#1e293b'}}>Collaborators:</strong>
                    {(projectCollaborators[p.id]||[]).map(c => (
                      <div key={c.email} style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:4}}>
                        <span>{c.email} ({c.status})</span>
                        {p.creator === currentUser.email && c.status === 'accepted' && (
                          <button style={styles.btnSmallDanger} onClick={()=>removeCollaborator(p.id, c.email)}>Remove</button>
                        )}
                      </div>
                    ))}
                  </div>
                  <div style={{marginTop:16}}>
                    <strong style={{color:'#1e293b'}}>Invite Collaborator:</strong>
                    <div style={{display:'flex', gap:8, marginTop:8}}>
                      <input style={{flex:1, ...styles.input, marginBottom:0}} placeholder="Email address" value={inviteEmail} onChange={e=>setInviteEmail(e.target.value)} />
                      <button style={styles.btnPrimary} onClick={()=>sendInvite(p.id)}>Send Invitation</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* INVITATIONS (unchanged) */}
        {activeTab === 'invitations' && (
          <div>
            <h1 style={styles.pageTitle}>Pending Invitations</h1>
            {pendingInvites.length === 0 && <p>No pending invitations</p>}
            {pendingInvites.map(inv => (
              <div key={inv.id} style={styles.card}>
                <p><strong>{inv.projectTitle}</strong> from {inv.from}</p>
                <div style={{display:'flex', gap:8}}>
                  <button style={styles.btnPrimary} onClick={()=>respondToInvite(inv.id, true)}>Accept</button>
                  <button style={{...styles.btnPrimary, backgroundColor:'#dc2626'}} onClick={()=>respondToInvite(inv.id, false)}>Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'explore_projects' && (
          <div>
            <h1 style={styles.pageTitle}>Explore Projects</h1>
            <div style={styles.card}>
              <h3>Recommended for you</h3>
              {recommendedProjects.length === 0 ? <p>No recommendations yet</p> : recommendedProjects.map(p => (
                <div key={p.id} style={{padding:8, borderBottom:'1px solid #e2e8f0'}}>
                  <strong>{p.title}</strong> by {users.find(u=>u.email===p.creator)?.firstName} - Rating: <StarRating rating={p.rating} />
                </div>
              ))}
            </div>
            <div style={{display:'flex', gap:8, marginBottom:16, flexWrap:'wrap'}}>
              <input style={styles.input} placeholder="Search by title..." value={search} onChange={e=>setSearch(e.target.value)} />
              <input style={styles.input} type="date" placeholder="YYYY-MM-DD" title="Enter date in YYYY-MM-DD format" value={dateFilter} onChange={e=>setDateFilter(e.target.value)} />
              <span style={{fontSize:12, alignSelf:'center'}}>Format: YYYY-MM-DD</span>
              <button style={{...styles.btnPrimary, backgroundColor:'#3b82f6'}} onClick={()=>setShowFavOnly(!showFavOnly)}>
                {showFavOnly ? 'Show All' : 'Show Favourites Only'}
              </button>
            </div>
            {projects.filter(p => {
              if (showFavOnly && !favorites.projects.includes(p.id)) return false;
              if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
              if (dateFilter && p.creationDate !== dateFilter) return false;
              return true;
            }).map(p => (
              <div key={p.id} style={styles.card}>
                <h3 style={styles.cardTitle}>{p.title}</h3>
                <p>{p.description}</p>
                <p>Course: {p.course} | Date: {p.creationDate}</p>
                <div>Rating: <StarRating rating={p.rating} onRate={(val) => rateProject(p.id, val)} /></div>
                <button style={favorites.projects.includes(p.id) ? styles.btnSuccess : styles.btnSecondary} onClick={()=>toggleFavProject(p.id)}>
                  {favorites.projects.includes(p.id) ? '★ Favorited' : '☆ Favorite'}
                </button>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'explore_portfolios' && (
          <div>
            <h1 style={styles.pageTitle}>Explore Portfolios</h1>
            <div style={{display:'flex', gap:8, marginBottom:16}}>
              <input style={styles.input} placeholder="Search by name or skill..." value={search} onChange={e=>setSearch(e.target.value)} />
              <button style={{...styles.btnPrimary, backgroundColor:'#3b82f6'}} onClick={()=>setShowFavPortfoliosOnly(!showFavPortfoliosOnly)}>
                {showFavPortfoliosOnly ? 'Show All' : 'Show Favourites Only'}
              </button>
            </div>
            {users.filter(u => u.email !== currentUser.email && (u.firstName.toLowerCase().includes(search.toLowerCase()) || u.skills.join(' ').toLowerCase().includes(search.toLowerCase()))).filter(u => {
              if (showFavPortfoliosOnly && !favorites.portfolios.includes(u.id)) return false;
              return true;
            }).map(u => (
              <div key={u.id} style={styles.card}>
                <h3 style={styles.cardTitle}>{u.firstName} {u.lastName}</h3>
                <p>Major: {u.major}</p>
                <p>Skills: {u.skills.join(', ')}</p>
                <p>Projects: {projects.filter(p=>p.creator===u.email).length}</p>
                <button style={favorites.portfolios.includes(u.id) ? styles.btnSuccess : styles.btnSecondary} onClick={()=>toggleFavPortfolio(u.id)}>
                  {favorites.portfolios.includes(u.id) ? '★ Favorited' : '☆ Favorite'}
                </button>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'internships' && (
          <div>
            <h1 style={styles.pageTitle}>Internships</h1>
            <div style={{display:'flex', gap:8, flexWrap:'wrap', marginBottom:16}}>
              <input style={styles.input} placeholder="Company name" value={internshipFilter.company} onChange={e=>setInternshipFilter({...internshipFilter, company:e.target.value})} />
              <input style={styles.input} placeholder="Duration (e.g., 3 months)" value={internshipFilter.duration} onChange={e=>setInternshipFilter({...internshipFilter, duration:e.target.value})} />
              <input style={styles.input} type="date" placeholder="Posted after YYYY-MM-DD" title="Enter date in YYYY-MM-DD format" value={internshipFilter.date} onChange={e=>setInternshipFilter({...internshipFilter, date:e.target.value})} />
            </div>
            {filteredInternships.map(i => (
              <div key={i.id} style={styles.card}>
                <h3 style={styles.cardTitle}>{i.title} @ {i.company}</h3>
                <p>Duration: {i.duration} | Posted: {i.datePosted} | Deadline: {i.deadline}</p>
                {applyingTo === i.id ? (
                  <div>
                    <textarea rows="3" style={styles.input} placeholder="Cover letter (why you fit this role)" value={coverLetter} onChange={e=>setCoverLetter(e.target.value)} />
                    <div style={{display:'flex', gap:8}}>
                      <button style={styles.btnPrimary} onClick={()=>applyInternship(i.id)}>Submit Application</button>
                      <button style={styles.btnSecondary} onClick={()=>setApplyingTo(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <button style={styles.btnPrimary} onClick={()=>setApplyingTo(i.id)}>Apply with Cover Letter</button>
                )}
              </div>
            ))}
          </div>
        )}
        {/* MESSAGES - exactly as EmployerDashboard */}
        {activeTab === 'messages' && (
          <div style={styles.messagesContainer}>
            <div style={styles.conversationsList}>
              <h3 style={{marginBottom:12, fontSize:16}}>Chats</h3>
              {conversations.length === 0 && <p>No conversations yet.</p>}
              {conversations.map(conv => (
                <div key={conv.email} style={{...styles.conversationItem, backgroundColor: selectedChatUser?.email === conv.email ? '#e2e8f0' : 'transparent'}} onClick={() => setSelectedChatUser(conv)}>
                  <strong>{conv.name}</strong>
                </div>
              ))}
            </div>
            <div style={styles.chatArea}>
              {selectedChatUser ? (
                <>
                  <div style={styles.chatHeader}><h3>{selectedChatUser.name}</h3></div>
                  <div style={styles.chatHistory}>
                    {chatHistory.map(msg => (
                      <div key={msg.id} style={{...styles.messageBubble, alignSelf: msg.from === currentUser.email ? 'flex-end' : 'flex-start', backgroundColor: msg.from === currentUser.email ? '#3b82f6' : '#e5e7eb', color: msg.from === currentUser.email ? 'white' : '#1e293b'}}>
                        <strong>{msg.from === currentUser.email ? 'You' : selectedChatUser.name}</strong>: {msg.content}
                        <div style={{fontSize:10, marginTop:4}}>{new Date(msg.timestamp).toLocaleTimeString()}</div>
                      </div>
                    ))}
                  </div>
                  <div style={styles.messageInputArea}>
                    <input style={{flex:1, ...styles.input, marginBottom:0}} placeholder="Type a message..." value={newMessageText} onChange={e=>setNewMessageText(e.target.value)} onKeyPress={e=>e.key==='Enter' && sendMessageTo(selectedChatUser.email)} />
                    <button style={styles.btnPrimary} onClick={()=>sendMessageTo(selectedChatUser.email)}>Send</button>
                  </div>
                </>
              ) : (
                <div style={{textAlign:'center', marginTop:50, color:'#4b5563'}}>Select a chat to start messaging</div>
              )}
            </div>
          </div>
        )}
        {/* NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <div>
            <h1 style={styles.pageTitle}>Notifications</h1>
            {notifications.length === 0 && <p>No notifications</p>}
            {notifications.map(n => (
              <div key={n.id} style={{...styles.card, borderLeft: n.read ? '4px solid #94a3b8' : '4px solid #3b82f6', backgroundColor: n.read ? '#ffffff' : '#eff6ff'}}>
                <p style={{fontWeight: n.read ? 'normal' : 'bold', marginBottom:8}}>{n.text}</p>
                <p style={{fontSize:12, color:'#4b5563', marginBottom:12}}>{n.date}</p>
                <button style={styles.btnMarkRead} onClick={()=>toggleRead(n.id)}>{n.read ? 'Mark Unread' : 'Mark Read'}</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== STYLES ====================
const styles = {
  center: { display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', backgroundColor:'#f1f5f9' },
  cardSmall: { width:400, padding:32, backgroundColor:'white', borderRadius:16, boxShadow:'0 10px 25px -5px rgba(0,0,0,0.1)' },
  app: { display:'flex', minHeight:'100vh', fontFamily:'system-ui, -apple-system, sans-serif' },
  sidebar: { width:260, backgroundColor:'#0f172a', padding:'24px 0', display:'flex', flexDirection:'column' },
  sidebarBtn: { backgroundColor:'transparent', color:'#cbd5e1', border:'none', padding:'12px 20px', textAlign:'left', fontSize:15, cursor:'pointer', fontWeight:500, position:'relative' },
  sidebarActive: { backgroundColor:'#3b82f6', color:'white', border:'none', padding:'12px 20px', textAlign:'left', fontSize:15, cursor:'pointer', fontWeight:500, position:'relative' },
  badge: { backgroundColor:'#ef4444', color:'white', borderRadius:'999px', padding:'2px 8px', fontSize:'12px', marginLeft:'8px' },
  content: { flex:1, padding:32, backgroundColor:'#f8fafc', overflowY:'auto' },
  pageTitle: { fontSize:28, fontWeight:'bold', color:'#1e293b', marginBottom:24, borderLeft:'5px solid #3b82f6', paddingLeft:16 },
  card: { backgroundColor:'white', padding:24, borderRadius:16, boxShadow:'0 1px 3px rgba(0,0,0,0.05)', marginBottom:24, border:'1px solid #e2e8f0' },
  cardTitle: { fontSize:18, fontWeight:'bold', color:'#1e293b', marginBottom:16 },
  infoRow: { display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', marginBottom:12, paddingBottom:8, borderBottom:'1px solid #f1f5f9' },
  input: { width:'100%', padding:12, marginBottom:12, border:'1px solid #cbd5e1', borderRadius:8, fontSize:14, boxSizing:'border-box', backgroundColor: 'white', color: '#1e293b' },
  btnPrimary: { backgroundColor:'#3b82f6', color:'white', border:'none', padding:'8px 16px', borderRadius:8, cursor:'pointer', fontWeight:500, fontSize:14 },
  btnSecondary: { backgroundColor:'#e2e8f0', color:'#1e293b', border:'none', padding:'8px 16px', borderRadius:8, cursor:'pointer', fontWeight:500 },
  btnSuccess: { backgroundColor:'#10b981', color:'white', border:'none', padding:'8px 16px', borderRadius:8, cursor:'pointer', fontWeight:500 },
  btnSmall: { backgroundColor:'#e2e8f0', border:'none', padding:'4px 12px', borderRadius:6, fontSize:12, cursor:'pointer', fontWeight:500, marginLeft:8 },
  btnSmallGreen: { backgroundColor:'#10b981', color:'white', border:'none', padding:'4px 12px', borderRadius:6, fontSize:12, cursor:'pointer', fontWeight:500, marginLeft:8 },
  btnSmallBlue: { backgroundColor:'#3b82f6', color:'white', border:'none', padding:'4px 12px', borderRadius:6, fontSize:12, cursor:'pointer', fontWeight:500, marginLeft:8 },
  btnSmallDanger: { backgroundColor:'#dc2626', color:'white', border:'none', padding:'4px 12px', borderRadius:6, fontSize:12, cursor:'pointer', fontWeight:500, marginLeft:8 },
  btnMarkRead: { backgroundColor:'#93c5fd', color:'#1e293b', border:'none', padding:'6px 12px', borderRadius:6, fontSize:12, cursor:'pointer', fontWeight:500 },
  btnIcon: { backgroundColor:'#e2e8f0', border:'none', width:28, height:28, borderRadius:6, fontSize:14, cursor:'pointer', fontWeight:'bold', display:'inline-flex', alignItems:'center', justifyContent:'center' },
  statusSelect: { backgroundColor:'#10b981', color:'white', border:'none', padding:'4px 8px', borderRadius:6, fontSize:12, fontWeight:500, cursor:'pointer' },
  badgePill: { padding:'4px 10px', borderRadius:20, fontSize:12, fontWeight:500, display:'inline-flex', alignItems:'center', gap:4 },
  link: { color:'#3b82f6', cursor:'pointer', textDecoration:'underline', marginTop:12, textAlign:'center' },
  toast: { position: 'fixed', bottom: 20, right: 20, padding: '12px 24px', borderRadius: 8, color: 'white', zIndex: 1000, boxShadow: '0 2px 10px rgba(0,0,0,0.2)' },
  messagesContainer: { display: 'flex', height: 'calc(100vh - 180px)', gap: 20 },
  conversationsList: { width: '240px', backgroundColor: 'white', borderRadius: 16, padding: 12, overflowY: 'auto', border: '1px solid #e2e8f0' },
  conversationItem: { padding: 10, borderRadius: 8, marginBottom: 6, cursor: 'pointer' },
  chatArea: { flex: 1, backgroundColor: 'white', borderRadius: 16, display: 'flex', flexDirection: 'column', border: '1px solid #e2e8f0', overflow: 'hidden' },
  chatHeader: { padding: 14, borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' },
  chatHistory: { flex: 1, padding: 16, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 },
  messageBubble: { maxWidth: '70%', padding: '8px 12px', borderRadius: 12, wordBreak: 'break-word' },
  messageInputArea: { display: 'flex', gap: 8, padding: 16, borderTop: '1px solid #e2e8f0', backgroundColor: '#f8fafc' },
  fileInputLabel: { display: 'inline-block', cursor: 'pointer' },
  fileInputSpan: { display: 'inline-block', backgroundColor: '#10b981', border: '2px solid #10b981', color: 'white', padding: '8px 16px', borderRadius: 8, fontWeight: 500, fontSize: 14, cursor: 'pointer' },
  modalOverlay: { position:'fixed', top:0, left:0, right:0, bottom:0, backgroundColor:'rgba(0,0,0,0.5)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:1000 },
  modalContent: { backgroundColor:'white', padding:24, borderRadius:16, maxWidth:500, width:'90%' }
};