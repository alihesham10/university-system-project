// src/components/EmployerDashboard.js
import React, { useState } from 'react';

// ========== DUMMY DATA ==========
const initialEmployers = [
  {
    id: 'e1', companyName: 'Google', email: 'google@gmail.com', password: '123456',
    role: 'employer', biography: 'Tech Company leading innovation.', address: 'Cairo Festival City',
    contact: '+20 111111111', locationLink: 'https://maps.google.com/?q=Google+Egypt',
    taxFile: 'tax_google.pdf', logo: null, status: 'approved', isActive: true,
    favoriteProjects: [], favoritePortfolios: [], customInfo: []
  },
  {
    id: 'e2', companyName: 'StartupX', email: 'startupx@example.com', password: '123',
    role: 'employer', biography: 'AI startup building the future.', address: 'Smart Village, Giza',
    contact: '+20 222222222', locationLink: '', taxFile: 'tax_startupx.pdf', logo: null,
    status: 'pending', isActive: true, favoriteProjects: [], favoritePortfolios: [], customInfo: []
  },
  {
    id: 'e3', companyName: 'Microsoft Egypt', email: 'ms@microsoft.com', password: 'ms123',
    role: 'employer', biography: 'Global tech company, Egyptian hub.', address: 'Nasr City, Cairo',
    contact: '+20 333333333', locationLink: '', taxFile: 'tax_microsoft.pdf', logo: null,
    status: 'approved', isActive: true, favoriteProjects: [], favoritePortfolios: [], customInfo: []
  },
];

const allCourses = [
  { id: 'c1', code: 'CSEN603', name: 'Software Engineering' },
  { id: 'c2', code: 'CSEN704', name: 'Advanced Programming' },
  { id: 'c3', code: 'CSEN606', name: 'Data Visualization' },
  { id: 'c4', code: 'CSEN501', name: 'Web Development' },
  { id: 'c5', code: 'BP000', name: 'Bachelor Project' },
];

const allInstructors = [
  { id: 'ins1', name: 'Dr Ahmed Hassan' },
  { id: 'ins2', name: 'Prof. Mona Lotfy' },
  { id: 'ins3', name: 'Dr Karim Nabil' },
];

