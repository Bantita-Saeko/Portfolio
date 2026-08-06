// ==========================================
// 1. DATA CONFIGURATION
// ==========================================
const profile = {
  name: "Bantita Saeko",
  title: "Software Tester Internship",
  about: "นักศึกษาที่หลงใหลในการทำ Software Testing ทั้ง Manual และ Automation มีความละเอียดรอบคอบในการออกแบบ Test Case / Test Scenario และมุ่งมั่นที่จะส่งมอบซอฟต์แวร์ที่มีคุณภาพ เพื่อประสบการณ์ที่ดีของผู้ใช้งาน",
  email: "664230019@webmail.npru.ac.th",
  phone: "062-245-1491",
  location: "นครปฐม, ประเทศไทย",
  github: "github.com/Bantita-Saeko",
  resumeUrl: "./assets/resume/Resume_664230019.pdf",
  avatar: "./assets/image/personal.png"
};

const technicalSkills = [
  { name: "Robot Framework", level: "Elementary", iconUrl: "https://cdn.simpleicons.org/robotframework/000000" },
  { name: "Selenium WebDriver", level: "Elementary", iconUrl: "https://cdn.simpleicons.org/selenium/43B02A" },
  { name: "Postman (API)", level: "Elementary", iconUrl: "https://cdn.simpleicons.org/postman/FF6C37" },
  { name: "Python", level: "Basic", iconUrl: "https://cdn.simpleicons.org/python/3776AB" },
  { name: "Jira Software", level: "Basic", iconUrl: "https://cdn.simpleicons.org/jira/0052CC" },
  { name: "Git & GitHub", level: "Intermediate", iconUrl: "https://cdn.simpleicons.org/git/F05032" },
  { name: "MySQL Database", level: "Elementary", iconUrl: "https://cdn.simpleicons.org/mysql/4479A1" },
  { name: "Jmeter", level: "Basic", iconUrl: "https://cdn.simpleicons.org/apachejmeter/D22128" },
  { name: "Google Sheets", level: "Intermediate", iconUrl: "https://cdn.simpleicons.org/googlesheets/34A853" },
  { name: "n8n", level: "Elementary", iconUrl: "https://cdn.simpleicons.org/n8n/EA4B71" },
  { name: "Artillery", level: "Elementary", iconUrl: "" },
  { name: "Google Lighthouse", level: "Elementary", iconUrl: "" }
];

const softSkills = [
  { title: "Attention to Detail", desc: "ช่างสังเกต ละเอียดรอบคอบ จับ Bug และเคสผิดปกติ" },
  { title: "Analytical Thinking", desc: "วิเคราะห์ Test Scenario และ Boundary Conditions ได้อย่างครอบคลุม" },
  { title: "Effective Communication", desc: "สื่อสาร Defect Report กับทีม Developer ได้อย่างชัดเจนและตรงจุด" },
  { title: "User-Centric Mindset", desc: "ทดสอบโดยคำนึงถึงประสบการณ์ใช้งานจริงของผู้ใช้เป็นหลัก" }
];

