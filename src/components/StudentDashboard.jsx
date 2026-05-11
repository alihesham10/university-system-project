// src/components/StudentDashboard.js
import React, { useState } from 'react';

// ========== DUMMY DATA ==========

const allCourses = [
  { id: 'c1', code: 'CSEN603', name: 'Software Engineering' },
  { id: 'c2', code: 'CSEN704', name: 'Advanced Programming' },
  { id: 'c3', code: 'CSEN606', name: 'Data Visualization' },
  { id: 'c4', code: 'CSEN501', name: 'Web Development' },
  { id: 'c5', code: 'BP000', name: 'Bachelor Project' },
];

const initialStudents = [
  {
    id: 'u1', firstName: 'Mariam', lastName: 'Khalil', email: 'mariam.khalil@guc.edu.eg',
    password: '123', role: 'student', isActive: true,
    major: 'Computer Science', skills: ['React', 'Java', 'Python'],
    linkedinLink: 'https://linkedin.com/in/mariam', profilePicture: '',
    completedInternships: [],
    favoriteProjects: [], favoritePortfolios: [],
  },
  {
    id: 'u2', firstName: 'Omar', lastName: 'Tarek', email: 'omar.tarek@guc.edu.eg',
    password: '123', role: 'student', isActive: true,
    major: 'Mechatronics', skills: ['C++', 'ROS'],
    linkedinLink: '', profilePicture: '',
    completedInternships: [],
    favoriteProjects: [], favoritePortfolios: [],
  },
  {
    id: 'u3', firstName: 'Laila', lastName: 'Said', email: 'laila.said@guc.edu.eg',
    password: '123', role: 'student', isActive: true,
    major: 'CS', skills: ['UI/UX'],
    linkedinLink: '', profilePicture: '',
    completedInternships: [],
    favoriteProjects: [], favoritePortfolios: [],
  },
  {
    id: 'u4', firstName: 'Youssef', lastName: 'Emad', email: 'youssef.emad@guc.edu.eg',
    password: '123', role: 'student', isActive: true,
    major: 'Data Science', skills: ['Python', 'Pandas', 'SQL'],
    linkedinLink: '', profilePicture: '',
    completedInternships: [],
    favoriteProjects: [], favoritePortfolios: [],
  },
  {
    id: 'u5', firstName: 'Nour', lastName: 'Hassan', email: 'nour.hassan@guc.edu.eg',
    password: '123', role: 'student', isActive: true,
    major: 'CS', skills: ['Flutter', 'Firebase'],
    linkedinLink: '', profilePicture: '',
    completedInternships: [],
    favoriteProjects: [], favoritePortfolios: [],
  },
];

const initialInstructors = [
  { id: 'ins1', firstName: 'Ahmed', lastName: 'Hassan', email: 'ahmed.hassan@guc.edu.eg', biography: 'PhD in CS from MIT.', researchInterests: 'AI, ML', educationBackground: 'PhD CS MIT', linkedCourses: ['c1', 'c5'] },
  { id: 'ins2', firstName: 'Mona', lastName: 'Lotfy', email: 'mona.lotfy@guc.edu.eg', biography: 'Expert in HCI.', researchInterests: 'HCI, UI/UX', educationBackground: 'MSc HCI UCL', linkedCourses: ['c4', 'c5'] },
  { id: 'ins3', firstName: 'Karim', lastName: 'Nabil', email: 'karim.nabil@guc.edu.eg', biography: 'Embedded systems.', researchInterests: 'IoT', educationBackground: 'MSc TU Berlin', linkedCourses: ['c5'] },
];

