import { useEffect, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useNavigate, useParams } from "react-router-dom";
import {
  categories, STUDENT_JOB_CATEGORY, getApplications, getCurrentUser, getJobs, getUsers,
  isValidEmail, logout, readStore, writeStore
} from "./data.js";

const cash = (amount) => `RWF ${Number(amount || 0).toLocaleString()}`;
const jobPay = (job) => job.payType === "hourly"
  ? `${cash(job.hourlyRate)} / hour`
  : cash(job.budget);
const isStudentJob = (job) => job.studentFriendly || job.category === STUDENT_JOB_CATEGORY;

function useRefresh() {
  const [, update] = useState(0);
  return () => update((value) => value + 1);
}

function Navbar({ theme, toggleTheme }) {
  const links = [
    ["/", "Home"], ["/jobs", "Jobs"], ["/pricing", "Pricing"], ["/login", "Login"],
    ["/register", "Register"], ["/dashboard", "Dashboard"],
    ["/about", "About"], ["/contact", "Contact"]
  ];
  return <nav className="navbar"><div className="nav-container">
    <Link to="/" className="nav-brand">🤝 ConnectWork</Link>
    <ul className="nav-menu">{links.map(([path, label]) => <li key={path}>
      <Link to={path} className={window.location.pathname === path ? "active" : ""}>{label}</Link>
    </li>)}</ul>
    <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme" aria-label="Toggle color theme">
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  </div></nav>;
}

function Footer() {
  return <footer>ConnectWork — built to connect skills with opportunity. <Link to="/register">Get started</Link></footer>;
}

function Field({ label, id, error, ...props }) {
  return <div className="form-group"><label htmlFor={id}>{label}</label><input id={id} {...props} />
    {error && <p className="error-text">{error}</p>}</div>;
}

function JobCard({ job, applied, showApply }) {
  return <li className="job-card"><div className="job-card-top"><div>
    <div className="job-title">{job.title}</div>
    <div className="job-meta"><span className="job-tag">{job.category}</span>
      {job.company || "Independent client"} · {job.location || "Location not specified"}
      {isStudentJob(job) && <span className="status-badge status-accepted">Student-friendly</span>}
    </div>
  </div><div className="job-budget">{jobPay(job)}</div></div>
    <p className="job-desc">{job.description || job.desc || ""}</p>
    <div className="job-actions"><Link className="btn btn-outline" to={`/jobs/${encodeURIComponent(job.id)}`}>View details</Link>
      {showApply && (applied ? <span className="status-badge status-pending">Already applied</span>
        : <Link className="btn" to={`/jobs/${encodeURIComponent(job.id)}#apply`}>Apply</Link>)}
    </div>
  </li>;
}

function JobList({ jobs, showApply = false, appliedIds = new Set() }) {
  return <ul className="job-list">{jobs.length ? jobs.map((job) =>
    <JobCard key={job.id} job={job} showApply={showApply} applied={appliedIds.has(String(job.id))} />
  ) : <li className="empty-note">No jobs match your search. Try another keyword or category.</li>}</ul>;
}

function JobTypeToggle({ studentOnly, setStudentOnly }) {
  return <div className="job-type-toggle" role="group" aria-label="Filter job type">
    <button type="button" className={`btn ${studentOnly ? "btn-outline" : ""}`}
      aria-pressed={!studentOnly} onClick={() => setStudentOnly(false)}>All jobs</button>
    <button type="button" className={`btn ${studentOnly ? "" : "btn-outline"}`}
      aria-pressed={studentOnly} onClick={() => setStudentOnly(true)}>Student part-time</button>
    <p>Hourly-paid roles with flexible shifts designed to fit around classes.</p>
  </div>;
}

function JobFilters({ keyword, setKeyword, category, setCategory, studentOnly, setStudentOnly }) {
  return <>
    <JobTypeToggle studentOnly={studentOnly} setStudentOnly={setStudentOnly} />
    <div className="job-filters" role="search">
    <div className="form-group"><label htmlFor="jobSearch">Search jobs</label>
      <input id="jobSearch" type="search" value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="Role, company, location, or skill" />
    </div>
    <div className="form-group"><label htmlFor="categoryFilter">Category</label>
      <select id="categoryFilter" value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="">All categories</option>{[...categories, STUDENT_JOB_CATEGORY].map((item) => <option key={item}>{item}</option>)}
      </select>
    </div>
    </div>
  </>;
}