const projects = [
  {
    id: 1,
    title: "Web Automation Testing <br> Gamification Classroom Management",
    category: "Web Testing",
    description: "โปรเจกต์เขียน Automation Script ทดสอบระบบเกมมิฟิเคชันเพื่อการจัดการชั้นเรียน ในส่วนฟังก็ชัน 3 ส่วน ได้แก่ ผู้สอน, ผู้เรียน และ ผู้ดูและระบบ",
    githubUrl: "https://github.com/Bantita-Saeko/gamification-test-automation.git",
    projectUrl: "https://dev.ikmcw.xyz",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    tags: ["Robot Framework", "Selenium", "Python", "YAML" ,"Allure Report"],
    testDetails: {
      suiteName: "TS-01: Gamification Classroom Management",
      preConditions: "User is logged in with valid account, items are available in stock.",
      totalCases: "39 Test Cases",
      coverage: "...%",
      environment: "Chrome v122, Firefox v123 (Headless Mode)",
      steps: [
        "1. Navigate to Product Listing Page & Add Item to Cart",
        "2. Verify Cart Badge updates dynamically via DOM Assertion",
        "3. Apply Discount Coupon 'DISCOUNT10' & Validate Subtotal",
        "4. Submit Payment Form with Invalid Credit Card (Boundary Test)",
        "5. Expect Error Alert: 'Invalid Card Details' & Verify No Order Created"
      ],
      result: "39 Passed, 0 Failed (Defects logged in Jira)",

    }
  },
  {
    id: 2,
    title: "RESTful API Testing Suite Online Shop",
    category: "API Testing",
    description: "โปรเจกต์เขียน Automation Script ทดสอบระบบเกมมิฟิเคชันเพื่อการจัดการชั้นเรียน ในส่วนฟังก็ชัน 3 ส่วน ได้แก่ ผู้สอน, ผู้เรียน และ ผู้ดูและระบบ",
    projectUrl: "https://app-616293a4-6eae-4ee5-936c-e39729027bdd.cleverapps.io/",
    image: "./assets/mockup/mockup-API-Testing.png",
    tags: ["Postman", "Newman", "JSON", "REST API"],
    testDetails: {
      suiteName: "TS-01: Gamification Classroom Management",
      preConditions: "User is logged in with valid account, items are available in stock.",
      totalCases: "39 Test Cases",
      coverage: "...%",
      environment: "Chrome v122, Firefox v123 (Headless Mode)",
      steps: [
        "1. Navigate to Product Listing Page & Add Item to Cart",
        "2. Verify Cart Badge updates dynamically via DOM Assertion",
        "3. Apply Discount Coupon 'DISCOUNT10' & Validate Subtotal",
        "4. Submit Payment Form with Invalid Credit Card (Boundary Test)",
        "5. Expect Error Alert: 'Invalid Card Details' & Verify No Order Created"
      ],
      result: "39 Passed, 0 Failed (Defects logged in Jira)"
    }
  },
  {
    id: 3,
    title: "Performance Testing Suite <br> Gamification Classroom Management",
    category: "Performance Testing",
    description: "การทดสอบประสิทธิภาพและเงื่อนไขความถูกต้องของ API ระบบหลังบ้าน โดยใช้ Postman Collection ร่วมกับ Newman เพื่อรัน Automated API Test บน CLI",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    tags: ["Google Lighthouse", "Documents"],
    testDetails: {
      suiteName: "TS-02: Authentication & Payment REST API Suite",
      preConditions: "API Server running on Staging env, Bearer Token generated.",
      totalCases: "30 Endpoints",
      coverage: "100% Core Endpoint Coverage",
      environment: "Node.js Newman CLI, Postman Runner",
      steps: [
        "1. POST /api/v1/auth/login -> Verify Status 200 & JWT Token Schema",
        "2. GET /api/v1/users/profile -> Pass JWT Token & Validate Response Body",
        "3. POST /api/v1/checkout -> Test SQL Injection in Payload (Security Check)",
        "4. Verify Response Status 400 Bad Request & Error JSON Schema"
      ],
      result: "30 Passed (Average Response Time: 145ms)"
    }
  },
  {
    id: 4,
    title: "Load Testing Suite <br> Gamification Classroom Management",
    category: "Load Testing",
    description: "การทดสอบประสิทธิภาพและเงื่อนไขความถูกต้องของ API ระบบหลังบ้าน โดยใช้ Postman Collection ร่วมกับ Newman เพื่อรัน Automated API Test บน CLI",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    tags: ["Artillery", "YAML", "Javascript"],
    testDetails: {
      suiteName: "TS-02: Authentication & Payment REST API Suite",
      preConditions: "API Server running on Staging env, Bearer Token generated.",
      totalCases: "30 Endpoints",
      coverage: "100% Core Endpoint Coverage",
      environment: "Node.js Newman CLI, Postman Runner",
      steps: [
        "1. POST /api/v1/auth/login -> Verify Status 200 & JWT Token Schema",
        "2. GET /api/v1/users/profile -> Pass JWT Token & Validate Response Body",
        "3. POST /api/v1/checkout -> Test SQL Injection in Payload (Security Check)",
        "4. Verify Response Status 400 Bad Request & Error JSON Schema"
      ],
      result: "30 Passed (Average Response Time: 145ms)"
    }
  }
];

