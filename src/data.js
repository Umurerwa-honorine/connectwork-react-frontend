export const categories = [
  "IT", "Finance", "Marketing", "Customer Service",
  "Web Development", "Design", "Writing", "Other"
];
export const STUDENT_JOB_CATEGORY = "Student Part-Time";

const sampleJobs = [
  {
    id: "sample-1", title: "Build a responsive company website",
    category: "Web Development", budget: 650000,
    company: "Kigali Creative Studio", location: "Kigali, Rwanda",
    description: "Create a polished, mobile-friendly website for a growing creative agency.",
    requirements: "HTML, CSS, JavaScript, responsive design, and a portfolio of previous work.",
    responsibilities: "Build the core pages, test across screen sizes, and hand over the finished source files.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-01T09:00:00.000Z"
  },
  {
    id: "sample-2", title: "Social media campaign assistant",
    category: "Marketing", budget: 280000, company: "Imanzi Foods", location: "Remote",
    description: "Help plan and publish a month of social media content for a local food brand.",
    requirements: "Strong writing skills and experience with Instagram or Facebook.",
    responsibilities: "Prepare a content calendar, write captions, and track engagement.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-03T09:00:00.000Z"
  },
  {
    id: "sample-3", title: "Junior finance assistant", category: "Finance",
    budget: 420000, company: "BrightPath Consulting", location: "Kigali, Rwanda",
    description: "Support a small finance team with monthly reporting and record keeping.",
    requirements: "Basic spreadsheet skills, attention to detail, and an interest in accounting.",
    responsibilities: "Organize receipts, update spreadsheets, and help prepare monthly summaries.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-04T09:00:00.000Z"
  },
  {
    id: "sample-4", title: "Customer support representative",
    category: "Customer Service", budget: 350000,
    company: "Horizon Learning", location: "Remote",
    description: "Respond to learner questions and help customers get the most from an online course.",
    requirements: "Clear communication, patience, and reliable internet access.",
    responsibilities: "Answer support messages, document common issues, and escalate technical problems.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-05T09:00:00.000Z"
  },
  {
    id: "sample-5", title: "Graphic designer for product launch",
    category: "Design", budget: 320000, company: "Umucyo Market",
    location: "Kigali, Rwanda",
    description: "Create a small set of digital graphics for an upcoming local product launch.",
    requirements: "A design portfolio and experience with common graphic design tools.",
    responsibilities: "Prepare social media graphics, a simple flyer, and final export files.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-05T12:00:00.000Z"
  },
  {
    id: "sample-6", title: "Freelance content writer",
    category: "Writing", budget: 180000, company: "Kigali Business Journal",
    location: "Remote",
    description: "Write clear, reader-friendly articles about small businesses and local entrepreneurship.",
    requirements: "Strong writing and research skills; include writing samples with your application.",
    responsibilities: "Research topics, submit two draft articles, and revise based on editorial feedback.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-05T15:00:00.000Z"
  },
  {
    id: "sample-7", title: "WordPress website maintenance",
    category: "IT", budget: 240000, company: "Green Hills Guesthouse",
    location: "Kigali, Rwanda",
    description: "Update pages and improve the performance of a small hospitality website.",
    requirements: "WordPress experience, basic HTML/CSS, and attention to detail.",
    responsibilities: "Update page content, check links and forms, and provide a short handover.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-05T18:00:00.000Z"
  },
  {
    id: "sample-8", title: "Junior web developer",
    category: "Web Development", budget: 500000, company: "Akazi Digital",
    location: "Hybrid · Kigali, Rwanda",
    description: "Help build and maintain customer-facing pages for a growing digital agency.",
    requirements: "HTML, CSS, JavaScript, basic Git, and a willingness to learn from feedback.",
    responsibilities: "Implement page updates, test responsive layouts, and fix straightforward UI bugs.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-05T21:00:00.000Z"
  },
  {
    id: "sample-9", title: "Customer care assistant",
    category: "Customer Service", budget: 300000, company: "Ihuriro Services",
    location: "Kigali, Rwanda",
    description: "Help customers get answers to common questions by phone and messaging.",
    requirements: "Helpful communication style, fluent Kinyarwanda, and conversational English.",
    responsibilities: "Respond to customer questions, record requests, and pass complex cases to the team.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-06T00:00:00.000Z"
  },
  {
    id: "sample-10", title: "Social media coordinator",
    category: "Marketing", budget: 260000, company: "Inkingi Home",
    location: "Remote",
    description: "Plan and publish social posts for a small homeware business.",
    requirements: "Clear writing, familiarity with social platforms, and basic image editing.",
    responsibilities: "Create a weekly content calendar, schedule posts, and summarize engagement.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-06T03:00:00.000Z"
  }
];

