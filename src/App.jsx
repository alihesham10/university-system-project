// src/App.jsx
import React, { useState } from "react";
import StudentDashboard from "./components/StudentDashboard";
import EmployerDashboard from "./components/EmployerDashboard";
import InstructorDashboard from "./components/InstructorDashboard";
import AdminDashboard from "./components/AdminDashboard";

// ============================================
// MASTER USER REGISTRY (100% complete with 30 students, 10 instructors, 5 employers, 1 admin)
// ============================================
const INITIAL_USERS = [
  // ---------- STUDENTS (30) – 5 majors ----------
  // Computer Science (6)
  { email: 'mariam.khalil@guc.edu.eg', password: '123', role: 'student', firstName: 'Mariam', lastName: 'Khalil' },
  { email: 'ahmed.ali@guc.edu.eg', password: '123', role: 'student', firstName: 'Ahmed', lastName: 'Ali' },
  { email: 'sara.hassan@guc.edu.eg', password: '123', role: 'student', firstName: 'Sara', lastName: 'Hassan' },
  { email: 'mostafa.ibrahim@guc.edu.eg', password: '123', role: 'student', firstName: 'Mostafa', lastName: 'Ibrahim' },
  { email: 'nada.sherif@guc.edu.eg', password: '123', role: 'student', firstName: 'Nada', lastName: 'Sherif' },
  { email: 'omar.tarek@guc.edu.eg', password: '123', role: 'student', firstName: 'Omar', lastName: 'Tarek' },
  // Mechatronics (6)
  { email: 'laila.said@guc.edu.eg', password: '123', role: 'student', firstName: 'Laila', lastName: 'Said' },
  { email: 'youssef.emad@guc.edu.eg', password: '123', role: 'student', firstName: 'Youssef', lastName: 'Emad' },
  { email: 'nour.hassan@guc.edu.eg', password: '123', role: 'student', firstName: 'Nour', lastName: 'Hassan' },
  { email: 'karim.adel@guc.edu.eg', password: '123', role: 'student', firstName: 'Karim', lastName: 'Adel' },
  { email: 'menna.tamer@guc.edu.eg', password: '123', role: 'student', firstName: 'Menna', lastName: 'Tamer' },
  { email: 'saif.el-din@guc.edu.eg', password: '123', role: 'student', firstName: 'Saif', lastName: 'El-Din' },
  // Electronics (6)
  { email: 'farida.ayman@guc.edu.eg', password: '123', role: 'student', firstName: 'Farida', lastName: 'Ayman' },
  { email: 'omar.hany@guc.edu.eg', password: '123', role: 'student', firstName: 'Omar', lastName: 'Hany' },
  { email: 'laila.nour@guc.edu.eg', password: '123', role: 'student', firstName: 'Laila', lastName: 'Nour' },
  { email: 'khaled.hassan@guc.edu.eg', password: '123', role: 'student', firstName: 'Khaled', lastName: 'Hassan' },
  { email: 'eman.adel@guc.edu.eg', password: '123', role: 'student', firstName: 'Eman', lastName: 'Adel' },
  { email: 'ammar.yasser@guc.edu.eg', password: '123', role: 'student', firstName: 'Ammar', lastName: 'Yasser' },
  // Industrial (6)
  { email: 'salma.ahmed@guc.edu.eg', password: '123', role: 'student', firstName: 'Salma', lastName: 'Ahmed' },
  { email: 'rana.hany@guc.edu.eg', password: '123', role: 'student', firstName: 'Rana', lastName: 'Hany' },
  { email: 'seif.ali@guc.edu.eg', password: '123', role: 'student', firstName: 'Seif', lastName: 'Ali' },
  { email: 'mayar.nabil@guc.edu.eg', password: '123', role: 'student', firstName: 'Mayar', lastName: 'Nabil' },
  { email: 'yassin.ibrahim@guc.edu.eg', password: '123', role: 'student', firstName: 'Yassin', lastName: 'Ibrahim' },
  { email: 'heba.sherif@guc.edu.eg', password: '123', role: 'student', firstName: 'Heba', lastName: 'Sherif' },
  // Business Informatics (6)
  { email: 'mariam.adel@guc.edu.eg', password: '123', role: 'student', firstName: 'Mariam', lastName: 'Adel' },
  { email: 'ahmed.said@guc.edu.eg', password: '123', role: 'student', firstName: 'Ahmed', lastName: 'Said' },
  { email: 'nada.ali@guc.edu.eg', password: '123', role: 'student', firstName: 'Nada', lastName: 'Ali' },
  { email: 'george.magdy@guc.edu.eg', password: '123', role: 'student', firstName: 'George', lastName: 'Magdy' },
  { email: 'magy.ashraf@guc.edu.eg', password: '123', role: 'student', firstName: 'Magy', lastName: 'Ashraf' },
  { email: 'fady.samy@guc.edu.eg', password: '123', role: 'student', firstName: 'Fady', lastName: 'Samy' },
  // ---------- INSTRUCTORS (10) ----------
  { email: 'ahmed.hassan@guc.edu.eg', password: '123', role: 'instructor', firstName: 'Ahmed', lastName: 'Hassan' },
  { email: 'mona.lotfy@guc.edu.eg', password: '123', role: 'instructor', firstName: 'Mona', lastName: 'Lotfy' },
  { email: 'karim.nabil@guc.edu.eg', password: '123', role: 'instructor', firstName: 'Karim', lastName: 'Nabil' },
  { email: 'dina.sherif@guc.edu.eg', password: '123', role: 'instructor', firstName: 'Dina', lastName: 'Sherif' },
  { email: 'tamer.adel@guc.edu.eg', password: '123', role: 'instructor', firstName: 'Tamer', lastName: 'Adel' },
  { email: 'ghada.hany@guc.edu.eg', password: '123', role: 'instructor', firstName: 'Ghada', lastName: 'Hany' },
  { email: 'walid.nabil@guc.edu.eg', password: '123', role: 'instructor', firstName: 'Walid', lastName: 'Nabil' },
  { email: 'heba.ibrahim@guc.edu.eg', password: '123', role: 'instructor', firstName: 'Heba', lastName: 'Ibrahim' },
  { email: 'khaled.ali@guc.edu.eg', password: '123', role: 'instructor', firstName: 'Khaled', lastName: 'Ali' },
  { email: 'eman.sherif@guc.edu.eg', password: '123', role: 'instructor', firstName: 'Eman', lastName: 'Sherif' },
  // ---------- EMPLOYERS (5) – real Egyptian tech companies ----------
  { email: 'google@gmail.com', password: '123456', role: 'employer', firstName: 'Google', lastName: '' },
  { email: 'instabug@instabug.com', password: '123', role: 'employer', firstName: 'Instabug', lastName: '' },
  { email: 'microsoft@microsoft.com', password: '123', role: 'employer', firstName: 'Microsoft', lastName: '' },
  { email: 'valeo@valeo.com', password: '123', role: 'employer', firstName: 'Valeo', lastName: '' },
  { email: 'vodafone@vodafone.com', password: '123', role: 'employer', firstName: 'Vodafone', lastName: '' },
  // ---------- ADMIN (1) ----------
  { email: 'admin@guc.edu.eg', password: 'admin123', role: 'admin', firstName: 'Admin', lastName: '' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const VIEW    = { LOGIN: 'login', REGISTER: 'register', FORGOT: 'forgot' };
const FP_STEP = { EMAIL: 'email', OTP: 'otp', RESET: 'reset' };

export default function App() {
  // Session-scoped user list — password resets and new registrations persist
  const [users, setUsers] = useState(INITIAL_USERS);
  const [view,  setView]  = useState(VIEW.LOGIN);
  const [loggedIn, setLoggedIn] = useState(null);

  // ── Login ─────────────────────────────────────────────────────────────────
  const [loginEmail,    setLoginEmail]    = useState('');
  const [loginPass,     setLoginPass]     = useState('');
  const [loginError,    setLoginError]    = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);

  // ── Registration ──────────────────────────────────────────────────────────
  const [regFirstName, setRegFirstName] = useState('');
  const [regLastName,  setRegLastName]  = useState('');
  const [regEmail,     setRegEmail]     = useState('');
  const [regPass,      setRegPass]      = useState('');
  const [regConfPass,  setRegConfPass]  = useState('');
  const [regRole,      setRegRole]      = useState('student');
  const [regError,     setRegError]     = useState('');
  const [regSuccess,   setRegSuccess]   = useState('');
  const [showRegPass,  setShowRegPass]  = useState(false);

  // ── Forgot password ───────────────────────────────────────────────────────
  const [fpStep,     setFpStep]     = useState(FP_STEP.EMAIL);
  const [fpEmail,    setFpEmail]    = useState('');
  const [fpOtpSent,  setFpOtpSent]  = useState('');
  const [fpOtpInput, setFpOtpInput] = useState('');
  const [fpNewPass,  setFpNewPass]  = useState('');
  const [fpConfPass, setFpConfPass] = useState('');
  const [fpError,    setFpError]    = useState('');
  const [fpInfo,     setFpInfo]     = useState('');
  const [showFpPass, setShowFpPass] = useState(false);

  // ── Navigation helper ─────────────────────────────────────────────────────
  const goTo = (v) => {
    setLoginError(''); setRegError(''); setRegSuccess('');
    setFpError('');    setFpInfo('');
    setFpStep(FP_STEP.EMAIL); setFpEmail('');
    setFpOtpSent('');  setFpOtpInput('');
    setFpNewPass('');  setFpConfPass('');
    setView(v);
  };

  // ── Login handler ─────────────────────────────────────────────────────────
  const handleLogin = () => {
    setLoginError('');
    const trimmed = loginEmail.trim().toLowerCase();
    if (!EMAIL_RE.test(trimmed)) { setLoginError('Please enter a valid email address.'); return; }
    const user = users.find(u => u.email === trimmed && u.password === loginPass);
    if (!user) {
      const exists = users.some(u => u.email === trimmed);
      setLoginError(exists ? 'Incorrect password. Please try again.' : 'No account found with that email address.');
      return;
    }
    setLoggedIn(user);
  };

  const handleLogout = () => {
    setLoggedIn(null);
    setLoginEmail(''); setLoginPass(''); setLoginError('');
    setView(VIEW.LOGIN);
  };

  // ── Registration handler ──────────────────────────────────────────────────
  const handleRegister = () => {
    setRegError(''); setRegSuccess('');
    const trimmedEmail = regEmail.trim().toLowerCase();
    const firstName    = regFirstName.trim();
    const lastName     = regLastName.trim();

    if (!firstName)                                     { setRegError('First name is required.'); return; }
    if (!lastName)                                      { setRegError('Last name is required.'); return; }
    if (!EMAIL_RE.test(trimmedEmail))                   { setRegError('Please enter a valid email address.'); return; }
    if (regPass.length < 3)                             { setRegError('Password must be at least 3 characters.'); return; }
    if (regPass !== regConfPass)                        { setRegError('Passwords do not match.'); return; }
    if (users.some(u => u.email === trimmedEmail))      { setRegError('An account with this email already exists.'); return; }

    const newUser = { email: trimmedEmail, password: regPass, role: regRole, firstName, lastName };
    setUsers(prev => [...prev, newUser]);
    setRegSuccess(`Account created! You can now sign in as a ${regRole}.`);
    setRegFirstName(''); setRegLastName(''); setRegEmail(''); setRegPass(''); setRegConfPass('');
  };

  // ── Forgot-password handlers ──────────────────────────────────────────────
  const handleSendOtp = () => {
    setFpError(''); setFpInfo('');
    const trimmed = fpEmail.trim().toLowerCase();
    if (!EMAIL_RE.test(trimmed))               { setFpError('Please enter a valid email address.'); return; }
    if (!users.some(u => u.email === trimmed)) { setFpError('No account found with that email address.'); return; }
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    setFpOtpSent(otp);
    setFpInfo(`OTP sent! (Demo — your OTP is: ${otp})`);
    setFpStep(FP_STEP.OTP);
  };

  const handleVerifyOtp = () => {
    setFpError('');
    if (fpOtpInput.trim() !== fpOtpSent) { setFpError('Incorrect OTP. Please try again.'); return; }
    setFpInfo('');
    setFpStep(FP_STEP.RESET);
  };

  const handleResetPassword = () => {
    setFpError('');
    if (fpNewPass.length < 3)     { setFpError('Password must be at least 3 characters.'); return; }
    if (fpNewPass !== fpConfPass) { setFpError('Passwords do not match.'); return; }
    const trimmed = fpEmail.trim().toLowerCase();
    setUsers(prev => prev.map(u => u.email === trimmed ? { ...u, password: fpNewPass } : u));
    setFpInfo('Password updated! Redirecting to sign in…');
    setTimeout(() => goTo(VIEW.LOGIN), 1800);
  };

  // ── Route to dashboard ────────────────────────────────────────────────────
  if (loggedIn) {
    const props = { currentUser: loggedIn, onLogout: handleLogout };
    if (loggedIn.role === 'student')    return <StudentDashboard    {...props} />;
    if (loggedIn.role === 'employer')   return <EmployerDashboard   {...props} />;
    if (loggedIn.role === 'instructor') return <InstructorDashboard {...props} />;
    if (loggedIn.role === 'admin')      return <AdminDashboard      {...props} />;
  }

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div style={S.page}>
      <div style={S.bgCircle1} /><div style={S.bgCircle2} /><div style={S.bgCircle3} />

      <div style={S.container}>
        {/* Header */}
        <div style={S.header}>
          <div style={S.logoRow}>
            <div style={S.logoIcon}>🎓</div>
            <div>
              <h1 style={S.title}>Project Portofolio Platform</h1>
              <p style={S.subtitle}>German University in Cairo — Project &amp; Internship Platform</p>
            </div>
          </div>
        </div>

        {/* ══ LOGIN ══ */}
        {view === VIEW.LOGIN && (
          <div style={S.card}>
            <h2 style={S.cardTitle}>Sign In</h2>
            <p style={S.cardSub}>Enter your credentials — the system routes you to the right dashboard automatically.</p>

            <label style={S.label}>Email address</label>
            <input style={S.input} type="email" placeholder="e.g. john.doe@university.org"
              value={loginEmail}
              onChange={e => { setLoginEmail(e.target.value); setLoginError(''); }}
              onKeyPress={e => e.key === 'Enter' && handleLogin()}
              autoComplete="email"
            />

            <label style={S.label}>Password</label>
            <div style={{ position: 'relative', marginBottom: 8 }}>
              <input style={{ ...S.input, marginBottom: 0, paddingRight: 44 }}
                type={showLoginPass ? 'text' : 'password'} placeholder="Your password"
                value={loginPass}
                onChange={e => { setLoginPass(e.target.value); setLoginError(''); }}
                onKeyPress={e => e.key === 'Enter' && handleLogin()}
                autoComplete="current-password"
              />
              <button style={S.eyeBtn} onClick={() => setShowLoginPass(p => !p)} tabIndex={-1} type="button">
                {showLoginPass ? '🙈' : '👁️'}
              </button>
            </div>

            {loginError && <div style={S.errorBox}><span style={{ marginRight: 6 }}>⚠️</span>{loginError}</div>}

            <button style={S.btnPrimary} onClick={handleLogin}>Sign In →</button>

            <div style={S.linksRow}>
              <button style={S.linkBtn} onClick={() => goTo(VIEW.FORGOT)}>Forgot password?</button>
              <button style={S.linkBtn} onClick={() => goTo(VIEW.REGISTER)}>Create an account</button>
            </div>

            <p style={S.hint}>Role is detected automatically from your email.</p>
          </div>
        )}

        {/* ══ REGISTER ══ */}
        {view === VIEW.REGISTER && (
          <div style={S.card}>
            <h2 style={S.cardTitle}>Create Account</h2>
            <p style={S.cardSub}>Register as a Student or Instructor with your GUC email.</p>

            <label style={S.label}>I am a…</label>
            <div style={S.roleRow}>
              {['student', 'instructor'].map(r => (
                <button key={r}
                  style={{ ...S.roleBtn, ...(regRole === r ? S.roleBtnActive : {}) }}
                  onClick={() => setRegRole(r)} type="button">
                  {r === 'student' ? '🎒 Student' : '🎓 Instructor'}
                </button>
              ))}
            </div>

            <div style={S.nameRow}>
              <div style={{ flex: 1 }}>
                <label style={S.label}>First Name</label>
                <input style={{ ...S.input, marginBottom: 0 }} type="text" placeholder="e.g. Mariam"
                  value={regFirstName} onChange={e => { setRegFirstName(e.target.value); setRegError(''); }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={S.label}>Last Name</label>
                <input style={{ ...S.input, marginBottom: 0 }} type="text" placeholder="e.g. Khalil"
                  value={regLastName} onChange={e => { setRegLastName(e.target.value); setRegError(''); }} />
              </div>
            </div>
            <div style={{ marginBottom: 16 }} />

            <label style={S.label}>Email address</label>
            <input style={S.input} type="email" placeholder="name@guc.edu.eg"
              value={regEmail} onChange={e => { setRegEmail(e.target.value); setRegError(''); }} />

            <label style={S.label}>Password</label>
            <div style={{ position: 'relative', marginBottom: 16 }}>
              <input style={{ ...S.input, marginBottom: 0, paddingRight: 44 }}
                type={showRegPass ? 'text' : 'password'} placeholder="Choose a password"
                value={regPass} onChange={e => { setRegPass(e.target.value); setRegError(''); }} />
              <button style={S.eyeBtn} onClick={() => setShowRegPass(p => !p)} tabIndex={-1} type="button">
                {showRegPass ? '🙈' : '👁️'}
              </button>
            </div>

            <label style={S.label}>Confirm Password</label>
            <input style={S.input} type="password" placeholder="Re-enter password"
              value={regConfPass}
              onChange={e => { setRegConfPass(e.target.value); setRegError(''); }}
              onKeyPress={e => e.key === 'Enter' && handleRegister()} />

            {regError   && <div style={S.errorBox}><span style={{ marginRight: 6 }}>⚠️</span>{regError}</div>}
            {regSuccess && <div style={S.successBox}><span style={{ marginRight: 6 }}>✅</span>{regSuccess}</div>}

            <button style={S.btnPrimary} onClick={handleRegister}>Create Account →</button>
            <div style={{ textAlign: 'center', marginTop: 12 }}>
              <button style={S.linkBtn} onClick={() => goTo(VIEW.LOGIN)}>← Back to Sign In</button>
            </div>
          </div>
        )}

        {/* ══ FORGOT PASSWORD ══ */}
        {view === VIEW.FORGOT && (
          <div style={S.card}>
            {/* Step indicator */}
            <div style={S.stepRow}>
              {['Email', 'OTP', 'Reset'].map((label, i) => {
                const keys = [FP_STEP.EMAIL, FP_STEP.OTP, FP_STEP.RESET];
                const cur  = keys.indexOf(fpStep);
                const done = i < cur; const active = i === cur;
                return (
                  <React.Fragment key={label}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%',
                        backgroundColor: done ? '#10b981' : active ? '#3b82f6' : '#e2e8f0',
                        color: done || active ? 'white' : '#94a3b8',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>
                        {done ? '✓' : i + 1}
                      </div>
                      <span style={{ fontSize: 11, color: active ? '#3b82f6' : '#94a3b8', fontWeight: active ? 600 : 400 }}>{label}</span>
                    </div>
                    {i < 2 && <div style={{ flex: 1, height: 2, backgroundColor: done ? '#10b981' : '#e2e8f0', marginBottom: 20 }} />}
                  </React.Fragment>
                );
              })}
            </div>

            {fpStep === FP_STEP.EMAIL && (
              <>
                <h2 style={S.cardTitle}>Forgot Password</h2>
                <p style={S.cardSub}>Enter your registered email and we'll send you a one-time code.</p>
                <label style={S.label}>Email address</label>
                <input style={S.input} type="email" placeholder="your@email.com"
                  value={fpEmail} onChange={e => { setFpEmail(e.target.value); setFpError(''); }}
                  onKeyPress={e => e.key === 'Enter' && handleSendOtp()} />
                {fpError && <div style={S.errorBox}><span style={{ marginRight: 6 }}>⚠️</span>{fpError}</div>}
                <button style={S.btnPrimary} onClick={handleSendOtp}>Send OTP →</button>
              </>
            )}

            {fpStep === FP_STEP.OTP && (
              <>
                <h2 style={S.cardTitle}>Enter OTP</h2>
                <p style={S.cardSub}>A 6-digit code was sent to <strong>{fpEmail}</strong>.</p>
                {fpInfo && <div style={S.infoBox}><span style={{ marginRight: 6 }}>📨</span>{fpInfo}</div>}
                <label style={S.label}>One-Time Password</label>
                <input style={{ ...S.input, letterSpacing: 6, fontSize: 20, textAlign: 'center' }}
                  type="text" maxLength={6} placeholder="······"
                  value={fpOtpInput}
                  onChange={e => { setFpOtpInput(e.target.value.replace(/\D/g, '')); setFpError(''); }}
                  onKeyPress={e => e.key === 'Enter' && handleVerifyOtp()} />
                {fpError && <div style={S.errorBox}><span style={{ marginRight: 6 }}>⚠️</span>{fpError}</div>}
                <button style={S.btnPrimary} onClick={handleVerifyOtp}>Verify OTP →</button>
                <div style={{ textAlign: 'center', marginTop: 10 }}>
                  <button style={S.linkBtn} onClick={() => { setFpStep(FP_STEP.EMAIL); setFpInfo(''); setFpError(''); }}>
                    ← Back / Resend
                  </button>
                </div>
              </>
            )}

            {fpStep === FP_STEP.RESET && (
              <>
                <h2 style={S.cardTitle}>Set New Password</h2>
                <p style={S.cardSub}>Choose a strong new password for your account.</p>
                {fpInfo && <div style={S.successBox}><span style={{ marginRight: 6 }}>✅</span>{fpInfo}</div>}
                <label style={S.label}>New Password</label>
                <div style={{ position: 'relative', marginBottom: 16 }}>
                  <input style={{ ...S.input, marginBottom: 0, paddingRight: 44 }}
                    type={showFpPass ? 'text' : 'password'} placeholder="Enter new password"
                    value={fpNewPass} onChange={e => { setFpNewPass(e.target.value); setFpError(''); }} />
                  <button style={S.eyeBtn} onClick={() => setShowFpPass(p => !p)} tabIndex={-1} type="button">
                    {showFpPass ? '🙈' : '👁️'}
                  </button>
                </div>
                <label style={S.label}>Confirm Password</label>
                <input style={S.input} type="password" placeholder="Re-enter new password"
                  value={fpConfPass}
                  onChange={e => { setFpConfPass(e.target.value); setFpError(''); }}
                  onKeyPress={e => e.key === 'Enter' && handleResetPassword()} />
                {fpError && <div style={S.errorBox}><span style={{ marginRight: 6 }}>⚠️</span>{fpError}</div>}
                <button style={S.btnPrimary} onClick={handleResetPassword}>Update Password ✓</button>
              </>
            )}

            {fpStep !== FP_STEP.RESET && (
              <div style={{ textAlign: 'center', marginTop: 8 }}>
                <button style={S.linkBtn} onClick={() => goTo(VIEW.LOGIN)}>← Back to Sign In</button>
              </div>
            )}
          </div>
        )}

        {/* Info pills */}
        <div style={S.pillsRow}>
          {[
            { icon: '🎒', label: 'Students',    note: '@guc.edu.eg'   },
            { icon: '🎓', label: 'Instructors', note: '@guc.edu.eg'   },
            { icon: '🏢', label: 'Employers',   note: 'Company email' },
            { icon: '🛡️', label: 'Admins',      note: '@guc.edu.eg'   },
          ].map(r => (
            <div key={r.label} style={S.pill}>
              <span style={{ fontSize: 20 }}>{r.icon}</span>
              <div>
                <div style={S.pillLabel}>{r.label}</div>
                <div style={S.pillNote}>{r.note}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const S = {
  page:        { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f4ff', fontFamily: 'system-ui, -apple-system, sans-serif', padding: 24, position: 'relative', overflow: 'hidden' },
  bgCircle1:   { position: 'fixed', top: -120, right: -120, width: 400, height: 400, borderRadius: '50%', backgroundColor: 'rgba(59,130,246,0.08)', pointerEvents: 'none' },
  bgCircle2:   { position: 'fixed', bottom: -100, left: -100, width: 350, height: 350, borderRadius: '50%', backgroundColor: 'rgba(16,185,129,0.07)', pointerEvents: 'none' },
  bgCircle3:   { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 800, borderRadius: '50%', backgroundColor: 'rgba(139,92,246,0.03)', pointerEvents: 'none' },
  container:   { maxWidth: 480, width: '100%', position: 'relative', zIndex: 1 },
  header:      { textAlign: 'center', marginBottom: 32 },
  logoRow:     { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginBottom: 8 },
  logoIcon:    { fontSize: 52 },
  title:       { margin: '0 0 4px', color: '#0f172a', fontSize: 28, fontWeight: 800, letterSpacing: -0.5, textAlign: 'left' },
  subtitle:    { margin: 0, color: '#64748b', fontSize: 14, textAlign: 'left' },
  card:        { backgroundColor: 'white', borderRadius: 20, padding: '32px 36px', boxShadow: '0 8px 40px rgba(0,0,0,0.08)', border: '1px solid #e8edf5', marginBottom: 20 },
  cardTitle:   { margin: '0 0 6px', color: '#0f172a', fontSize: 22, fontWeight: 700 },
  cardSub:     { margin: '0 0 24px', color: '#64748b', fontSize: 14, lineHeight: 1.5 },
  label:       { display: 'block', fontSize: 13, fontWeight: 600, color: '#475569', marginBottom: 6 },
  input:       { width: '100%', padding: '11px 14px', marginBottom: 16, borderRadius: 10, border: '1.5px solid #cbd5e1', backgroundColor: '#fafbfd', color: '#1e293b', fontSize: 14, boxSizing: 'border-box', outline: 'none' },
  eyeBtn:      { position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, padding: 4 },
  errorBox:    { backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', borderRadius: 8, padding: '10px 14px', fontSize: 13, marginBottom: 16, display: 'flex', alignItems: 'center' },
  infoBox:     { backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', color: '#1d4ed8', borderRadius: 8, padding: '10px 14px', fontSize: 13, marginBottom: 16, display: 'flex', alignItems: 'flex-start' },
  successBox:  { backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d', borderRadius: 8, padding: '10px 14px', fontSize: 13, marginBottom: 16, display: 'flex', alignItems: 'center' },
  btnPrimary:  { width: '100%', padding: '13px 0', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', marginBottom: 4, letterSpacing: 0.2 },
  linkBtn:     { background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: 13, fontWeight: 600, padding: 0, textDecoration: 'underline' },
  linksRow:    { display: 'flex', justifyContent: 'space-between', marginTop: 12, marginBottom: 4 },
  nameRow:     { display: 'flex', gap: 12 },
  roleRow:     { display: 'flex', gap: 10, marginBottom: 20 },
  roleBtn:     { flex: 1, padding: '10px 0', borderRadius: 10, border: '2px solid #e2e8f0', backgroundColor: 'white', color: '#64748b', cursor: 'pointer', fontWeight: 600, fontSize: 14 },
  roleBtnActive: { border: '2px solid #3b82f6', backgroundColor: '#eff6ff', color: '#1d4ed8' },
  hint:        { margin: '12px 0 0', fontSize: 12, color: '#94a3b8', textAlign: 'center', lineHeight: 1.5 },
  stepRow:     { display: 'flex', alignItems: 'center', marginBottom: 24 },
  pillsRow:    { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
  pill:        { backgroundColor: 'white', borderRadius: 12, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, border: '1px solid #e8edf5', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
  pillLabel:   { fontSize: 13, fontWeight: 600, color: '#1e293b' },
  pillNote:    { fontSize: 11, color: '#94a3b8', marginTop: 1 },
};