const certificates = [
  {
    title: "ก้าวสู่โลกของเทคโนโลยีด้วยการเป็น QA",
    issuer: "FutureSkill",
    date: "2026",
    image: "./assets/certificates/certificates_1.jpg"
  },
  {
    title: "ความรู้พื้นฐานสําหรับ QA และ Tester",
    issuer: "FutureSkill",
    date: "2026",
    image: "./assets/certificates/certificates_2.jpg"
  },
  {
    title: "Workshop การทํา API <br> และ Functional Manual Test",
    issuer: "FutureSkill",
    date: "2026",
    image: "./assets/certificates/certificates_3.jpg"
  },
  {
    title: "เทคนิคการวางแผน Test Plan, การสร้าง Test Case และรายงานผลด้วย Test Report",
    issuer: "FutureSkill",
    date: "2026",
    image: "./assets/certificates/certificates_4.png"
  },
  {
    title: "Manual Testing <br> และเครื่องมือต่างๆ ในการจัดการ Test",
    issuer: "FutureSkill",
    date: "2026",
    image: "./assets/certificates/certificates_5.png"
  },
  {
    title: "ทดสอบเว็บแอปพลิเคชันด้วย <br> Robot Framework และ Selenium",
    issuer: "FutureSkill",
    date: "2026",
    image: "./assets/certificates/certificates_6.png"
  },
  {
    title: "ทดสอบประสิทธิภาพของเว็บ <br> (Performance Testing) ด้วย JMeter",
    issuer: "FutureSkill",
    date: "2026",
    image: ""
  },
  {
    title: "ทดสอบ API อัตโนมัติด้วย Postman และ Newman",
    issuer: "FutureSkill",
    date: "2026",
    image: ""
  },
  {
    title: "Strategic Software Testing",
    issuer: "Pearson by Coursera",
    date: "2026",
    image: "./assets/certificates/coursera_01.jpg"
  },
  {
    title: "Introduction to SQL",
    issuer: "Sololearn",
    date: "2025",
    image: "./assets/certificates/sololearn_01.jpg"
  }

];

// ==========================================
// 2. LOGIC FUNCTIONS
// ==========================================

function filterProjects(category) {
  const btns = document.querySelectorAll('.project-btn');
  btns.forEach(btn => {
    btn.classList.remove('bg-white', 'shadow-2xs', 'text-sky-600');
    btn.classList.add('text-slate-600');
  });
  if (event) {
    event.target.classList.add('bg-white', 'shadow-2xs', 'text-sky-600');
  }

  const filtered = category === 'all' ? projects : projects.filter(p => p.category === category);
  renderProjects(filtered);
}

function openModal(projectId) {
  const proj = projects.find(p => p.id === projectId);
  if (!proj) return;
  
  document.getElementById("modal-project-title").textContent = proj.title;
  const content = document.getElementById("modal-content");
  content.innerHTML = `
    <div class="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
      <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Test Suite Name</p>
      <p class="font-bold text-slate-800 text-sm">${proj.testDetails.suiteName}</p>
    </div>

    <div class="grid grid-cols-2 gap-2.5 text-center">
      <div class="p-3 bg-sky-50/60 rounded-2xl border border-sky-100">
        <p class="text-slate-400 text-[10px]">Total Executed</p>
        <p class="font-bold text-sky-700 text-sm mt-0.5">${proj.testDetails.totalCases}</p>
      </div>
      <div class="p-3 bg-emerald-50/60 rounded-2xl border border-emerald-100">
        <p class="text-slate-400 text-[10px]">Test Coverage</p>
        <p class="font-bold text-emerald-700 text-sm mt-0.5">${proj.testDetails.coverage}</p>
      </div>
    </div>

    <div class="space-y-1.5">
      <p class="font-semibold text-slate-800 flex items-center gap-1.5">
        <i data-lucide="info" class="w-3.5 h-3.5 text-sky-500"></i> Pre-Conditions:
      </p>
      <p class="text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100 leading-relaxed">${proj.testDetails.preConditions}</p>
    </div>

    <div class="space-y-1.5">
      <p class="font-semibold text-slate-800 flex items-center gap-1.5">
        <i data-lucide="list-checks" class="w-3.5 h-3.5 text-sky-500"></i> Key Test Steps Executed:
      </p>
      <div class="bg-slate-900 text-slate-300 p-3.5 rounded-2xl font-mono text-[11px] space-y-1.5 leading-relaxed">
        ${proj.testDetails.steps.map(step => `<p>${step}</p>`).join('')}
      </div>
    </div>

    <div class="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200/60 flex items-center justify-between">
      <span class="font-bold flex items-center gap-1.5">
        <i data-lucide="check-circle" class="w-4 h-4 text-emerald-600"></i> Execution Result:
      </span>
      <span class="font-mono text-[11px] font-semibold">${proj.testDetails.result}</span>
    </div>
  `;
  
  const modal = document.getElementById("test-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex", "animate-fade-in");
  lucide.createIcons();
}

function closeModal() {
  const modal = document.getElementById("test-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex", "animate-fade-in");
}

// Certificate Lightbox Zoom Logic
function openCertLightbox(imageUrl, title) {
  const lightbox = document.getElementById("cert-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");

  lightboxImg.src = imageUrl;
  lightboxTitle.textContent = title;

  lightbox.classList.remove("hidden");
  lightbox.classList.add("flex", "animate-fade-in");
  lucide.createIcons();
}

