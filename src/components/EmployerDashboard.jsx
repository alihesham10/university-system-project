// src/components/EmployerDashboard.js
import React, { useState } from 'react';

// ========== DUMMY DATA ==========
const initialCompanies = [
  { id: 1, companyName: 'Google', email: 'google@gmail.com', password: '123456', biography: 'Tech Company', address: 'Cairo', contact: '+20 111111111', locationLink: 'https://maps.google.com/?q=Cairo', taxFile: 'tax_google.pdf', logo: '🏢', status: 'approved', customFields: [] },
  { id: 2, companyName: 'StartupX', email: 'startupx@example.com', password: '123', biography: 'AI startup', address: 'Giza', contact: '+20 22222222', locationLink: '', taxFile: 'tax_startupx.pdf', logo: '🚀', status: 'pending', customFields: [] }
];

const initialInternships = [
  { id: 1, employerId: 1, title: 'Frontend Intern', details: 'Build React components', skills: 'React,JS', duration: '3 months', deadline: '2026-06-01', programmingLanguages: 'JavaScript', status: 'hiring', archived: false, createdAt: '2026-03-01' },
  { id: 2, employerId: 1, title: 'Backend Intern', details: 'Node.js API', skills: 'Node,Express', duration: '2 months', deadline: '2026-05-15', programmingLanguages: 'Node.js', status: 'filled', archived: false, createdAt: '2026-03-10' }
];

const initialApplications = [
  { id: 1, internshipId: 1, studentId: 101, studentName: 'Ahmed Ali', coverLetter: 'I love React', status: 'pending', topContributorScore: 85 },
  { id: 2, internshipId: 1, studentId: 102, studentName: 'Sara Hany', coverLetter: 'Experienced', status: 'nominated', topContributorScore: 92 }
];

const initialMessages = [
  { id: 1, from: 'ahmed@guc.edu.eg', to: 1, content: 'Interested in internship', timestamp: '2026-04-01T10:00:00', read: false },
  { id: 2, from: 'google@gmail.com', to: 'ahmed@guc.edu.eg', content: 'Thanks for applying', timestamp: '2026-04-01T11:00:00', read: true }
];

const initialNotifications = [
  { id: 1, text: 'New application received', read: false, date: '2026-04-12' }
];

// Projects
const dummyProjects = [
  { id: 1, title: 'E-commerce Platform', course: 'Software Engineering', instructor: 'Dr Ahmed Hassan', rating: 4.5, createdAt: '2025-12-01', description: 'Full stack e-commerce', creator: 'student1@guc.edu.eg', languages: ['React','Node'] },
  { id: 2, title: 'AI Chatbot', course: 'Bachelor Project', instructor: 'Prof. Mona Lotfy', rating: 4.8, createdAt: '2026-01-15', description: 'NLP chatbot', creator: 'student2@guc.edu.eg', languages: ['Python','TensorFlow'] },
  { id: 3, title: 'Mobile App', course: 'Mobile Development', instructor: 'Dr Karim', rating: 4.2, createdAt: '2026-02-10', description: 'React Native app', creator: 'student3@guc.edu.eg', languages: ['React Native'] },
  { id: 4, title: 'Blockchain Wallet', course: 'Bachelor Project', instructor: 'Dr Ahmed Hassan', rating: 4.9, createdAt: '2026-03-01', description: 'Crypto wallet', creator: 'student4@guc.edu.eg', languages: ['Solidity','React'] },
  { id: 5, title: 'Fitness Tracker', course: 'Mobile Development', instructor: 'Dr Karim', rating: 4.0, createdAt: '2026-03-20', description: 'Health app', creator: 'student5@guc.edu.eg', languages: ['Flutter'] }
];

// Portfolios
const dummyPortfolios = [
  { id: 1, studentName: 'Youssef Emad', email: 'youssef@guc.edu.eg', major: 'CS', skills: ['React','Python'], projectCount: 3, bio: 'Developer' },
  { id: 2, studentName: 'Farida Ahmed', email: 'farida@guc.edu.eg', major: 'DS', skills: ['ML','SQL'], projectCount: 5, bio: 'Data scientist' },
  { id: 3, studentName: 'Omar Tarek', email: 'omar@guc.edu.eg', major: 'CS', skills: ['Java','Spring'], projectCount: 2, bio: 'Backend' },
  { id: 4, studentName: 'Laila Said', email: 'laila@guc.edu.eg', major: 'DS', skills: ['Python','Pandas'], projectCount: 4, bio: 'AI researcher' },
  { id: 5, studentName: 'Ahmed Ali', email: 'ahmed@guc.edu.eg', major: 'CS', skills: ['C++','Qt'], projectCount: 1, bio: 'Game dev' }
];

const dummyInstructors = [
  { id: 1, name: 'Dr Ahmed Hassan', course: 'Software Engineering', email: 'ahmed.hassan@guc.edu.eg', bio: 'PhD in CS', research: 'AI', linkedCourses: ['SE','Adv Prog'] },
  { id: 2, name: 'Prof. Mona Lotfy', course: 'Web Development', email: 'mona.lotfy@guc.edu.eg', bio: 'Expert in React', research: 'HCI', linkedCourses: ['Web Dev','UI/UX'] }
];

const StarRating = ({ rating }) => {
  let stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(<span key={i} style={{ color: '#f59e0b', fontSize: 18 }}>{i <= rating ? '★' : '☆'}</span>);
  }
  return <>{stars}</>;
};