function filteredJobs(keyword, category, studentOnly = false) {
  const query = keyword.trim().toLowerCase();
  return getJobs().filter((job) => {
    const text = [job.title, job.company, job.location, job.description, job.requirements, job.category].join(" ").toLowerCase();
    return (!query || text.includes(query)) && (!category || job.category === category)
      && (!studentOnly || isStudentJob(job));
  }).sort((a, b) => new Date(b.postedAt || 0) - new Date(a.postedAt || 0));
}

function Jobs() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [studentOnly, setStudentOnly] = useState(false);
  const user = getCurrentUser();
  const appliedIds = new Set(getApplications()
    .filter((app) => user && app.freelancerEmail === user.email)
    .map((app) => String(app.jobId)));
  return <main className="page-content page-wide"><div className="page-intro">
    <p className="eyebrow">Find your next opportunity</p><h1>Browse open jobs</h1>
    <p>Search by role, company, location, or skill—or browse hourly student jobs with flexible shifts.</p>
  </div><JobFilters {...{ keyword, setKeyword, category, setCategory, studentOnly, setStudentOnly }} />
    <JobList jobs={filteredJobs(keyword, category, studentOnly)} showApply={user?.role === "freelancer"} appliedIds={appliedIds} />
  </main>;
}

function Home() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [studentOnly, setStudentOnly] = useState(false);
  const featureCards = [[" ", "Fast Posting", "Jobs go live instantly, no approval wait."],
    ["", "Simple Applications", "One click to apply, no lengthy forms."],
    ["", "Clear Status", "Know exactly where every application stands."]];
  return <>
    <section className="hero"><div className="hero-text"><h1>Find Work. Hire Talent.</h1>
      <p className="tagline">One platform, two sides of the same goal.</p>
      <p>ConnectWork connects freelancers with clients who need work done — post a job in minutes, or browse open work and apply with a click. No middlemen, no complicated process.</p>
      <div className="btn-row"><Link to="/register" className="btn">Get Started Free</Link>
        <Link to="/login" className="btn btn-outline">I already have an account</Link></div>
    </div><div className="hero-illustration-wrap"><svg className="hero-illustration" viewBox="0 0 600 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two people connecting over work">
      <ellipse cx="300" cy="250" rx="270" ry="200" fill="var(--card-bg)" />
      <rect x="90" y="330" width="420" height="16" rx="4" fill="#163b37" />
      <rect x="245" y="265" width="110" height="72" rx="5" fill="#0f2b28" />
      <rect x="252" y="272" width="96" height="56" rx="2" fill="var(--primary)" opacity=".3" />
      <rect x="232" y="337" width="136" height="9" rx="3" fill="#0a1e1b" />
      <circle cx="175" cy="235" r="26" fill="#e8b48a" />
      <path d="M151 229q0-28 24-28t24 28q-8-12-24-12t-24 12zm-21 101q8-55 45-55t45 55z" fill="var(--primary)" />
      <circle cx="425" cy="235" r="26" fill="#c98a5e" />
      <path d="M401 227q0-26 24-26t24 26q-8-10-24-10t-24 10zm-21 103q8-55 45-55t45 55z" fill="var(--accent)" />
      <circle cx="300" cy="283" r="7" fill="var(--accent)" />
    </svg></div></section>
    <main className="page-content page-wide home-jobs"><div className="page-intro">
      <p className="eyebrow">Work that fits your skills</p><h2>Explore opportunities</h2>
      <p>Search roles and categories, or find hourly part-time work that fits around your classes.</p>
      <Link to="/jobs" className="text-link">Browse all jobs →</Link>
    </div><JobFilters {...{ keyword, setKeyword, category, setCategory, studentOnly, setStudentOnly }} />
      <JobList jobs={filteredJobs(keyword, category, studentOnly)} />
    </main>
    <div className="role-grid"><div className="role-card"><div className="role-icon"></div><h3>For Freelancers</h3>
      <p>Browse open jobs, apply in seconds, and track every application in one place.</p></div>
      <div className="role-card"><div className="role-icon"></div><h3>For Clients</h3>
        <p>Post a job, review applicants, and hire the right person — no back and forth.</p></div></div>
    <div className="feature-grid">{featureCards.map(([icon, title, text]) =>
      <div className="feature-card" key={title}><div className="emoji">{icon}</div><h4>{title}</h4><p>{text}</p></div>)}</div>
  </>;
}

