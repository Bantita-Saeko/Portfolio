// ==========================================
// 1. DATA CONFIGURATION
// ==========================================
const profile = {
  name: "Bantita Saeko",
  title: "Junior Software Tester | QA",
  about: "กำลังมองหาโอกาสทำงานในตำแหน่ง Software Tester / QA ระดับเริ่มต้น มีประสบการณ์ลงมือทดสอบทั้งแบบ Manual และ Automation พร้อมใส่ใจการออกแบบ Test Case, วิเคราะห์สถานการณ์ทดสอบ และรายงานข้อบกพร่องอย่างชัดเจน",
  title_education: "Education",
  education: [
    {
      years: "2023–2027",
      institution: "Rajabhat Nakhon Pathom University",
      degree: "Bachelor of Science and Technology",
      major: "Major in Information Technology",
      gpa: "3.84"
    },
    {
      years: "2020–2023",
      institution: "Watdontoom School",
      degree: "Science – Mathematics",
      major: "",
      gpa: "3.71"
    }
  ],
  email: "664230019@webmail.npru.ac.th",
  phone: "062-245-1491",
  location: "นครปฐม, ประเทศไทย",
  github: "github.com/Bantita-Saeko",
  resumeUrl: "./assets/resume/Resume_664230019.pdf",
  avatar: "./assets/image/personal.png"
};