function closeCertLightbox() {
  const lightbox = document.getElementById("cert-lightbox");
  lightbox.classList.add("hidden");
  lightbox.classList.remove("flex", "animate-fade-in");
}

// กดปุ่ม Esc บนคีย์บอร์ดเพื่อปิด Modal/Lightbox
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCertLightbox();
    closeModal();
  }
});

// Project Image Lightbox Zoom Logic
function openProjectLightbox(imageUrl, title) {
  const lightbox = document.getElementById("project-lightbox");
  const lightboxImg = document.getElementById("project-lightbox-img");
  const lightboxTitle = document.getElementById("project-lightbox-title");

  lightboxImg.src = imageUrl;
  lightboxTitle.textContent = title;

  lightbox.classList.remove("hidden");
  lightbox.classList.add("flex", "animate-fade-in");
  lucide.createIcons();
}

function closeProjectLightbox() {
  const lightbox = document.getElementById("project-lightbox");
  lightbox.classList.add("hidden");
  lightbox.classList.remove("flex", "animate-fade-in");
}

// อัปเดตปุ่ม Esc บนคีย์บอร์ดให้รองรับการปิด
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCertLightbox();
    closeProjectLightbox();
    closeModal();
  }
});

function renderProjects(data) {
  const projectsContainer = document.getElementById("projects-container");
  projectsContainer.innerHTML = data.map(project => `
    <div class="group bg-white rounded-2xl border border-slate-200/70 overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col">
      
      <!-- 📌 รูปภาพ: คลิกเพื่อซูมดูภาพใหญ่ (พร้อมไอคอน zoom-in ตอน Hover) -->
      <div 
        class="relative aspect-video overflow-hidden bg-slate-100 cursor-zoom-in" 
        onclick="openProjectLightbox('${project.image}', '${project.title}')"
      >
        <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500 ease-out">
        
        <!-- Overlay ไอคอนแว่นขยายบอกว่าซูมได้ -->
        <div class="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
          <span class="p-2.5 bg-white/90 backdrop-blur-xs rounded-full shadow-md text-sky-600 flex items-center gap-1.5 text-xs font-bold">
            <i data-lucide="zoom-in" class="w-4 h-4"></i> ซูมดูรูปภาพ
          </span>
        </div>
      </div>

      <!-- รายละเอียดผลงาน -->
      <div class="p-6 flex flex-col flex-grow justify-between space-y-4">
        <div>
          <span class="text-[11px] font-bold text-sky-600 uppercase tracking-wider">${project.category}</span>
          <h3 class="text-lg font-bold text-slate-900 mt-1 group-hover:text-sky-600 transition-colors">${project.title}</h3>
          <p class="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">${project.description}</p>
        </div>

        <div class="space-y-4 pt-2">
          <!-- Tags -->
          <div class="flex flex-wrap gap-1.5">
            ${project.tags.map(tag => `<span class="px-2.5 py-1 text-[11px] font-medium text-slate-600 bg-slate-100 rounded-md">${tag}</span>`).join('')}
          </div>
          
         <!-- 📌 โครงสร้างปุ่ม 3 ปุ่มฉบับปรับปรุงความสูงและระยะเท่ากันเป๊ะ -->
          <div class="space-y-2 pt-3 border-t border-slate-100">
            
            <!-- แถวบน: ปุ่มคู่ Inspect Test Case + GitHub -->
            <div class="grid grid-cols-2 gap-2.5">
              <!-- ปุ่ม 1: Inspect Test Case -->
              <button 
                onclick="openModal(${project.id})" 
                class="w-full h-10 inline-flex items-center justify-center gap-1.5 px-3 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white rounded-xl text-xs font-bold transition-all shadow-2xs hover:shadow-xs"
              >
                <i data-lucide="clipboard-list" class="w-4 h-4 flex-shrink-0"></i> Inspect Test Case
              </button>

              <!-- ปุ่ม 2: ไปยัง GitHub -->
              ${project.githubUrl ? `
                <a 
                  href="${project.githubUrl}" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="w-full h-10 inline-flex items-center justify-center gap-1.5 px-3 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 border border-slate-200/80 rounded-xl text-xs font-bold transition-all"
                >
                  <i data-lucide="book-marked" class="w-4 h-4 flex-shrink-0"></i> ไปยัง GitHub
                </a>
              ` : `
                <button disabled class="w-full h-10 inline-flex items-center justify-center gap-1.5 px-3 bg-slate-100/70 text-slate-400 rounded-xl text-xs font-medium cursor-not-allowed border border-slate-200/50">
                  <i data-lucide="github" class="w-4 h-4 text-slate-300 flex-shrink-0"></i> No GitHub
                </button>
              `}
            </div>

            <!-- แถวล่าง: ปุ่มไปหน้าเว็บจริง (เต็มความกว้าง) -->
            ${project.projectUrl ? `
              <a 
                href="${project.projectUrl}" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="w-full h-10 inline-flex items-center justify-center gap-1.5 px-3 bg-sky-50 hover:bg-sky-100 active:bg-sky-200 text-sky-700 border border-sky-200/80 rounded-xl text-xs font-bold transition-all"
              >
                <i data-lucide="external-link" class="w-4 h-4 flex-shrink-0"></i> ไปยังเว็บจริง
              </a>
            ` : `
              <button disabled class="w-full h-10 inline-flex items-center justify-center gap-1.5 px-3 bg-slate-100/70 text-slate-400 rounded-xl text-xs font-medium cursor-not-allowed border border-slate-200/50">
                <i data-lucide="external-link" class="w-4 h-4 text-slate-300 flex-shrink-0"></i> No Demo Link
              </button>
            `}

          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  lucide.createIcons();
}

// ==========================================
// 3. INITIAL RENDER ON LOAD
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("profile-name").textContent = profile.name;
  document.getElementById("profile-title").textContent = profile.title;
  document.getElementById("profile-about").textContent = profile.about;
  document.getElementById("profile-email").textContent = profile.email;
  document.getElementById("profile-phone").textContent = profile.phone;
  document.getElementById("profile-github").textContent = profile.github;
  document.getElementById("profile-location").textContent = profile.location;
  document.getElementById("profile-avatar").src = profile.avatar;
  document.getElementById("resume-download-btn").href = profile.resumeUrl;
  document.getElementById("github-link").href = profile.github;
  document.getElementById("email-link").href = `mailto:${profile.email}`;
  document.getElementById("year").textContent = new Date().getFullYear();

  // Render Technical Skills
  document.getElementById("tech-skills-container").innerHTML = technicalSkills.map(skill => `
    <div class="p-3.5 bg-white/90 backdrop-blur-xs rounded-xl border border-slate-200/70 shadow-2xs hover:border-sky-300 hover:shadow-xs transition-all flex items-center gap-3">
      <img src="${skill.iconUrl}" alt="${skill.name}" class="w-6 h-6 object-contain flex-shrink-0">
      <div class="min-w-0">
        <p class="font-semibold text-slate-800 text-xs sm:text-sm truncate">${skill.name}</p>
        <p class="text-[11px] text-slate-500 mt-0.5">${skill.level}</p>
      </div>
    </div>
  `).join('');

  // Render Soft Skills
  document.getElementById("soft-skills-container").innerHTML = softSkills.map(skill => `
    <div class="p-4 bg-white/90 backdrop-blur-xs rounded-xl border border-slate-200/70 shadow-2xs hover:border-sky-300 transition-colors">
      <p class="font-semibold text-slate-800 text-sm">${skill.title}</p>
      <p class="text-xs text-slate-500 mt-1 leading-relaxed">${skill.desc}</p>
    </div>
  `).join('');

  renderProjects(projects);

  // Render Certificates (พร้อมฟังก์ชันคลิกดูรูปใหญ่)
  document.getElementById("certs-container").innerHTML = certificates.map(cert => `
    <div class="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-2xs hover:border-sky-300 transition-all flex gap-4 items-center group">
      <div 
        onclick="openCertLightbox('${cert.image}', '${cert.title}')" 
        class="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 shadow-2xs cursor-pointer group-hover:opacity-90 transition-opacity"
      >
        <img src="${cert.image}" alt="${cert.title}" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
          <i data-lucide="zoom-in" class="w-5 h-5"></i>
        </div>
      </div>

      <div class="space-y-1">
        <h3 
          onclick="openCertLightbox('${cert.image}', '${cert.title}')" 
          class="font-bold text-slate-900 text-sm sm:text-base leading-snug cursor-pointer hover:text-sky-600 transition-colors"
        >
          ${cert.title}
        </h3>
        <p class="text-xs text-slate-600">${cert.issuer}</p>
        <span class="inline-block px-2 py-0.5 text-[10px] font-medium bg-sky-50 text-sky-700 rounded">
          ได้รับเมื่อปี ${cert.date}
        </span>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
});