function Login() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const formRef = useRef(null);
  useEffect(() => { getUsers(); }, []);
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const submittedEmail = String(data.get("email")).trim();
    const submittedPassword = String(data.get("password"));
    const next = {};
    if (!submittedEmail) next.email = "Email is required.";
    else if (!isValidEmail(submittedEmail)) next.email = "Enter a valid email address.";
    if (!submittedPassword) next.password = "Password is required.";
    const user = Object.keys(next).length ? null : getUsers().find((item) =>
      item.email.toLowerCase() === submittedEmail.toLowerCase() && item.password === submittedPassword);
    if (!user && !Object.keys(next).length) next.password = "Incorrect email or password.";
    setErrors(next);
    if (Object.keys(next).length) return;
    localStorage.setItem("cw_loggedInUser", user.email);
    localStorage.setItem("cw_loggedInRole", user.role);
    setMessage("Logged in!");
    navigate("/dashboard");
  }
  return <main className="page-content center"><h1>Welcome Back</h1>
    <p>Log in to continue to your dashboard.</p>
    <form className="auth-form" ref={formRef} onSubmit={submit} noValidate>
      <Field label="Email" id="loginEmail" name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" error={errors.email} />
      <Field label="Password" id="loginPassword" name="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" error={errors.password} />
      <button type="submit" className="btn">Login</button>
      <button type="button" className="btn btn-outline" onClick={() => {
        setEmail("admin@connectwork.com");
        setPassword("admin123");
        window.setTimeout(() => formRef.current?.requestSubmit(), 0);
      }}>Login as Admin</button>
      <p className="success-text" role="status">{message}</p>
    </form>
  </main>;
}