export default function EmployerDashboard() {
  // Auth
  const [view, setView] = useState('login');
  const [currentCompany, setCurrentCompany] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [regForm, setRegForm] = useState({ companyName: '', email: '', password: '' });
  const [resetEmail, setResetEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Data
  const [companies, setCompanies] = useState(initialCompanies);
  const [internships, setInternships] = useState(initialInternships);
  const [applications, setApplications] = useState(initialApplications);
  const [messages, setMessages] = useState(initialMessages);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [favorites, setFavorites] = useState({ projects: [2], portfolios: [] });
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [toast, setToast] = useState(null);

  // UI
  const [activeTab, setActiveTab] = useState('profile');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [searchInstructorTerm, setSearchInstructorTerm] = useState('');

  // Project search/filter/sort
  const [searchProjectTerm, setSearchProjectTerm] = useState('');
  const [projectDateFilter, setProjectDateFilter] = useState('');
  const [projectSortBy, setProjectSortBy] = useState('date');

  // Portfolio search/filter/sort
  const [searchPortfolioTerm, setSearchPortfolioTerm] = useState('');
  const [portfolioMajorFilter, setPortfolioMajorFilter] = useState('');
  const [portfolioSkillFilter, setPortfolioSkillFilter] = useState('');
  const [portfolioSortBy, setPortfolioSortBy] = useState('count');

  // Internship management
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [sortApplicantsBy, setSortApplicantsBy] = useState('topContributor');
  const [showInternshipForm, setShowInternshipForm] = useState(false);
  const [editingInternship, setEditingInternship] = useState(null);
  const [internshipFormData, setInternshipFormData] = useState({ title: '', details: '', skills: '', duration: '', deadline: '', programmingLanguages: '', status: 'hiring' });

  // Company edit
  const [editingCompany, setEditingCompany] = useState(false);
  const [companyEditData, setCompanyEditData] = useState({ biography: '', address: '', contact: '', locationLink: '', customFields: [] });

  // Messaging
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [newMessageText, setNewMessageText] = useState('');

  // Employer management
  const [selectedPendingEmployer, setSelectedPendingEmployer] = useState(null);

  const showToast = (text, type = 'info') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3000);
  };
  const addNotif = (text) => {
    if (!notificationsEnabled) return;
    setNotifications([{ id: Date.now(), text, read: false, date: new Date().toISOString().split('T')[0] }, ...notifications]);
    showToast(text, 'notification');
  };

  // ========== AUTH ==========
  const handleLogin = () => {
    const company = companies.find(c => c.email === loginEmail && c.password === loginPass && c.status === 'approved');
    if (company) {
      setCurrentCompany(company);
      setView('dashboard');
      addNotif(`Welcome ${company.companyName}`);
    } else showToast('Invalid credentials or company not approved', 'error');
  };
  const handleRegister = () => {
    if (!regForm.email || !regForm.password || !regForm.companyName) return showToast('All fields required', 'error');
    if (companies.find(c => c.email === regForm.email)) return showToast('Email exists', 'error');
    const newCompany = {
      id: Date.now(),
      companyName: regForm.companyName,
      email: regForm.email,
      password: regForm.password,
      biography: '', address: '', contact: '', locationLink: '', taxFile: '', logo: '🏢', status: 'pending',
      customFields: []
    };
    setCompanies([...companies, newCompany]);
    showToast('Registration submitted! Wait for admin approval.', 'success');
    setView('login');
  };
  const requestOtp = () => {
    const company = companies.find(c => c.email === resetEmail);
    if (!company) return showToast('Email not found', 'error');
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setOtpCode(code);
    setOtpSent(true);
    showToast(`OTP sent to ${resetEmail} (demo: ${code})`, 'info');
  };
  const resetPassword = () => {
    if (otpInput !== otpCode) return showToast('Invalid OTP', 'error');
    setCompanies(companies.map(c => c.email === resetEmail ? { ...c, password: newPassword } : c));
    showToast('Password updated. Login now.', 'success');
    setView('login');
  };

  // ========== COMPANY PROFILE (fixed save) ==========
  const updateCompany = (field, value) => {
    if (!currentCompany) return;
    const updated = { ...currentCompany, [field]: value };
    setCurrentCompany(updated);
    setCompanies(prev => prev.map(c => c.id === currentCompany.id ? updated : c));
    addNotif(`${field} updated`);
  };
  const updateCustomFields = (newFields) => updateCompany('customFields', newFields);
  const addCustomField = () => {
    const label = prompt('Enter field name (e.g., History, Mission):');
    if (!label) return;
    const value = prompt(`Enter value for "${label}":`);
    if (!value) return;
    const newFields = [...(currentCompany.customFields || []), { label, value }];
    updateCustomFields(newFields);
    addNotif(`Added field: ${label}`);
  };
  const removeCustomField = (index) => {
    const newFields = [...(currentCompany.customFields || [])];
    newFields.splice(index, 1);
    updateCustomFields(newFields);
    addNotif('Field removed');
  };
  const startEditCompany = () => {
    setCompanyEditData({
      biography: currentCompany.biography || '',
      address: currentCompany.address || '',
      contact: currentCompany.contact || '',
      locationLink: currentCompany.locationLink || '',
      customFields: [...(currentCompany.customFields || [])]
    });
    setEditingCompany(true);
  };
  // FIXED: save all fields at once
  const saveCompanyEdits = () => {
    if (!currentCompany) return;
    const updated = {
      ...currentCompany,
      biography: companyEditData.biography,
      address: companyEditData.address,
      contact: companyEditData.contact,
      locationLink: companyEditData.locationLink,
      customFields: companyEditData.customFields
    };
    setCurrentCompany(updated);
    setCompanies(prev => prev.map(c => c.id === currentCompany.id ? updated : c));
    setEditingCompany(false);
    addNotif('Company information saved');
  };
  const removeCompanyField = (field) => {
    updateCompany(field, '');
    addNotif(`${field} removed`);
  };
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => updateCompany('logo', event.target.result);
      reader.readAsDataURL(file);
    }
  };
  const handleDocumentUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      updateCompany('taxFile', file.name);
      addNotif('Document uploaded');
    }
  };
  const downloadDocument = (fileName) => alert(`Downloading ${fileName} (simulated)`);

  // ========== INTERNSHIP CRUD ==========
  const handleAddInternship = () => {
    if (!internshipFormData.title || !internshipFormData.deadline) return showToast('Title & deadline required', 'error');
    const newId = Math.max(...internships.map(i => i.id), 0) + 1;
    const newInternship = {
      ...internshipFormData,
      id: newId,
      employerId: currentCompany.id,
      archived: false,
      createdAt: new Date().toISOString().slice(0,10)
    };
    setInternships([...internships, newInternship]);
    setShowInternshipForm(false);
    setInternshipFormData({ title: '', details: '', skills: '', duration: '', deadline: '', programmingLanguages: '', status: 'hiring' });
    addNotif(`Internship "${newInternship.title}" created`);
  };
  const handleUpdateInternship = () => {
    setInternships(internships.map(i => i.id === editingInternship.id ? { ...editingInternship, ...internshipFormData } : i));
    setEditingInternship(null);
    setShowInternshipForm(false);
    addNotif('Internship updated');
  };
  const handleDeleteInternship = (id) => {
    if (window.confirm('Delete internship?')) {
      setInternships(internships.filter(i => i.id !== id));
      addNotif('Internship deleted');
    }
  };
  const handleArchiveInternship = (id) => {
    const internship = internships.find(i => i.id === id);
    if (internship.deadline < new Date().toISOString().slice(0,10)) {
      setInternships(internships.map(i => i.id === id ? { ...i, archived: !i.archived } : i));
      addNotif(internship.archived ? 'Unarchived' : 'Archived');
    } else showToast('Cannot archive: deadline not passed', 'error');
  };
  const handleToggleHiring = (id) => {
    setInternships(internships.map(i => i.id === id ? { ...i, status: i.status === 'hiring' ? 'filled' : 'hiring' } : i));
    addNotif('Hiring status toggled');
  };

  // ========== APPLICANTS ==========
  const getApplicantsForInternship = (internshipId) => applications.filter(app => app.internshipId === internshipId);
  const updateApplicantStatus = (applicantId, newStatus) => {
    setApplications(applications.map(app => app.id === applicantId ? { ...app, status: newStatus } : app));
    addNotif(`Applicant ${newStatus}`);
  };
  const sortApplicants = (list) => {
    if (sortApplicantsBy === 'topContributor') return [...list].sort((a,b) => b.topContributorScore - a.topContributorScore);
    return [...list].sort((a,b) => a.studentName.localeCompare(b.studentName));
  };

  // ========== STATISTICS ==========
  const myInternships = internships.filter(i => i.employerId === currentCompany?.id);
  const totalStudentsInterned = applications.filter(a => a.status === 'accepted').length;
  const yearlyStats = [
    { year: 2024, count: myInternships.filter(i => i.createdAt.startsWith('2024')).length },
    { year: 2025, count: myInternships.filter(i => i.createdAt.startsWith('2025')).length },
    { year: 2026, count: myInternships.filter(i => i.createdAt.startsWith('2026')).length }
  ];

  // ========== MESSAGES (white text + timestamp) ==========
  const getConversations = () => {
    const userMessages = messages.filter(m => m.to === currentCompany?.id || m.from === currentCompany?.email);
    const others = new Set();
    userMessages.forEach(m => {
      if (m.from === currentCompany?.email) others.add(m.to);
      if (m.to === currentCompany?.id) others.add(m.from);
    });
    return Array.from(others).map(email => ({ email, name: email.split('@')[0] }));
  };
  const getChatHistory = (otherEmail) => messages.filter(m =>
    (m.from === currentCompany?.email && m.to === otherEmail) ||
    (m.from === otherEmail && m.to === currentCompany?.id)
  ).sort((a,b) => new Date(a.timestamp) - new Date(b.timestamp));
  const sendMessageTo = (toEmail) => {
    if (!newMessageText.trim()) return;
    const newMsg = { id: Date.now(), from: currentCompany.email, to: toEmail, content: newMessageText, timestamp: new Date().toISOString(), read: false };
    setMessages([...messages, newMsg]);
    setNewMessageText('');
    addNotif(`Message sent to ${toEmail}`);
  };

  // ========== FAVORITES ==========
  const toggleFavProject = (id) => {
    const list = favorites.projects;
    if (list.includes(id)) setFavorites({ ...favorites, projects: list.filter(i => i !== id) });
    else setFavorites({ ...favorites, projects: [...list, id] });
    addNotif('Favorites updated');
  };
  const toggleFavPortfolio = (id) => {
    const list = favorites.portfolios;
    if (list.includes(id)) setFavorites({ ...favorites, portfolios: list.filter(i => i !== id) });
    else setFavorites({ ...favorites, portfolios: [...list, id] });
    addNotif('Favorites updated');
  };
  const toggleRead = (id) => setNotifications(notifications.map(n => n.id === id ? { ...n, read: !n.read } : n));

  // ========== ADMIN ==========
  const pendingEmployers = companies.filter(c => c.status === 'pending');
  const handleAcceptEmployer = (id) => {
    setCompanies(companies.map(c => c.id === id ? { ...c, status: 'approved' } : c));
    addNotif('Company approved');
  };
  const handleRejectEmployer = (id) => {
    setCompanies(companies.filter(c => c.id !== id));
    addNotif('Company rejected');
  };

  // ========== RECOMMENDED ==========
  const recommendedProjects = dummyProjects.filter(p => p.rating >= 4.5).sort((a,b) => b.rating - a.rating);

  // ========== FILTERED DATA for titles list ==========
  const filteredProjects = dummyProjects.filter(p => {
    if (searchProjectTerm && !p.title.toLowerCase().includes(searchProjectTerm.toLowerCase())) return false;
    if (projectDateFilter && p.createdAt !== projectDateFilter) return false;
    return true;
  });
  const sortedProjects = [...filteredProjects].sort((a,b) => projectSortBy === 'date' ? new Date(b.createdAt) - new Date(a.createdAt) : b.rating - a.rating);

  const filteredPortfolios = dummyPortfolios.filter(p => {
    if (searchPortfolioTerm && !p.studentName.toLowerCase().includes(searchPortfolioTerm.toLowerCase()) && !p.email.toLowerCase().includes(searchPortfolioTerm.toLowerCase())) return false;
    if (portfolioMajorFilter && p.major !== portfolioMajorFilter) return false;
    if (portfolioSkillFilter && !p.skills.some(s => s.toLowerCase().includes(portfolioSkillFilter.toLowerCase()))) return false;
    return true;
  });
  const sortedPortfolios = [...filteredPortfolios].sort((a,b) => portfolioSortBy === 'count' ? b.projectCount - a.projectCount : a.studentName.localeCompare(b.studentName));

  const filteredInstructors = dummyInstructors.filter(ins =>
    ins.name.toLowerCase().includes(searchInstructorTerm.toLowerCase()) ||
    ins.course.toLowerCase().includes(searchInstructorTerm.toLowerCase())
  );

  const conversations = getConversations();
  const chatHistory = selectedChatUser ? getChatHistory(selectedChatUser.email) : [];

  // ========== RENDER AUTH ==========
  if (view !== 'dashboard') {
    return (
      <div style={styles.center}>
        {toast && <div style={{...styles.toast, backgroundColor: toast.type === 'error' ? '#ef4444' : '#10b981'}}>{toast.text}</div>}
        <div style={styles.cardSmall}>
          {view === 'login' && (
            <>
              <h2 style={{color:'#1e3a8a'}}>Employer Login</h2>
              <input style={styles.input} placeholder="Company Email" value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} />
              <input style={styles.input} type="password" placeholder="Password" value={loginPass} onChange={e=>setLoginPass(e.target.value)} />
              <button style={styles.btnPrimary} onClick={handleLogin}>Login</button>
              <p style={styles.link} onClick={()=>setView('register')}>Create account</p>
              <p style={styles.link} onClick={()=>setView('forgot')}>Forgot password?</p>
            </>
          )}
          {view === 'register' && (
            <>
              <h2 style={{color:'#1e3a8a'}}>Employer Register</h2>
              <input style={styles.input} placeholder="Company Name" onChange={e=>setRegForm({...regForm, companyName:e.target.value})} />
              <input style={styles.input} placeholder="Company Email" onChange={e=>setRegForm({...regForm, email:e.target.value})} />
              <input style={styles.input} type="password" placeholder="Password" onChange={e=>setRegForm({...regForm, password:e.target.value})} />
              <button style={styles.btnPrimary} onClick={handleRegister}>Sign Up</button>
              <p style={styles.link} onClick={()=>setView('login')}>Back to login</p>
            </>
          )}
          {view === 'forgot' && (
            <>
              <h2 style={{color:'#1e3a8a'}}>Reset Password</h2>
              {!otpSent ? (
                <>
                  <input style={styles.input} placeholder="Company Email" value={resetEmail} onChange={e=>setResetEmail(e.target.value)} />
                  <button style={styles.btnPrimary} onClick={requestOtp}>Send OTP</button>
                </>
              ) : (
                <>
                  <input style={styles.input} placeholder="OTP code" value={otpInput} onChange={e=>setOtpInput(e.target.value)} />
                  <input style={styles.input} type="password" placeholder="New password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} />
                  <button style={styles.btnPrimary} onClick={resetPassword}>Reset Password</button>
                </>
              )}
              <p style={styles.link} onClick={()=>setView('login')}>Back to login</p>
            </>
          )}
        </div>
      </div>
    );
  }

  // ========== DASHBOARD ==========
  return (
    <div style={styles.app}>
      {toast && <div style={{...styles.toast, backgroundColor: toast.type === 'error' ? '#ef4444' : '#10b981'}}>{toast.text}</div>}
      <div style={styles.sidebar}>
        <h2 style={{color:'white', marginBottom:30}}>🏢 Employer Portal</h2>
        {['profile','internships','applicants','stats','recommended','explore_projects','explore_portfolios','favorites','messages','notifications','instructors','employers'].map(tab => (
          <button key={tab} style={activeTab===tab ? styles.sidebarActive : styles.sidebarBtn} onClick={() => { setActiveTab(tab); setSelectedChatUser(null); }}>
            {tab.replace('_',' ').toUpperCase()}
          </button>
        ))}
        <button style={{...styles.sidebarBtn, marginTop:'auto', backgroundColor:'#dc2626', color:'white'}} onClick={()=>setView('login')}>LOGOUT</button>
      </div>
      <div style={styles.content}>
        
        {/* ===== PROFILE TAB (fixed save) ===== */}
        {activeTab === 'profile' && (
          <div>
            <h1 style={styles.pageTitle}>Company Profile</h1>
            <div style={styles.card}>
              <h3>Logo</h3>
              {currentCompany.logo && typeof currentCompany.logo === 'string' && !currentCompany.logo.startsWith('data:') && <div style={{fontSize:48}}>{currentCompany.logo}</div>}
              {currentCompany.logo && currentCompany.logo.startsWith('data:') && <img src={currentCompany.logo} style={{width:80,height:80,borderRadius:40}} alt="logo" />}
              <label style={styles.fileInputLabel}>
                <input type="file" accept="image/*" onChange={handleLogoUpload} style={{display:'none'}} />
                <span style={styles.fileInputSpan}>Upload Logo</span>
              </label>
            </div>
            <div style={styles.card}>
              <h3>Company Information</h3>
              {!editingCompany ? (
                <>
                  <div><strong>Name:</strong> {currentCompany.companyName}</div>
                  <div><strong>Email:</strong> {currentCompany.email}</div>
                  {currentCompany.biography && <div><strong>Biography:</strong> {currentCompany.biography} <button style={styles.btnSmallGreen} onClick={() => removeCompanyField('biography')}>Remove</button></div>}
                  {currentCompany.address && <div><strong>Address:</strong> {currentCompany.address} <button style={styles.btnSmallGreen} onClick={() => removeCompanyField('address')}>Remove</button></div>}
                  {currentCompany.contact && <div><strong>Contact:</strong> {currentCompany.contact} <button style={styles.btnSmallGreen} onClick={() => removeCompanyField('contact')}>Remove</button></div>}
                  {currentCompany.customFields.map((field, idx) => (
                    <div key={idx}><strong>{field.label}:</strong> {field.value} <button style={styles.btnSmallGreen} onClick={() => removeCustomField(idx)}>Remove</button></div>
                  ))}
                  {currentCompany.locationLink && <div><strong>Location Map:</strong> <a href={currentCompany.locationLink} target="_blank" rel="noopener noreferrer">Open Google Maps</a></div>}
                  <div style={{marginTop:10}}>
                    <button style={styles.btnGreen} onClick={startEditCompany}>Edit Information</button>
                    <button style={styles.btnSmallGreen} onClick={addCustomField}>+ Add Custom Field</button>
                  </div>
                </>
              ) : (
                <div>
                  <input style={styles.input} placeholder="Biography" value={companyEditData.biography} onChange={e=>setCompanyEditData({...companyEditData, biography:e.target.value})} />
                  <input style={styles.input} placeholder="Address" value={companyEditData.address} onChange={e=>setCompanyEditData({...companyEditData, address:e.target.value})} />
                  <input style={styles.input} placeholder="Contact" value={companyEditData.contact} onChange={e=>setCompanyEditData({...companyEditData, contact:e.target.value})} />
                  <input style={styles.input} placeholder="Google Maps Link" value={companyEditData.locationLink} onChange={e=>setCompanyEditData({...companyEditData, locationLink:e.target.value})} />
                  <h4>Custom Fields</h4>
                  {companyEditData.customFields.map((field, idx) => (
                    <div key={idx} style={{marginBottom:8, padding:8, border:'1px solid #e2e8f0', borderRadius:8}}>
                      <input style={styles.input} placeholder="Label" value={field.label} onChange={(e) => {
                        const newFields = [...companyEditData.customFields];
                        newFields[idx].label = e.target.value;
                        setCompanyEditData({...companyEditData, customFields: newFields});
                      }} />
                      <input style={styles.input} placeholder="Value" value={field.value} onChange={(e) => {
                        const newFields = [...companyEditData.customFields];
                        newFields[idx].value = e.target.value;
                        setCompanyEditData({...companyEditData, customFields: newFields});
                      }} />
                      <button style={styles.btnSmallDanger} onClick={() => {
                        const newFields = [...companyEditData.customFields];
                        newFields.splice(idx, 1);
                        setCompanyEditData({...companyEditData, customFields: newFields});
                      }}>Remove</button>
                    </div>
                  ))}
                  <button style={styles.btnSmallGreen} onClick={() => {
                    setCompanyEditData({...companyEditData, customFields: [...companyEditData.customFields, {label:'', value:''}]});
                  }}>+ Add Custom Field</button>
                  <div style={{display:'flex', gap:8, marginTop:16}}>
                    <button style={styles.btnGreen} onClick={saveCompanyEdits}>Save Changes</button>
                    <button style={styles.btnSecondary} onClick={()=>setEditingCompany(false)}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
            <div style={styles.card}>
              <h3>Upload Document</h3>
              <input type="file" accept=".pdf,.doc,.docx" onChange={handleDocumentUpload} />
              {currentCompany.taxFile && <p>Uploaded: {currentCompany.taxFile} <button style={styles.btnSmallGreen} onClick={() => downloadDocument(currentCompany.taxFile)}>Download</button></p>}
            </div>
            <div style={styles.card}>
              <h3>Settings</h3>
              <label><input type="checkbox" checked={notificationsEnabled} onChange={()=>setNotificationsEnabled(!notificationsEnabled)} /> Enable notifications</label>
            </div>
          </div>
        )}

        {/* ===== RECOMMENDED PROJECTS ===== */}
        {activeTab === 'recommended' && (
          <div>
            <h1 style={styles.pageTitle}>Recommended Projects</h1>
            <div style={styles.card}>
              <p>⭐ Based on high ratings (4.5 and above)</p>
              {recommendedProjects.map(p => (
                <div key={p.id} style={{borderBottom:'1px solid #e2e8f0', padding:12}}>
                  <div style={{display:'flex', justifyContent:'space-between'}}>
                    <strong>{p.title}</strong>
                    <div>
                      <StarRating rating={p.rating} />
                      <button style={styles.btnSmallGreen} onClick={() => setSelectedProject(p)}>View Details</button>
                      <button style={styles.btnSmallGreen} onClick={()=>toggleFavProject(p.id)}>{favorites.projects.includes(p.id) ? '❤️' : '🤍'}</button>
                    </div>
                  </div>
                  <div style={{fontSize:12}}>Course: {p.course} | Created: {p.createdAt}</div>
                </div>
              ))}
            </div>
            {selectedProject && (
              <div style={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
                <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                  <h3>{selectedProject.title}</h3>
                  <p><strong>Course:</strong> {selectedProject.course}</p>
                  <p><strong>Instructor:</strong> {selectedProject.instructor}</p>
                  <p><strong>Description:</strong> {selectedProject.description}</p>
                  <p><strong>Languages:</strong> {selectedProject.languages.join(', ')}</p>
                  <p><strong>Rating:</strong> <StarRating rating={selectedProject.rating} /></p>
                  <button style={styles.btnGreen} onClick={() => setSelectedProject(null)}>Close</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== EXPLORE PROJECTS (separate titles list + detailed cards) ===== */}
        {activeTab === 'explore_projects' && (
          <div>
            <h1 style={styles.pageTitle}>Explore Projects</h1>
            <div style={styles.card}>
              <div style={{display:'flex', gap:8, flexWrap:'wrap', marginBottom:16}}>
                <input style={styles.input} placeholder="Search by title..." value={searchProjectTerm} onChange={e=>setSearchProjectTerm(e.target.value)} />
                <input style={styles.input} type="date" value={projectDateFilter} onChange={e=>setProjectDateFilter(e.target.value)} />
                <select style={styles.input} value={projectSortBy} onChange={e=>setProjectSortBy(e.target.value)}>
                  <option value="date">Sort by Date (newest)</option>
                  <option value="rating">Sort by Rating (highest)</option>
                </select>
              </div>
              {/* SEPARATE TITLES LIST */}
              <div style={{ marginBottom: 20, padding: 12, backgroundColor: '#f0fdf4', borderRadius: 8, border: '1px solid #bbf7d0' }}>
                <h4>📌 Filtered Project Titles ({sortedProjects.length})</h4>
                {sortedProjects.length === 0 ? <p>No projects match your search/filter.</p> : (
                  <ul style={{ marginLeft: 20, marginBottom: 0 }}>
                    {sortedProjects.map(p => <li key={p.id}><strong>{p.title}</strong></li>)}
                  </ul>
                )}
              </div>
              <h3>Project Details</h3>
              {sortedProjects.map(p => (
                <div key={p.id} style={{borderBottom:'1px solid #e2e8f0', padding:12}}>
                  <div style={{display:'flex', justifyContent:'space-between'}}>
                    <strong>{p.title}</strong>
                    <div>
                      <StarRating rating={p.rating} />
                      <button style={styles.btnSmallGreen} onClick={()=>setSelectedProject(p)}>Details</button>
                      <button style={styles.btnSmallGreen} onClick={()=>toggleFavProject(p.id)}>{favorites.projects.includes(p.id) ? '❤️' : '🤍'}</button>
                    </div>
                  </div>
                  <div style={{fontSize:12}}>Course: {p.course} | Created: {p.createdAt}</div>
                </div>
              ))}
            </div>
            {selectedProject && (
              <div style={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
                <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                  <h3>{selectedProject.title}</h3>
                  <p><strong>Course:</strong> {selectedProject.course}</p>
                  <p><strong>Instructor:</strong> {selectedProject.instructor}</p>
                  <p><strong>Description:</strong> {selectedProject.description}</p>
                  <p><strong>Languages:</strong> {selectedProject.languages.join(', ')}</p>
                  <p><strong>Rating:</strong> <StarRating rating={selectedProject.rating} /></p>
                  <button style={styles.btnGreen} onClick={() => setSelectedProject(null)}>Close</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== EXPLORE PORTFOLIOS (separate titles list + detailed cards) ===== */}
        {activeTab === 'explore_portfolios' && (
          <div>
            <h1 style={styles.pageTitle}>Explore Portfolios</h1>
            <div style={styles.card}>
              <div style={{display:'flex', gap:8, flexWrap:'wrap', marginBottom:16}}>
                <input style={styles.input} placeholder="Search by name/email" value={searchPortfolioTerm} onChange={e=>setSearchPortfolioTerm(e.target.value)} />
                <select style={styles.input} value={portfolioMajorFilter} onChange={e=>setPortfolioMajorFilter(e.target.value)}>
                  <option value="">All Majors</option><option>CS</option><option>DS</option>
                </select>
                <input style={styles.input} placeholder="Skill filter" value={portfolioSkillFilter} onChange={e=>setPortfolioSkillFilter(e.target.value)} />
                <select style={styles.input} value={portfolioSortBy} onChange={e=>setPortfolioSortBy(e.target.value)}>
                  <option value="count">Sort by Project Count (high first)</option>
                  <option value="name">Sort by Name (A-Z)</option>
                </select>
              </div>
              {/* SEPARATE TITLES LIST */}
              <div style={{ marginBottom: 20, padding: 12, backgroundColor: '#f0fdf4', borderRadius: 8, border: '1px solid #bbf7d0' }}>
                <h4>📌 Filtered Portfolio Names ({sortedPortfolios.length})</h4>
                {sortedPortfolios.length === 0 ? <p>No portfolios match your search/filter.</p> : (
                  <ul style={{ marginLeft: 20, marginBottom: 0 }}>
                    {sortedPortfolios.map(p => <li key={p.id}><strong>{p.studentName}</strong> ({p.major})</li>)}
                  </ul>
                )}
              </div>
              <h3>Portfolio Details</h3>
              {sortedPortfolios.map(p => (
                <div key={p.id} style={{borderBottom:'1px solid #e2e8f0', padding:12}}>
                  <div style={{display:'flex', justifyContent:'space-between'}}>
                    <strong>{p.studentName}</strong>
                    <div>
                      <span>📁 {p.projectCount} projects</span>
                      <button style={styles.btnSmallGreen} onClick={()=>setSelectedPortfolio(p)}>Details</button>
                      <button style={styles.btnSmallGreen} onClick={()=>toggleFavPortfolio(p.id)}>{favorites.portfolios.includes(p.id) ? '❤️' : '🤍'}</button>
                    </div>
                  </div>
                  <div style={{fontSize:12}}>Major: {p.major} | Skills: {p.skills.join(', ')}</div>
                </div>
              ))}
            </div>
            {selectedPortfolio && (
              <div style={styles.modalOverlay} onClick={() => setSelectedPortfolio(null)}>
                <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                  <h3>{selectedPortfolio.studentName}</h3>
                  <p><strong>Email:</strong> {selectedPortfolio.email}</p>
                  <p><strong>Major:</strong> {selectedPortfolio.major}</p>
                  <p><strong>Skills:</strong> {selectedPortfolio.skills.join(', ')}</p>
                  <p><strong>Project Count:</strong> {selectedPortfolio.projectCount}</p>
                  <p><strong>Bio:</strong> {selectedPortfolio.bio}</p>
                  <button style={styles.btnGreen} onClick={() => setSelectedPortfolio(null)}>Close</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== INSTRUCTORS ===== */}
        {activeTab === 'instructors' && (
          <div>
            <h1 style={styles.pageTitle}>Instructors</h1>
            <div style={styles.card}>
              <input style={styles.input} placeholder="Search by name or course" value={searchInstructorTerm} onChange={e=>setSearchInstructorTerm(e.target.value)} />
              {filteredInstructors.map(ins => (
                <div key={ins.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
                  <span><strong>{ins.name}</strong> - {ins.course}</span>
                  <button style={styles.btnSmallGreen} onClick={()=>setSelectedInstructor(ins)}>View Details</button>
                </div>
              ))}
            </div>
            {selectedInstructor && (
              <div style={styles.modalOverlay} onClick={()=>setSelectedInstructor(null)}>
                <div style={styles.modalContent}>
                  <h3>{selectedInstructor.name}</h3>
                  <p><strong>Email:</strong> {selectedInstructor.email}</p>
                  <p><strong>Course:</strong> {selectedInstructor.course}</p>
                  <p><strong>Bio:</strong> {selectedInstructor.bio}</p>
                  <p><strong>Research:</strong> {selectedInstructor.research}</p>
                  <p><strong>Linked Courses:</strong> {selectedInstructor.linkedCourses.join(', ')}</p>
                  <button style={styles.btnGreen} onClick={()=>setSelectedInstructor(null)}>Close</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== INTERNSHIPS ===== */}
        {activeTab === 'internships' && (
          <div>
            <h1 style={styles.pageTitle}>Internships</h1>
            <button style={styles.btnGreen} onClick={()=>{setEditingInternship(null); setShowInternshipForm(true);}}>+ Add</button>
            {showInternshipForm && (
              <div style={{...styles.card, marginTop:20}}>
                <input style={styles.input} placeholder="Title" value={internshipFormData.title} onChange={e=>setInternshipFormData({...internshipFormData, title:e.target.value})} />
                <textarea style={styles.input} placeholder="Details" rows="2" value={internshipFormData.details} onChange={e=>setInternshipFormData({...internshipFormData, details:e.target.value})} />
                <input style={styles.input} placeholder="Skills" value={internshipFormData.skills} onChange={e=>setInternshipFormData({...internshipFormData, skills:e.target.value})} />
                <input style={styles.input} placeholder="Duration" value={internshipFormData.duration} onChange={e=>setInternshipFormData({...internshipFormData, duration:e.target.value})} />
                <input type="date" style={styles.input} value={internshipFormData.deadline} onChange={e=>setInternshipFormData({...internshipFormData, deadline:e.target.value})} />
                <input style={styles.input} placeholder="Languages" value={internshipFormData.programmingLanguages} onChange={e=>setInternshipFormData({...internshipFormData, programmingLanguages:e.target.value})} />
                <select style={styles.input} value={internshipFormData.status} onChange={e=>setInternshipFormData({...internshipFormData, status:e.target.value})}>
                  <option>hiring</option><option>filled</option>
                </select>
                <button style={styles.btnGreen} onClick={editingInternship ? handleUpdateInternship : handleAddInternship}>Save</button>
                <button style={styles.btnSecondary} onClick={()=>setShowInternshipForm(false)}>Cancel</button>
              </div>
            )}
            {myInternships.map(intern => (
              <div key={intern.id} style={styles.card}>
                <div style={{display:'flex', justifyContent:'space-between'}}>
                  <h3>{intern.title} ({intern.status})</h3>
                  <div>
                    <button style={styles.btnSmallGreen} onClick={()=>{setEditingInternship(intern); setInternshipFormData(intern); setShowInternshipForm(true);}}>Edit</button>
                    <button style={styles.btnSmallDanger} onClick={()=>handleDeleteInternship(intern.id)}>Delete</button>
                    <button style={styles.btnSmallGreen} onClick={()=>handleArchiveInternship(intern.id)}>{intern.archived ? 'Unarchive' : 'Archive'}</button>
                    <button style={styles.btnSmallGreen} onClick={()=>handleToggleHiring(intern.id)}>{intern.status==='hiring'?'Mark Filled':'Mark Hiring'}</button>
                  </div>
                </div>
                <p>{intern.details}</p>
                <p>Duration: {intern.duration} | Deadline: {intern.deadline}</p>
              </div>
            ))}
          </div>
        )}

        {/* ===== APPLICANTS ===== */}
        {activeTab === 'applicants' && (
          <div><h1>Applicants</h1>
            <select style={styles.input} onChange={e=>setSelectedInternship(parseInt(e.target.value))}>
              <option value="">Select Internship</option>
              {myInternships.filter(i=>!i.archived).map(i=><option key={i.id} value={i.id}>{i.title}</option>)}
            </select>
            <div><button style={styles.btnSmallGreen} onClick={()=>setSortApplicantsBy('topContributor')}>Sort by Top Contributors</button>
            <button style={styles.btnSmallGreen} onClick={()=>setSortApplicantsBy('name')}>Sort by Name</button></div>
            {selectedInternship && sortApplicants(getApplicantsForInternship(selectedInternship)).map(app=>(
              <div key={app.id} style={styles.card}>
                <p><strong>{app.studentName}</strong> (Score: {app.topContributorScore})<br/>{app.coverLetter}<br/>Status: {app.status}</p>
                <div><button style={styles.btnSmallGreen} onClick={()=>updateApplicantStatus(app.id,'nominated')}>Nominate</button>
                <button style={styles.btnSmallGreen} onClick={()=>updateApplicantStatus(app.id,'accepted')}>Accept</button>
                <button style={styles.btnSmallDanger} onClick={()=>updateApplicantStatus(app.id,'rejected')}>Reject</button></div>
              </div>
            ))}
            <div style={styles.card}><h3>Suggested</h3><p>⭐ Top matches: Ahmed Ali, Sara Hany</p></div>
          </div>
        )}

        {/* ===== STATS ===== */}
        {activeTab === 'stats' && (
          <div><h1>Statistics</h1><div style={styles.card}><p>Total Internships: {myInternships.length}</p><p>Students Interned: {totalStudentsInterned}</p><h4>Yearly</h4>{yearlyStats.map(y=><p key={y.year}>{y.year}: {y.count}</p>)}</div></div>
        )}

        {/* ===== FAVORITES ===== */}
        {activeTab === 'favorites' && (
          <div><h1>Favorites</h1><div style={styles.card}><h3>Projects</h3>{dummyProjects.filter(p=>favorites.projects.includes(p.id)).map(p=><div key={p.id}>📁 {p.title}</div>)}</div>
          <div style={styles.card}><h3>Portfolios</h3>{dummyPortfolios.filter(p=>favorites.portfolios.includes(p.id)).map(p=><div key={p.id}>👤 {p.studentName}</div>)}</div></div>
        )}

        {/* ===== MESSAGES (white text + timestamp) ===== */}
        {activeTab === 'messages' && (
          <div style={styles.messagesContainer}>
            <div style={styles.conversationsList}>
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
                      <div key={msg.id} style={{...styles.messageBubble, alignSelf: msg.from === currentCompany.email ? 'flex-end' : 'flex-start', backgroundColor: msg.from === currentCompany.email ? '#10b981' : '#334155'}}>
                        <div><strong>{msg.from === currentCompany.email ? 'You' : selectedChatUser.name}</strong>: {msg.content}</div>
                        <div style={{fontSize: 10, marginTop: 4, color: '#cbd5e1'}}>{new Date(msg.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</div>
                      </div>
                    ))}
                  </div>
                  <div style={styles.messageInputArea}>
                    <input style={{flex:1, ...styles.input}} placeholder="Type a message..." value={newMessageText} onChange={e=>setNewMessageText(e.target.value)} onKeyPress={e=>e.key==='Enter' && sendMessageTo(selectedChatUser.email)} />
                    <button style={styles.btnGreen} onClick={()=>sendMessageTo(selectedChatUser.email)}>Send</button>
                  </div>
                </>
              ) : <div style={{textAlign:'center', marginTop:50, color:'#4b5563'}}>Select a chat to start messaging</div>}
            </div>
          </div>
        )}

        {/* ===== NOTIFICATIONS ===== */}
        {activeTab === 'notifications' && (
          <div><h1>Notifications</h1>{notifications.map(n=>(
            <div key={n.id} style={{...styles.card, borderLeft: n.read ? '4px solid #94a3b8' : '4px solid #10b981'}}>
              <p><strong>{n.text}</strong></p><p>{n.date}</p><button style={styles.btnSmallGreen} onClick={()=>toggleRead(n.id)}>{n.read ? 'Mark Unread' : 'Mark Read'}</button>
            </div>
          ))}</div>
        )}

        {/* ===== EMPLOYERS ===== */}
        {activeTab === 'employers' && (
          <div><h1>Manage Companies</h1><div style={styles.card}><h3>Pending</h3>{pendingEmployers.map(emp=>(
            <div key={emp.id}><p><strong>{emp.companyName}</strong> ({emp.email})</p><p>Bio: {emp.biography}</p><p>Document: {emp.taxFile && <button style={styles.btnSmallGreen} onClick={()=>downloadDocument(emp.taxFile)}>Download</button>}</p><button style={styles.btnSmallGreen} onClick={()=>handleAcceptEmployer(emp.id)}>Accept</button><button style={styles.btnSmallDanger} onClick={()=>handleRejectEmployer(emp.id)}>Reject</button></div>
          ))}</div></div>
        )}

      </div>
    </div>
  );
}

// ========== STYLES ==========
const styles = {
  center: { display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', backgroundColor:'#f1f5f9' },
  cardSmall: { width:400, padding:32, backgroundColor:'white', borderRadius:16, boxShadow:'0 10px 25px -5px rgba(0,0,0,0.1)' },
  app: { display:'flex', minHeight:'100vh', fontFamily:'system-ui, sans-serif' },
  sidebar: { width:260, backgroundColor:'#0f172a', padding:'24px 0', display:'flex', flexDirection:'column' },
  sidebarBtn: { backgroundColor:'transparent', color:'#cbd5e1', border:'none', padding:'12px 20px', textAlign:'left', fontSize:15, cursor:'pointer', fontWeight:500 },
  sidebarActive: { backgroundColor:'#10b981', color:'white', border:'none', padding:'12px 20px', textAlign:'left', fontSize:15, cursor:'pointer', fontWeight:500 },
  content: { flex:1, padding:32, backgroundColor:'#f8fafc', overflowY:'auto' },
  pageTitle: { fontSize:28, fontWeight:'bold', color:'#1e3a8a', marginBottom:24, borderLeft:'5px solid #10b981', paddingLeft:16 },
  card: { backgroundColor:'white', padding:24, borderRadius:16, marginBottom:24, border:'1px solid #e2e8f0' },
  input: { width:'100%', padding:12, marginBottom:12, borderRadius:8, border:'1px solid #cbd5e1', backgroundColor:'white', color:'black', fontSize:14 },
  btnPrimary: { backgroundColor:'#3b82f6', color:'white', padding:'8px 16px', borderRadius:8, cursor:'pointer', border:'none' },
  btnGreen: { backgroundColor:'#10b981', color:'white', padding:'8px 16px', borderRadius:8, cursor:'pointer', border:'none' },
  btnSecondary: { backgroundColor:'#e2e8f0', color:'#1e293b', padding:'8px 16px', borderRadius:8, cursor:'pointer', border:'none' },
  btnSmallGreen: { backgroundColor:'#10b981', color:'white', padding:'4px 12px', borderRadius:6, fontSize:12, cursor:'pointer', border:'none', marginLeft:8 },
  btnSmallDanger: { backgroundColor:'#dc2626', color:'white', padding:'4px 12px', borderRadius:6, fontSize:12, cursor:'pointer', border:'none', marginLeft:8 },
  link: { color:'#3b82f6', cursor:'pointer', textDecoration:'underline', marginTop:12, textAlign:'center' },
  toast: { position:'fixed', bottom:20, right:20, padding:'12px 24px', borderRadius:8, color:'white', zIndex:1000 },
  messagesContainer: { display:'flex', height:'calc(100vh - 180px)', gap:20 },
  conversationsList: { width:240, backgroundColor:'white', borderRadius:16, padding:12, overflowY:'auto' },
  conversationItem: { padding:10, borderRadius:8, marginBottom:6, cursor:'pointer' },
  chatArea: { flex:1, backgroundColor:'white', borderRadius:16, display:'flex', flexDirection:'column' },
  chatHeader: { padding:14, borderBottom:'1px solid #e2e8f0' },
  chatHistory: { flex:1, padding:16, overflowY:'auto', display:'flex', flexDirection:'column', gap:8 },
  messageBubble: { maxWidth:'70%', padding:'8px 12px', borderRadius:12, wordBreak:'break-word', color: 'white' },
  messageInputArea: { display:'flex', gap:8, padding:16, borderTop:'1px solid #e2e8f0' },
  fileInputLabel: { display:'inline-block', cursor:'pointer' },
  fileInputSpan: { backgroundColor:'#10b981', color:'white', padding:'8px 16px', borderRadius:8, fontSize:14, cursor:'pointer' },
  modalOverlay: { position:'fixed', top:0, left:0, right:0, bottom:0, backgroundColor:'rgba(0,0,0,0.5)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:1000 },
  modalContent: { backgroundColor:'white', padding:24, borderRadius:16, maxWidth:500, width:'90%', maxHeight:'80vh', overflowY:'auto' }
};