const studentSampleJobs = [
  {
    id: "student-sample-1", title: "Waiter / Waitress",
    category: STUDENT_JOB_CATEGORY, studentFriendly: true, payType: "hourly",
    hourlyRate: 2000, budget: 2000, company: "Sample Café Employer",
    location: "Kigali, Rwanda",
    description: "Help serve customers during evening and weekend shifts. Shifts can be arranged around your class timetable.",
    requirements: "Friendly communication, reliability, and a willingness to learn. Previous experience is helpful but not required.",
    responsibilities: "Welcome customers, take orders, serve food, and help keep the dining area tidy.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-05T09:00:00.000Z"
  },
  {
    id: "student-sample-2", title: "Library Assistant",
    category: STUDENT_JOB_CATEGORY, studentFriendly: true, payType: "hourly",
    hourlyRate: 1800, budget: 1800, company: "Sample Community Library",
    location: "Kigali, Rwanda",
    description: "A part-time library role with flexible shifts that can fit around lectures and study time.",
    requirements: "Organized, dependable, and comfortable helping visitors find information.",
    responsibilities: "Shelve books, assist visitors, update borrowing records, and keep study areas organized.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-04T09:00:00.000Z"
  },
  {
    id: "student-sample-3", title: "Weekend Event Assistant",
    category: STUDENT_JOB_CATEGORY, studentFriendly: true, payType: "hourly",
    hourlyRate: 2500, budget: 2500, company: "Sample Events Team",
    location: "Kigali, Rwanda",
    description: "Pick up occasional weekend shifts supporting local events, leaving weekdays open for classes.",
    requirements: "Good communication, punctuality, and the ability to work as part of a team.",
    responsibilities: "Welcome guests, help prepare event spaces, and assist the event team during activities.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-03T09:00:00.000Z"
  },
  {
    id: "student-sample-4", title: "Shop Assistant / Cashier",
    category: STUDENT_JOB_CATEGORY, studentFriendly: true, payType: "hourly",
    hourlyRate: 2200, budget: 2200, company: "Sample Neighbourhood Market",
    location: "Kigali, Rwanda",
    description: "Part-time evening and weekend shifts at a neighbourhood shop, with scheduling agreed around classes.",
    requirements: "Dependable, polite with customers, and comfortable with basic arithmetic.",
    responsibilities: "Assist customers, keep shelves tidy, and support checkout during busy periods.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-02T09:00:00.000Z"
  },
  {
    id: "student-sample-5", title: "After-school Tutor",
    category: STUDENT_JOB_CATEGORY, studentFriendly: true, payType: "hourly",
    hourlyRate: 3000, budget: 3000, company: "Sample Learning Centre",
    location: "Kigali, Rwanda",
    description: "Tutor school learners for a few afternoons each week in subjects you know well.",
    requirements: "Strong knowledge of at least one school subject, patience, and clear communication.",
    responsibilities: "Prepare short learning activities, explain concepts, and encourage learners.",
    postedBy: "sample@connectwork.local", postedAt: "2026-10-01T09:00:00.000Z"
  },
  {
    id: "student-sample-6", title: "Café Barista Assistant",
    category: STUDENT_JOB_CATEGORY, studentFriendly: true, payType: "hourly",
    hourlyRate: 2300, budget: 2300, company: "Sample Corner Café",
    location: "Kigali, Rwanda",
    description: "Join a café team for flexible morning, evening, or weekend shifts.",
    requirements: "Friendly service, punctuality, and interest in learning how to prepare café drinks.",
    responsibilities: "Take orders, prepare simple drinks, serve customers, and help clean the counter.",
    postedBy: "sample@connectwork.local", postedAt: "2026-09-30T09:00:00.000Z"
  }
];

export function readStore(key, fallback) {
  const value = localStorage.getItem(key);
  return value === null ? fallback : JSON.parse(value);
}

export function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getUsers() {
  const users = readStore("cw_users", []);
  const adminEmail = "admin@connectwork.com";
  if (!users.some((user) => user.email?.toLowerCase() === adminEmail)) {
    users.push({
      name: "Site Admin",
      email: adminEmail,
      password: "admin123",
      role: "admin",
      createdAt: new Date().toISOString(),
      profile: {
        location: "Platform Office",
        skills: "User management, platform oversight",
        education: "System administration",
        experience: "Manages user access and platform activity."
      }
    });
    writeStore("cw_users", users);
  }
  return users;
}

export function getJobs() {
  const jobs = readStore("cw_jobs", null);
  const savedJobs = jobs === null ? sampleJobs : jobs;
  if (jobs === null) writeStore("cw_jobs", sampleJobs);
  const allSamples = [...sampleJobs, ...studentSampleJobs];
  return [...savedJobs, ...allSamples.filter((sample) =>
    !savedJobs.some((job) => String(job.id) === String(sample.id)))];
}

export function getApplications() {
  return readStore("cw_applications", []);
}

export function getCurrentUser() {
  const email = localStorage.getItem("cw_loggedInUser");
  if (!email) return null;
  return getUsers().find((user) => user.email.toLowerCase() === email.toLowerCase()) || null;
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function logout() {
  localStorage.removeItem("cw_loggedInUser");
  localStorage.removeItem("cw_loggedInRole");
}