function Register() {
  const [role, setRole] = useState("freelancer");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    const confirm = String(data.get("confirmPassword"));
    const next = {};
    if (!name) next.name = "Full name is required.";
    if (!email) next.email = "Email is required.";
    else if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    else if (getUsers().some((user) => user.email.toLowerCase() === email.toLowerCase())) next.email = "An account with this email already exists.";
    if (!password) next.password = "Password is required.";
    else if (password.length < 6) next.password = "Password must be at least 6 characters.";
    if (!confirm || confirm !== password) next.confirmPassword = "Passwords do not match.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const users = getUsers();
    users.push({ name, email, password, role, profile: { location: "", skills: "", education: "", experience: "" } });
    writeStore("cw_users", users);
    setMessage("Account created! Redirecting to login...");
    window.setTimeout(() => navigate("/login"), 1000);
  }
  return <main className="page-content center"><h1>Join ConnectWork</h1>
    <p>Choose how you'll use ConnectWork, then create your account.</p>
    <div className="role-grid" style={{ marginTop: "1.5rem" }}>
      {[
        ["freelancer", "💼", "I'm a Freelancer", "I want to find work and apply to jobs."],
        ["client", "🏢", "I'm a Client", "I want to post jobs and hire freelancers."]
      ].map(([value, icon, title, text]) => <button type="button" key={value}
        className={`role-card ${role === value ? "selected" : ""}`} aria-pressed={role === value}
        onClick={() => setRole(value)}><div className="role-icon">{icon}</div><h3>{title}</h3><p>{text}</p>
      </button>)}
    </div>
    <form className="auth-form" onSubmit={submit} noValidate>
      <Field label="Full name" id="registerName" name="name" type="text" error={errors.name} />
      <Field label="Email" id="registerEmail" name="email" type="email" placeholder="you@example.com" error={errors.email} />
      <Field label="Password" id="registerPassword" name="password" type="password" placeholder="••••••••" error={errors.password} />
      <Field label="Confirm Password" id="confirmPassword" name="confirmPassword" type="password" placeholder="••••••••" error={errors.confirmPassword} />
      <button type="submit" className="btn">Create Account</button><p className="success-text" role="status">{message}</p>
    </form>
  </main>;
}

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const refresh = useRefresh();
  const job = getJobs().find((item) => String(item.id) === id);
  const user = getCurrentUser();
  if (!job) return <main className="page-content"><h1>Job not found</h1>
    <p>This listing may have been removed.</p><Link className="btn" to="/jobs">Browse jobs</Link></main>;
  const alreadyApplied = getApplications().some((app) =>
    String(app.jobId) === String(job.id) && app.freelancerEmail === user?.email);
  function apply(event) {
    event.preventDefault();
    const coverLetter = String(new FormData(event.currentTarget).get("coverLetter")).trim();
    if (!coverLetter || !user) return;
    const applications = getApplications();
    if (applications.some((app) => String(app.jobId) === String(job.id) && app.freelancerEmail === user.email)) {
      refresh();
      return;
    }
    applications.push({ id: Date.now(), jobId: job.id, freelancerEmail: user.email, coverLetter, status: "pending", createdAt: new Date().toISOString() });
    writeStore("cw_applications", applications);
    navigate("/dashboard");
  }
  const posted = job.postedAt && !Number.isNaN(new Date(job.postedAt).getTime())
    ? new Date(job.postedAt).toLocaleDateString() : "Recently posted";
  return <main className="page-content page-wide"><Link to="/jobs" className="back-link">← Back to jobs</Link>
    <article className="job-detail-card"><span className="job-tag">{job.category}</span>
      {isStudentJob(job) && <span className="status-badge status-accepted">Student-friendly · Part-time</span>}
      <h1>{job.title}</h1><p className="job-meta">{job.company || "Independent client"} · {job.location || "Location not specified"} · Posted {posted}</p>
      <div className="job-budget">{jobPay(job)}</div><div className="section-heading">About the role</div>
      <p>{job.description || job.desc || ""}</p><div className="section-heading">Requirements</div>
      <p>{job.requirements || "Discuss requirements with the client."}</p>
      <div className="section-heading">Responsibilities</div><p>{job.responsibilities || "Responsibilities will be agreed with the client."}</p>
      <div className="section-heading">How to apply</div>
      <p>Submit your application through ConnectWork. The client will review it from their dashboard.</p>
      {user?.role === "freelancer" ? (alreadyApplied
        ? <div className="insight-box">You have already applied to this job.</div>
        : <form className="auth-form form-wide" id="apply" onSubmit={apply}>
          <div className="section-heading">Apply for this job</div><div className="form-group">
            <label htmlFor="coverLetter">Tell the client why you're a good fit</label>
            <textarea id="coverLetter" name="coverLetter" rows="5" required maxLength="2000"
              placeholder="Introduce yourself and describe relevant experience..." />
          </div><button className="btn" type="submit">Send application</button>
        </form>)
        : !user ? <><div className="insight-box">Create an account or log in as a freelancer to apply.</div>
          <div className="btn-row"><Link className="btn" to="/register">Create an account</Link>
            <Link className="btn btn-outline" to="/login">Log in</Link></div></>
          : <div className="insight-box">Client accounts can review and manage job applications from the dashboard.</div>}
    </article>
  </main>;
}

function About() {
  return <main className="page-content"><h1>About ConnectWork</h1>
    <p>ConnectWork is a two-sided platform connecting freelancers with clients who need work done. Clients post jobs describing what they need and a budget; freelancers can search by keyword and category, review job requirements, and apply with a message.</p>
    <p>Once a freelancer applies, the client can review their application and either accept or decline it. Both sides can track status from their own dashboard — pending, accepted, or declined.</p>
    <p>This version runs entirely in your browser using local storage. It demonstrates registering as either role, posting jobs, applying, and managing applications without a backend or database.</p>
    <p>Profile details, account information, job listings, applications, and contact messages stay in this browser. This frontend demo does not provide server-side authentication, send email, or synchronize data between devices.</p>
  </main>;
}