const technicalSkills = [
  { category: "Automation Testing", name: "Robot Framework", level: "Elementary", iconUrl: "https://cdn.simpleicons.org/robotframework/000000" },
  { category: "Automation Testing", name: "Selenium WebDriver", level: "Elementary", iconUrl: "https://cdn.simpleicons.org/selenium/43B02A" },
  { category: "Automation Testing", name: "Playwright", level: "Basic", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg" },
  { category: "API Testing", name: "Postman (API)", level: "Elementary", iconUrl: "https://cdn.simpleicons.org/postman/FF6C37" },
  { category: "Programming & Data", name: "Python", level: "Basic", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { category: "Programming & Data", name: "TypeScript", level: "Basic", iconUrl: "https://cdn.simpleicons.org/typescript/3178C6" },
  { category: "Programming & Data", name: "MySQL Database", level: "Elementary", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { category: "Performance Testing", name: "JMeter", level: "Basic", iconUrl: "https://cdn.simpleicons.org/apachejmeter/D22128" },
  { category: "Performance Testing", name: "Artillery", level: "Elementary", iconUrl: "./assets/image/artillery.svg" },
  { category: "Performance Testing", name: "Google Lighthouse", level: "Elementary", iconUrl: "https://cdn.simpleicons.org/lighthouse" },
  { category: "Workflow & Collaboration", name: "Jira Software", level: "Basic", iconUrl: "https://cdn.simpleicons.org/jira/0052CC" },
  { category: "Workflow & Collaboration", name: "Git & GitHub", level: "Intermediate", iconUrl: "https://cdn.simpleicons.org/git/F05032" },
  { category: "Workflow & Collaboration", name: "Google Sheets", level: "Intermediate", iconUrl: "https://cdn.simpleicons.org/googlesheets/34A853" },
  { category: "Workflow & Collaboration", name: "n8n", level: "Elementary", iconUrl: "https://cdn.simpleicons.org/n8n/EA4B71" },
];

const softSkills = [
  { title: "Attention to Detail", desc: "ช่างสังเกต ละเอียดรอบคอบ จับ Bug และเคสผิดปกติ" },
  { title: "Analytical Thinking", desc: "วิเคราะห์ Test Scenario และ Boundary Conditions ได้อย่างครอบคลุม" },
  { title: "Effective Communication", desc: "สื่อสาร Defect Report กับทีม Developer ได้อย่างชัดเจนและตรงจุด" },
  { title: "User-Centric Mindset", desc: "ทดสอบโดยคำนึงถึงประสบการณ์ใช้งานจริงของผู้ใช้เป็นหลัก" }
];

const experienceGalleries = {
  yolo: {
    title: "YOLOv7 Project",
    photos: [
      { src: "./assets/image/YOLOV7_1.jpg", title: "YOLOv7 project photo 1" },
      { src: "./assets/image/YOLOV7_2.jpg", title: "YOLOv7 project photo 2" },
      { src: "./assets/image/YOLOV7_3.jpg", title: "YOLOv7 project photo 3" },
      { src: "", title: "YOLOv7 project photo 4" }
    ]
  },
  fusion: {
    title: "3D Modeling & Printing",
    photos: [
      { src: "./assets/image/3DModel_1.jpg", title: "3D model design photo 1" },
      { src: "./assets/image/3DModel_2.jpg", title: "3D model design photo 2" },
      { src: "./assets/image/3DModel_3.jpg", title: "3D printing photo 1" },
      { src: "./assets/image/3DModel_4.jpg", title: "3D printed model photo" }
    ]
  }
};

const projects = [
  {
    id: 1,
    title: "Gamification Classroom Automation",
    category: "Web Testing",
    description: "ระบบเกมมิฟิเคชันเพื่อจัดการชั้นเรียน ครอบคลุมการทดสอบฟังก์ชันสำหรับผู้สอน ผู้เรียน และผู้ดูแลระบบ",
    githubUrl: "https://github.com/Bantita-Saeko/gamification-test-automation.git",
    projectUrl: "https://dev.ikmcw.xyz",
    icon: "panels-top-left",
    tags: ["Robot Framework", "Selenium", "Python", "YAML", "Allure Report"]
  },
  {
    id: 2,
    title: "Online Shop REST API Testing",
    category: "API Testing",
    description: "API testing for an online shop using Postman collections and Newman.",
    projectUrl: "https://app-616293a4-6eae-4ee5-936c-e39729027bdd.cleverapps.io/",
    image: "./assets/mockup/mockup-API-Testing.png",
    icon: "braces",
    tags: ["Postman", "Newman", "JSON", "REST API"],
  },
  {
    id: 3,
    title: "Performance Testing",
    category: "Performance Testing",
    description: "Performance evaluation project using Google Lighthouse.",
    icon: "gauge",
    tags: ["Google Lighthouse", "Documents"],
  },
  {
    id: 4,
    title: "Load Testing with Artillery",
    category: "Load Testing",
    description: "Load testing project using Artillery with YAML and JavaScript.",
    icon: "activity",
    tags: ["Artillery", "YAML", "JavaScript"],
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
  { title: "TypeScript 101: พื้นฐานแน่น พร้อมลุยโปรเจกต์จริง",
    issuer: "AvoShift",
    date: "",
    image: ""
  },
  { title: "",
    issuer: "AvoShift",
    date: "",
    image: ""
  },
  { title: "",
    issuer: "AvoShift",
    date: "",
    image: ""
  },
  { title: "",
    issuer: "AvoShift",
    date: "",
    image: ""
  },
  { title: "",
    issuer: "AvoShift",
    date: "",
    image: ""},
  { title: "",
    issuer: "AvoShift",
    date: "",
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

const translations = {
  en: {
    pageTitle: "Software Tester Portfolio", navLabel: "Main navigation", homeLabel: "Saeko home",
    githubProfile: "GitHub profile", sendEmail: "Send email", imagePreview: "Image preview",
    certificateImage: "Certificate large view", navHome: "Home", navExperience: "Experience", navEducation: "Education", navSkills: "Skills",
    navProjects: "Projects", navCertificates: "Certificates", languageLabel: "Language",
    downloadResume: "Download Resume", portfolioLabel: "Software Tester Portfolio",
    nickname: "Nickname: Ink",
    closeEsc: "Close (Esc)", online: "Open to QA opportunities", experience: "Experience",
    internshipInTaiwan: "Hands-on QA experience in Taiwan", internship: "QA Internship", taiwan: "Taiwan",
    project01: "Project 01", project02: "Project 02", projectGallery: "Project Gallery",
    mockProjectPhotos: "Placeholder images — replace with your project photos",
    fusionSummary: "Designed with Autodesk Fusion and produced using a 3D printer.",
    modelGallery: "3D Model Gallery", mockModelPhotos: "Placeholder images — replace with your design and print photos",
    education: "Education", academicBackground: "Academic background",
    testingSkills: "Testing Tools & Skills", testingSkillsSubtitle: "Tools and languages used in software testing",
    softSkills: "QA Soft Skills", softSkillsSubtitle: "Analysis and teamwork capabilities",
    projectsHeading: "Projects & Test Suites", projectsSubtitle: "Test design and automation work",
    filterAll: "All", filterWeb: "Web", filterApi: "API", filterPerformance: "Performance", filterLoad: "Load Testing",
    certificatesHeading: "QA Certificates", certificatesSubtitle: "Software testing training certificates",
    projectDetails: "Project Details", close: "Close", overview: "Project overview",
    toolsTechnologies: "Tools & technologies", projectCover: "Testing project",
    zoomImage: "Zoom image", openGithub: "View on GitHub", noGithub: "No GitHub link",
    openDemo: "Open live project", noDemo: "No demo link", certificateYear: "Earned in",
    mockPhoto: "Placeholder photo", mockPhotoPreview: "Placeholder photo preview",
    certificatePlaceholder: "Certificate placeholder", certificateDetailsPending: "Add certificate details later",
    certificateImagePending: "Image pending", certificateInfoPending: "Details pending",
    viewPhoto: "View photo", galleryNote: "Placeholder preview — replace with your internship photos.",
    closeGallery: "Close gallery", previousPhoto: "Previous photo", nextPhoto: "Next photo",
    switchToLight: "Switch to light theme", switchToDark: "Switch to dark theme",
    yoloPhoto: "YOLOv7 project photo", fusionPhoto: "3D model photo", photoCount: "4 photos",
    footer: "Minimal QA Portfolio. All rights reserved.", profileTitle: "Junior Software Tester | QA",
    profileAbout: "Seeking an entry-level Software Tester / QA role. Hands-on practice in manual and automated testing, with a focus on test case design, scenario analysis, clear defect reports, and user experience.",
    location: "Nakhon Pathom, Thailand", levelElementary: "Elementary", levelBasic: "Basic",
    levelIntermediate: "Intermediate",
    categories: {
      "Automation Testing": "Automation Testing", "API Testing": "API Testing",
      "Programming & Data": "Programming & Data", "Performance Testing": "Performance Testing",
      "Workflow & Collaboration": "Workflow & Collaboration"
    },
    educationEntries: [
      ["Bachelor of Science and Technology", "Major in Information Technology"],
      ["Science – Mathematics", ""]
    ],
    projectDescriptions: [
      "A gamified classroom management system, with functional testing for instructors, learners, and administrators.",
      "API testing for an online shop using Postman collections and Newman.",
      "Performance evaluation project using Google Lighthouse.",
      "Load testing project using Artillery with YAML and JavaScript."
    ],
    softSkillItems: [
      ["Attention to Detail", "Careful observation to identify bugs and unexpected cases."],
      ["Analytical Thinking", "Thorough analysis of test scenarios and boundary conditions."],
      ["Effective Communication", "Clear, actionable defect reports for the development team."],
      ["User-Centric Mindset", "Testing with real users’ experience in mind."]
    ]
  },
  th: {
    pageTitle: "พอร์ตโฟลิโอนักทดสอบซอฟต์แวร์", navLabel: "เมนูหลัก", homeLabel: "หน้าแรกของ Saeko",
    githubProfile: "โปรไฟล์ GitHub", sendEmail: "ส่งอีเมล", imagePreview: "ตัวอย่างรูปภาพ",
    certificateImage: "ภาพใบรับรองขนาดใหญ่", navHome: "หน้าแรก", navExperience: "ประสบการณ์", navEducation: "การศึกษา", navSkills: "ทักษะ",
    navProjects: "โปรเจกต์", navCertificates: "ใบรับรอง", languageLabel: "ภาษา",
    downloadResume: "ดาวน์โหลดเรซูเม่", portfolioLabel: "พอร์ตโฟลิโอนักทดสอบซอฟต์แวร์",
    nickname: "ชื่อเล่น: อุ้งอิ้ง",
    closeEsc: "ปิด (Esc)", online: "เปิดรับโอกาสงานด้าน QA", experience: "ประสบการณ์",
    internshipInTaiwan: "ประสบการณ์ด้าน QA ที่ไต้หวัน", internship: "ฝึกงานด้าน QA", taiwan: "ไต้หวัน",
    project01: "โปรเจกต์ 01", project02: "โปรเจกต์ 02", projectGallery: "แกลเลอรีโปรเจกต์",
    mockProjectPhotos: "ภาพตัวอย่าง — เปลี่ยนเป็นภาพโปรเจกต์จริงได้",
    fusionSummary: "ออกแบบด้วย Autodesk Fusion และผลิตด้วยเครื่องพิมพ์ 3 มิติ",
    modelGallery: "แกลเลอรีโมเดล 3 มิติ", mockModelPhotos: "ภาพตัวอย่าง — เปลี่ยนเป็นภาพการออกแบบและการพิมพ์จริงได้",
    education: "การศึกษา", academicBackground: "ประวัติการศึกษา",
    testingSkills: "เครื่องมือและทักษะการทดสอบ", testingSkillsSubtitle: "เครื่องมือและภาษาที่ใช้ในการทดสอบซอฟต์แวร์",
    softSkills: "ทักษะด้าน QA", softSkillsSubtitle: "ทักษะการวิเคราะห์และการทำงานร่วมกับทีม",
    projectsHeading: "โปรเจกต์และชุดทดสอบ", projectsSubtitle: "ผลงานด้านการออกแบบการทดสอบและระบบอัตโนมัติ",
    filterAll: "ทั้งหมด", filterWeb: "เว็บ", filterApi: "API", filterPerformance: "ประสิทธิภาพ", filterLoad: "โหลดเทสต์",
    certificatesHeading: "ใบรับรอง QA", certificatesSubtitle: "ใบรับรองการฝึกอบรมด้านการทดสอบซอฟต์แวร์",
    projectDetails: "รายละเอียดโปรเจกต์", close: "ปิด", overview: "ภาพรวมโปรเจกต์",
    toolsTechnologies: "เครื่องมือและเทคโนโลยี", projectCover: "โปรเจกต์ทดสอบ",
    zoomImage: "ขยายรูปภาพ", openGithub: "ดูบน GitHub", noGithub: "ไม่มีลิงก์ GitHub",
    openDemo: "เปิดโปรเจกต์", noDemo: "ไม่มีลิงก์ตัวอย่าง", certificateYear: "ปีที่ได้รับ",
    mockPhoto: "ภาพตัวอย่าง", mockPhotoPreview: "ตัวอย่างภาพ",
    certificatePlaceholder: "ใบรับรองตัวอย่าง", certificateDetailsPending: "เพิ่มรายละเอียดใบรับรองภายหลัง",
    certificateImagePending: "รอเพิ่มรูปภาพ", certificateInfoPending: "รอเพิ่มรายละเอียด",
    viewPhoto: "ดูภาพ", galleryNote: "ภาพตัวอย่าง — เปลี่ยนเป็นภาพการฝึกงานจริงได้",
    closeGallery: "ปิดแกลเลอรี", previousPhoto: "ภาพก่อนหน้า", nextPhoto: "ภาพถัดไป",
    switchToLight: "เปลี่ยนเป็นธีมสว่าง", switchToDark: "เปลี่ยนเป็นธีมมืด",
    yoloPhoto: "ภาพโปรเจกต์ YOLOv7", fusionPhoto: "ภาพโมเดล 3 มิติ", photoCount: "4 รูป",
    footer: "พอร์ตโฟลิโอ QA สไตล์มินิมอล สงวนลิขสิทธิ์", profileTitle: "ผู้สมัครงานตำแหน่ง Software Tester / QA ระดับเริ่มต้น",
    profileAbout: "กำลังมองหาโอกาสทำงานในตำแหน่ง Software Tester / QA ระดับเริ่มต้น มีประสบการณ์ลงมือทดสอบทั้งแบบ Manual และ Automation พร้อมใส่ใจการออกแบบ Test Case วิเคราะห์สถานการณ์ทดสอบ และรายงานข้อบกพร่องอย่างชัดเจน เพื่อช่วยส่งมอบซอฟต์แวร์ที่มีคุณภาพและประสบการณ์ที่ดีให้ผู้ใช้",
    location: "นครปฐม, ประเทศไทย", levelElementary: "พื้นฐาน", levelBasic: "เบื้องต้น",
    levelIntermediate: "ปานกลาง",
    categories: {
      "Automation Testing": "การทดสอบอัตโนมัติ", "API Testing": "การทดสอบ API",
      "Programming & Data": "การเขียนโปรแกรมและข้อมูล", "Performance Testing": "การทดสอบประสิทธิภาพ",
      "Workflow & Collaboration": "เวิร์กโฟลว์และการทำงานร่วมกัน"
    },
    educationEntries: [
      ["วิทยาศาสตรบัณฑิตและเทคโนโลยี", "สาขาเทคโนโลยีสารสนเทศ"],
      ["วิทย์–คณิต", ""]
    ],
    projectDescriptions: [
      "ระบบเกมมิฟิเคชันเพื่อจัดการชั้นเรียน ครอบคลุมการทดสอบฟังก์ชันสำหรับผู้สอน ผู้เรียน และผู้ดูแลระบบ",
      "ทดสอบ API สำหรับร้านค้าออนไลน์ด้วย Postman collections และ Newman",
      "โปรเจกต์ประเมินประสิทธิภาพด้วย Google Lighthouse",
      "โปรเจกต์ทดสอบโหลดด้วย Artillery, YAML และ JavaScript"
    ],
    softSkillItems: [
      ["ใส่ใจรายละเอียด", "ช่างสังเกตและรอบคอบ สามารถค้นหา Bug และกรณีผิดปกติ"],
      ["การคิดวิเคราะห์", "วิเคราะห์ Test Scenario และ Boundary Condition ได้อย่างครอบคลุม"],
      ["การสื่อสารอย่างมีประสิทธิภาพ", "สื่อสารรายงานข้อบกพร่องกับทีมพัฒนาได้ชัดเจนและตรงประเด็น"],
      ["คำนึงถึงผู้ใช้", "ทดสอบโดยคำนึงถึงประสบการณ์ใช้งานจริงของผู้ใช้"]
    ]
  },
  "zh-TW": {
    pageTitle: "軟體測試作品集", navLabel: "主選單", homeLabel: "Saeko 首頁",
    githubProfile: "GitHub 個人檔案", sendEmail: "寄送電子郵件", imagePreview: "圖片預覽",
    certificateImage: "證書大圖", navHome: "首頁", navExperience: "經歷", navEducation: "學歷", navSkills: "技能",
    navProjects: "專案", navCertificates: "證書", languageLabel: "語言",
    downloadResume: "下載履歷", portfolioLabel: "軟體測試作品集",
    nickname: "暱稱：晶瑩",
    closeEsc: "關閉 (Esc)", online: "開放 QA 工作機會", experience: "經歷",
    internshipInTaiwan: "台灣 QA 實務經歷", internship: "QA 實習", taiwan: "台灣",
    project01: "專案 01", project02: "專案 02", projectGallery: "專案相簿",
    mockProjectPhotos: "示意圖片 — 可替換為實際專案照片",
    fusionSummary: "使用 Autodesk Fusion 設計，並以 3D 列印機製作。",
    modelGallery: "3D 模型相簿", mockModelPhotos: "示意圖片 — 可替換為設計與列印照片",
    education: "學歷", academicBackground: "學歷背景",
    testingSkills: "測試工具與技能", testingSkillsSubtitle: "軟體測試使用的工具與程式語言",
    softSkills: "QA 軟實力", softSkillsSubtitle: "分析與團隊合作能力",
    projectsHeading: "專案與測試套件", projectsSubtitle: "測試設計與自動化作品",
    filterAll: "全部", filterWeb: "網站", filterApi: "API", filterPerformance: "效能", filterLoad: "負載測試",
    certificatesHeading: "QA 證書", certificatesSubtitle: "軟體測試培訓證書",
    projectDetails: "專案詳情", close: "關閉", overview: "專案概覽",
    toolsTechnologies: "工具與技術", projectCover: "測試專案",
    zoomImage: "放大圖片", openGithub: "前往 GitHub", noGithub: "沒有 GitHub 連結",
    openDemo: "開啟專案網站", noDemo: "沒有展示連結", certificateYear: "取得年份",
    mockPhoto: "示意照片", mockPhotoPreview: "示意照片預覽",
    certificatePlaceholder: "證書預留欄位", certificateDetailsPending: "稍後新增證書資訊",
    certificateImagePending: "待新增圖片", certificateInfoPending: "待新增資訊",
    viewPhoto: "查看照片", galleryNote: "示意預覽 — 可替換為實習照片。",
    closeGallery: "關閉相簿", previousPhoto: "上一張", nextPhoto: "下一張",
    switchToLight: "切換為淺色主題", switchToDark: "切換為深色主題",
    yoloPhoto: "YOLOv7 專案照片", fusionPhoto: "3D 模型照片", photoCount: "4 張照片",
    footer: "極簡 QA 個人作品集。保留所有權利。", profileTitle: "初階軟體測試工程師 | QA",
    profileAbout: "正在尋找初階 Software Tester / QA 工作機會，具備手動與自動化測試的實作經驗，重視測試案例設計、情境分析、清楚的缺陷回報，以及使用者體驗。",
    location: "泰國佛統府", levelElementary: "初階", levelBasic: "基礎",
    levelIntermediate: "中階",
    categories: {
      "Automation Testing": "自動化測試", "API Testing": "API 測試",
      "Programming & Data": "程式設計與資料", "Performance Testing": "效能測試",
      "Workflow & Collaboration": "工作流程與協作"
    },
    educationEntries: [
      ["理學與科技學士", "資訊科技主修"],
      ["自然科學－數學", ""]
    ],
    projectDescriptions: [
      "遊戲化課堂管理系統，涵蓋教師、學生與管理員的功能測試。",
      "使用 Postman collections 與 Newman 測試線上商店 API。",
      "使用 Google Lighthouse 進行效能評估。",
      "使用 Artillery、YAML 與 JavaScript 進行負載測試。"
    ],
    softSkillItems: [
      ["注重細節", "細心觀察，找出錯誤與異常情況。"],
      ["分析思維", "全面分析測試情境與邊界條件。"],
      ["有效溝通", "向開發團隊清楚傳達可執行的缺陷報告。"],
      ["以使用者為中心", "測試時重視真實使用者體驗。"]
    ]
  }
};

let currentLanguage = localStorage.getItem("portfolio-language") || "en";
if (!translations[currentLanguage]) currentLanguage = "en";
let activeProjectFilter = "all";
const savedTheme = localStorage.getItem("portfolio-theme");
document.documentElement.dataset.theme = savedTheme ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function t(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function tLevel(level) {
  const keys = {
    Elementary: "levelElementary",
    Basic: "levelBasic",
    Intermediate: "levelIntermediate"
  };
  return t(keys[level] || level);
}

function localizedPhotoTitle(galleryKey, index) {
  return `${t(galleryKey === "fusion" ? "fusionPhoto" : "yoloPhoto")} ${index + 1}`;
}

function localizedProjectDescription(project) {
  return translations[currentLanguage].projectDescriptions[project.id - 1] || project.description;
}

function localizedProjectCategory(category) {
  return translations[currentLanguage].categories[category] || category;
}

function closeLanguageMenu(returnFocus = false) {
  const picker = document.querySelector(".language-picker");
  const trigger = document.getElementById("language-menu-toggle");
  const menu = document.getElementById("language-menu");
  menu.hidden = true;
  picker.classList.remove("is-open");
  trigger.setAttribute("aria-expanded", "false");
  if (returnFocus) trigger.focus();
}

function openLanguageMenu() {
  const picker = document.querySelector(".language-picker");
  const trigger = document.getElementById("language-menu-toggle");
  const menu = document.getElementById("language-menu");
  menu.hidden = false;
  picker.classList.add("is-open");
  trigger.setAttribute("aria-expanded", "true");
  menu.querySelector('[aria-selected="true"]').focus();
}

function chooseLanguage(language) {
  if (!translations[language]) return;
  currentLanguage = language;
  localStorage.setItem("portfolio-language", currentLanguage);
  closeLanguageMenu();
  renderLocalizedContent();
}

// ==========================================
// 2. LOGIC FUNCTIONS
// ==========================================

function filterProjects(category) {
  activeProjectFilter = category;
  const btns = document.querySelectorAll(".project-btn");
  btns.forEach(btn => {
    btn.classList.remove('bg-white', 'shadow-2xs', 'text-sky-600');
    btn.classList.add('text-slate-600');
  });
  document.querySelector(`.project-btn[data-category="${category}"]`)
    ?.classList.add('bg-white', 'shadow-2xs', 'text-sky-600');

  const filtered = category === "all" ? projects : projects.filter(p => p.category === category);
  renderProjects(filtered);
}

function openModal(projectId) {
  const proj = projects.find(p => p.id === projectId);
  if (!proj) return;
  
  document.getElementById("modal-project-title").textContent = proj.title;
  const content = document.getElementById("modal-content");
  content.innerHTML = `
    <div class="space-y-1.5">
      <p class="font-semibold text-slate-800">${t("overview")}</p>
      <p class="text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">${localizedProjectDescription(proj)}</p>
    </div>
    <div class="space-y-1.5">
      <p class="font-semibold text-slate-800">${t("toolsTechnologies")}</p>
      <div class="flex flex-wrap gap-2">
        ${proj.tags.map(tag => `<span class="px-2.5 py-1 text-xs font-medium text-slate-600 bg-slate-100 rounded-md">${tag}</span>`).join('')}
      </div>
    </div>
  `;
  
  const modal = document.getElementById("test-modal");
  modal.dataset.projectId = projectId;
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

let activeExperienceGallery = "yolo";
let activeExperiencePhoto = 0;

function renderExperienceGallery() {
  const photos = experienceGalleries[activeExperienceGallery].photos;
  const photo = photos[activeExperiencePhoto];
  const photoTitle = localizedPhotoTitle(activeExperienceGallery, activeExperiencePhoto);
  const photoView = photo.src
    ? `<img src="${photo.src}" alt="${photoTitle}" class="experience-gallery__large-image">`
    : `<div class="experience-gallery__mock experience-gallery__mock--${activeExperiencePhoto + 1}">
        <i data-lucide="${activeExperienceGallery === "fusion" ? "box" : "image"}" class="w-10 h-10" aria-hidden="true"></i>
        <span>${t("mockPhotoPreview")}</span>
      </div>`;

  document.getElementById("experience-gallery-view").innerHTML = photoView;
  document.getElementById("experience-gallery-caption").textContent = photoTitle;
  document.getElementById("experience-gallery-count").textContent =
    `${activeExperiencePhoto + 1} / ${photos.length}`;
  lucide.createIcons();
}

function openExperienceGallery(galleryKey, index) {
  activeExperienceGallery = galleryKey;
  activeExperiencePhoto = index;
  renderExperienceGallery();
  const gallery = document.getElementById("experience-gallery-modal");
  gallery.classList.remove("hidden");
  gallery.classList.add("flex", "animate-fade-in");
}

function changeExperiencePhoto(direction) {
  const photos = experienceGalleries[activeExperienceGallery].photos;
  activeExperiencePhoto =
    (activeExperiencePhoto + direction + photos.length) % photos.length;
  renderExperienceGallery();
}

function closeExperienceGallery() {
  const gallery = document.getElementById("experience-gallery-modal");
  gallery.classList.add("hidden");
  gallery.classList.remove("flex", "animate-fade-in");
}

// อัปเดตปุ่ม Esc บนคีย์บอร์ดให้รองรับการปิด
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCertLightbox();
    closeProjectLightbox();
    closeExperienceGallery();
    closeModal();
  } else if (e.key === "ArrowRight") {
    const gallery = document.getElementById("experience-gallery-modal");
    if (!gallery.classList.contains("hidden")) changeExperiencePhoto(1);
  } else if (e.key === "ArrowLeft") {
    const gallery = document.getElementById("experience-gallery-modal");
    if (!gallery.classList.contains("hidden")) changeExperiencePhoto(-1);
  }
});

function renderProjects(data) {
  const projectsContainer = document.getElementById("projects-container");
  projectsContainer.innerHTML = data.map(project => `
    <div class="group bg-white rounded-2xl border border-slate-200/70 overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col">
      
      ${project.image ? `
        <div
          class="relative aspect-video overflow-hidden bg-slate-100 cursor-zoom-in"
          onclick="openProjectLightbox('${project.image}', '${project.title}')"
        >
          <img src="${project.image}" alt="${project.title} project preview" class="w-full h-full object-cover group-hover:scale-105 transition duration-500 ease-out">
          <div class="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
            <span class="p-2.5 bg-white/90 backdrop-blur-xs rounded-full shadow-md text-sky-600 flex items-center gap-1.5 text-xs font-bold">
              <i data-lucide="zoom-in" class="w-4 h-4"></i> ${t("zoomImage")}
            </span>
          </div>
        </div>
      ` : `
        <div class="project-cover project-cover--${project.category === "Web Testing" ? "web" : project.category === "Performance Testing" ? "performance" : "load"}">
          <span class="project-cover__label">${t("projectCover")}</span>
          <i data-lucide="${project.icon}" class="project-cover__icon" aria-hidden="true"></i>
          <span class="project-cover__category">${localizedProjectCategory(project.category)}</span>
        </div>
      `}

      <!-- รายละเอียดผลงาน -->
      <div class="p-6 flex flex-col flex-grow justify-between space-y-4">
        <div>
          <span class="text-[11px] font-bold text-sky-600 uppercase tracking-wider">${localizedProjectCategory(project.category)}</span>
          <h3 class="text-lg font-bold text-slate-900 mt-1 group-hover:text-sky-600 transition-colors">${project.title}</h3>
          <p class="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">${localizedProjectDescription(project)}</p>
        </div>

        <div class="space-y-4 pt-2">
          <!-- Tags -->
          <div class="flex flex-wrap gap-1.5">
            ${project.tags.map(tag => `<span class="px-2.5 py-1 text-[11px] font-medium text-slate-600 bg-slate-100 rounded-md">${tag}</span>`).join('')}
          </div>
          
          <div class="space-y-2 pt-3 border-t border-slate-100">
            <div class="grid grid-cols-2 gap-2.5">
              <button 
                onclick="openModal(${project.id})" 
                class="w-full h-10 inline-flex items-center justify-center gap-1.5 px-3 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white rounded-xl text-xs font-bold transition-all shadow-2xs hover:shadow-xs"
              >
                <i data-lucide="folder-search" class="w-4 h-4 flex-shrink-0"></i> ${t("overview")}
              </button>

              <!-- ปุ่ม 2: ไปยัง GitHub -->
              ${project.githubUrl ? `
                <a 
                  href="${project.githubUrl}" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="w-full h-10 inline-flex items-center justify-center gap-1.5 px-3 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 border border-slate-200/80 rounded-xl text-xs font-bold transition-all"
                >
                  <img src="./assets/image/github.svg" alt="" class="w-4 h-4 flex-shrink-0" aria-hidden="true"> ${t("openGithub")}
                </a>
              ` : `
                <button disabled class="w-full h-10 inline-flex items-center justify-center gap-1.5 px-3 bg-slate-100/70 text-slate-400 rounded-xl text-xs font-medium cursor-not-allowed border border-slate-200/50">
                  <i data-lucide="external-link" class="w-4 h-4 text-slate-300 flex-shrink-0"></i> ${t("noGithub")}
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
                <i data-lucide="external-link" class="w-4 h-4 flex-shrink-0"></i> ${t("openDemo")}
              </a>
            ` : `
              <button disabled class="w-full h-10 inline-flex items-center justify-center gap-1.5 px-3 bg-slate-100/70 text-slate-400 rounded-xl text-xs font-medium cursor-not-allowed border border-slate-200/50">
                <i data-lucide="external-link" class="w-4 h-4 text-slate-300 flex-shrink-0"></i> ${t("noDemo")}
              </button>
            `}

          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  lucide.createIcons();
}

function renderCertificates() {
  document.getElementById("certs-container").innerHTML = certificates.map(cert => {
    const title = cert.placeholder
      ? `${t("certificatePlaceholder")} ${cert.placeholder}`
      : cert.title;
    const plainTitle = title.replace(/<br\s*\/?>/gi, " ");
    const issuer = cert.placeholder ? t("certificateDetailsPending") : cert.issuer;
    const imageMarkup = cert.image
      ? `
        <button
          type="button"
          onclick="openCertLightbox('${cert.image}', '${plainTitle.replace(/'/g, "\\'")}')"
          class="certificate-thumb relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 shadow-2xs cursor-zoom-in group-hover:opacity-90 transition-opacity"
          aria-label="${t("imagePreview")}: ${plainTitle}"
        >
          <img src="${cert.image}" alt="" class="w-full h-full object-cover">
          <span class="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
            <i data-lucide="zoom-in" class="w-5 h-5" aria-hidden="true"></i>
          </span>
        </button>
      `
      : `
        <div class="certificate-placeholder" aria-hidden="true">
          <i data-lucide="award" class="w-6 h-6"></i>
          <span>${t("certificateImagePending")}</span>
        </div>
      `;
    const dateMarkup = cert.placeholder
      ? t("certificateInfoPending")
      : `<span class="certificate-year" data-year="${cert.date}">${t("certificateYear")} ${cert.date}</span>`;

    return `
      <article class="certificate-card bg-white p-4 rounded-2xl border border-slate-200/70 shadow-2xs hover:border-sky-300 transition-all flex gap-4 items-center group">
        ${imageMarkup}
        <div class="space-y-1 min-w-0">
          <h3 class="font-bold text-slate-900 text-sm sm:text-base leading-snug">${title}</h3>
          <p class="text-xs text-slate-600">${issuer}</p>
          ${cert.placeholder
            ? `<span class="certificate-pending">${dateMarkup}</span>`
            : `<span class="inline-block px-2 py-0.5 text-[10px] font-medium bg-sky-50 text-sky-700 rounded">${dateMarkup}</span>`}
        </div>
      </article>
    `;
  }).join("");
  lucide.createIcons();
}

// ==========================================
// 3. INITIAL RENDER ON LOAD
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = [...document.querySelectorAll(".site-nav__links a")];
  const navSections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const updateActiveNavLink = () => {
    const activeSection = [...navSections]
      .filter(section => section.getBoundingClientRect().top <= 150)
      .pop() || navSections[0];

    navLinks.forEach(link => {
      if (document.querySelector(link.getAttribute("href")) === activeSection) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(navLink => navLink.removeAttribute("aria-current"));
      link.setAttribute("aria-current", "page");
    });
  });
  window.addEventListener("scroll", updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  document.getElementById("profile-name").textContent = profile.name;
  document.getElementById("profile-title").textContent = profile.title;
  document.getElementById("profile-about").textContent = profile.about;
  document.getElementById("profile-email").textContent = profile.email;
  document.getElementById("profile-phone").textContent = profile.phone;
  document.getElementById("profile-title_education").textContent = profile.title_education;
  document.getElementById("education-entries").innerHTML = profile.education.map(education => `
    <article class="education-card">
      <div class="education-card__icon" aria-hidden="true">
        <i data-lucide="graduation-cap" class="w-5 h-5"></i>
      </div>
      <div class="education-card__details">
        <div class="education-card__meta">
          <span>${education.years}</span>
          <span>GPAX ${education.gpa}</span>
        </div>
        <p class="education-card__institution">${education.institution}</p>
        <p>${education.degree}</p>
        ${education.major ? `<p>${education.major}</p>` : ""}
      </div>
    </article>
  `).join("");
  document.getElementById("profile-github").textContent = profile.github;
  document.getElementById("profile-location").textContent = profile.location;
  document.getElementById("profile-avatar").src = profile.avatar;
  document.getElementById("resume-download-btn").href = profile.resumeUrl;
  document.getElementById("github-link").href = `https://${profile.github}`;
  document.getElementById("email-link").href = `mailto:${profile.email}`;
  document.getElementById("year").textContent = new Date().getFullYear();

  Object.entries(experienceGalleries).forEach(([galleryKey, gallery]) => {
    document.getElementById(`${galleryKey}-experience-gallery`).innerHTML = gallery.photos.map((photo, index) => `
      <button class="experience-gallery__thumbnail" type="button" onclick="openExperienceGallery('${galleryKey}', ${index})" aria-label="View ${photo.title}">
        ${photo.src
          ? `<img src="${photo.src}" alt="" loading="lazy">`
          : `<span class="experience-gallery__mock experience-gallery__mock--${index + 1}">
              <i data-lucide="${galleryKey === "fusion" ? "box" : "image"}" class="w-7 h-7" aria-hidden="true"></i>
              <span>Mock photo</span>
            </span>`}
        <span class="experience-gallery__zoom"><i data-lucide="zoom-in" class="w-4 h-4" aria-hidden="true"></i> View photo</span>
      </button>
    `).join("");
  });

  // Render Technical Skills by category
  const skillsByCategory = technicalSkills.reduce((groups, skill) => {
    if (!groups[skill.category]) groups[skill.category] = [];
    groups[skill.category].push(skill);
    return groups;
  }, {});

  document.getElementById("tech-skills-container").innerHTML = Object.entries(skillsByCategory).map(([category, skills]) => `
    <div class="skill-group">
      <h3 class="skill-group__title">${category}</h3>
      <div class="skill-group__grid">
        ${skills.map(skill => `
          <div class="p-3.5 bg-white/90 backdrop-blur-xs rounded-xl border border-slate-200/70 shadow-2xs hover:border-sky-300 hover:shadow-xs transition-all flex items-center gap-3">
            <span class="skill-icon">
              <img src="${skill.iconUrl}" alt="" aria-hidden="true" class="w-7 h-7 object-contain flex-shrink-0">
            </span>
            <div class="min-w-0">
              <p class="skill-name font-semibold text-slate-800 text-xs sm:text-sm">${skill.name}</p>
              <p class="text-[11px] text-slate-500 mt-0.5">${skill.level}</p>
            </div>
          </div>
        `).join('')}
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

  renderCertificates();

  lucide.createIcons();
});

function renderLocalizedContent() {
  const language = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.title = t("pageTitle");
  document.querySelector('meta[name="description"]').content = t("profileAbout");
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelector(".site-nav").setAttribute("aria-label", t("navLabel"));
  document.querySelector(".site-nav__brand").setAttribute("aria-label", t("homeLabel"));
  document.getElementById("github-link").setAttribute("aria-label", t("githubProfile"));
  document.getElementById("email-link").setAttribute("aria-label", t("sendEmail"));
  document.getElementById("lightbox-img").alt = t("certificateImage");
  document.getElementById("project-lightbox-img").alt = t("imagePreview");

  const languageTrigger = document.getElementById("language-menu-toggle");
  const selectedLanguage = document.querySelector(`#language-menu [data-language="${currentLanguage}"]`);
  document.getElementById("language-current").textContent = selectedLanguage.textContent;
  languageTrigger.setAttribute("aria-label", `${t("languageLabel")}: ${selectedLanguage.textContent}`);
  document.getElementById("language-menu").setAttribute("aria-label", t("languageLabel"));
  document.querySelectorAll("#language-menu [role='option']").forEach(option => {
    option.setAttribute("aria-selected", String(option.dataset.language === currentLanguage));
  });
  document.getElementById("profile-title").textContent = t("profileTitle");
  document.getElementById("profile-about").textContent = t("profileAbout");
  document.getElementById("profile-location").textContent = t("location");

  document.getElementById("education-entries").innerHTML = profile.education.map((education, index) => `
    <article class="education-card">
      <div class="education-card__icon" aria-hidden="true"><i data-lucide="graduation-cap" class="w-5 h-5"></i></div>
      <div class="education-card__details">
        <div class="education-card__meta"><span>${education.years}</span><span>GPAX ${education.gpa}</span></div>
        <p class="education-card__institution">${education.institution}</p>
        <p>${language.educationEntries[index][0]}</p>
        ${language.educationEntries[index][1] ? `<p>${language.educationEntries[index][1]}</p>` : ""}
      </div>
    </article>
  `).join("");

  Object.entries(experienceGalleries).forEach(([galleryKey, gallery]) => {
    document.getElementById(`${galleryKey}-experience-gallery`).innerHTML = gallery.photos.map((photo, index) => {
      const photoTitle = localizedPhotoTitle(galleryKey, index);
      return `
        <button class="experience-gallery__thumbnail" type="button" onclick="openExperienceGallery('${galleryKey}', ${index})" aria-label="${t("viewPhoto")}: ${photoTitle}">
          ${photo.src
            ? `<img src="${photo.src}" alt="" loading="lazy">`
            : `<span class="experience-gallery__mock experience-gallery__mock--${index + 1}">
                <i data-lucide="${galleryKey === "fusion" ? "box" : "image"}" class="w-7 h-7" aria-hidden="true"></i>
                <span>${t("mockPhoto")}</span>
              </span>`}
          <span class="experience-gallery__zoom"><i data-lucide="zoom-in" class="w-4 h-4" aria-hidden="true"></i> ${t("viewPhoto")}</span>
        </button>
      `;
    }).join("");
  });

  const skillsByCategory = technicalSkills.reduce((groups, skill) => {
    if (!groups[skill.category]) groups[skill.category] = [];
    groups[skill.category].push(skill);
    return groups;
  }, {});
  document.getElementById("tech-skills-container").innerHTML = Object.entries(skillsByCategory).map(([category, skills]) => `
    <div class="skill-group">
      <h3 class="skill-group__title">${language.categories[category] || category}</h3>
      <div class="skill-group__grid">
        ${skills.map(skill => `
          <div class="p-3.5 bg-white/90 backdrop-blur-xs rounded-xl border border-slate-200/70 shadow-2xs hover:border-sky-300 hover:shadow-xs transition-all flex items-center gap-3">
            <span class="skill-icon"><img src="${skill.iconUrl}" alt="" aria-hidden="true" class="w-7 h-7 object-contain flex-shrink-0"></span>
            <div class="min-w-0">
              <p class="skill-name font-semibold text-slate-800 text-xs sm:text-sm">${skill.name}</p>
              <p class="text-[11px] text-slate-500 mt-0.5">${tLevel(skill.level)}</p>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");

  document.getElementById("soft-skills-container").innerHTML = language.softSkillItems.map(([title, description]) => `
    <div class="p-4 bg-white/90 backdrop-blur-xs rounded-xl border border-slate-200/70 shadow-2xs hover:border-sky-300 transition-colors">
      <p class="font-semibold text-slate-800 text-sm">${title}</p>
      <p class="text-xs text-slate-500 mt-1 leading-relaxed">${description}</p>
    </div>
  `).join("");

  const filteredProjects = activeProjectFilter === "all"
    ? projects
    : projects.filter(project => project.category === activeProjectFilter);
  renderProjects(filteredProjects);
  document.querySelectorAll(".project-btn").forEach(button => {
    const active = button.dataset.category === activeProjectFilter;
    button.classList.toggle("bg-white", active);
    button.classList.toggle("shadow-2xs", active);
    button.classList.toggle("text-sky-600", active);
    button.classList.toggle("text-slate-600", !active);
  });

  renderCertificates();

  document.querySelector(".experience-gallery-modal__note").textContent = t("galleryNote");
  document.querySelector(".experience-gallery-modal__panel").setAttribute("aria-label", t("projectGallery"));
  document.querySelectorAll(".experience-gallery__total").forEach(element => {
    element.textContent = t("photoCount");
  });
  const themeToggle = document.getElementById("theme-toggle");
  const isDark = document.documentElement.dataset.theme === "dark";
  themeToggle.setAttribute("aria-label", t(isDark ? "switchToLight" : "switchToDark"));
  themeToggle.title = t(isDark ? "switchToLight" : "switchToDark");
  themeToggle.innerHTML = `<i data-lucide="${isDark ? "sun" : "moon"}" class="w-4 h-4" aria-hidden="true"></i>`;
  lucide.createIcons();
  if (!document.getElementById("experience-gallery-modal").classList.contains("hidden")) {
    renderExperienceGallery();
  }
  const projectModal = document.getElementById("test-modal");
  if (!projectModal.classList.contains("hidden") && projectModal.dataset.projectId) {
    openModal(Number(projectModal.dataset.projectId));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const languagePicker = document.querySelector(".language-picker");
  const languageTrigger = document.getElementById("language-menu-toggle");
  const languageOptions = [...document.querySelectorAll("#language-menu [role='option']")];

  languageTrigger.addEventListener("click", () => {
    if (languageTrigger.getAttribute("aria-expanded") === "true") {
      closeLanguageMenu();
    } else {
      openLanguageMenu();
    }
  });
  languageOptions.forEach((option, index) => {
    option.addEventListener("click", () => chooseLanguage(option.dataset.language));
    option.addEventListener("keydown", event => {
      let nextIndex = index;
      if (event.key === "ArrowDown") nextIndex = (index + 1) % languageOptions.length;
      else if (event.key === "ArrowUp") nextIndex = (index - 1 + languageOptions.length) % languageOptions.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = languageOptions.length - 1;
      else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        chooseLanguage(option.dataset.language);
        return;
      } else if (event.key === "Escape") {
        event.stopPropagation();
        closeLanguageMenu(true);
        return;
      } else {
        return;
      }

      event.preventDefault();
      languageOptions[nextIndex].focus();
    });
  });
  languageTrigger.addEventListener("keydown", event => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openLanguageMenu();
    }
  });
  document.addEventListener("click", event => {
    if (!languagePicker.contains(event.target)) closeLanguageMenu();
  });
  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.documentElement.dataset.theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", document.documentElement.dataset.theme);
    renderLocalizedContent();
  });
  renderLocalizedContent();
});