const initialProjects = [
  {
    id: 'p1', title: 'DB Engine', description: 'A high-performance database engine', courseId: 'c1',
    creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Java', 'SQL'],
    githubLink: 'https://github.com/mariam/db', demoVideo: '', creationDate: '2026-04-10',
    rating: 4.2, isFlagged: false, flagReason: '', isActive: true,
    collaborators: [{ email: 'omar.tarek@guc.edu.eg', status: 'accepted' }],
    instructors: [{ email: 'ahmed.hassan@guc.edu.eg', status: 'accepted' }],
    instructorComments: [],
    thesisDrafts: [],
    appeals: [],
  },
  {
    id: 'p2', title: 'Smart Robot', description: 'Autonomous navigation robot', courseId: 'c5',
    creator: 'omar.tarek@guc.edu.eg', visibility: 'Public', languages: ['Python', 'C++'],
    githubLink: '', demoVideo: '', creationDate: '2026-03-15', rating: 4.8,
    isFlagged: false, flagReason: '', isActive: true,
    collaborators: [],
    instructors: [{ email: 'ahmed.hassan@guc.edu.eg', status: 'accepted' }],
    instructorComments: [{ id: 'com1', text: 'Excellent hardware integration!', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-01' }],
    thesisDrafts: [
      { id: 'd1', title: 'Literature Review', content: 'Review of robot navigation methods...', isFinal: false, uploadDate: '2026-03-20', isPrivate: false },
      { id: 'd2', title: 'Simulation Results', content: 'Simulated in Gazebo...', isFinal: true, uploadDate: '2026-04-01', isPrivate: false },
    ],
    appeals: [],
  },
  {
    id: 'p3', title: 'E-Learning Platform', description: 'Online course management system', courseId: 'c2',
    creator: 'laila.said@guc.edu.eg', visibility: 'Public', languages: ['React', 'Node.js'],
    githubLink: 'https://github.com/laila/elearning', demoVideo: '', creationDate: '2026-02-20', rating: 4.5,
    isFlagged: false, flagReason: '', isActive: true,
    collaborators: [], instructors: [], instructorComments: [], thesisDrafts: [], appeals: [],
  },
  {
    id: 'p4', title: 'COVID-19 Dashboard', description: 'Real-time data visualisation', courseId: 'c3',
    creator: 'youssef.emad@guc.edu.eg', visibility: 'Public', languages: ['Python', 'Dash'],
    githubLink: '', demoVideo: '', creationDate: '2026-01-05', rating: 3.9,
    isFlagged: true, flagReason: 'Plagiarism detected', isActive: false,
    collaborators: [], instructors: [], instructorComments: [],
    thesisDrafts: [],
    appeals: [{ id: 'ap1', message: 'The content was cited. Please review.', date: '2026-01-10' }],
  },
  {
    id: 'p5', title: 'Fitness Tracker App', description: 'Mobile app for workouts', courseId: 'c5',
    creator: 'nour.hassan@guc.edu.eg', visibility: 'Public', languages: ['Flutter', 'Firebase'],
    githubLink: 'https://github.com/nour/fitness', demoVideo: '', creationDate: '2026-04-01', rating: 4.9,
    isFlagged: false, flagReason: '', isActive: true,
    collaborators: [], instructors: [],
    instructorComments: [],
    thesisDrafts: [{ id: 'd3', title: 'Initial UI Design', content: 'Figma prototypes...', isFinal: false, uploadDate: '2026-04-10', isPrivate: false }],
    appeals: [],
  },
];

const initialTasksMap = {
  p1: [
    { id: 't1', title: 'Design DB Schema', description: 'Define all tables and relations', assignedTo: 'omar.tarek@guc.edu.eg', status: 'completed', deadline: '2026-04-20', order: 1, comments: [] },
    { id: 't2', title: 'Implement Query Engine', description: 'Core SQL parser logic', assignedTo: 'mariam.khalil@guc.edu.eg', status: 'in-progress', deadline: '2026-05-01', order: 2, comments: [] },
  ],
  p2: [
    { id: 't3', title: 'Sensor Integration', description: 'Connect LIDAR sensors to ROS', assignedTo: 'omar.tarek@guc.edu.eg', status: 'in-progress', deadline: '2026-05-10', order: 1, comments: [{ id: 'tc1', text: 'Check ROS docs.', author: 'ahmed.hassan@guc.edu.eg', date: '2026-04-05' }] },
  ],
  p3: [], p4: [], p5: [],
};

const initialInternships = [
  { id: 'i1', title: 'React Developer Intern', company: 'Google', employerId: 'e1', duration: '3 months', datePosted: '2026-04-01', deadline: '2026-06-01', status: 'hiring', details: 'Build React components for Google products', skills: ['React', 'JavaScript'], languages: ['JavaScript', 'TypeScript'], applications: [] },
  { id: 'i2', title: 'Data Science Intern', company: 'Microsoft Egypt', employerId: 'e3', duration: '6 months', datePosted: '2026-03-15', deadline: '2026-05-30', status: 'hiring', details: 'Work on ML pipelines', skills: ['Python', 'ML'], languages: ['Python', 'R'], applications: [] },
  { id: 'i3', title: 'Backend Engineer', company: 'Google', employerId: 'e1', duration: '4 months', datePosted: '2026-04-10', deadline: '2026-06-10', status: 'hiring', details: 'Build scalable backend services', skills: ['Node.js', 'Java'], languages: ['Java', 'Python'], applications: [] },
  { id: 'i4', title: 'Mobile Dev Intern', company: 'StartupX', employerId: 'e2', duration: '2 months', datePosted: '2026-04-05', deadline: '2026-05-15', status: 'filled', details: 'Flutter mobile development', skills: ['Flutter', 'Firebase'], languages: ['Dart'], applications: [] },
];

const initialMessages = [
  { id: 1, from: 'ahmed.hassan@guc.edu.eg', to: 'mariam.khalil@guc.edu.eg', content: 'Great progress on DB Engine!', timestamp: '2026-04-10T10:00:00' },
  { id: 2, from: 'mariam.khalil@guc.edu.eg', to: 'ahmed.hassan@guc.edu.eg', content: 'Thank you Dr. Ahmed!', timestamp: '2026-04-10T10:30:00' },
];

const initialNotifications = [
  { id: 1, text: 'Dr. Ahmed Hassan commented on your DB Engine project.', read: false, date: '2026-04-10', type: 'comment' },
  { id: 2, text: 'Omar Tarek accepted your project invitation.', read: false, date: '2026-04-09', type: 'invitation' },
  { id: 3, text: 'You have a new message from Dr. Ahmed Hassan.', read: true, date: '2026-04-10', type: 'message' },
];

// ========== STAR RATING ==========
const StarRating = ({ rating, onRate }) => {
  const [hover, setHover] = useState(0);
  return (
    <span>
      {[1, 2, 3, 4, 5].map(i => (
        <span
          key={i}
          style={{ color: '#f59e0b', cursor: onRate ? 'pointer' : 'default', fontSize: 18 }}
          onClick={() => onRate && onRate(i)}
          onMouseEnter={() => onRate && setHover(i)}
          onMouseLeave={() => onRate && setHover(0)}
        >
          {i <= (hover || Math.floor(rating)) ? '★' : '☆'}
        </span>
      ))}
    </span>
  );
};

// ========== MAIN COMPONENT ==========
export default function StudentDashboard() {

  // ---- Auth State ----
  const [view, setView] = useState('login');
  const [currentStudent, setCurrentStudent] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [regForm, setRegForm] = useState({ fname: '', lname: '', email: '', password: '' });
  const [resetEmail, setResetEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');

  // ---- Data State ----
  const [students, setStudents] = useState(initialStudents);
  const [projects, setProjects] = useState(initialProjects);
  const [tasksMap, setTasksMap] = useState(initialTasksMap);
  const [internships, setInternships] = useState(initialInternships);
  const [messages, setMessages] = useState(initialMessages);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [toast, setToast] = useState(null);

  // ---- UI State ----
  const [activeTab, setActiveTab] = useState('dashboard');

  // ---- Profile ----
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileEdit, setProfileEdit] = useState({ major: '', skills: '', linkedinLink: '' });

  // ---- Projects ----
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [projectForm, setProjectForm] = useState({ title: '', courseId: '', languages: '', description: '', githubLink: '', demoVideo: '', visibility: 'Public' });
  const [selectedProject, setSelectedProject] = useState(null);

  // ---- Thesis ----
  const [thesisForm, setThesisForm] = useState({ title: '', content: '' });

  // ---- Tasks ----
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskForm, setTaskForm] = useState({ title: '', description: '', assignedTo: '', status: 'pending', deadline: '' });

  // ---- Invite ----
  const [inviteSearch, setInviteSearch] = useState('');
  const [inviteResults, setInviteResults] = useState([]);

  // ---- Explore Projects ----
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCourseFilter, setProjectCourseFilter] = useState('');
  const [projectInstructorFilter, setProjectInstructorFilter] = useState('');
  const [projectDateFilter, setProjectDateFilter] = useState('');
  const [projectSortBy, setProjectSortBy] = useState('date');
  const [exploreSelectedProject, setExploreSelectedProject] = useState(null);

  // ---- Portfolios ----
  const [portfolioSearch, setPortfolioSearch] = useState('');
  const [portfolioMajorFilter, setPortfolioMajorFilter] = useState('');
  const [portfolioSkillFilter, setPortfolioSkillFilter] = useState('');
  const [portfolioSortBy, setPortfolioSortBy] = useState('count');
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);

  // ---- Instructors ----
  const [instructorSearch, setInstructorSearch] = useState('');
  const [selectedInstructor, setSelectedInstructor] = useState(null);

  // ---- Internships ----
  const [internSearch, setInternSearch] = useState('');
  const [internCompanyFilter, setInternCompanyFilter] = useState('');
  const [internDurationFilter, setInternDurationFilter] = useState('');
  const [internSortBy, setInternSortBy] = useState('date');
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applyingTo, setApplyingTo] = useState(null);

  // ---- Messages ----
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [newMessageText, setNewMessageText] = useState('');

  // ---- Appeal ----
  const [appealText, setAppealText] = useState('');
  const [appealProjectId, setAppealProjectId] = useState(null);

  // ========== HELPERS ==========
  const showToast = (text, type = 'info') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3200);
  };

  const addNotif = (text, type = 'info') => {
    if (!notificationsEnabled) return;
    setNotifications(prev => [{ id: Date.now(), text, read: false, date: new Date().toISOString().split('T')[0], type }, ...prev]);
    showToast(text, 'notification');
  };

  const getCourse = (id) => allCourses.find(c => c.id === id);
  const getCourseByName = (name) => allCourses.find(c => c.name === name);
  const syncCurrentStudent = (updated) => {
    setCurrentStudent(updated);
    setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  // ========== AUTH ==========
  const handleLogin = () => {
    if (!loginEmail.endsWith('@guc.edu.eg')) return showToast('Must use a GUC email', 'error');
    const s = students.find(st => st.email === loginEmail && st.password === loginPass && st.isActive);
    if (s) {
      setCurrentStudent(s);
      setView('dashboard');
      addNotif(`Welcome back, ${s.firstName}!`);
    } else {
      showToast('Invalid credentials or inactive account', 'error');
    }
  };

  const handleRegister = () => {
    if (!regForm.email.endsWith('@guc.edu.eg')) return showToast('Must use a @guc.edu.eg email', 'error');
    if (!regForm.fname || !regForm.lname || !regForm.password) return showToast('All fields required', 'error');
    if (students.find(s => s.email === regForm.email)) return showToast('Email already registered', 'error');
    const newStudent = {
      id: 'u' + Date.now(),
      firstName: regForm.fname, lastName: regForm.lname,
      email: regForm.email, password: regForm.password,
      role: 'student', isActive: true,
      major: '', skills: [], linkedinLink: '', profilePicture: '',
      completedInternships: [],
      favoriteProjects: [], favoritePortfolios: [],
    };
    setStudents(prev => [...prev, newStudent]);
    showToast('Registered! Please login.', 'success');
    setView('login');
  };

  const requestOtp = () => {
    if (!students.find(s => s.email === resetEmail)) return showToast('Email not found', 'error');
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

  const resetPasswordFn = () => {
    if (!newPassword.trim()) return showToast('Password required', 'error');
    setStudents(prev => prev.map(s => s.email === resetEmail ? { ...s, password: newPassword } : s));
    showToast('Password updated. Please login.', 'success');
    setView('login');
    setOtpSent(false); setShowNewPassword(false);
  };

  // ========== PROFILE ==========
  const startEditProfile = () => {
    setProfileEdit({
      major: currentStudent.major || '',
      skills: (currentStudent.skills || []).join(', '),
      linkedinLink: currentStudent.linkedinLink || '',
    });
    setEditingProfile(true);
  };

  const saveProfile = () => {
    const updated = {
      ...currentStudent,
      major: profileEdit.major,
      skills: profileEdit.skills.split(',').map(s => s.trim()).filter(Boolean),
      linkedinLink: profileEdit.linkedinLink,
    };
    syncCurrentStudent(updated);
    setEditingProfile(false);
    addNotif('Profile updated');
  };

  const removeProfileField = (field) => {
    const updated = { ...currentStudent, [field]: field === 'skills' ? [] : '' };
    syncCurrentStudent(updated);
    addNotif(`${field} removed`);
  };

  const handleProfilePicUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const updated = { ...currentStudent, profilePicture: ev.target.result };
      syncCurrentStudent(updated);
      addNotif('Profile picture updated');
    };
    reader.readAsDataURL(file);
  };

  // ========== PROJECTS ==========
  const myProjects = projects.filter(p => p.creator === currentStudent?.email);
  const collabProjects = projects.filter(p =>
    p.collaborators.some(c => c.email === currentStudent?.email && c.status === 'accepted')
  );

  const openCreateProject = () => {
    setEditingProject(null);
    setProjectForm({ title: '', courseId: '', languages: '', description: '', githubLink: '', demoVideo: '', visibility: 'Public' });
    setShowProjectForm(true);
    setSelectedProject(null);
  };

  const openEditProject = (p) => {
    setEditingProject(p);
    setProjectForm({
      title: p.title, courseId: p.courseId,
      languages: p.languages.join(', '),
      description: p.description,
      githubLink: p.githubLink || '',
      demoVideo: p.demoVideo || '',
      visibility: p.visibility,
    });
    setShowProjectForm(true);
  };

  const saveProject = () => {
    if (!projectForm.title || !projectForm.courseId) return showToast('Title and course required', 'error');
    if (editingProject) {
      setProjects(prev => prev.map(p => p.id === editingProject.id ? {
        ...p,
        title: projectForm.title, courseId: projectForm.courseId,
        languages: projectForm.languages.split(',').map(l => l.trim()).filter(Boolean),
        description: projectForm.description,
        githubLink: projectForm.githubLink,
        demoVideo: projectForm.demoVideo,
        visibility: projectForm.visibility,
      } : p));
      addNotif(`Project "${projectForm.title}" updated`);
    } else {
      const newProj = {
        id: 'p' + Date.now(),
        title: projectForm.title, courseId: projectForm.courseId,
        languages: projectForm.languages.split(',').map(l => l.trim()).filter(Boolean),
        description: projectForm.description,
        githubLink: projectForm.githubLink,
        demoVideo: projectForm.demoVideo,
        visibility: projectForm.visibility,
        creator: currentStudent.email,
        creationDate: new Date().toISOString().split('T')[0],
        rating: 0, isFlagged: false, flagReason: '', isActive: true,
        collaborators: [], instructors: [], instructorComments: [], thesisDrafts: [], appeals: [],
      };
      setProjects(prev => [...prev, newProj]);
      setTasksMap(prev => ({ ...prev, [newProj.id]: [] }));
      addNotif(`Project "${projectForm.title}" created`);
    }
    setShowProjectForm(false);
    setEditingProject(null);
  };

  const deleteProject = (id) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    if (selectedProject?.id === id) setSelectedProject(null);
    showToast('Project deleted', 'info');
  };

  const setProjectVisibility = (id, visibility) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, visibility } : p));
    addNotif(`Project visibility set to ${visibility}`);
  };

  // ========== THESIS DRAFTS ==========
  const addThesisDraft = (projectId) => {
    if (!thesisForm.title || !thesisForm.content) return showToast('Title and content required', 'error');
    const newDraft = {
      id: 'd' + Date.now(),
      title: thesisForm.title, content: thesisForm.content,
      isFinal: false, uploadDate: new Date().toISOString().split('T')[0], isPrivate: false,
    };
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, thesisDrafts: [...p.thesisDrafts, newDraft] } : p));
    if (selectedProject?.id === projectId) {
      setSelectedProject(prev => ({ ...prev, thesisDrafts: [...prev.thesisDrafts, newDraft] }));
    }
    setThesisForm({ title: '', content: '' });
    addNotif('Thesis draft uploaded');
  };

  const setFinalDraft = (projectId, draftId) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== projectId) return p;
      const updated = p.thesisDrafts.map(d => ({
        ...d,
        isFinal: d.id === draftId,
        isPrivate: d.id !== draftId,
      }));
      return { ...p, thesisDrafts: updated };
    }));
    if (selectedProject?.id === projectId) {
      setSelectedProject(prev => ({
        ...prev,
        thesisDrafts: prev.thesisDrafts.map(d => ({
          ...d, isFinal: d.id === draftId, isPrivate: d.id !== draftId,
        })),
      }));
    }
    addNotif('Final draft selected');
  };

  // ========== TASKS ==========
  const openCreateTask = (projectId) => {
    setEditingTask(null);
    setTaskForm({ title: '', description: '', assignedTo: '', status: 'pending', deadline: '' });
    setShowTaskForm(projectId);
  };

  const openEditTask = (projectId, task) => {
    setEditingTask({ projectId, task });
    setTaskForm({ title: task.title, description: task.description, assignedTo: task.assignedTo, status: task.status, deadline: task.deadline });
    setShowTaskForm(projectId);
  };

  const saveTask = (projectId) => {
    if (!taskForm.title) return showToast('Task title required', 'error');
    if (editingTask) {
      setTasksMap(prev => ({
        ...prev,
        [projectId]: prev[projectId].map(t =>
          t.id === editingTask.task.id ? { ...t, ...taskForm } : t
        ),
      }));
      addNotif('Task updated');
    } else {
      const newTask = {
        id: 't' + Date.now(), ...taskForm,
        order: (tasksMap[projectId]?.length || 0) + 1,
        comments: [],
      };
      setTasksMap(prev => ({ ...prev, [projectId]: [...(prev[projectId] || []), newTask] }));
      addNotif('Task created');
    }
    setShowTaskForm(false);
    setEditingTask(null);
  };

  const deleteTask = (projectId, taskId) => {
    setTasksMap(prev => ({ ...prev, [projectId]: prev[projectId].filter(t => t.id !== taskId) }));
    showToast('Task deleted', 'info');
  };

  const updateTaskStatus = (projectId, taskId, status) => {
    setTasksMap(prev => ({
      ...prev,
      [projectId]: prev[projectId].map(t => t.id === taskId ? { ...t, status } : t),
    }));
    addNotif(`Task status updated to "${status}"`);
  };

  const reorderTask = (projectId, taskId, direction) => {
    const tasks = [...(tasksMap[projectId] || [])];
    const idx = tasks.findIndex(t => t.id === taskId);
    if (direction === 'up' && idx > 0) {
      [tasks[idx - 1], tasks[idx]] = [tasks[idx], tasks[idx - 1]];
    } else if (direction === 'down' && idx < tasks.length - 1) {
      [tasks[idx], tasks[idx + 1]] = [tasks[idx + 1], tasks[idx]];
    }
    tasks.forEach((t, i) => t.order = i + 1);
    setTasksMap(prev => ({ ...prev, [projectId]: tasks }));
  };

  // ========== INVITATIONS ==========
  const searchInvitees = (term, projectId) => {
    if (!term.trim()) { setInviteResults([]); return; }
    const project = projects.find(p => p.id === projectId);
    const course = getCourse(project?.courseId);
    const courseInstructors = initialInstructors.filter(i =>
      i.linkedCourses.includes(project?.courseId)
    );
    const allCandidates = [
      ...students.filter(s => s.email !== currentStudent.email && s.id !== currentStudent.id),
      ...courseInstructors,
    ];
    const results = allCandidates.filter(u =>
      u.email.toLowerCase().includes(term.toLowerCase()) ||
      u.firstName?.toLowerCase().includes(term.toLowerCase()) ||
      u.lastName?.toLowerCase().includes(term.toLowerCase())
    );
    setInviteResults(results);
  };

  const sendInvitation = (projectId, email, isInstructor) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    if (isInstructor) {
      if (project.instructors.some(i => i.email === email)) return showToast('Already invited', 'error');
      setProjects(prev => prev.map(p => p.id === projectId
        ? { ...p, instructors: [...p.instructors, { email, status: 'pending' }] }
        : p
      ));
    } else {
      if (project.collaborators.some(c => c.email === email)) return showToast('Already invited', 'error');
      setProjects(prev => prev.map(p => p.id === projectId
        ? { ...p, collaborators: [...p.collaborators, { email, status: 'pending' }] }
        : p
      ));
    }
    addNotif(`Invitation sent to ${email}`);
    setInviteResults([]);
    setInviteSearch('');
  };

  const cancelInvitation = (projectId, email, isInstructor) => {
    if (isInstructor) {
      setProjects(prev => prev.map(p => p.id === projectId
        ? { ...p, instructors: p.instructors.filter(i => i.email !== email) }
        : p
      ));
    } else {
      setProjects(prev => prev.map(p => p.id === projectId
        ? { ...p, collaborators: p.collaborators.filter(c => c.email !== email) }
        : p
      ));
    }
    showToast('Invitation cancelled', 'info');
  };

  const removeCollaborator = (projectId, email) => {
    setProjects(prev => prev.map(p => p.id === projectId
      ? { ...p, collaborators: p.collaborators.filter(c => c.email !== email) }
      : p
    ));
    showToast('Collaborator removed', 'info');
  };

  // ---- Receive invitations (as collaborator) ----
  const myPendingInvitations = projects.filter(p =>
    p.collaborators.some(c => c.email === currentStudent?.email && c.status === 'pending') ||
    p.instructors?.some(i => i.email === currentStudent?.email && i.status === 'pending')
  );

  const respondInvitation = (projectId, accept) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== projectId) return p;
      const updatedCollab = p.collaborators.map(c =>
        c.email === currentStudent.email ? { ...c, status: accept ? 'accepted' : 'rejected' } : c
      );
      return { ...p, collaborators: updatedCollab };
    }));
    addNotif(accept ? 'Invitation accepted' : 'Invitation rejected');
  };

  // ========== APPEAL ==========
  const sendAppeal = (projectId) => {
    if (!appealText.trim()) return showToast('Appeal message required', 'error');
    setProjects(prev => prev.map(p => p.id === projectId ? {
      ...p,
      appeals: [...p.appeals, { id: 'ap' + Date.now(), message: appealText, date: new Date().toISOString().split('T')[0] }],
    } : p));
    setAppealText('');
    setAppealProjectId(null);
    addNotif('Appeal submitted');
  };

  // ========== EXPLORE PROJECTS ==========
  const publicProjects = projects.filter(p => p.visibility === 'Public' && p.isActive);

  const filteredExploreProjects = publicProjects.filter(p => {
    if (projectSearch && !p.title.toLowerCase().includes(projectSearch.toLowerCase())) return false;
    if (projectCourseFilter && getCourse(p.courseId)?.name !== projectCourseFilter) return false;
    if (projectInstructorFilter) {
      const hasInstructor = p.instructors.some(i => {
        const ins = initialInstructors.find(ins => ins.email === i.email);
        return ins && `${ins.firstName} ${ins.lastName}`.toLowerCase().includes(projectInstructorFilter.toLowerCase());
      });
      if (!hasInstructor) return false;
    }
    if (projectDateFilter && p.creationDate !== projectDateFilter) return false;
    return true;
  });

  const sortedExploreProjects = [...filteredExploreProjects].sort((a, b) =>
    projectSortBy === 'date'
      ? new Date(b.creationDate) - new Date(a.creationDate)
      : b.rating - a.rating
  );

  const recommendedProjects = [...publicProjects]
    .filter(p => p.rating >= 4.5)
    .sort((a, b) => b.rating - a.rating);

  // ========== PORTFOLIOS ==========
  const allPortfolios = students.map(s => ({
    ...s,
    projectCount: projects.filter(p => p.creator === s.email && p.visibility === 'Public').length,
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
    const favs = currentStudent.favoriteProjects || [];
    const updated = favs.includes(projectId)
      ? favs.filter(id => id !== projectId)
      : [...favs, projectId];
    syncCurrentStudent({ ...currentStudent, favoriteProjects: updated });
    showToast(updated.includes(projectId) ? 'Added to favorites' : 'Removed from favorites');
  };

  const toggleFavoritePortfolio = (studentId) => {
    const favs = currentStudent.favoritePortfolios || [];
    const updated = favs.includes(studentId)
      ? favs.filter(id => id !== studentId)
      : [...favs, studentId];
    syncCurrentStudent({ ...currentStudent, favoritePortfolios: updated });
    showToast(updated.includes(studentId) ? 'Portfolio saved to favorites' : 'Portfolio removed from favorites');
  };

  const favoriteProjectsList = projects.filter(p => (currentStudent?.favoriteProjects || []).includes(p.id));
  const favoritePortfoliosList = allPortfolios.filter(s => (currentStudent?.favoritePortfolios || []).includes(s.id));

  // ========== INTERNSHIPS ==========
  const myApplications = internships.flatMap(i =>
    i.applications.filter(a => a.studentEmail === currentStudent?.email).map(a => ({ ...a, internship: i }))
  );

  const filteredInternships = internships.filter(i => {
    if (internSearch && !i.title.toLowerCase().includes(internSearch.toLowerCase()) && !i.company.toLowerCase().includes(internSearch.toLowerCase())) return false;
    if (internCompanyFilter && i.company !== internCompanyFilter) return false;
    if (internDurationFilter && i.duration !== internDurationFilter) return false;
    return true;
  });

  const sortedInternships = [...filteredInternships].sort((a, b) =>
    internSortBy === 'date' ? new Date(b.datePosted) - new Date(a.datePosted) : 0
  );

  const applyForInternship = () => {
    if (!coverLetter.trim()) return showToast('Cover letter required', 'error');
    const alreadyApplied = internships.find(i => i.id === applyingTo)?.applications.some(a => a.studentEmail === currentStudent.email);
    if (alreadyApplied) return showToast('Already applied', 'error');
    setInternships(prev => prev.map(i => i.id === applyingTo
      ? { ...i, applications: [...i.applications, { id: 'app' + Date.now(), studentEmail: currentStudent.email, status: 'pending', date: new Date().toISOString().split('T')[0], coverLetter }] }
      : i
    ));
    setCoverLetter('');
    setApplyingTo(null);
    setSelectedInternship(null);
    addNotif('Application submitted!');
  };

  // ========== MESSAGES ==========
  const getConversations = () => {
    const msgs = messages.filter(m => m.from === currentStudent?.email || m.to === currentStudent?.email);
    const others = new Set();
    msgs.forEach(m => {
      if (m.from === currentStudent?.email) others.add(m.to);
      if (m.to === currentStudent?.email) others.add(m.from);
    });
    return Array.from(others).map(email => {
      const person = [...students, ...initialInstructors].find(u => u.email === email);
      return { email, name: person ? `${person.firstName} ${person.lastName}` : email.split('@')[0] };
    });
  };

  const getChatHistory = (otherEmail) =>
    messages.filter(m =>
      (m.from === currentStudent?.email && m.to === otherEmail) ||
      (m.from === otherEmail && m.to === currentStudent?.email)
    ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  const sendMessage = (toEmail) => {
    if (!newMessageText.trim()) return;
    setMessages(prev => [...prev, {
      id: Date.now(), from: currentStudent.email, to: toEmail,
      content: newMessageText, timestamp: new Date().toISOString(),
    }]);
    setNewMessageText('');
    addNotif(`Message sent to ${toEmail}`);
  };

  // ========== STATISTICS ==========
  const myStats = () => {
    const myPr = myProjects;
    const langCounts = {};
    myPr.forEach(p => p.languages.forEach(l => { langCounts[l] = (langCounts[l] || 0) + 1; }));
    const totalLangs = Object.values(langCounts).reduce((a, b) => a + b, 0);
    const langPercentages = Object.entries(langCounts).map(([lang, count]) => ({
      lang, pct: totalLangs > 0 ? Math.round((count / totalLangs) * 100) : 0,
    }));
    const collaboratorCounts = {};
    myPr.forEach(p => p.collaborators.filter(c => c.status === 'accepted').forEach(c => {
      collaboratorCounts[c.email] = (collaboratorCounts[c.email] || 0) + 1;
    }));
    const topCollabs = Object.entries(collaboratorCounts)
      .map(([email, count]) => {
        const s = students.find(st => st.email === email);
        return { name: s ? `${s.firstName} ${s.lastName}` : email, count };
      })
      .sort((a, b) => b.count - a.count);
    return { totalProjects: myPr.length, langPercentages, topCollabs };
  };

  // ========== NOTIFICATIONS ==========
  const toggleRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  const unreadCount = notificationsEnabled ? notifications.filter(n => !n.read).length : 0;

  // ========== AUTH VIEW ==========
  if (view !== 'dashboard') {
    return (
      <div style={styles.center}>
        {toast && <div style={{ ...styles.toast, backgroundColor: toast.type === 'error' ? '#ef4444' : '#10b981' }}>{toast.text}</div>}
        <div style={styles.cardSmall}>
          {view === 'login' && (
            <>
              <div style={styles.authHeader}>
                <div style={styles.authIcon}>🎒</div>
                <h2 style={styles.authTitle}>Student Login</h2>
                <p style={styles.authSub}>GUC Student Portal</p>
              </div>
              <input style={styles.input} placeholder="GUC Email (@guc.edu.eg)" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} />
              <input style={styles.input} type="password" placeholder="Password" value={loginPass} onChange={e => setLoginPass(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleLogin()} />
              <button style={styles.btnPrimary} onClick={handleLogin}>Login</button>
              <p style={styles.link} onClick={() => setView('register')}>Create account</p>
              <p style={styles.link} onClick={() => setView('forgot')}>Forgot password?</p>
            </>
          )}
          {view === 'register' && (
            <>
              <div style={styles.authHeader}>
                <div style={styles.authIcon}>🎒</div>
                <h2 style={styles.authTitle}>Register</h2>
                <p style={styles.authSub}>New student account</p>
              </div>
              <input style={styles.input} placeholder="First Name" onChange={e => setRegForm({ ...regForm, fname: e.target.value })} />
              <input style={styles.input} placeholder="Last Name" onChange={e => setRegForm({ ...regForm, lname: e.target.value })} />
              <input style={styles.input} placeholder="GUC Email (@guc.edu.eg)" onChange={e => setRegForm({ ...regForm, email: e.target.value })} />
              <input style={styles.input} type="password" placeholder="Password" onChange={e => setRegForm({ ...regForm, password: e.target.value })} />
              <button style={styles.btnPrimary} onClick={handleRegister}>Sign Up</button>
              <p style={styles.link} onClick={() => setView('login')}>Back to login</p>
            </>
          )}
          {view === 'forgot' && (
            <>
              <div style={styles.authHeader}>
                <div style={styles.authIcon}>🔑</div>
                <h2 style={styles.authTitle}>Reset Password</h2>
              </div>
              {!otpSent ? (
                <>
                  <input style={styles.input} placeholder="Your GUC Email" value={resetEmail} onChange={e => setResetEmail(e.target.value)} />
                  <button style={styles.btnPrimary} onClick={requestOtp}>Send OTP</button>
                </>
              ) : !showNewPassword ? (
                <>
                  <input style={styles.input} placeholder="Enter OTP code" value={otpInput} onChange={e => setOtpInput(e.target.value)} />
                  <button style={styles.btnPrimary} onClick={verifyOtp}>Verify OTP</button>
                </>
              ) : (
                <>
                  <input style={styles.input} type="password" placeholder="New password" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
                  <button style={styles.btnPrimary} onClick={resetPasswordFn}>Reset Password</button>
                </>
              )}
              <p style={styles.link} onClick={() => { setView('login'); setOtpSent(false); setShowNewPassword(false); }}>Back to login</p>
            </>
          )}
        </div>
      </div>
    );
  }

  const stats = myStats();
  const conversations = getConversations();

  // ========== DASHBOARD VIEW ==========
  return (
    <div style={styles.app}>
      {toast && <div style={{ ...styles.toast, backgroundColor: toast.type === 'error' ? '#ef4444' : toast.type === 'success' ? '#10b981' : '#3b82f6' }}>{toast.text}</div>}

      {/* Apply Modal */}
      {applyingTo && selectedInternship && (
        <div style={styles.modalOverlay} onClick={() => { setApplyingTo(null); setCoverLetter(''); }}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: '#1e293b', marginBottom: 12 }}>✉️ Apply for: {selectedInternship.title}</h3>
            <p style={{ color: '#64748b', marginBottom: 4 }}>Company: {selectedInternship.company}</p>
            <p style={{ color: '#64748b', marginBottom: 16 }}>Duration: {selectedInternship.duration}</p>
            <label style={styles.label}>Cover Letter</label>
            <textarea rows="5" style={styles.input} placeholder="Why do you think you fit this role?" value={coverLetter} onChange={e => setCoverLetter(e.target.value)} />
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ ...styles.btnPrimary, width: 'auto', flex: 1 }} onClick={applyForInternship}>Submit Application</button>
              <button style={{ ...styles.btnSecondary, flex: 1 }} onClick={() => { setApplyingTo(null); setCoverLetter(''); }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Explore Project Modal */}
      {exploreSelectedProject && (
        <div style={styles.modalOverlay} onClick={() => setExploreSelectedProject(null)}>
          <div style={{ ...styles.modalContent, maxWidth: 640, maxHeight: '85vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <h2 style={{ color: '#1e293b', margin: 0 }}>{exploreSelectedProject.title}</h2>
              <button style={styles.btnSecondary} onClick={() => setExploreSelectedProject(null)}>✕</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
              <div><strong>Course:</strong> {getCourse(exploreSelectedProject.courseId)?.name}</div>
              <div><strong>Creator:</strong> {exploreSelectedProject.creator}</div>
              <div><strong>Date:</strong> {exploreSelectedProject.creationDate}</div>
              <div><strong>Languages:</strong> {exploreSelectedProject.languages.join(', ')}</div>
            </div>
            <p><strong>Description:</strong> {exploreSelectedProject.description}</p>
            {exploreSelectedProject.githubLink && <p><strong>GitHub:</strong> <a href={exploreSelectedProject.githubLink} target="_blank" rel="noopener noreferrer">{exploreSelectedProject.githubLink}</a></p>}
            <div style={{ marginTop: 8 }}>
              <strong>Rating: </strong><StarRating rating={exploreSelectedProject.rating} />
              <span style={{ color: '#64748b', marginLeft: 6, fontSize: 13 }}>({exploreSelectedProject.rating}/5)</span>
            </div>
            {/* Instructor comments visible to all */}
            {exploreSelectedProject.instructorComments?.length > 0 && (
              <div style={{ marginTop: 12, background: '#f0fdf4', borderRadius: 8, padding: 12 }}>
                <strong>Instructor Feedback:</strong>
                {exploreSelectedProject.instructorComments.map(c => (
                  <div key={c.id} style={{ marginTop: 6, fontSize: 13, color: '#334155' }}>
                    <em>{c.author}:</em> {c.text} <span style={{ color: '#94a3b8' }}>({c.date})</span>
                  </div>
                ))}
              </div>
            )}
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <button
                style={{ ...styles.btnSmallBlue, fontSize: 13, padding: '6px 14px' }}
                onClick={() => toggleFavoriteProject(exploreSelectedProject.id)}
              >
                {(currentStudent.favoriteProjects || []).includes(exploreSelectedProject.id) ? '★ Unfavorite' : '☆ Favorite'}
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
            {projects.filter(p => p.creator === selectedPortfolio.email && p.visibility === 'Public').map(p => (
              <div key={p.id} style={{ padding: '6px 0', borderBottom: '1px solid #f1f5f9', fontSize: 14 }}>
                📁 {p.title} <span style={{ color: '#64748b', fontSize: 12 }}>({getCourse(p.courseId)?.name})</span>
              </div>
            ))}
            {projects.filter(p => p.creator === selectedPortfolio.email && p.visibility === 'Public').length === 0 && <p style={{ color: '#94a3b8', fontSize: 13 }}>No public projects.</p>}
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
                {(currentStudent.favoritePortfolios || []).includes(selectedPortfolio.id) ? '★ Unfavorite' : '☆ Favorite'}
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

      {/* Appeal Modal */}
      {appealProjectId && (
        <div style={styles.modalOverlay} onClick={() => setAppealProjectId(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: '#b45309' }}>📝 Send Appeal</h3>
            <p>Explain your point of view for unflagging this project:</p>
            <textarea rows="4" style={styles.input} placeholder="Your explanation..." value={appealText} onChange={e => setAppealText(e.target.value)} />
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ ...styles.btnPrimary, flex: 1 }} onClick={() => sendAppeal(appealProjectId)}>Submit Appeal</button>
              <button style={{ ...styles.btnSecondary, flex: 1 }} onClick={() => setAppealProjectId(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          {currentStudent?.profilePicture
            ? <img src={currentStudent.profilePicture} style={{ width: 52, height: 52, borderRadius: 26, objectFit: 'cover', marginBottom: 8 }} alt="avatar" />
            : <div style={styles.sidebarAvatar}>{currentStudent?.firstName?.[0]}{currentStudent?.lastName?.[0]}</div>
          }
          <h3 style={styles.sidebarTitle}>Student Portal</h3>
          <p style={styles.sidebarName}>{currentStudent?.firstName} {currentStudent?.lastName}</p>
          <p style={styles.sidebarEmail}>{currentStudent?.email}</p>
        </div>
        {[
          { key: 'dashboard', label: '📊 Dashboard' },
          { key: 'profile', label: '👤 My Profile' },
          { key: 'my_projects', label: '📁 My Projects' },
          { key: 'invitations', label: `📩 Invitations${myPendingInvitations.length > 0 ? ` (${myPendingInvitations.length})` : ''}` },
          { key: 'explore_projects', label: '🔭 Explore Projects' },
          { key: 'recommended', label: '⭐ Recommended' },
          { key: 'portfolios', label: '👥 Portfolios' },
          { key: 'instructors', label: '🎓 Instructors' },
          { key: 'internships', label: '💼 Internships' },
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
        <button style={{ ...styles.sidebarBtn, marginTop: 'auto', color: '#fca5a5' }} onClick={() => setView('login')}>
          🚪 Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.content}>

        {/* ===== DASHBOARD ===== */}
        {activeTab === 'dashboard' && (
          <div>
            <h1 style={styles.pageTitle}>Welcome, {currentStudent.firstName}!</h1>
            <div style={styles.statsGrid}>
              {[
                { label: 'My Projects', value: myProjects.length, color: '#3b82f6', icon: '📁' },
                { label: 'Collaborating On', value: collabProjects.length, color: '#8b5cf6', icon: '🤝' },
                { label: 'Applications', value: myApplications.length, color: '#10b981', icon: '💼' },
                { label: 'Unread Notifs', value: unreadCount, color: '#f59e0b', icon: '🔔' },
                { label: 'Fav Projects', value: (currentStudent.favoriteProjects || []).length, color: '#ef4444', icon: '★' },
                { label: 'Total Languages', value: Object.keys(stats.langPercentages.reduce((acc, l) => { acc[l.lang] = true; return acc; }, {})).length || 0, color: '#06b6d4', icon: '💻' },
              ].map(stat => (
                <div key={stat.label} style={{ ...styles.statCard, borderTop: `4px solid ${stat.color}` }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{stat.icon}</div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                  <div style={{ fontWeight: 600, color: '#1e293b', fontSize: 14 }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Stats cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div style={styles.card}>
                <h3 style={styles.sectionTitle}>💻 Programming Languages</h3>
                {stats.langPercentages.length === 0
                  ? <p style={{ color: '#94a3b8' }}>No projects yet.</p>
                  : stats.langPercentages.map(l => (
                    <div key={l.lang} style={{ marginBottom: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                        <span>{l.lang}</span><span style={{ color: '#64748b' }}>{l.pct}%</span>
                      </div>
                      <div style={{ height: 8, backgroundColor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ width: `${l.pct}%`, height: '100%', backgroundColor: '#3b82f6', borderRadius: 4 }} />
                      </div>
                    </div>
                  ))
                }
              </div>
              <div style={styles.card}>
                <h3 style={styles.sectionTitle}>🤝 Top Collaborators</h3>
                {stats.topCollabs.length === 0
                  ? <p style={{ color: '#94a3b8' }}>No collaborators yet.</p>
                  : stats.topCollabs.map((c, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f1f5f9', fontSize: 14 }}>
                      <span>{c.name}</span>
                      <span style={{ fontWeight: 600, color: '#3b82f6' }}>{c.count} project{c.count !== 1 ? 's' : ''}</span>
                    </div>
                  ))
                }
              </div>
            </div>

            {/* Pending invitations preview */}
            {myPendingInvitations.length > 0 && (
              <div style={{ ...styles.card, borderLeft: '5px solid #f59e0b' }}>
                <h3 style={styles.sectionTitle}>📩 Pending Project Invitations ({myPendingInvitations.length})</h3>
                {myPendingInvitations.slice(0, 3).map(p => (
                  <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
                    <span><strong>{p.title}</strong> — by {p.creator}</span>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={styles.btnSmallGreen} onClick={() => respondInvitation(p.id, true)}>Accept</button>
                      <button style={styles.btnSmallDanger} onClick={() => respondInvitation(p.id, false)}>Reject</button>
                    </div>
                  </div>
                ))}
                {myPendingInvitations.length > 3 && <button style={styles.btnSecondary} onClick={() => setActiveTab('invitations')}>View all →</button>}
              </div>
            )}
          </div>
        )}

        {/* ===== PROFILE ===== */}
        {activeTab === 'profile' && (
          <div>
            <h1 style={styles.pageTitle}>My Profile</h1>

            {/* Profile Picture */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Profile Picture</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                {currentStudent.profilePicture
                  ? <img src={currentStudent.profilePicture} style={{ width: 80, height: 80, borderRadius: 40, objectFit: 'cover' }} alt="profile" />
                  : <div style={styles.avatarPlaceholder}>{currentStudent.firstName[0]}{currentStudent.lastName[0]}</div>
                }
                <label style={{ cursor: 'pointer' }}>
                  <input type="file" accept="image/*" onChange={handleProfilePicUpload} style={{ display: 'none' }} />
                  <span style={{ ...styles.btnSmallBlue, padding: '8px 16px', fontSize: 13 }}>Upload Picture</span>
                </label>
              </div>
            </div>

            {/* Info */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Portfolio Information</h3>
              {!editingProfile ? (
                <>
                  <div style={styles.infoRow}>
                    <span><strong>Name:</strong> {currentStudent.firstName} {currentStudent.lastName}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Email:</strong> {currentStudent.email}</span>
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Major:</strong> {currentStudent.major || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>
                    {currentStudent.major && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('major')}>Remove</button>}
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>Skills:</strong> {(currentStudent.skills || []).join(', ') || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>
                    {(currentStudent.skills || []).length > 0 && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('skills')}>Remove</button>}
                  </div>
                  <div style={styles.infoRow}>
                    <span><strong>LinkedIn (CV):</strong> {currentStudent.linkedinLink
                      ? <a href={currentStudent.linkedinLink} target="_blank" rel="noopener noreferrer">{currentStudent.linkedinLink}</a>
                      : <em style={{ color: '#94a3b8' }}>Not set</em>}
                    </span>
                    {currentStudent.linkedinLink && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('linkedinLink')}>Remove</button>}
                  </div>
                  <button style={styles.btnGreen} onClick={startEditProfile}>Edit Profile</button>
                </>
              ) : (
                <div>
                  <label style={styles.label}>Major</label>
                  <input style={styles.input} placeholder="e.g., Computer Science" value={profileEdit.major} onChange={e => setProfileEdit({ ...profileEdit, major: e.target.value })} />
                  <label style={styles.label}>Skills (comma separated)</label>
                  <input style={styles.input} placeholder="e.g., React, Python, Java" value={profileEdit.skills} onChange={e => setProfileEdit({ ...profileEdit, skills: e.target.value })} />
                  <label style={styles.label}>LinkedIn Link (acts as CV)</label>
                  <input style={styles.input} placeholder="https://linkedin.com/in/yourname" value={profileEdit.linkedinLink} onChange={e => setProfileEdit({ ...profileEdit, linkedinLink: e.target.value })} />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button style={styles.btnGreen} onClick={saveProfile}>Save Changes</button>
                    <button style={styles.btnSecondary} onClick={() => setEditingProfile(false)}>Cancel</button>
                  </div>
                </div>
              )}
            </div>

            {/* Completed Internships on Portfolio */}
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>💼 Completed Internships (Portfolio)</h3>
              {(currentStudent.completedInternships || []).length === 0
                ? <p style={{ color: '#94a3b8' }}>No completed internships yet. These appear automatically.</p>
                : (currentStudent.completedInternships || []).map((ci, i) => <div key={i} style={{ padding: '6px 0', borderBottom: '1px solid #f1f5f9' }}>💼 {ci}</div>)
              }
            </div>
          </div>
        )}

        {/* ===== MY PROJECTS ===== */}
        {activeTab === 'my_projects' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h1 style={styles.pageTitle}>My Projects</h1>
              <button style={styles.btnGreen} onClick={openCreateProject}>+ New Project</button>
            </div>

            {/* Project Create/Edit Form */}
            {showProjectForm && (
              <div style={{ ...styles.card, border: '2px solid #3b82f6' }}>
                <h3 style={styles.sectionTitle}>{editingProject ? 'Edit Project' : 'Create New Project'}</h3>
                <label style={styles.label}>Project Title *</label>
                <input style={styles.input} placeholder="e.g., E-Commerce Platform" value={projectForm.title} onChange={e => setProjectForm({ ...projectForm, title: e.target.value })} />
                <label style={styles.label}>Course *</label>
                <select style={styles.input} value={projectForm.courseId} onChange={e => setProjectForm({ ...projectForm, courseId: e.target.value })}>
                  <option value="">Select course...</option>
                  {allCourses.map(c => <option key={c.id} value={c.id}>{c.name} ({c.code})</option>)}
                </select>
                <label style={styles.label}>Programming Languages (comma separated)</label>
                <input style={styles.input} placeholder="e.g., React, Node.js, Python" value={projectForm.languages} onChange={e => setProjectForm({ ...projectForm, languages: e.target.value })} />
                <label style={styles.label}>Description</label>
                <textarea rows="3" style={styles.input} placeholder="Short project description..." value={projectForm.description} onChange={e => setProjectForm({ ...projectForm, description: e.target.value })} />
                <label style={styles.label}>GitHub Link</label>
                <input style={styles.input} placeholder="https://github.com/..." value={projectForm.githubLink} onChange={e => setProjectForm({ ...projectForm, githubLink: e.target.value })} />
                <label style={styles.label}>Demo Video URL</label>
                <input style={styles.input} placeholder="https://youtube.com/..." value={projectForm.demoVideo} onChange={e => setProjectForm({ ...projectForm, demoVideo: e.target.value })} />
                <label style={styles.label}>Visibility</label>
                <select style={styles.input} value={projectForm.visibility} onChange={e => setProjectForm({ ...projectForm, visibility: e.target.value })}>
                  <option value="Public">Public</option>
                  <option value="Private">Private</option>
                </select>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button style={styles.btnGreen} onClick={saveProject}>{editingProject ? 'Save Changes' : 'Create Project'}</button>
                  <button style={styles.btnSecondary} onClick={() => { setShowProjectForm(false); setEditingProject(null); }}>Cancel</button>
                </div>
              </div>
            )}

            {/* Projects List */}
            {myProjects.length === 0 && !showProjectForm && (
              <div style={{ ...styles.card, textAlign: 'center', color: '#94a3b8', padding: 40 }}>
                <div style={{ fontSize: 40 }}>📁</div>
                <p>No projects yet. Click "+ New Project" to get started.</p>
              </div>
            )}

            {myProjects.map(p => (
              <div key={p.id} style={{ ...styles.card, borderLeft: p.isFlagged ? '5px solid #ef4444' : p.isActive ? '5px solid #3b82f6' : '5px solid #94a3b8' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <h3 style={{ margin: 0, color: '#1e293b' }}>{p.title}</h3>
                      <span style={{ ...styles.badgePill, backgroundColor: p.visibility === 'Public' ? '#dcfce7' : '#f1f5f9', color: p.visibility === 'Public' ? '#166534' : '#64748b' }}>
                        {p.visibility === 'Public' ? '🌍 Public' : '🔒 Private'}
                      </span>
                      {p.isFlagged && <span style={{ ...styles.badgePill, backgroundColor: '#fee2e2', color: '#991b1b' }}>⚠️ Flagged</span>}
                      {!p.isActive && <span style={{ ...styles.badgePill, backgroundColor: '#f1f5f9', color: '#94a3b8' }}>❌ Inactive</span>}
                    </div>
                    <p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>
                      {getCourse(p.courseId)?.name} | Created: {p.creationDate} | Languages: {p.languages.join(', ')}
                    </p>
                    <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>{p.description}</p>
                    {p.isFlagged && (
                      <div style={{ marginTop: 8, fontSize: 13, color: '#dc2626' }}>
                        ⚠️ Flagged: {p.flagReason}
                        {p.appeals.length === 0 && (
                          <button style={{ ...styles.btnSmallBlue, backgroundColor: '#f59e0b', marginLeft: 8 }} onClick={() => setAppealProjectId(p.id)}>Send Appeal</button>
                        )}
                        {p.appeals.length > 0 && <span style={{ marginLeft: 8, color: '#d97706', fontSize: 12 }}>📝 Appeal sent</span>}
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end', marginLeft: 12, flexShrink: 0 }}>
                    <div><StarRating rating={p.rating} /> <span style={{ fontSize: 12, color: '#64748b' }}>({p.rating})</span></div>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                      <button style={styles.btnSmallBlue} onClick={() => { setSelectedProject(p); setInviteSearch(''); setInviteResults([]); }}>Manage</button>
                      <button style={styles.btnSmallGreen} onClick={() => openEditProject(p)}>Edit</button>
                      <button style={styles.btnSmallDanger} onClick={() => deleteProject(p.id)}>Delete</button>
                    </div>
                    <select
                      style={{ fontSize: 12, padding: '3px 6px', borderRadius: 6, border: '1px solid #cbd5e1' }}
                      value={p.visibility}
                      onChange={e => setProjectVisibility(p.id, e.target.value)}
                    >
                      <option value="Public">🌍 Public</option>
                      <option value="Private">🔒 Private</option>
                    </select>
                  </div>
                </div>

                {/* Project Detail Panel */}
                {selectedProject?.id === p.id && (
                  <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                      {['tasks', 'thesis', 'collaborators', 'comments'].map(tab => (
                        <button
                          key={tab}
                          style={{ ...styles.btnSecondary, backgroundColor: selectedProject._subTab === tab ? '#3b82f6' : '#e2e8f0', color: selectedProject._subTab === tab ? 'white' : '#1e293b', fontSize: 12 }}
                          onClick={() => setSelectedProject({ ...p, _subTab: tab })}
                        >
                          {tab === 'tasks' ? '✅ Tasks' : tab === 'thesis' ? '📄 Thesis' : tab === 'collaborators' ? '👥 Team' : '💬 Feedback'}
                        </button>
                      ))}
                      <button style={{ ...styles.btnSecondary, marginLeft: 'auto', fontSize: 12 }} onClick={() => setSelectedProject(null)}>Close ✕</button>
                    </div>

                    {/* Tasks sub-tab */}
                    {(selectedProject._subTab === 'tasks' || !selectedProject._subTab) && (
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                          <strong>Tasks</strong>
                          <button style={styles.btnSmallGreen} onClick={() => openCreateTask(p.id)}>+ Add Task</button>
                        </div>
                        {showTaskForm === p.id && (
                          <div style={{ background: '#f8fafc', padding: 16, borderRadius: 10, marginBottom: 16 }}>
                            <input style={styles.input} placeholder="Task title *" value={taskForm.title} onChange={e => setTaskForm({ ...taskForm, title: e.target.value })} />
                            <input style={styles.input} placeholder="Short description" value={taskForm.description} onChange={e => setTaskForm({ ...taskForm, description: e.target.value })} />
                            <select style={styles.input} value={taskForm.assignedTo} onChange={e => setTaskForm({ ...taskForm, assignedTo: e.target.value })}>
                              <option value="">Assign to...</option>
                              <option value={currentStudent.email}>{currentStudent.firstName} {currentStudent.lastName} (You)</option>
                              {p.collaborators.filter(c => c.status === 'accepted').map(c => {
                                const s = students.find(st => st.email === c.email);
                                return s ? <option key={c.email} value={c.email}>{s.firstName} {s.lastName}</option> : null;
                              })}
                            </select>
                            <select style={styles.input} value={taskForm.status} onChange={e => setTaskForm({ ...taskForm, status: e.target.value })}>
                              <option value="pending">Pending</option>
                              <option value="in-progress">In Progress</option>
                              <option value="postponed">Postponed</option>
                              <option value="completed">Completed</option>
                            </select>
                            <input type="date" style={styles.input} value={taskForm.deadline} onChange={e => setTaskForm({ ...taskForm, deadline: e.target.value })} />
                            <div style={{ display: 'flex', gap: 8 }}>
                              <button style={styles.btnGreen} onClick={() => saveTask(p.id)}>Save Task</button>
                              <button style={styles.btnSecondary} onClick={() => { setShowTaskForm(false); setEditingTask(null); }}>Cancel</button>
                            </div>
                          </div>
                        )}
                        {(tasksMap[p.id] || []).length === 0 && <p style={{ color: '#94a3b8' }}>No tasks yet.</p>}
                        {(tasksMap[p.id] || []).sort((a, b) => a.order - b.order).map((t, idx) => (
                          <div key={t.id} style={{ background: '#f8fafc', padding: 12, borderRadius: 8, marginBottom: 8, borderLeft: `4px solid ${t.status === 'completed' ? '#10b981' : t.status === 'in-progress' ? '#3b82f6' : t.status === 'postponed' ? '#f59e0b' : '#94a3b8'}` }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <div>
                                <strong>#{t.order} {t.title}</strong>
                                <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{t.description}</div>
                                <div style={{ fontSize: 12, color: '#64748b' }}>Assigned: {t.assignedTo || 'Unassigned'} | Deadline: {t.deadline}</div>
                              </div>
                              <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                                <select
                                  style={{ fontSize: 11, padding: '2px 5px', borderRadius: 5, border: '1px solid #cbd5e1' }}
                                  value={t.status}
                                  onChange={e => updateTaskStatus(p.id, t.id, e.target.value)}
                                >
                                  <option value="pending">Pending</option>
                                  <option value="in-progress">In Progress</option>
                                  <option value="postponed">Postponed</option>
                                  <option value="completed">Completed</option>
                                </select>
                                {p.creator === currentStudent.email && (
                                  <>
                                    <button style={{ ...styles.btnSmallBlue, fontSize: 10, padding: '2px 6px' }} onClick={() => reorderTask(p.id, t.id, 'up')} disabled={idx === 0}>↑</button>
                                    <button style={{ ...styles.btnSmallBlue, fontSize: 10, padding: '2px 6px' }} onClick={() => reorderTask(p.id, t.id, 'down')} disabled={idx === (tasksMap[p.id] || []).length - 1}>↓</button>
                                    <button style={{ ...styles.btnSmallBlue, fontSize: 10, padding: '2px 6px' }} onClick={() => openEditTask(p.id, t)}>Edit</button>
                                    <button style={{ ...styles.btnSmallDanger, fontSize: 10, padding: '2px 6px' }} onClick={() => deleteTask(p.id, t.id)}>Del</button>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Thesis sub-tab */}
                    {selectedProject._subTab === 'thesis' && (
                      <div>
                        {getCourse(p.courseId)?.id !== 'c5' ? (
                          <p style={{ color: '#94a3b8' }}>Thesis drafts are only for Bachelor Project.</p>
                        ) : (
                          <>
                            <div style={{ marginBottom: 16 }}>
                              <input style={styles.input} placeholder="Draft title" value={thesisForm.title} onChange={e => setThesisForm({ ...thesisForm, title: e.target.value })} />
                              <textarea rows="3" style={styles.input} placeholder="Draft content / notes..." value={thesisForm.content} onChange={e => setThesisForm({ ...thesisForm, content: e.target.value })} />
                              <button style={styles.btnGreen} onClick={() => addThesisDraft(p.id)}>Upload Draft</button>
                            </div>
                            {p.thesisDrafts.length === 0 && <p style={{ color: '#94a3b8' }}>No drafts yet.</p>}
                            {p.thesisDrafts.map(d => (
                              <div key={d.id} style={{ background: '#f8fafc', padding: 12, borderRadius: 8, marginBottom: 8, borderLeft: d.isFinal ? '4px solid #10b981' : '4px solid #cbd5e1' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                  <div>
                                    <strong>{d.title}</strong>
                                    {d.isFinal && <span style={{ ...styles.badgePill, marginLeft: 8, backgroundColor: '#dcfce7', color: '#166534' }}>⭐ Final Draft</span>}
                                    {d.isPrivate && !d.isFinal && <span style={{ ...styles.badgePill, marginLeft: 8, backgroundColor: '#f1f5f9', color: '#94a3b8' }}>🔒 Private</span>}
                                    <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{d.uploadDate}</div>
                                    <p style={{ fontSize: 13, color: '#475569', marginTop: 4 }}>{d.content}</p>
                                  </div>
                                  {!d.isFinal && (
                                    <button style={styles.btnSmallGreen} onClick={() => setFinalDraft(p.id, d.id)}>Set as Final</button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </>
                        )}
                      </div>
                    )}

                    {/* Collaborators sub-tab */}
                    {selectedProject._subTab === 'collaborators' && (
                      <div>
                        <strong>Search & Invite</strong>
                        <div style={{ display: 'flex', gap: 8, marginTop: 8, marginBottom: 8 }}>
                          <input
                            style={{ flex: 1, ...styles.input, marginBottom: 0 }}
                            placeholder="Search by email, first or last name..."
                            value={inviteSearch}
                            onChange={e => { setInviteSearch(e.target.value); searchInvitees(e.target.value, p.id); }}
                          />
                        </div>
                        {inviteResults.length > 0 && (
                          <div style={{ background: '#f8fafc', borderRadius: 8, marginBottom: 12 }}>
                            {inviteResults.map(u => {
                              const isIns = !!u.biography;
                              const alreadyInvited = isIns
                                ? p.instructors.some(i => i.email === u.email)
                                : p.collaborators.some(c => c.email === u.email);
                              return (
                                <div key={u.email} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderBottom: '1px solid #e2e8f0' }}>
                                  <div>
                                    <span style={{ fontWeight: 600 }}>{u.firstName} {u.lastName}</span>
                                    <span style={{ fontSize: 12, color: '#64748b', marginLeft: 6 }}>{u.email}</span>
                                    <span style={{ ...styles.badgePill, marginLeft: 6, fontSize: 11 }}>{isIns ? 'Instructor' : 'Student'}</span>
                                  </div>
                                  {!alreadyInvited
                                    ? <button style={styles.btnSmallGreen} onClick={() => sendInvitation(p.id, u.email, isIns)}>Invite</button>
                                    : <span style={{ fontSize: 12, color: '#94a3b8' }}>Already invited</span>
                                  }
                                </div>
                              );
                            })}
                          </div>
                        )}

                        <strong>Team Members</strong>
                        <div style={{ marginTop: 8 }}>
                          {[...p.collaborators.map(c => ({ ...c, type: 'student' })), ...p.instructors.map(i => ({ ...i, type: 'instructor' }))].map(member => {
                            const person = member.type === 'student'
                              ? students.find(s => s.email === member.email)
                              : initialInstructors.find(i => i.email === member.email);
                            return (
                              <div key={member.email} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
                                <div>
                                  <span>{person ? `${person.firstName} ${person.lastName}` : member.email}</span>
                                  <span style={{ ...styles.badgePill, marginLeft: 6, fontSize: 11 }}>{member.type}</span>
                                  <span style={{
                                    ...styles.badgePill, marginLeft: 6, fontSize: 11,
                                    backgroundColor: member.status === 'accepted' ? '#dcfce7' : member.status === 'rejected' ? '#fee2e2' : '#fef9c3',
                                    color: member.status === 'accepted' ? '#166534' : member.status === 'rejected' ? '#991b1b' : '#854d0e',
                                  }}>{member.status}</span>
                                </div>
                                {p.creator === currentStudent.email && (
                                  <div style={{ display: 'flex', gap: 4 }}>
                                    {member.status === 'pending' && (
                                      <button style={styles.btnSmallDanger} onClick={() => cancelInvitation(p.id, member.email, member.type === 'instructor')}>Unsend</button>
                                    )}
                                    {member.status === 'accepted' && member.type === 'student' && (
                                      <button style={styles.btnSmallDanger} onClick={() => removeCollaborator(p.id, member.email)}>Remove</button>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                          {p.collaborators.length === 0 && p.instructors.length === 0 && (
                            <p style={{ color: '#94a3b8', fontSize: 13 }}>No team members yet.</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Instructor Comments sub-tab */}
                    {selectedProject._subTab === 'comments' && (
                      <div>
                        <strong>Instructor Feedback & Comments</strong>
                        {p.instructorComments.length === 0
                          ? <p style={{ color: '#94a3b8', marginTop: 8 }}>No feedback yet from instructors.</p>
                          : p.instructorComments.map(c => (
                            <div key={c.id} style={{ background: '#f0fdf4', padding: 12, borderRadius: 8, marginTop: 8 }}>
                              <p style={{ margin: 0 }}>{c.text}</p>
                              <small style={{ color: '#64748b' }}>by {c.author} on {c.date}</small>
                            </div>
                          ))
                        }
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Collaborating Projects */}
            {collabProjects.length > 0 && (
              <div style={styles.card}>
                <h3 style={styles.sectionTitle}>🤝 Projects I'm Collaborating On</h3>
                {collabProjects.map(p => (
                  <div key={p.id} style={{ padding: '10px 0', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <strong>{p.title}</strong>
                      <div style={{ fontSize: 13, color: '#64748b' }}>{getCourse(p.courseId)?.name} | by {p.creator}</div>
                      {/* Task status for collaborator */}
                      {(tasksMap[p.id] || []).filter(t => t.assignedTo === currentStudent.email).map(t => (
                        <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                          <span style={{ fontSize: 12 }}>Task: {t.title}</span>
                          <select
                            style={{ fontSize: 11, padding: '2px 5px', borderRadius: 5, border: '1px solid #cbd5e1' }}
                            value={t.status}
                            onChange={e => updateTaskStatus(p.id, t.id, e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="postponed">Postponed</option>
                            <option value="completed">Completed</option>
                          </select>
                        </div>
                      ))}
                    </div>
                    <StarRating rating={p.rating} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== INVITATIONS ===== */}
        {activeTab === 'invitations' && (
          <div>
            <h1 style={styles.pageTitle}>Project Invitations</h1>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>⏳ Pending Invitations ({myPendingInvitations.length})</h3>
              {myPendingInvitations.length === 0
                ? <p style={{ color: '#64748b' }}>No pending invitations.</p>
                : myPendingInvitations.map(p => (
                  <div key={p.id} style={{ ...styles.listRow, borderLeft: '4px solid #f59e0b' }}>
                    <div>
                      <strong>{p.title}</strong>
                      <div style={{ fontSize: 13, color: '#64748b' }}>From: {p.creator} | Course: {getCourse(p.courseId)?.name}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button style={styles.btnSmallGreen} onClick={() => respondInvitation(p.id, true)}>✅ Accept</button>
                      <button style={styles.btnSmallDanger} onClick={() => respondInvitation(p.id, false)}>❌ Reject</button>
                    </div>
                  </div>
                ))
              }
            </div>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>📋 All Invitations History</h3>
              {projects.filter(p => p.collaborators.some(c => c.email === currentStudent?.email)).length === 0
                ? <p style={{ color: '#64748b' }}>No invitations received.</p>
                : projects.filter(p => p.collaborators.some(c => c.email === currentStudent?.email)).map(p => {
                  const inv = p.collaborators.find(c => c.email === currentStudent.email);
                  return (
                    <div key={p.id} style={{ ...styles.listRow, opacity: inv.status !== 'pending' ? 0.7 : 1 }}>
                      <div>
                        <strong>{p.title}</strong>
                        <div style={{ fontSize: 13, color: '#64748b' }}>From: {p.creator}</div>
                      </div>
                      <span style={{
                        ...styles.badgePill,
                        backgroundColor: inv.status === 'accepted' ? '#dcfce7' : inv.status === 'rejected' ? '#fee2e2' : '#fef9c3',
                        color: inv.status === 'accepted' ? '#166534' : inv.status === 'rejected' ? '#991b1b' : '#854d0e',
                      }}>{inv.status}</span>
                    </div>
                  );
                })
              }
            </div>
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
              <input style={{ ...styles.input, flex: 1, marginBottom: 0 }} placeholder="Filter by instructor name..." value={projectInstructorFilter} onChange={e => setProjectInstructorFilter(e.target.value)} />
              <input type="date" style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectDateFilter} onChange={e => setProjectDateFilter(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectSortBy} onChange={e => setProjectSortBy(e.target.value)}>
                <option value="date">Sort by Date (newest)</option>
                <option value="rating">Sort by Rating (highest)</option>
              </select>
            </div>

            {/* Project title list */}
            <div style={{ ...styles.card, backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
              <h4 style={{ margin: '0 0 10px', color: '#1d4ed8' }}>📌 Project Titles ({sortedExploreProjects.length} results)</h4>
              {sortedExploreProjects.length === 0
                ? <p style={{ color: '#64748b' }}>No projects match your criteria.</p>
                : <ul style={{ marginLeft: 20, marginBottom: 0 }}>
                  {sortedExploreProjects.map(p => (
                    <li key={p.id}><strong>{p.title}</strong> — {getCourse(p.courseId)?.name}</li>
                  ))}
                </ul>
              }
            </div>

            <h3 style={{ color: '#1e293b', marginBottom: 12 }}>Project Details</h3>
            {sortedExploreProjects.map(p => (
              <div key={p.id} style={{ ...styles.card, borderLeft: '5px solid #3b82f6' }}>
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
                      <button style={styles.btnSmallBlue} onClick={() => setExploreSelectedProject(p)}>View Details</button>
                      <button
                        style={{ ...styles.btnSmallBlue, backgroundColor: (currentStudent.favoriteProjects || []).includes(p.id) ? '#f59e0b' : '#94a3b8' }}
                        onClick={() => toggleFavoriteProject(p.id)}
                      >
                        {(currentStudent.favoriteProjects || []).includes(p.id) ? '★' : '☆'}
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
                      <button style={styles.btnSmallBlue} onClick={() => setExploreSelectedProject(p)}>Details</button>
                      <button
                        style={{ ...styles.btnSmallBlue, backgroundColor: (currentStudent.favoriteProjects || []).includes(p.id) ? '#f59e0b' : '#94a3b8' }}
                        onClick={() => toggleFavoriteProject(p.id)}
                      >
                        {(currentStudent.favoriteProjects || []).includes(p.id) ? '★' : '☆'}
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
                {[...new Set(students.map(s => s.major).filter(Boolean))].map(m => <option key={m}>{m}</option>)}
              </select>
              <input style={{ ...styles.input, flex: 1, marginBottom: 0 }} placeholder="Filter by skill..." value={portfolioSkillFilter} onChange={e => setPortfolioSkillFilter(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={portfolioSortBy} onChange={e => setPortfolioSortBy(e.target.value)}>
                <option value="count">Sort by Project Count</option>
                <option value="name">Sort by Name (A-Z)</option>
              </select>
            </div>

            <div style={{ ...styles.card, backgroundColor: '#eff6ff', border: '1px solid #bfdbfe' }}>
              <h4 style={{ margin: '0 0 10px', color: '#1d4ed8' }}>📌 Portfolios ({sortedPortfolios.length} results)</h4>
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
              <div key={s.id} style={{ ...styles.card, borderLeft: s.id === currentStudent.id ? '5px solid #3b82f6' : '5px solid #94a3b8' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ margin: '0 0 4px', color: '#1e293b' }}>
                      {s.firstName} {s.lastName}
                      {s.id === currentStudent.id && <span style={{ ...styles.badgePill, marginLeft: 8 }}>You</span>}
                    </h3>
                    <p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>Major: {s.major || 'Not set'} | {s.email}</p>
                    <p style={{ margin: 0, fontSize: 13 }}>Skills: {(s.skills || []).join(', ') || 'None listed'}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#3b82f6' }}>{s.projectCount}<span style={{ fontSize: 12, fontWeight: 'normal', color: '#64748b' }}> projects</span></div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                      <button style={styles.btnSmallBlue} onClick={() => setSelectedPortfolio(s)}>View Portfolio</button>
                      {s.id !== currentStudent.id && (
                        <button
                          style={{ ...styles.btnSmallBlue, backgroundColor: (currentStudent.favoritePortfolios || []).includes(s.id) ? '#f59e0b' : '#94a3b8' }}
                          onClick={() => toggleFavoritePortfolio(s.id)}
                        >
                          {(currentStudent.favoritePortfolios || []).includes(s.id) ? '★' : '☆'}
                        </button>
                      )}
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
                  <div key={ins.id} style={{ ...styles.listRow, borderLeft: '4px solid #3b82f6' }}>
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

        {/* ===== INTERNSHIPS ===== */}
        {activeTab === 'internships' && (
          <div>
            <h1 style={styles.pageTitle}>Internships</h1>
            <div style={{ ...styles.card, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input style={{ ...styles.input, flex: 2, marginBottom: 0 }} placeholder="Search by title or company..." value={internSearch} onChange={e => setInternSearch(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={internCompanyFilter} onChange={e => setInternCompanyFilter(e.target.value)}>
                <option value="">All Companies</option>
                {[...new Set(internships.map(i => i.company))].map(c => <option key={c}>{c}</option>)}
              </select>
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={internDurationFilter} onChange={e => setInternDurationFilter(e.target.value)}>
                <option value="">Any Duration</option>
                {[...new Set(internships.map(i => i.duration))].map(d => <option key={d}>{d}</option>)}
              </select>
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={internSortBy} onChange={e => setInternSortBy(e.target.value)}>
                <option value="date">Sort by Date Posted</option>
              </select>
            </div>

            {/* Internship List */}
            {sortedInternships.map(i => {
              const myApp = i.applications.find(a => a.studentEmail === currentStudent.email);
              return (
                <div key={i.id} style={{ ...styles.card, borderLeft: i.status === 'hiring' ? '5px solid #10b981' : '5px solid #94a3b8' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 style={{ margin: '0 0 4px', color: '#1e293b' }}>{i.title}</h3>
                      <p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>
                        {i.company} | Duration: {i.duration} | Posted: {i.datePosted} | Deadline: {i.deadline}
                      </p>
                      <p style={{ margin: 0, fontSize: 13 }}>{i.details}</p>
                      <p style={{ margin: '4px 0 0', fontSize: 12, color: '#64748b' }}>
                        Skills: {i.skills.join(', ')} | Languages: {i.languages.join(', ')}
                      </p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end', marginLeft: 12 }}>
                      <span style={{ ...styles.badgePill, backgroundColor: i.status === 'hiring' ? '#dcfce7' : '#f1f5f9', color: i.status === 'hiring' ? '#166534' : '#64748b' }}>
                        {i.status === 'hiring' ? '🟢 Hiring' : '🔴 Filled'}
                      </span>
                      {!myApp && i.status === 'hiring' && (
                        <button style={styles.btnSmallGreen} onClick={() => { setSelectedInternship(i); setApplyingTo(i.id); }}>Apply</button>
                      )}
                      {myApp && (
                        <span style={{
                          ...styles.badgePill,
                          backgroundColor: myApp.status === 'accepted' ? '#dcfce7' : myApp.status === 'rejected' ? '#fee2e2' : '#fef9c3',
                          color: myApp.status === 'accepted' ? '#166534' : myApp.status === 'rejected' ? '#991b1b' : '#854d0e',
                        }}>
                          {myApp.status === 'accepted' ? '✅ Accepted' : myApp.status === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* My Applications */}
            {myApplications.length > 0 && (
              <div style={styles.card}>
                <h3 style={styles.sectionTitle}>📋 My Applications</h3>
                {myApplications.map(a => (
                  <div key={a.id} style={{ ...styles.listRow }}>
                    <div>
                      <strong>{a.internship.title}</strong>
                      <div style={{ fontSize: 13, color: '#64748b' }}>{a.internship.company} | Applied: {a.date}</div>
                    </div>
                    <span style={{
                      ...styles.badgePill,
                      backgroundColor: a.status === 'accepted' ? '#dcfce7' : a.status === 'rejected' ? '#fee2e2' : a.status === 'nominated' ? '#ede9fe' : '#fef9c3',
                      color: a.status === 'accepted' ? '#166534' : a.status === 'rejected' ? '#991b1b' : a.status === 'nominated' ? '#6d28d9' : '#854d0e',
                    }}>
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== FAVORITES ===== */}
        {activeTab === 'favorites' && (
          <div>
            <h1 style={styles.pageTitle}>My Favorites</h1>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>★ Favorite Projects ({favoriteProjectsList.length})</h3>
              {favoriteProjectsList.length === 0
                ? <p style={{ color: '#94a3b8' }}>No favorite projects yet.</p>
                : favoriteProjectsList.map(p => (
                  <div key={p.id} style={{ ...styles.listRow }}>
                    <div>
                      <strong>{p.title}</strong>
                      <div style={{ fontSize: 13, color: '#64748b' }}>{getCourse(p.courseId)?.name} | by {p.creator}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button style={styles.btnSmallBlue} onClick={() => setExploreSelectedProject(p)}>View</button>
                      <button style={styles.btnSmallDanger} onClick={() => toggleFavoriteProject(p.id)}>Remove</button>
                    </div>
                  </div>
                ))
              }
            </div>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>★ Favorite Portfolios ({favoritePortfoliosList.length})</h3>
              {favoritePortfoliosList.length === 0
                ? <p style={{ color: '#94a3b8' }}>No favorite portfolios yet.</p>
                : favoritePortfoliosList.map(s => (
                  <div key={s.id} style={{ ...styles.listRow }}>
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
              <h3 style={{ margin: '0 0 16px', fontSize: 16, color: '#1e293b' }}>Conversations</h3>
              {conversations.length === 0 && <p style={{ color: '#64748b', fontSize: 13 }}>No conversations yet.</p>}
              {conversations.map(conv => (
                <div
                  key={conv.email}
                  style={{ ...styles.conversationItem, backgroundColor: selectedChatUser?.email === conv.email ? '#dbeafe' : 'transparent' }}
                  onClick={() => setSelectedChatUser(conv)}
                >
                  <div style={styles.convAvatar}>{conv.name[0]?.toUpperCase()}</div>
                  <span style={{ fontWeight: 500, fontSize: 14 }}>{conv.name}</span>
                </div>
              ))}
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
                        alignSelf: msg.from === currentStudent.email ? 'flex-end' : 'flex-start',
                        backgroundColor: msg.from === currentStudent.email ? '#3b82f6' : '#334155',
                      }}>
                        <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 2 }}>
                          {msg.from === currentStudent.email ? 'You' : selectedChatUser.name}
                        </div>
                        <div>{msg.content}</div>
                        <div style={{ fontSize: 10, marginTop: 4, color: '#bfdbfe' }}>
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
              <div key={n.id} style={{ ...styles.card, borderLeft: n.read ? '4px solid #cbd5e1' : '4px solid #3b82f6', backgroundColor: n.read ? 'white' : '#eff6ff' }}>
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
              <p><strong>Name:</strong> {currentStudent.firstName} {currentStudent.lastName}</p>
              <p><strong>Email:</strong> {currentStudent.email}</p>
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
  center: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f1f5f9' },
  cardSmall: { width: 420, padding: 36, backgroundColor: 'white', borderRadius: 16, boxShadow: '0 10px 40px -5px rgba(0,0,0,0.12)' },
  authHeader: { textAlign: 'center', marginBottom: 24 },
  authIcon: { fontSize: 40, marginBottom: 8 },
  authTitle: { margin: '0 0 4px', color: '#1e293b', fontSize: 24, fontWeight: 700 },
  authSub: { margin: 0, color: '#64748b', fontSize: 14 },
  app: { display: 'flex', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' },
  sidebar: { width: 260, backgroundColor: '#0f172a', padding: '0', display: 'flex', flexDirection: 'column', flexShrink: 0, overflowY: 'auto' },
  sidebarHeader: { padding: '24px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' },
  sidebarAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#3b82f6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, margin: '0 auto 8px' },
  sidebarTitle: { margin: '0 0 2px', color: 'white', fontSize: 15, fontWeight: 700 },
  sidebarName: { margin: '0 0 2px', color: '#93c5fd', fontSize: 13 },
  sidebarEmail: { margin: 0, color: '#64748b', fontSize: 11 },
  sidebarBtn: { backgroundColor: 'transparent', color: '#94a3b8', border: 'none', padding: '10px 20px', textAlign: 'left', fontSize: 13, cursor: 'pointer', fontWeight: 500 },
  sidebarActive: { backgroundColor: '#3b82f6', color: 'white', border: 'none', padding: '10px 20px', textAlign: 'left', fontSize: 13, cursor: 'pointer', fontWeight: 600 },
  content: { flex: 1, padding: 32, backgroundColor: '#f8fafc', overflowY: 'auto' },
  pageTitle: { fontSize: 26, fontWeight: 700, color: '#1e293b', marginBottom: 24, borderLeft: '5px solid #3b82f6', paddingLeft: 16, marginTop: 0 },
  sectionTitle: { fontSize: 15, fontWeight: 700, color: '#1e293b', marginBottom: 16, marginTop: 0 },
  card: { backgroundColor: 'white', padding: 24, borderRadius: 16, marginBottom: 24, border: '1px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  input: { width: '100%', padding: 11, marginBottom: 12, borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#1e293b', fontSize: 14, boxSizing: 'border-box' },
  label: { display: 'block', fontSize: 13, fontWeight: 600, color: '#475569', marginBottom: 4 },
  btnPrimary: { backgroundColor: '#3b82f6', color: 'white', padding: '10px 20px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 600, width: '100%', fontSize: 15 },
  btnGreen: { backgroundColor: '#10b981', color: 'white', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 500 },
  btnSecondary: { backgroundColor: '#e2e8f0', color: '#1e293b', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', border: 'none', fontWeight: 500 },
  btnSmallBlue: { backgroundColor: '#3b82f6', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6, fontWeight: 500 },
  btnSmallGreen: { backgroundColor: '#10b981', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6 },
  btnSmallDanger: { backgroundColor: '#ef4444', color: 'white', padding: '4px 12px', borderRadius: 6, fontSize: 12, cursor: 'pointer', border: 'none', marginLeft: 6 },
  link: { color: '#3b82f6', cursor: 'pointer', textDecoration: 'underline', marginTop: 12, textAlign: 'center', fontSize: 14 },
  toast: { position: 'fixed', bottom: 24, right: 24, padding: '12px 24px', borderRadius: 10, color: 'white', zIndex: 2000, boxShadow: '0 4px 20px rgba(0,0,0,0.2)', fontWeight: 500 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 16, marginBottom: 24 },
  statCard: { backgroundColor: 'white', padding: '18px 14px', borderRadius: 14, border: '1px solid #e2e8f0', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  badge: { display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 999, fontSize: 13, fontWeight: 600 },
  badgePill: { display: 'inline-flex', alignItems: 'center', padding: '2px 8px', borderRadius: 999, fontSize: 11, fontWeight: 500, backgroundColor: '#f1f5f9', color: '#64748b' },
  listRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f5f9', gap: 8, flexWrap: 'wrap' },
  infoRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: 12, paddingBottom: 12, borderBottom: '1px solid #f1f5f9' },
  avatarPlaceholder: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#3b82f6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700 },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.55)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modalContent: { backgroundColor: 'white', padding: 28, borderRadius: 16, maxWidth: 500, width: '90%', maxHeight: '80vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
  messagesContainer: { display: 'flex', height: 'calc(100vh - 180px)', gap: 20 },
  conversationsList: { width: 240, backgroundColor: 'white', borderRadius: 16, padding: 16, overflowY: 'auto', border: '1px solid #e2e8f0', flexShrink: 0 },
  conversationItem: { padding: '10px 8px', borderRadius: 8, marginBottom: 4, cursor: 'pointer', display: 'flex', alignItems: 'center' },
  chatArea: { flex: 1, backgroundColor: 'white', borderRadius: 16, display: 'flex', flexDirection: 'column', border: '1px solid #e2e8f0', overflow: 'hidden' },
  chatHeader: { padding: 16, borderBottom: '1px solid #e2e8f0', backgroundColor: '#eff6ff' },
  chatHistory: { flex: 1, padding: 16, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 },
  messageBubble: { maxWidth: '70%', padding: '10px 14px', borderRadius: 14, wordBreak: 'break-word', color: 'white' },
  messageInputArea: { display: 'flex', gap: 8, padding: 16, borderTop: '1px solid #e2e8f0', backgroundColor: '#eff6ff' },
  convAvatar: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#3b82f6', color: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, marginRight: 8, flexShrink: 0 },
};