function Pricing() {
  return <main className="page-content pricing-page">
    <div className="page-intro center">
      <p className="eyebrow">Simple, one-time access</p>
      <h1>Find work that fits your goals</h1>
      <p>One proposed payment for job seekers to explore opportunities and apply.</p>
    </div>
    <section className="pricing-card" aria-labelledby="pricingPlanTitle">
      <span className="job-tag">Job seeker access</span>
      <h2 id="pricingPlanTitle">One-time access</h2>
      <p className="pricing-price">RWF 5,000 <span>once</span></p>
      <p>Designed for students and other job seekers looking for their next opportunity.</p>
      <ul className="pricing-benefits">
        <li>Browse all available job listings</li>
        <li>Find hourly student part-time work</li>
        <li>Apply to jobs and track applications</li>
      </ul>
      <button className="btn pricing-button" type="button" disabled>Payments coming soon</button>
      <Link className="pricing-browse-link" to="/jobs">Browse jobs without paying</Link>
    </section>
  </main>;
}

function Contact() {
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const text = String(data.get("message")).trim();
    const next = {};
    if (!name) next.name = "Please enter your name.";
    if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (!text) next.message = "Please enter a message.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const messages = readStore("cw_contactMessages", []);
    messages.push({ id: Date.now(), name, email, subject: String(data.get("subject")).trim(), message: text, createdAt: new Date().toISOString() });
    writeStore("cw_contactMessages", messages);
    event.currentTarget.reset();
    setMessage("Your message has been saved in this browser. This demo does not send email.");
  }
  return <main className="page-content center"><p className="eyebrow">We're here to help</p>
    <h1>Contact ConnectWork</h1><p>Send the team a message using the form below.</p>
    <form className="auth-form form-wide" onSubmit={submit} noValidate>
      <Field label="Your name" id="contactName" name="name" type="text" error={errors.name} />
      <Field label="Email" id="contactEmail" name="email" type="email" error={errors.email} />
      <Field label="Subject" id="contactSubject" name="subject" type="text" />
      <div className="form-group"><label htmlFor="contactMessage">Message</label>
        <textarea id="contactMessage" name="message" rows="6" required maxLength="2000" />
        {errors.message && <p className="error-text">{errors.message}</p>}</div>
      <button className="btn" type="submit">Send message</button>
      <p className="success-text" role="status">{message}</p>
    </form>
  </main>;
}