const initialStudents = [
  { id: 'u1', firstName: 'Mariam', lastName: 'Khalil', email: 'mariam.khalil@guc.edu.eg', major: 'Computer Science', skills: ['React', 'Java', 'Python'], linkedinLink: 'https://linkedin.com/in/mariam', profilePicture: '', completedInternships: [] },
  { id: 'u2', firstName: 'Omar', lastName: 'Tarek', email: 'omar.tarek@guc.edu.eg', major: 'Mechatronics', skills: ['C++', 'ROS'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u3', firstName: 'Laila', lastName: 'Said', email: 'laila.said@guc.edu.eg', major: 'CS', skills: ['UI/UX'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u4', firstName: 'Youssef', lastName: 'Emad', email: 'youssef.emad@guc.edu.eg', major: 'Data Science', skills: ['Python', 'Pandas', 'SQL'], linkedinLink: '', profilePicture: '', completedInternships: [] },
  { id: 'u5', firstName: 'Nour', lastName: 'Hassan', email: 'nour.hassan@guc.edu.eg', major: 'CS', skills: ['Flutter', 'Firebase'], linkedinLink: '', profilePicture: '', completedInternships: [] },
];

const initialInstructors = [
  { id: 'ins1', firstName: 'Ahmed', lastName: 'Hassan', email: 'ahmed.hassan@guc.edu.eg', biography: 'PhD in CS from MIT.', researchInterests: 'AI, ML', educationBackground: 'PhD CS MIT', linkedCourses: ['c1', 'c5'] },
  { id: 'ins2', firstName: 'Mona', lastName: 'Lotfy', email: 'mona.lotfy@guc.edu.eg', biography: 'Expert in HCI.', researchInterests: 'HCI, UI/UX', educationBackground: 'MSc HCI UCL', linkedCourses: ['c4', 'c5'] },
  { id: 'ins3', firstName: 'Karim', lastName: 'Nabil', email: 'karim.nabil@guc.edu.eg', biography: 'Embedded systems.', researchInterests: 'IoT', educationBackground: 'MSc TU Berlin', linkedCourses: ['c5'] },
];

// Projects: varied ratings and portfolio counts
const initialProjects = [
  { id: 'p1', title: 'DB Engine', description: 'High-performance database engine', courseId: 'c1', instructorName: 'Dr Ahmed Hassan', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Java', 'SQL'], githubLink: '', creationDate: '2026-04-10', rating: 4.2, isFlagged: false, isActive: true, instructorComments: [] },
  { id: 'p2', title: 'Smart Robot', description: 'Autonomous navigation robot', courseId: 'c5', instructorName: 'Dr Ahmed Hassan', creator: 'omar.tarek@guc.edu.eg', visibility: 'Public', languages: ['Python', 'C++'], githubLink: '', creationDate: '2026-03-15', rating: 4.8, isFlagged: false, isActive: true, instructorComments: [] },
  { id: 'p3', title: 'E-Learning Platform', description: 'Online course management system', courseId: 'c2', instructorName: 'Prof. Mona Lotfy', creator: 'laila.said@guc.edu.eg', visibility: 'Public', languages: ['React', 'Node.js'], githubLink: '', creationDate: '2026-02-20', rating: 4.5, isFlagged: false, isActive: true, instructorComments: [] },
  { id: 'p4', title: 'COVID-19 Dashboard', description: 'Real-time data visualisation', courseId: 'c3', instructorName: 'Dr Karim Nabil', creator: 'youssef.emad@guc.edu.eg', visibility: 'Public', languages: ['Python', 'Dash'], githubLink: '', creationDate: '2026-01-05', rating: 3.9, isFlagged: true, isActive: false, instructorComments: [] },
  { id: 'p5', title: 'Fitness Tracker App', description: 'Mobile app for workouts', courseId: 'c5', instructorName: 'Prof. Mona Lotfy', creator: 'nour.hassan@guc.edu.eg', visibility: 'Public', languages: ['Flutter', 'Firebase'], githubLink: '', creationDate: '2026-04-01', rating: 4.9, isFlagged: false, isActive: true, instructorComments: [] },
  { id: 'p6', title: 'Cloud Storage System', description: 'Distributed file storage', courseId: 'c1', instructorName: 'Dr Ahmed Hassan', creator: 'mariam.khalil@guc.edu.eg', visibility: 'Public', languages: ['Go', 'React'], githubLink: '', creationDate: '2026-05-01', rating: 4.0, isFlagged: false, isActive: true, instructorComments: [] },
];

const initialInternships = [
  { id: 'i1', employerId: 'e1', title: 'React Developer Intern', details: 'Build modern React UIs for Google products', skills: ['React', 'JavaScript'], languages: ['JavaScript', 'TypeScript'], duration: '3 months', deadline: '2026-06-01', datePosted: '2026-04-01', status: 'hiring', isArchived: false, applications: [
    { id: 'app1', studentEmail: 'mariam.khalil@guc.edu.eg', status: 'accepted', date: '2026-04-05', coverLetter: 'I am a passionate React developer...' },
    { id: 'app2', studentEmail: 'youssef.emad@guc.edu.eg', status: 'pending', date: '2026-04-12', coverLetter: 'I love data visualization and React.' }
  ] },
  { id: 'i2', employerId: 'e1', title: 'Backend Engineer Intern', details: 'Build scalable microservices using Java and Spring', skills: ['Java', 'Spring', 'Kubernetes'], languages: ['Java', 'Python'], duration: '4 months', deadline: '2026-06-10', datePosted: '2026-04-10', status: 'hiring', isArchived: false, applications: [
    { id: 'app3', studentEmail: 'omar.tarek@guc.edu.eg', status: 'nominated', date: '2026-04-12', coverLetter: 'I am experienced in backend systems...' },
    { id: 'app4', studentEmail: 'laila.said@guc.edu.eg', status: 'pending', date: '2026-04-15', coverLetter: 'I have worked with Node.js and Java.' }
  ] },
  { id: 'i3', employerId: 'e3', title: 'Data Science Intern', details: 'Work on ML pipelines and data analysis', skills: ['Python', 'ML'], languages: ['Python', 'R'], duration: '6 months', deadline: '2026-05-30', datePosted: '2026-03-15', status: 'filled', isArchived: false, applications: [] },
  { id: 'i4', employerId: 'e2', title: 'Mobile Dev Intern', details: 'Flutter mobile development', skills: ['Flutter', 'Firebase'], languages: ['Dart'], duration: '2 months', deadline: '2026-04-01', datePosted: '2026-03-01', status: 'filled', isArchived: true, applications: [] },
];

const initialMessages = [
  { id: 1, from: 'mariam.khalil@guc.edu.eg', to: 'google@gmail.com', content: 'Hello! I am very interested in the React Developer position.', timestamp: '2026-04-10T10:00:00' },
  { id: 2, from: 'google@gmail.com', to: 'mariam.khalil@guc.edu.eg', content: 'Thanks for applying! We will review your profile.', timestamp: '2026-04-10T11:00:00' },
  { id: 3, from: 'omar.tarek@guc.edu.eg', to: 'google@gmail.com', content: 'Hi, I applied for the Backend Intern role. Do you need any additional info?', timestamp: '2026-04-12T09:30:00' },
];

const initialNotifications = [
  { id: 1, text: 'Mariam Khalil applied for React Developer Intern.', read: false, date: '2026-04-05' },
  { id: 2, text: 'Omar Tarek applied for Backend Engineer Intern.', read: false, date: '2026-04-12' },
  { id: 3, text: 'New message from Mariam Khalil.', read: true, date: '2026-04-10' },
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
  // ---- Find the employer based on the logged-in email ----
  const matchedEmployer = initialEmployers.find(e => e.email === currentUser?.email);
  const [currentEmployer, setCurrentEmployer] = useState(matchedEmployer || null);

  // ---- Data State ----
  const [employers, setEmployers] = useState(initialEmployers);
  const [toast, setToast] = useState(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [projects, setProjects] = useState(initialProjects);
  const [internships, setInternships] = useState(initialInternships);
  const [messages, setMessages] = useState(initialMessages);
  const [notifications, setNotifications] = useState(initialNotifications);

  // ---- UI State ----
  const [activeTab, setActiveTab] = useState('dashboard');

  // ---- Profile with custom info ----
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileEdit, setProfileEdit] = useState({
    biography: '',
    address: '',
    contact: '',
    locationLink: '',
    customInfo: []
  });

  // ---- Internships ----
  const [showInternForm, setShowInternForm] = useState(false);
  const [editingIntern, setEditingIntern] = useState(null);
  const [internForm, setInternForm] = useState({
    title: '', details: '', skills: '', languages: '',
    duration: '', deadline: '', status: 'hiring'
  });
  const [selectedInternshipId, setSelectedInternshipId] = useState('');
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  // ---- Explore Projects (with instructor filter) ----
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCourseFilter, setProjectCourseFilter] = useState('');
  const [projectInstructorFilter, setProjectInstructorFilter] = useState('');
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

  // ---- Messages (includes search bar) ----
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [newMessageText, setNewMessageText] = useState('');
  const [chatSearch, setChatSearch] = useState('');  // <-- search bar state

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

  // ========== PROFILE (with custom info) ==========
  const startEditProfile = () => {
    setProfileEdit({
      biography: currentEmployer.biography || '',
      address: currentEmployer.address || '',
      contact: currentEmployer.contact || '',
      locationLink: currentEmployer.locationLink || '',
      customInfo: JSON.parse(JSON.stringify(currentEmployer.customInfo || []))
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
    if (field === 'biography') updateField('biography', '');
    else if (field === 'address') updateField('address', '');
    else if (field === 'contact') updateField('contact', '');
    else if (field === 'locationLink') updateField('locationLink', '');
    addNotif(`${field} removed`);
  };
  const updateField = (field, value) => {
    const updated = { ...currentEmployer, [field]: value };
    syncCurrentEmployer(updated);
  };
  const addCustomInfo = () => {
    const label = prompt('Enter info label (e.g., History, Mission, Awards):');
    if (!label) return;
    const value = prompt(`Enter value for "${label}":`);
    if (!value) return;
    const newCustomInfo = [...(currentEmployer.customInfo || []), { label, value }];
    syncCurrentEmployer({ ...currentEmployer, customInfo: newCustomInfo });
    addNotif(`Added "${label}"`);
  };
  const removeCustomInfo = (index) => {
    const newCustomInfo = [...(currentEmployer.customInfo || [])];
    const removed = newCustomInfo.splice(index, 1)[0];
    syncCurrentEmployer({ ...currentEmployer, customInfo: newCustomInfo });
    addNotif(`Removed "${removed.label}"`);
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
  const handleDocumentUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const updated = { ...currentEmployer, taxFile: file.name };
    syncCurrentEmployer(updated);
    addNotif(`Document "${file.name}" uploaded`);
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
    if (selectedInternshipId === id) setSelectedInternshipId('');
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
    addNotif(`Applicant status updated to "${status}"`);
  };
  const getSortedApplicants = (applications) => {
    return [...applications].sort((a, b) => {
      const aProjects = initialProjects.filter(p => p.creator === a.studentEmail && p.visibility === 'Public' && p.isActive).length;
      const bProjects = initialProjects.filter(p => p.creator === b.studentEmail && p.visibility === 'Public' && p.isActive).length;
      return bProjects - aProjects;
    });
  };
  const getSuggestedApplicants = () => {
    const favPortfolios = currentEmployer?.favoritePortfolios || [];
    return initialStudents.filter(s => favPortfolios.includes(s.id));
  };
  const selectedInternshipObj = internships.find(i => i.id === selectedInternshipId);
  const selectedInternshipApplicants = selectedInternshipObj?.applications || [];
  const sortedApplicants = getSortedApplicants(selectedInternshipApplicants);

  // ========== EXPLORE PROJECTS ==========
  const publicProjects = initialProjects.filter(p => p.visibility === 'Public' && p.isActive);
  const filteredProjects = publicProjects.filter(p => {
    if (projectSearch && !p.title.toLowerCase().includes(projectSearch.toLowerCase())) return false;
    if (projectCourseFilter && getCourse(p.courseId)?.name !== projectCourseFilter) return false;
    if (projectInstructorFilter && p.instructorName !== projectInstructorFilter) return false;
    if (projectDateFilter && p.creationDate !== projectDateFilter) return false;
    return true;
  });
  const sortedProjects = [...filteredProjects].sort((a, b) =>
    projectSortBy === 'date' ? new Date(b.creationDate) - new Date(a.creationDate) : b.rating - a.rating
  );
  const recommendedProjects = [...publicProjects].filter(p => p.rating >= 4.5).sort((a, b) => b.rating - a.rating);

  // ========== PORTFOLIOS ==========
  const allPortfolios = initialStudents.map(s => ({
    ...s,
    projectCount: initialProjects.filter(p => p.creator === s.email && p.visibility === 'Public' && p.isActive).length,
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

  // ========== MESSAGES (with search bar) ==========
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
      {toast && <div style={{ ...styles.toast, backgroundColor: toast.type === 'error' ? '#ef4444' : '#10b981' }}>{toast.text}</div>}

      {/* Modals (Project, Portfolio, Instructor, Applicant) */}
      {selectedProject && (
        <div style={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
          <div style={{ ...styles.modalContent, maxWidth: 640, maxHeight: '85vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <h2 style={{ color: '#1e293b', margin: 0 }}>{selectedProject.title}</h2>
              <button style={styles.btnSecondary} onClick={() => setSelectedProject(null)}>✕ Close</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
              <div><strong>Course:</strong> {getCourse(selectedProject.courseId)?.name}</div>
              <div><strong>Instructor:</strong> {selectedProject.instructorName}</div>
              <div><strong>Creator:</strong> {selectedProject.creator}</div>
              <div><strong>Date:</strong> {selectedProject.creationDate}</div>
              <div><strong>Languages:</strong> {selectedProject.languages.join(', ')}</div>
            </div>
            <p><strong>Description:</strong> {selectedProject.description}</p>
            {selectedProject.githubLink && <p><strong>GitHub:</strong> <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer">{selectedProject.githubLink}</a></p>}
            <div style={{ marginTop: 8 }}><strong>Rating: </strong><StarRating rating={selectedProject.rating} /><span style={{ color: '#64748b', marginLeft: 6, fontSize: 13 }}>({selectedProject.rating}/5)</span></div>
            {selectedProject.instructorComments?.length > 0 && (
              <div style={{ marginTop: 12, background: '#f0fdf4', borderRadius: 8, padding: 12 }}>
                <strong>Instructor Feedback:</strong>
                {selectedProject.instructorComments.map(c => (
                  <div key={c.id} style={{ marginTop: 6, fontSize: 13, color: '#334155' }}><em>{c.author}:</em> {c.text} <span style={{ color: '#94a3b8' }}>({c.date})</span></div>
                ))}
              </div>
            )}
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <button style={{ ...styles.btnSmallBlue, fontSize: 13, padding: '6px 14px' }} onClick={() => toggleFavoriteProject(selectedProject.id)}>
                {(currentEmployer.favoriteProjects || []).includes(selectedProject.id) ? '★ Unfavorite' : '☆ Favorite'}
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedPortfolio && (
        <div style={styles.modalOverlay} onClick={() => setSelectedPortfolio(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3>{selectedPortfolio.firstName} {selectedPortfolio.lastName}</h3>
            <p><strong>Email:</strong> {selectedPortfolio.email}</p>
            <p><strong>Major:</strong> {selectedPortfolio.major || 'Not set'}</p>
            <p><strong>Skills:</strong> {(selectedPortfolio.skills || []).join(', ') || 'None listed'}</p>
            {selectedPortfolio.linkedinLink && <p><strong>LinkedIn (CV):</strong> <a href={selectedPortfolio.linkedinLink} target="_blank" rel="noopener noreferrer">{selectedPortfolio.linkedinLink}</a></p>}
            <strong>Public Projects:</strong>
            {initialProjects.filter(p => p.creator === selectedPortfolio.email && p.visibility === 'Public' && p.isActive).map(p => (
              <div key={p.id} style={{ padding: '6px 0', borderBottom: '1px solid #f1f5f9', fontSize: 14 }}>📁 {p.title} <span style={{ color: '#64748b', fontSize: 12 }}>({getCourse(p.courseId)?.name})</span></div>
            ))}
            {initialProjects.filter(p => p.creator === selectedPortfolio.email && p.visibility === 'Public' && p.isActive).length === 0 && <p style={{ color: '#94a3b8', fontSize: 13 }}>No public projects.</p>}
            <strong>Completed Internships:</strong>
            {(selectedPortfolio.completedInternships || []).length === 0 ? <p style={{ color: '#94a3b8', fontSize: 13 }}>None yet.</p> : (selectedPortfolio.completedInternships || []).map((ci, i) => <div key={i} style={{ fontSize: 14 }}>💼 {ci}</div>)}
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <button style={{ ...styles.btnSmallBlue, fontSize: 13, padding: '6px 14px' }} onClick={() => { toggleFavoritePortfolio(selectedPortfolio.id); setSelectedPortfolio(null); }}>{(currentEmployer.favoritePortfolios || []).includes(selectedPortfolio.id) ? '★ Unfavorite' : '☆ Favorite'}</button>
              <button style={styles.btnSecondary} onClick={() => setSelectedPortfolio(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {selectedInstructor && (
        <div style={styles.modalOverlay} onClick={() => setSelectedInstructor(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3>{selectedInstructor.firstName} {selectedInstructor.lastName}</h3>
            <p><strong>Email:</strong> {selectedInstructor.email}</p>
            <p><strong>Biography:</strong> {selectedInstructor.biography || 'Not provided'}</p>
            <p><strong>Research Interests:</strong> {selectedInstructor.researchInterests || 'Not provided'}</p>
            <p><strong>Education:</strong> {selectedInstructor.educationBackground || 'Not provided'}</p>
            <strong>Linked Courses:</strong>
            <ul style={{ marginLeft: 20, marginTop: 6 }}>{selectedInstructor.linkedCourses.map(cid => { const c = getCourse(cid); return c ? <li key={cid}>{c.name} ({c.code})</li> : null; })}</ul>
            <button style={{ ...styles.btnPrimary, marginTop: 16 }} onClick={() => setSelectedInstructor(null)}>Close</button>
          </div>
        </div>
      )}

      {selectedApplicant && (
        <div style={styles.modalOverlay} onClick={() => setSelectedApplicant(null)}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3>Applicant: {selectedApplicant.student?.firstName} {selectedApplicant.student?.lastName}</h3>
            <p><strong>Email:</strong> {selectedApplicant.app.studentEmail}</p>
            <p><strong>Major:</strong> {selectedApplicant.student?.major || 'N/A'}</p>
            <p><strong>Skills:</strong> {(selectedApplicant.student?.skills || []).join(', ') || 'N/A'}</p>
            {selectedApplicant.student?.linkedinLink && <p><strong>LinkedIn:</strong> <a href={selectedApplicant.student.linkedinLink} target="_blank" rel="noopener noreferrer">{selectedApplicant.student.linkedinLink}</a></p>}
            <p><strong>Applied:</strong> {selectedApplicant.app.date}</p>
            <div style={{ background: '#f8fafc', borderRadius: 8, padding: 12, marginBottom: 16 }}><strong>Cover Letter:</strong><p style={{ marginTop: 6, fontSize: 14, lineHeight: 1.6 }}>{selectedApplicant.app.coverLetter || 'No cover letter submitted.'}</p></div>
            <p><strong>Projects by this student:</strong> {initialProjects.filter(p => p.creator === selectedApplicant.app.studentEmail && p.visibility === 'Public' && p.isActive).length}</p>
            <strong>Set Application Status:</strong>
            <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
              {['pending', 'nominated', 'accepted', 'rejected'].map(s => (
                <button key={s} style={{ ...styles.btnSmallBlue, fontSize: 13, padding: '6px 14px', backgroundColor: selectedApplicant.app.status === s ? '#0f172a' : s === 'accepted' ? '#10b981' : s === 'rejected' ? '#ef4444' : s === 'nominated' ? '#8b5cf6' : '#6366f1' }} onClick={() => { updateApplicantStatus(selectedApplicant.internId, selectedApplicant.app.id, s); setSelectedApplicant({ ...selectedApplicant, app: { ...selectedApplicant.app, status: s } }); }}>{s.charAt(0).toUpperCase() + s.slice(1)}</button>
              ))}
            </div>
            <button style={{ ...styles.btnSecondary, marginTop: 16, width: '100%' }} onClick={() => setSelectedApplicant(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          {currentEmployer?.logo ? <img src={currentEmployer.logo} style={{ width: 52, height: 52, borderRadius: 10, objectFit: 'cover', marginBottom: 8 }} alt="logo" /> : <div style={styles.sidebarAvatar}>{currentEmployer?.companyName?.[0]}</div>}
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
          <button key={tab.key} style={activeTab === tab.key ? styles.sidebarActive : styles.sidebarBtn} onClick={() => { setActiveTab(tab.key); setSelectedChatUser(null); }}>{tab.label}</button>
        ))}
        <button style={{ ...styles.sidebarBtn, marginTop: 'auto', color: '#fca5a5' }} onClick={onLogout}>🚪 Logout</button>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {/* Dashboard */}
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
                <div key={stat.label} style={{ ...styles.statCard, borderTop: `4px solid ${stat.color}` }}><div style={{ fontSize: 28, marginBottom: 6 }}>{stat.icon}</div><div style={{ fontSize: 32, fontWeight: 800, color: stat.color }}>{stat.value}</div><div style={{ fontWeight: 600, color: '#1e293b', fontSize: 14 }}>{stat.label}</div></div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div style={styles.card}><h3 style={styles.sectionTitle}>📊 Internships Over Time</h3>{myInternships.length === 0 ? <p style={{ color: '#94a3b8' }}>No internships posted yet.</p> : myInternships.map(i => (<div key={i.id} style={{ marginBottom: 10 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ fontWeight: 500 }}>{i.title}</span><span style={{ color: '#64748b' }}>{i.applications.length} applicants</span></div><div style={{ height: 8, backgroundColor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}><div style={{ width: `${Math.min(i.applications.length * 25, 100)}%`, height: '100%', backgroundColor: '#10b981', borderRadius: 4 }} /></div></div>))}</div>
              <div style={styles.card}><h3 style={styles.sectionTitle}>📈 Application Status Breakdown</h3>{(['pending', 'nominated', 'accepted', 'rejected']).map(status => { const count = myInternships.reduce((sum, i) => sum + i.applications.filter(a => a.status === status).length, 0); const total = stats.totalApplications; const pct = total > 0 ? Math.round((count / total) * 100) : 0; const colors = { pending: '#f59e0b', nominated: '#8b5cf6', accepted: '#10b981', rejected: '#ef4444' }; return (<div key={status} style={{ marginBottom: 10 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}><span style={{ textTransform: 'capitalize' }}>{status}</span><span style={{ color: '#64748b' }}>{count} ({pct}%)</span></div><div style={{ height: 8, backgroundColor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}><div style={{ width: `${pct}%`, height: '100%', backgroundColor: colors[status], borderRadius: 4 }} /></div></div>); })}</div>
            </div>
            {getSuggestedApplicants().length > 0 && (<div style={{ ...styles.card, borderLeft: '5px solid #8b5cf6' }}><h3 style={styles.sectionTitle}>⭐ Suggested Applicants (from Favorite Portfolios)</h3>{getSuggestedApplicants().map(s => (<div key={s.id} style={styles.listRow}><div><strong>{s.firstName} {s.lastName}</strong><div style={{ fontSize: 13, color: '#64748b' }}>{s.email} | Major: {s.major}</div><div style={{ fontSize: 12, color: '#94a3b8' }}>Skills: {s.skills.join(', ')}</div></div><button style={styles.btnSmallBlue} onClick={() => setSelectedPortfolio(s)}>View Portfolio</button></div>))}</div>)}
          </div>
        )}

        {/* Profile */}
        {activeTab === 'profile' && (
          <div>
            <h1 style={styles.pageTitle}>Company Profile</h1>
            <div style={styles.card}><h3 style={styles.sectionTitle}>Company Logo</h3><div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>{currentEmployer.logo ? <img src={currentEmployer.logo} style={{ width: 80, height: 80, borderRadius: 10, objectFit: 'cover' }} alt="logo" /> : <div style={styles.avatarPlaceholder}>{currentEmployer.companyName[0]}</div>}<label style={{ cursor: 'pointer' }}><input type="file" accept="image/*" onChange={handleLogoUpload} style={{ display: 'none' }} /><span style={{ ...styles.btnSmallBlue, padding: '8px 16px', fontSize: 13 }}>Upload Logo</span></label></div></div>
            <div style={styles.card}>
              <h3 style={styles.sectionTitle}>Company Information</h3>
              {!editingProfile ? (
                <>
                  <div style={styles.infoRow}><span><strong>Company Name:</strong> {currentEmployer.companyName}</span></div>
                  <div style={styles.infoRow}><span><strong>Email:</strong> {currentEmployer.email}</span></div>
                  <div style={styles.infoRow}><span><strong>Status:</strong> <span style={{ fontWeight: 600, color: currentEmployer.status === 'approved' ? '#10b981' : '#f59e0b' }}>{currentEmployer.status.toUpperCase()}</span></span></div>
                  <div style={styles.infoRow}><span><strong>Biography:</strong> {currentEmployer.biography || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>{currentEmployer.biography && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('biography')}>Remove</button>}</div>
                  <div style={styles.infoRow}><span><strong>Address:</strong> {currentEmployer.address || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>{currentEmployer.address && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('address')}>Remove</button>}</div>
                  <div style={styles.infoRow}><span><strong>Contact:</strong> {currentEmployer.contact || <em style={{ color: '#94a3b8' }}>Not set</em>}</span>{currentEmployer.contact && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('contact')}>Remove</button>}</div>
                  <div style={styles.infoRow}><span><strong>Google Maps Location:</strong> {currentEmployer.locationLink ? <a href={currentEmployer.locationLink} target="_blank" rel="noopener noreferrer">View on Maps</a> : <em style={{ color: '#94a3b8' }}>Not set</em>}</span>{currentEmployer.locationLink && <button style={styles.btnSmallDanger} onClick={() => removeProfileField('locationLink')}>Remove</button>}</div>
                  {(currentEmployer.customInfo || []).map((info, idx) => (<div key={idx} style={styles.infoRow}><span><strong>{info.label}:</strong> {info.value}</span><button style={styles.btnSmallDanger} onClick={() => removeCustomInfo(idx)}>Remove</button></div>))}
                  <div style={{ marginTop: 16 }}><button style={{ ...styles.btnSmallGreen, marginRight: 8 }} onClick={addCustomInfo}>+ Add Info</button></div>
                  <div style={styles.infoRow}><span><strong>Uploaded Document:</strong> {currentEmployer.taxFile || <em style={{ color: '#94a3b8' }}>None</em>}</span></div>
                  <button style={styles.btnGreen} onClick={startEditProfile}>Edit Profile</button>
                </>
              ) : (
                <div>
                  <label style={styles.label}>Biography</label><textarea rows="3" style={styles.input} value={profileEdit.biography} onChange={e => setProfileEdit({ ...profileEdit, biography: e.target.value })} />
                  <label style={styles.label}>Address</label><input style={styles.input} value={profileEdit.address} onChange={e => setProfileEdit({ ...profileEdit, address: e.target.value })} />
                  <label style={styles.label}>Contact</label><input style={styles.input} value={profileEdit.contact} onChange={e => setProfileEdit({ ...profileEdit, contact: e.target.value })} />
                  <label style={styles.label}>Google Maps Link</label><input style={styles.input} value={profileEdit.locationLink} onChange={e => setProfileEdit({ ...profileEdit, locationLink: e.target.value })} />
                  {profileEdit.locationLink && <div style={{ marginBottom: 12 }}><a href={profileEdit.locationLink} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: '#10b981' }}>📍 Preview on Maps</a></div>}
                  <h4 style={{ margin: '16px 0 8px' }}>Custom Information</h4>
                  {profileEdit.customInfo.map((info, idx) => (<div key={idx} style={{ marginBottom: 12, padding: 8, border: '1px solid #e2e8f0', borderRadius: 8 }}><input style={{ ...styles.input, marginBottom: 8 }} placeholder="Label" value={info.label} onChange={(e) => { const newInfo = [...profileEdit.customInfo]; newInfo[idx].label = e.target.value; setProfileEdit({ ...profileEdit, customInfo: newInfo }); }} /><textarea rows="2" style={{ ...styles.input, marginBottom: 8 }} placeholder="Value" value={info.value} onChange={(e) => { const newInfo = [...profileEdit.customInfo]; newInfo[idx].value = e.target.value; setProfileEdit({ ...profileEdit, customInfo: newInfo }); }} /><button style={styles.btnSmallDanger} onClick={() => { const newInfo = [...profileEdit.customInfo]; newInfo.splice(idx, 1); setProfileEdit({ ...profileEdit, customInfo: newInfo }); }}>Remove</button></div>))}
                  <button style={{ ...styles.btnSmallGreen, marginBottom: 16 }} onClick={() => { setProfileEdit({ ...profileEdit, customInfo: [...profileEdit.customInfo, { label: '', value: '' }] }); }}>+ Add Custom Info</button>
                  <div style={{ display: 'flex', gap: 8 }}><button style={styles.btnGreen} onClick={saveProfile}>Save Changes</button><button style={styles.btnSecondary} onClick={() => setEditingProfile(false)}>Cancel</button></div>
                </div>
              )}
            </div>
            <div style={styles.card}><h3 style={styles.sectionTitle}>Upload Document</h3><input type="file" accept=".pdf,.doc,.docx" onChange={handleDocumentUpload} />{currentEmployer.taxFile && <p>Uploaded: {currentEmployer.taxFile} <button style={styles.btnSmallBlue} onClick={() => alert(`Download ${currentEmployer.taxFile} (simulated)`)}>Download</button></p>}</div>
          </div>
        )}

        {/* Internships */}
        {activeTab === 'internships' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}><h1 style={styles.pageTitle}>My Internships</h1><button style={styles.btnGreen} onClick={openCreateIntern}>+ Post Internship</button></div>
            {showInternForm && (<div style={{ ...styles.card, border: '2px solid #10b981' }}><h3 style={styles.sectionTitle}>{editingIntern ? 'Edit Internship' : 'Post New Internship'}</h3><label style={styles.label}>Title *</label><input style={styles.input} placeholder="e.g., React Developer Intern" value={internForm.title} onChange={e => setInternForm({ ...internForm, title: e.target.value })} /><label style={styles.label}>Details</label><textarea rows="3" style={styles.input} value={internForm.details} onChange={e => setInternForm({ ...internForm, details: e.target.value })} /><label style={styles.label}>Skills (comma)</label><input style={styles.input} value={internForm.skills} onChange={e => setInternForm({ ...internForm, skills: e.target.value })} /><label style={styles.label}>Languages (comma)</label><input style={styles.input} value={internForm.languages} onChange={e => setInternForm({ ...internForm, languages: e.target.value })} /><label style={styles.label}>Duration *</label><input style={styles.input} value={internForm.duration} onChange={e => setInternForm({ ...internForm, duration: e.target.value })} /><label style={styles.label}>Deadline *</label><input type="date" style={styles.input} value={internForm.deadline} onChange={e => setInternForm({ ...internForm, deadline: e.target.value })} /><label style={styles.label}>Status</label><select style={styles.input} value={internForm.status} onChange={e => setInternForm({ ...internForm, status: e.target.value })}><option value="hiring">Hiring</option><option value="filled">Filled</option></select><div style={{ display: 'flex', gap: 8 }}><button style={styles.btnGreen} onClick={saveIntern}>{editingIntern ? 'Save' : 'Post'}</button><button style={styles.btnSecondary} onClick={() => { setShowInternForm(false); setEditingIntern(null); }}>Cancel</button></div></div>)}
            <div style={styles.card}><h3 style={styles.sectionTitle}>📋 Active Internships ({activeInternships.length})</h3>{activeInternships.map(i => (<div key={i.id} style={{ ...styles.card, borderLeft: i.status === 'hiring' ? '5px solid #10b981' : '5px solid #94a3b8', marginBottom: 16 }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}><div><h3 style={{ margin: '0 0 4px' }}>{i.title}</h3><p style={{ margin: '0 0 4px', color: '#64748b', fontSize: 13 }}>Duration: {i.duration} | Posted: {i.datePosted} | Deadline: {i.deadline}</p><p>{i.details}</p>{i.skills.length > 0 && <p style={{ fontSize: 12, color: '#64748b' }}>Skills: {i.skills.join(', ')}</p>}</div><div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}><span style={{ ...styles.badgePill, backgroundColor: i.status === 'hiring' ? '#dcfce7' : '#f1f5f9', color: i.status === 'hiring' ? '#166534' : '#64748b' }}>{i.status === 'hiring' ? '🟢 Hiring' : '🔴 Filled'}</span><span style={{ fontSize: 13, fontWeight: 600, color: '#10b981' }}>{i.applications.length} applicant{i.applications.length !== 1 ? 's' : ''}</span><div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}><button style={styles.btnSmallBlue} onClick={() => setSelectedInternshipId(i.id)}>View Applicants</button><button style={styles.btnSmallGreen} onClick={() => openEditIntern(i)}>Edit</button><button style={styles.btnSmallDanger} onClick={() => deleteIntern(i.id)}>Delete</button></div><select style={{ fontSize: 12, padding: '3px 6px', borderRadius: 6, border: '1px solid #cbd5e1' }} value={i.status} onChange={e => setInternStatus(i.id, e.target.value)}><option value="hiring">🟢 Hiring</option><option value="filled">🔴 Filled</option></select><button style={{ ...styles.btnSmallBlue, backgroundColor: '#64748b' }} onClick={() => toggleArchive(i.id)}>📦 Archive</button></div></div></div>))}</div>
            {archivedInternships.length > 0 && (<div style={styles.card}><h3 style={styles.sectionTitle}>📦 Archived Internships ({archivedInternships.length})</h3>{archivedInternships.map(i => (<div key={i.id} style={styles.listRow}><div><strong>{i.title}</strong><div style={{ fontSize: 13, color: '#64748b' }}>Deadline: {i.deadline} | {i.applications.length} applicants</div></div><button style={{ ...styles.btnSmallBlue, backgroundColor: '#64748b' }} onClick={() => toggleArchive(i.id)}>Unarchive</button></div>))}</div>)}
            {selectedInternshipId && selectedInternshipObj && (
              <div style={{ ...styles.card, marginTop: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h3 style={styles.sectionTitle}>Applicants for {selectedInternshipObj.title}</h3>
                  <button style={styles.btnSecondary} onClick={() => setSelectedInternshipId('')}>Close List</button>
                </div>
                {selectedInternshipApplicants.length === 0 ? <p>No applications yet.</p> : (
                  <div>
                    <p><strong>Sorted by top contributors (most public projects first):</strong></p>
                    {sortedApplicants.map(app => {
                      const student = initialStudents.find(s => s.email === app.studentEmail);
                      const projectCount = initialProjects.filter(p => p.creator === app.studentEmail && p.visibility === 'Public' && p.isActive).length;
                      return (
                        <div key={app.id} style={{ background: '#f8fafc', padding: 12, borderRadius: 8, marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <strong>{student ? `${student.firstName} ${student.lastName}` : app.studentEmail}</strong>
                            <div style={{ fontSize: 12, color: '#64748b' }}>{student?.major} | {projectCount} public project{projectCount !== 1 ? 's' : ''} | Applied: {app.date}</div>
                            <span style={{ ...styles.badgePill, backgroundColor: app.status === 'accepted' ? '#dcfce7' : app.status === 'rejected' ? '#fee2e2' : app.status === 'nominated' ? '#ede9fe' : '#fef9c3', color: app.status === 'accepted' ? '#166534' : app.status === 'rejected' ? '#991b1b' : app.status === 'nominated' ? '#6d28d9' : '#854d0e' }}>{app.status}</span>
                          </div>
                          <div><button style={styles.btnSmallBlue} onClick={() => setSelectedApplicant({ app, student, internId: selectedInternshipId })}>Details</button></div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Explore Projects */}
        {activeTab === 'explore_projects' && (
          <div>
            <h1 style={styles.pageTitle}>Explore Projects</h1>
            <div style={{ ...styles.card, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input style={{ ...styles.input, flex: 2, marginBottom: 0 }} placeholder="Search title..." value={projectSearch} onChange={e => setProjectSearch(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectCourseFilter} onChange={e => setProjectCourseFilter(e.target.value)}><option value="">All Courses</option>{allCourses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}</select>
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectInstructorFilter} onChange={e => setProjectInstructorFilter(e.target.value)}><option value="">All Instructors</option>{allInstructors.map(ins => <option key={ins.id} value={ins.name}>{ins.name}</option>)}</select>
              <input type="date" style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectDateFilter} onChange={e => setProjectDateFilter(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={projectSortBy} onChange={e => setProjectSortBy(e.target.value)}><option value="date">Sort by Date</option><option value="rating">Sort by Rating</option></select>
            </div>
            <div style={{ ...styles.card, backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}><h4 style={{ margin: '0 0 10px', color: '#166534' }}>📌 Project Titles ({sortedProjects.length} results)</h4>{sortedProjects.length === 0 ? <p>No matches.</p> : <ul style={{ marginLeft: 20 }}>{sortedProjects.map(p => <li key={p.id}><strong>{p.title}</strong> — {getCourse(p.courseId)?.name} (Instructor: {p.instructorName})</li>)}</ul>}</div>
            <h3>Project Details</h3>
            {sortedProjects.map(p => (<div key={p.id} style={{ ...styles.card, borderLeft: '5px solid #10b981' }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><div><h3>{p.title}</h3><p style={{ fontSize: 13, color: '#64748b' }}>{getCourse(p.courseId)?.name} | Instructor: {p.instructorName} | {p.creationDate} | by {p.creator}</p><p>{p.description}</p></div><div style={{ textAlign: 'right' }}><StarRating rating={p.rating} /><span style={{ fontSize: 12, marginLeft: 6 }}>({p.rating}/5)</span><div><button style={styles.btnSmallBlue} onClick={() => setSelectedProject(p)}>Details</button><button style={{ ...styles.btnSmallBlue, backgroundColor: (currentEmployer.favoriteProjects || []).includes(p.id) ? '#f59e0b' : '#94a3b8' }} onClick={() => toggleFavoriteProject(p.id)}>{(currentEmployer.favoriteProjects || []).includes(p.id) ? '★' : '☆'}</button></div></div></div></div>))}
          </div>
        )}

        {/* Recommended Projects */}
        {activeTab === 'recommended' && (
          <div><h1 style={styles.pageTitle}>Recommended Projects</h1><div style={styles.card}><p>⭐ Rating ≥ 4.5</p>{recommendedProjects.map(p => (<div key={p.id} style={{ borderBottom: '1px solid #e2e8f0', padding: '12px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><div><strong>{p.title}</strong><div style={{ fontSize: 12, color: '#64748b' }}>{getCourse(p.courseId)?.name} | {p.creationDate}</div></div><div><StarRating rating={p.rating} /><button style={styles.btnSmallBlue} onClick={() => setSelectedProject(p)}>Details</button><button style={{ ...styles.btnSmallBlue, backgroundColor: (currentEmployer.favoriteProjects || []).includes(p.id) ? '#f59e0b' : '#94a3b8' }} onClick={() => toggleFavoriteProject(p.id)}>{(currentEmployer.favoriteProjects || []).includes(p.id) ? '★' : '☆'}</button></div></div>))}</div></div>
        )}

        {/* Portfolios */}
        {activeTab === 'portfolios' && (
          <div>
            <h1 style={styles.pageTitle}>Student Portfolios</h1>
            <div style={{ ...styles.card, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input style={{ ...styles.input, flex: 2, marginBottom: 0 }} placeholder="Search name/email" value={portfolioSearch} onChange={e => setPortfolioSearch(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={portfolioMajorFilter} onChange={e => setPortfolioMajorFilter(e.target.value)}><option value="">All Majors</option>{[...new Set(initialStudents.map(s => s.major).filter(Boolean))].map(m => <option key={m}>{m}</option>)}</select>
              <input style={{ ...styles.input, flex: 1, marginBottom: 0 }} placeholder="Filter by skill" value={portfolioSkillFilter} onChange={e => setPortfolioSkillFilter(e.target.value)} />
              <select style={{ ...styles.input, flex: 1, marginBottom: 0 }} value={portfolioSortBy} onChange={e => setPortfolioSortBy(e.target.value)}><option value="count">Sort by Project Count</option><option value="name">Sort by Name</option></select>
            </div>
            <div style={{ ...styles.card, backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}><h4>📌 Portfolios ({sortedPortfolios.length} results)</h4>{sortedPortfolios.length === 0 ? <p>No matches.</p> : <ul>{sortedPortfolios.map(s => <li key={s.id}><strong>{s.firstName} {s.lastName}</strong> ({s.major}) — {s.projectCount} projects</li>)}</ul>}</div>
            {sortedPortfolios.map(s => (<div key={s.id} style={{ ...styles.card, borderLeft: '5px solid #10b981' }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><div><h3>{s.firstName} {s.lastName}</h3><p style={{ fontSize: 13, color: '#64748b' }}>Major: {s.major || 'Not set'} | {s.email}</p><p>Skills: {(s.skills || []).join(', ') || 'None'}</p></div><div style={{ textAlign: 'right' }}><div style={{ fontSize: 24, fontWeight: 800, color: '#10b981' }}>{s.projectCount}<span style={{ fontSize: 12, fontWeight: 'normal', color: '#64748b' }}> projects</span></div><div><button style={styles.btnSmallBlue} onClick={() => setSelectedPortfolio(s)}>View Portfolio</button><button style={{ ...styles.btnSmallBlue, backgroundColor: (currentEmployer.favoritePortfolios || []).includes(s.id) ? '#f59e0b' : '#94a3b8' }} onClick={() => toggleFavoritePortfolio(s.id)}>{(currentEmployer.favoritePortfolios || []).includes(s.id) ? '★' : '☆'}</button></div></div></div></div>))}
          </div>
        )}

        {/* Instructors */}
        {activeTab === 'instructors' && (
          <div><h1 style={styles.pageTitle}>Instructors</h1><div style={styles.card}><input style={styles.input} placeholder="Search name or course" value={instructorSearch} onChange={e => setInstructorSearch(e.target.value)} />{initialInstructors.filter(ins => `${ins.firstName} ${ins.lastName}`.toLowerCase().includes(instructorSearch.toLowerCase()) || ins.email.toLowerCase().includes(instructorSearch.toLowerCase()) || ins.linkedCourses.some(cid => getCourse(cid)?.name.toLowerCase().includes(instructorSearch.toLowerCase()))).map(ins => (<div key={ins.id} style={styles.listRow}><div><strong>{ins.firstName} {ins.lastName}</strong><div style={{ fontSize: 13, color: '#64748b' }}>{ins.email}</div><div style={{ fontSize: 12 }}>Courses: {ins.linkedCourses.map(cid => getCourse(cid)?.name).filter(Boolean).join(', ')}</div></div><button style={styles.btnSmallBlue} onClick={() => setSelectedInstructor(ins)}>View Profile</button></div>))}</div></div>
        )}

        {/* Favorites */}
        {activeTab === 'favorites' && (
          <div><h1 style={styles.pageTitle}>My Favorites</h1><div style={styles.card}><h3>★ Favorite Projects ({favoriteProjectsList.length})</h3>{favoriteProjectsList.length === 0 ? <p>No favorite projects.</p> : favoriteProjectsList.map(p => (<div key={p.id} style={styles.listRow}><div><strong>{p.title}</strong><div style={{ fontSize: 13, color: '#64748b' }}>{getCourse(p.courseId)?.name} | by {p.creator}</div></div><div><button style={styles.btnSmallBlue} onClick={() => setSelectedProject(p)}>View</button><button style={styles.btnSmallDanger} onClick={() => toggleFavoriteProject(p.id)}>Remove</button></div></div>))}</div><div style={styles.card}><h3>★ Favorite Portfolios ({favoritePortfoliosList.length})</h3>{favoritePortfoliosList.length === 0 ? <p>No favorite portfolios.</p> : favoritePortfoliosList.map(s => (<div key={s.id} style={styles.listRow}><div><strong>{s.firstName} {s.lastName}</strong><div style={{ fontSize: 13, color: '#64748b' }}>Major: {s.major} | {s.projectCount} projects</div></div><div><button style={styles.btnSmallBlue} onClick={() => setSelectedPortfolio(s)}>View</button><button style={styles.btnSmallDanger} onClick={() => toggleFavoritePortfolio(s.id)}>Remove</button></div></div>))}</div></div>
        )}

        {/* Messages (with search bar) */}
        {activeTab === 'messages' && (
          <div style={styles.messagesContainer}>
            <div style={styles.conversationsList}>
              <h3 style={{ marginBottom: 12 }}>Conversations</h3>
              <input
                style={{ width: '100%', padding: '7px 10px', marginBottom: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                placeholder="🔍 Search by name..."
                value={chatSearch}
                onChange={e => setChatSearch(e.target.value)}
              />
              {conversations
                .filter(conv => conv.name.toLowerCase().includes(chatSearch.toLowerCase()))
                .map(conv => (
                  <div
                    key={conv.email}
                    style={{ ...styles.conversationItem, backgroundColor: selectedChatUser?.email === conv.email ? '#dcfce7' : 'transparent' }}
                    onClick={() => setSelectedChatUser(conv)}
                  >
                    <div style={styles.convAvatar}>{conv.name[0]?.toUpperCase()}</div>
                    <span>{conv.name}</span>
                  </div>
                ))}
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
                        <span>{p.firstName} {p.lastName}</span>
                      </div>
                    ))}
                  </>
                ) : null;
              })()}
            </div>
            <div style={styles.chatArea}>
              {selectedChatUser ? (
                <>
                  <div style={styles.chatHeader}><h3>💬 {selectedChatUser.name}</h3></div>
                  <div style={styles.chatHistory}>
                    {getChatHistory(selectedChatUser.email).map(msg => (
                      <div key={msg.id} style={{ ...styles.messageBubble, alignSelf: msg.from === currentEmployer.email ? 'flex-end' : 'flex-start', backgroundColor: msg.from === currentEmployer.email ? '#10b981' : '#334155' }}>
                        <div style={{ fontWeight: 600, fontSize: 12 }}>{msg.from === currentEmployer.email ? 'You' : selectedChatUser.name}</div>
                        <div>{msg.content}</div>
                        <div style={{ fontSize: 10, marginTop: 4, color: '#d1fae5' }}>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                      </div>
                    ))}
                  </div>
                  <div style={styles.messageInputArea}>
                    <input style={{ flex: 1, ...styles.input, marginBottom: 0 }} placeholder="Type a message..." value={newMessageText} onChange={e => setNewMessageText(e.target.value)} onKeyPress={e => e.key === 'Enter' && sendMessage(selectedChatUser.email)} />
                    <button style={styles.btnGreen} onClick={() => sendMessage(selectedChatUser.email)}>Send</button>
                  </div>
                </>
              ) : (
                <div style={{ textAlign: 'center', marginTop: 80, color: '#94a3b8' }}>
                  <div style={{ fontSize: 48 }}>💬</div>
                  <p>Select a conversation</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Notifications */}
        {activeTab === 'notifications' && (
          <div><h1 style={styles.pageTitle}>Notifications</h1>{notifications.map(n => (<div key={n.id} style={{ ...styles.card, borderLeft: n.read ? '4px solid #cbd5e1' : '4px solid #10b981', backgroundColor: n.read ? 'white' : '#f0fdf4' }}><p style={{ fontWeight: n.read ? 'normal' : 600 }}>{n.text}</p><p style={{ fontSize: 12, color: '#64748b' }}>{n.date}</p><button style={styles.btnSmallBlue} onClick={() => toggleRead(n.id)}>{n.read ? 'Mark Unread' : 'Mark Read'}</button></div>))}</div>
        )}

        {/* Settings */}
        {activeTab === 'settings' && (
          <div><h1 style={styles.pageTitle}>Settings</h1><div style={styles.card}><h3>Account</h3><p><strong>Company:</strong> {currentEmployer.companyName}</p><p><strong>Email:</strong> {currentEmployer.email}</p><p><strong>Status:</strong> <span style={{ color: '#10b981' }}>{currentEmployer.status.toUpperCase()}</span></p></div><div style={styles.card}><h3>Notifications</h3><label style={{ display: 'flex', alignItems: 'center', gap: 10 }}><input type="checkbox" checked={notificationsEnabled} onChange={() => setNotificationsEnabled(!notificationsEnabled)} /> Enable notifications</label><p style={{ fontSize: 13, color: '#94a3b8', marginTop: 8 }}>Turn off to stop receiving all notifications.</p></div></div>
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
  sidebar: { width: 260, backgroundColor: '#064e3b', display: 'flex', flexDirection: 'column', flexShrink: 0, overflowY: 'auto' },
  sidebarHeader: { padding: '24px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' },
  sidebarAvatar: { width: 52, height: 52, borderRadius: 10, backgroundColor: '#10b981', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700, margin: '0 auto 8px' },
  sidebarTitle: { margin: '0 0 2px', color: 'white', fontSize: 15, fontWeight: 700 },
  sidebarName: { margin: '0 0 2px', color: '#6ee7b7', fontSize: 13 },
  sidebarEmail: { margin: 0, color: '#34d399', fontSize: 11 },
  sidebarBtn: { backgroundColor: 'transparent', color: '#a7f3d0', border: 'none', padding: '10px 20px', textAlign: 'left', fontSize: 13, cursor: 'pointer', fontWeight: 500 },
  sidebarActive: { backgroundColor: '#10b981', color: 'white', border: 'none', padding: '10px 20px', textAlign: 'left', fontSize: 13, cursor: 'pointer', fontWeight: 600 },
  content: { flex: 1, padding: 32, backgroundColor: '#f8fafc', overflowY: 'auto' },
  pageTitle: { fontSize: 26, fontWeight: 700, color: '#1e293b', marginBottom: 24, borderLeft: '5px solid #10b981', paddingLeft: 16 },
  sectionTitle: { fontSize: 15, fontWeight: 700, color: '#1e293b', marginBottom: 16 },
  card: { backgroundColor: 'white', padding: 24, borderRadius: 16, marginBottom: 24, border: '1px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  input: { width: '100%', padding: 11, marginBottom: 12, borderRadius: 8, border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#1e293b', fontSize: 14, boxSizing: 'border-box' },
  label: { display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 4, color: '#475569' },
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