function Profile() {
  const user = getCurrentUser();
  const [photo, setPhoto] = useState(user?.profile?.photo || "");
  const [photoError, setPhotoError] = useState("");
  const [nameError, setNameError] = useState("");
  const [message, setMessage] = useState("");
  if (!user) return <Navigate to="/login" replace />;
  function loadPhoto(event) {
    const file = event.target.files?.[0];
    setPhotoError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) { setPhotoError("Choose an image file."); return; }
    if (file.size > 1024 * 1024) { setPhotoError("Choose an image smaller than 1 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string"
      ? setPhoto(reader.result) : setPhotoError("The image could not be loaded. Please try another file.");
    reader.onerror = () => setPhotoError("The image could not be loaded. Please try another file.");
    reader.readAsDataURL(file);
  }
  function save(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    if (!name) { setNameError("Full name is required."); return; }
    setNameError("");
    const users = getUsers();
    const index = users.findIndex((item) => item.email.toLowerCase() === user.email.toLowerCase());
    if (index < 0) { setMessage("Your account could not be found. Please log in again."); return; }
    users[index] = { ...users[index], name, profile: {
      location: String(data.get("location")).trim(), skills: String(data.get("skills")).trim(),
      education: String(data.get("education")).trim(), experience: String(data.get("experience")).trim(), photo
    } };
    writeStore("cw_users", users);
    setMessage("Profile saved.");
  }
  return <main className="page-content"><Link className="back-link" to="/dashboard">← Back to dashboard</Link>
    <p className="eyebrow">Make a great first impression</p><h1>Your profile</h1>
    <p>Share your photo, skills, education, and experience with clients.</p>
    <form className="auth-form form-wide" onSubmit={save}>
      <div className="profile-photo-field">{photo && <img src={photo} className="profile-photo-preview" alt="Profile photo preview" />}
        <div className="form-group"><label htmlFor="profilePhoto">Profile photo</label>
          <input id="profilePhoto" type="file" accept="image/*" onChange={loadPhoto} />
          <p className="form-note">Choose an image up to 1 MB. It stays in this browser.</p>
          {photoError && <p className="error-text" role="alert">{photoError}</p>}
        </div>
      </div>
      <Field label="Full name" id="profileName" name="name" defaultValue={user.name || ""} required maxLength="100" error={nameError} />
      <Field label="Location" id="profileLocation" name="location" defaultValue={user.profile?.location || ""} maxLength="100" placeholder="City, country or Remote" />
      <div className="form-group"><label htmlFor="profileSkills">Skills</label><textarea id="profileSkills" name="skills" rows="3" defaultValue={user.profile?.skills || ""} maxLength="1000" placeholder="Add skills separated by commas" /></div>
      <div className="form-group"><label htmlFor="profileEducation">Education</label><textarea id="profileEducation" name="education" rows="3" defaultValue={user.profile?.education || ""} maxLength="1000" /></div>
      <div className="form-group"><label htmlFor="profileExperience">Experience</label><textarea id="profileExperience" name="experience" rows="5" defaultValue={user.profile?.experience || ""} maxLength="2000" /></div>
      <button className="btn" type="submit">Save profile</button><p className="success-text" role="status">{message}</p>
    </form>
  </main>;
}

function DashboardProfile({ user }) {
  const profile = user.profile || {};
  const role = user.role;
  const initials = user.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const skills = (profile.skills || "").split(",").map((skill) => skill.trim()).filter(Boolean);
  return <section className="dashboard-profile" aria-labelledby="dashboardProfileTitle">
    <div className="dashboard-profile-cover"><div className="profile-avatar">
      {profile.photo ? <img className="profile-avatar-image" src={profile.photo} alt={`${user.name}'s profile`} /> : <span>{initials || "?"}</span>}
    </div><div className="profile-cover-copy"><p className="eyebrow">Your profile</p>
      <h2 id="dashboardProfileTitle">{user.name}</h2>
      <p>{role === "admin" ? "Admin" : role === "client" ? "Client" : "Freelancer"} · {profile.location || "Add your location"}</p>
    </div><Link className="btn btn-outline profile-edit-link" to="/profile">Edit profile</Link></div>
    <div className="dashboard-profile-details">
      <div><h3>About you</h3><p>{profile.experience || "Add your experience and tell clients what you do."}</p></div>
      <div><h3>Skills</h3>{skills.length ? <div className="profile-skill-list">
        {skills.map((skill) => <span className="job-tag" key={skill}>{skill}</span>)}
      </div> : <p>Add your skills to make your profile stand out.</p>}</div>
      <div><h3>Education</h3><p>{profile.education || "Add your education, qualifications, or courses."}</p></div>
      <div><h3>Account</h3><p>{user.email}</p></div>
    </div>
  </section>;
}

function Stat({ value, label }) {
  return <div className="stat-card"><h3>{value}</h3><p>{label}</p></div>;
}

function Dashboard() {
  const user = getCurrentUser();
  const navigate = useNavigate();
  const refresh = useRefresh();
  const [jobType, setJobType] = useState("project");
  useEffect(() => {
    if (!user || localStorage.getItem("cw_loggedInRole") !== user.role) logout();
  }, [user]);
  if (!user || localStorage.getItem("cw_loggedInRole") !== user.role) {
    return <Navigate to="/login" replace />;
  }
  const jobs = getJobs();
  const applications = getApplications();
  const firstName = user.name.split(" ")[0];
  function signOut() {
    logout();
    navigate("/login");
  }
  if (user.role === "admin") {
    const users = getUsers();
    return <main className="page-content page-wide"><h1>Welcome, {firstName}</h1>
      <p>Monitor registered users and platform activity.</p><DashboardProfile user={user} />
      <div className="stat-grid">
        <Stat value={users.length} label="Total users" />
        <Stat value={users.filter((item) => item.role === "freelancer").length} label="Freelancers" />
        <Stat value={users.filter((item) => item.role === "client").length} label="Clients" />
        <Stat value={jobs.length} label="Jobs" />
        <Stat value={applications.length} label="Applications" />
      </div>
      <div className="section-heading">User overview</div>
      <div className="table-wrap"><table className="admin-table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
        <tbody>{users.map((item) => <tr key={item.email}>
          <td>{item.name}</td><td>{item.email}</td>
          <td><span className={`status-badge status-${item.role}`}>{item.role}</span></td>
          <td>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "Existing account"}</td>
        </tr>)}</tbody>
      </table></div>
      <div className="dashboard-actions"><button type="button" className="btn btn-outline" onClick={signOut}>Logout</button></div>
    </main>;
  }
  if (user.role === "client") {
    const myJobs = jobs.filter((job) => job.postedBy === user.email);
    const myApplications = applications.filter((app) =>
      myJobs.some((job) => String(job.id) === String(app.jobId)));
    function postJob(event) {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const amount = Number(data.get("payAmount"));
      if (!Number.isFinite(amount) || amount <= 0) return;
      const studentFriendly = jobType === "student-part-time";
      const updated = getJobs();
      updated.unshift({
        id: Date.now(), title: String(data.get("title")).trim(),
        category: studentFriendly ? STUDENT_JOB_CATEGORY : String(data.get("category")),
        budget: amount,
        ...(studentFriendly ? { studentFriendly: true, payType: "hourly", hourlyRate: amount } : {}),
        company: String(data.get("company")).trim(), location: String(data.get("location")).trim(),
        description: String(data.get("description")).trim(),
        requirements: String(data.get("requirements")).trim(),
        responsibilities: String(data.get("responsibilities")).trim(),
        postedBy: user.email, postedAt: new Date().toISOString()
      });
      writeStore("cw_jobs", updated);
      refresh();
    }
    function updateStatus(id, status) {
      writeStore("cw_applications", getApplications().map((app) =>
        app.id === id ? { ...app, status } : app));
      refresh();
    }
    return <main className="page-content page-wide"><h1>Welcome, {firstName}</h1>
      <p>Manage your job postings and review applicants.</p><DashboardProfile user={user} />
      <div className="stat-grid"><Stat value={myJobs.length} label="Jobs Posted" />
        <Stat value={myApplications.length} label="Total Applicants" />
        <Stat value={myApplications.filter((app) => app.status === "accepted").length} label="Hires Made" />
      </div>
      <div className="section-heading">Post a New Job</div>
      <form className="auth-form form-wide" onSubmit={postJob}><div className="form-grid">
        <Field label="Job title" id="jobTitle" name="title" required maxLength="100" placeholder="e.g. Build a landing page" />
        <div className="form-group"><label htmlFor="jobType">Job type</label><select id="jobType" value={jobType} onChange={(event) => setJobType(event.target.value)}>
          <option value="project">Project / fixed budget</option>
          <option value="student-part-time">Student part-time / hourly</option>
        </select></div>
        {jobType === "project" && <div className="form-group"><label htmlFor="jobCategory">Category</label><select id="jobCategory" name="category">
          {categories.map((item) => <option key={item}>{item}</option>)}</select></div>}
        <Field label="Company" id="jobCompany" name="company" required maxLength="100" defaultValue={user.profile?.company || user.name} />
        <Field label="Location" id="jobLocation" name="location" required maxLength="100" placeholder="Kigali, Rwanda or Remote" />
        <Field label={jobType === "student-part-time" ? "Hourly pay (RWF per hour)" : "Budget (RWF)"} id="jobPayAmount" name="payAmount" type="number" min="1" required placeholder={jobType === "student-part-time" ? "e.g. 2000" : "e.g. 50000"} />
        <div className="form-group"><label htmlFor="jobRequirements">Requirements</label><textarea id="jobRequirements" name="requirements" required maxLength="1200" placeholder="Skills and experience needed" /></div>
      </div><div className="form-group"><label htmlFor="jobDesc">Job description</label>
        <textarea id="jobDesc" name="description" required maxLength="2000" placeholder="Describe the work..." /></div>
        <div className="form-group"><label htmlFor="jobResponsibilities">Responsibilities</label>
          <textarea id="jobResponsibilities" name="responsibilities" required maxLength="1200" placeholder="What will the freelancer do?" /></div>
        <button type="submit" className="btn">Post job</button>
      </form>
      <div className="section-heading">Your Postings</div>
      <ul className="job-list">{myJobs.length ? myJobs.map((job) => {
        const applicants = applications.filter((app) => String(app.jobId) === String(job.id));
        return <li className="job-card" key={job.id}>
          <div className="job-card-top"><div><div className="job-title">{job.title}</div>
            <div className="job-meta"><span className="job-tag">{job.category}</span>
              {applicants.length} applicant{applicants.length === 1 ? "" : "s"}</div></div>
            <div className="job-budget">{jobPay(job)}</div></div>
          <p className="job-desc">{job.description || job.desc || ""}</p>
          {applicants.length ? applicants.map((app) => {
            const applicant = getUsers().find((item) => item.email === app.freelancerEmail);
            return <div className="applicant-row" key={app.id}><div>
              <strong>{applicant?.name || app.freelancerEmail}</strong> ·
              <span className={`status-badge status-${app.status}`}>{app.status}</span>
              <p className="application-letter">{app.coverLetter || "No application message was provided."}</p>
            </div>{app.status === "pending" && <div className="applicant-actions">
              <button className="accept" onClick={() => updateStatus(app.id, "accepted")}>Accept</button>
              <button className="decline" onClick={() => updateStatus(app.id, "declined")}>Decline</button>
            </div>}</div>;
          }) : <p className="empty-note">No applicants yet.</p>}
        </li>;
      }) : <li className="empty-note">You haven't posted any jobs yet.</li>}</ul>
      <div className="dashboard-actions"><button className="btn btn-outline" onClick={signOut}>Logout</button></div>
    </main>;
  }

  const myApplications = applications.filter((app) => app.freelancerEmail === user.email);
  const appliedIds = new Set(myApplications.map((app) => String(app.jobId)));
  return <main className="page-content page-wide"><h1>Welcome, {firstName}</h1>
    <p>Discover work, apply, and track your applications.</p><DashboardProfile user={user} />
    <div className="stat-grid"><Stat value={myApplications.length} label="Applications sent" />
      <Stat value={myApplications.filter((app) => app.status === "pending").length} label="Pending" />
      <Stat value={myApplications.filter((app) => app.status === "accepted").length} label="Accepted" />
    </div>
    <div className="dashboard-actions"><Link className="btn" to="/jobs">Browse all jobs</Link>
      <button className="btn btn-outline" onClick={signOut}>Logout</button></div>
    <div className="section-heading">Open Jobs</div><JobList jobs={jobs} showApply appliedIds={appliedIds} />
    <div className="section-heading">My Applications</div>
    <ul className="job-list">{myApplications.length ? myApplications.map((app) => {
      const job = jobs.find((item) => String(item.id) === String(app.jobId));
      return job ? <li className="job-card" key={app.id}><div className="job-card-top">
        <div><div className="job-title">{job.title}</div><div className="job-meta">
          <span className="job-tag">{job.category}</span>{job.company || ""}</div></div>
        <span className={`status-badge status-${app.status}`}>{app.status}</span></div>
        <p className="job-desc">{app.coverLetter || ""}</p>
        <Link to={`/jobs/${encodeURIComponent(job.id)}`}>View job details</Link>
      </li> : null;
    }) : <li className="empty-note">You haven't applied to any jobs yet.</li>}</ul>
  </main>;
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);
  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");
  return <><Navbar theme={theme} toggleTheme={toggleTheme} /><Routes>
    <Route path="/" element={<Home />} /><Route path="/jobs" element={<Jobs />} />
    <Route path="/jobs/:id" element={<JobDetails />} /><Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} /><Route path="/dashboard" element={<Dashboard />} />
    <Route path="/profile" element={<Profile />} /><Route path="/contact" element={<Contact />} />
    <Route path="/about" element={<About />} /><Route path="/pricing" element={<Pricing />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes><Footer /></>;
}
