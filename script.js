// AI Vibe Code — Bilingual (TH/EN) + Sweet Pastel Day/Night Theme

const TRANSLATIONS = {
  th: {
    pageTitle: "AI Vibe Code — รายวิชาสร้างซอฟต์แวร์และเว็บไซต์ด้วยพลัง AI",
    "topbar.visitorsLabel": "ผู้เข้าชม:",
    "topbar.visitorsUnit": "ครั้ง",
    "template.pastel": "พาสเทลหวานละมุน",
    "template.minimal": "มินิมอลคลีน",
    "template.candy": "แคนดี้สดใส",
    "theme.day": "กลางวัน",
    "theme.night": "กลางคืน",
    "nav.about": "เกี่ยวกับวิชา",
    "nav.syllabus": "แผนการเรียน",
    "nav.tools": "เครื่องมือ",
    "nav.projects": "ตัวอย่างโปรเจกต์",
    "nav.assessment": "การประเมินผล",
    "nav.faq": "คำถามที่พบบ่อย",
    "nav.cta": "ลงทะเบียน / ติดต่อ",

    "hero.badge": "รายวิชาเลือกทันสมัย • Hands-on Project Based",
    "hero.titlePrefix": "เปลี่ยนไอเดียให้เป็นซอฟต์แวร์จริงด้วย",
    "hero.subtitle":
      "เรียนรู้ศิลปะแห่ง Vibe Coding — การออกแบบ Prompt อย่างเป็นระบบ การทำงานร่วมกับ AI Coding Agent การตรวจแก้โค้ด และการนำเว็บไซต์ขึ้นใช้งานจริง แม้ไม่มีพื้นฐานเขียนโค้ดมาก่อนก็เริ่มต้นได้",
    "hero.ctaPrimary": "ดูแผนการเรียนทั้งหมด",
    "hero.ctaSecondary": "ดูตัวอย่างโปรเจกต์",
    "hero.stat1Value": "6 โมดูล",
    "hero.stat1Label": "เนื้อหาครบวงจร",
    "hero.stat2Value": "12 สัปดาห์",
    "hero.stat2Label": "เน้นลงมือทำจริง",
    "hero.stat3Value": "เริ่มต้น–กลาง",
    "hero.stat3Label": "ระดับผู้เรียน",

    "prompt.copy": "คัดลอก Prompt",
    "prompt.copied": "คัดลอกแล้ว ✓",
    "prompt.copyFail": "คัดลอกไม่สำเร็จ",
    "prompt.tabLanding": "สร้างหน้าเว็บ",
    "prompt.tabDebug": "แก้บั๊ก Layout",
    "prompt.tabFeature": "เพิ่มฟีเจอร์ JS",
    "prompt.status": "AI Agent พร้อมสร้างโค้ด HTML / CSS / JS",

    "about.title": "AI Vibe Coding คืออะไร?",
    "about.desc":
      'คือแนวทางการพัฒนาซอฟต์แวร์ยุคใหม่ที่ผู้เรียนทำหน้าที่เป็น "ผู้ออกแบบและกำกับทิศทาง" สื่อสารความต้องการอย่างชัดเจนกับ AI เพื่อสร้าง ทดสอบ และปรับปรุงโค้ดได้อย่างรวดเร็ว โดยยังคงเข้าใจโครงสร้างและคุณภาพของงาน',
    "about.card1Title": "เหมาะสำหรับใคร",
    "about.card1Item1": "นักศึกษาทุกสาขาที่อยากสร้างเว็บหรือเครื่องมือของตัวเอง",
    "about.card1Item2": "ผู้เริ่มต้นที่อยากเข้าใจการทำเว็บไซต์โดยใช้ AI เป็นผู้ช่วย",
    "about.card1Item3": "สายไอเดีย / ดีไซน์ / ธุรกิจ ที่ต้องการทำ Prototype ได้ไว",
    "about.card2Title": "สิ่งที่ผู้เรียนจะทำได้",
    "about.card2Item1": "เขียน Prompt เพื่อสร้างโครงสร้างเว็บและฟังก์ชันได้อย่างแม่นยำ",
    "about.card2Item2": "อ่าน เข้าใจ และตรวจสอบโค้ด HTML / CSS / JS ที่ AI สร้างขึ้น",
    "about.card2Item3": "แก้บั๊ก (Debug) และต่อยอดฟีเจอร์ร่วมกับ AI อย่างเป็นระบบ",
    "about.card2Item4": "นำเว็บไซต์ขึ้นออนไลน์จริงผ่าน GitHub Pages หรือ Vercel",
    "about.card3Title": "รูปแบบการเรียนการสอน",
    "about.card3Item1": "บรรยายแนวคิดสำคัญ 30% + ปฏิบัติการจริง 70%",
    "about.card3Item2": "มีมินิโปรเจกต์ให้ฝึกทำทุก 2 สัปดาห์",
    "about.card3Item3": "นำเสนอ Final Project ที่ใช้งานได้จริงในสัปดาห์สุดท้าย",

    "syllabus.title": "แผนการเรียนและโครงสร้างเนื้อหา",
    "syllabus.desc": "แบ่งออกเป็น 6 โมดูลหลัก เรียงลำดับจากพื้นฐานแนวคิดไปจนถึงการสร้างและเผยแพร่ผลงานจริง",
    "syllabus.expandAll": "เปิดดูทุกโมดูล",
    "syllabus.collapseAll": "ปิดทุกโมดูล",
    "syllabus.deliverableLabel": "ชิ้นงานประจำบท:",

    "m1.tag": "Module 01 • สัปดาห์ที่ 1–2",
    "m1.title": "ปูพื้นฐาน AI Vibe Coding & Mindset ยุคใหม่",
    "m1.desc": "ทำความเข้าใจการเปลี่ยนแปลงของการพัฒนาซอฟต์แวร์ด้วย AI บทบาทของมนุษย์ในการออกแบบระบบ และขอบเขตข้อจำกัดของ AI",
    "m1.t1": "Vibe Coding vs Traditional Coding ต่างกันอย่างไร",
    "m1.t2": "โครงสร้างพื้นฐานของเว็บ (HTML, CSS, JavaScript) ที่ควรรู้",
    "m1.t3": "การตั้งค่าเครื่องมือและพื้นที่ทำงาน (Workspace Setup)",
    "m1.deliv": "หน้าโปรไฟล์แนะนำตัวชิ้นแรกด้วย AI",

    "m2.tag": "Module 02 • สัปดาห์ที่ 3–4",
    "m2.title": "ศิลปะการเขียน Prompt เพื่อสร้างโค้ดและโครงสร้างเว็บ",
    "m2.desc": "ฝึกแตกปัญหาใหญ่ให้เป็นคำสั่งย่อยที่ชัดเจน เพื่อให้ AI สร้างผลลัพธ์ตรงตามความต้องการทั้งด้านดีไซน์และฟังก์ชัน",
    "m2.t1": "โครงสร้าง Prompt คุณภาพสูง: Context, Goal, Constraints, Style",
    "m2.t2": "การร่าง Wireframe และ Specification ก่อนสั่ง AI เขียนโค้ด",
    "m2.t3": "เทคนิค Iterative Prompting ปรับแก้ทีละส่วนไม่ให้โค้ดพัง",
    "m2.deliv": "ชุด Prompt Blueprint และ Landing Page 1 หน้า",

    "m3.tag": "Module 03 • สัปดาห์ที่ 5–6",
    "m3.title": "การใช้งาน AI Coding Tools & Agent Workflow",
    "m3.desc": "เรียนรู้การใช้เครื่องมือ AI IDE และ AI Agent ในการทำงานหลายไฟล์พร้อมกัน รวมถึงการใช้ Git เพื่อกันงานพัง",
    "m3.t1": "การทำงานร่วมกับ AI IDE (Antigravity, Cursor, VS Code + AI)",
    "m3.t2": "การจัดระเบียบไฟล์โปรเจกต์ HTML / CSS / JS และรูปภาพ",
    "m3.t3": "พื้นฐาน Git & GitHub สำหรับบันทึกเวอร์ชัน (Version Control)",
    "m3.deliv": "เว็บไซต์หลายหน้าพร้อมระบบจัดเก็บโค้ดบน GitHub",

    "m4.tag": "Module 04 • สัปดาห์ที่ 7–8",
    "m4.title": "สร้าง Interactive Web App แบบ Rapid Prototyping",
    "m4.desc": "ยกระดับจากเว็บแสดงข้อมูลธรรมดา สู่เว็บแอปที่โต้ตอบกับผู้ใช้ได้จริงด้วย JavaScript และ Local Storage",
    "m4.t1": "การออกแบบ UI/UX ที่รองรับมือถือ (Responsive Design)",
    "m4.t2": "การสร้างฟีเจอร์โต้ตอบ: ฟอร์ม, ฟิลเตอร์, กราฟ, ควิซ, หรือบอร์ดจัดการงาน",
    "m4.t3": "การเก็บข้อมูลฝั่งผู้ใช้ด้วย localStorage และการเชื่อมต่อข้อมูล JSON",
    "m4.deliv": "มินิเว็บแอปพลิเคชันที่ใช้งานได้จริง 1 ชิ้น",

    "m5.tag": "Module 05 • สัปดาห์ที่ 9–10",
    "m5.title": "การตรวจสอบ แก้ไขบั๊ก (Debugging) และความปลอดภัยเบื้องต้น",
    "m5.desc": "ฝึกทักษะสำคัญที่สุดของ Vibe Coder คือการรู้ทันข้อผิดพลาดของ AI ตรวจสอบด้วย DevTools และสั่งปรับปรุงคุณภาพโค้ด",
    "m5.t1": "การใช้ Browser DevTools อ่าน Error และส่งบริบทให้ AI แก้ไข",
    "m5.t2": "การ Refactor โค้ดให้อ่านง่าย โหลดเร็ว และรองรับการเข้าถึง (Accessibility)",
    "m5.t3": "ข้อควรระวังเรื่อง API Key ความเป็นส่วนตัว และลิขสิทธิ์โค้ด",
    "m5.deliv": "รายงานการตรวจแก้และปรับปรุงประสิทธิภาพเว็บ",

    "m6.tag": "Module 06 • สัปดาห์ที่ 11–12",
    "m6.title": "การ Deploy ขึ้นออนไลน์ และนำเสนอ Final Project",
    "m6.desc": "นำผลงานที่พัฒนาขึ้นเผยแพร่สู่สาธารณะ พร้อมเตรียมการนำเสนอแนวคิด กระบวนการ Vibe Coding และผลลัพธ์จริง",
    "m6.t1": "การ Deploy เว็บฟรีด้วย GitHub Pages, Vercel หรือ Netlify",
    "m6.t2": "การตรวจสอบ SEO พื้นฐาน การแสดงผลบนมือถือ และความเร็วเว็บ",
    "m6.t3": "Demo Day: นำเสนอโปรเจกต์จบและแลกเปลี่ยนความคิดเห็น",
    "m6.deliv": "Final Project ออนไลน์พร้อมลิงก์ใช้งานจริง",

    "tools.title": "เครื่องมือและเทคโนโลยีที่ใช้ในรายวิชา",
    "tools.desc": "คัดเลือกเครื่องมือที่ใช้งานได้จริงในอุตสาหกรรมและมีแพ็กเกจฟรีสำหรับผู้เรียน",
    "tools.t1": "ใช้งาน AI IDE และผู้ช่วยเขียนโค้ด เช่น Antigravity, Gemini, Claude หรือ ChatGPT เพื่อวางแผนและสร้างโค้ด",
    "tools.t2": "ภาษาหลักของเว็บที่เปิดรันได้ทุกเบราว์เซอร์ เรียนรู้โครงสร้างเพื่อกำกับและตรวจสอบงาน AI ได้อย่างมั่นใจ",
    "tools.t3": "เก็บประวัติการแก้ไขโค้ด ย้อนกลับเวอร์ชันได้ทันทีเมื่อทดลองฟีเจอร์ใหม่ และใช้ส่งงานได้อย่างเป็นระบบ",
    "tools.t4": "เผยแพร่เว็บไซต์ขึ้นอินเทอร์เน็ตได้ภายในไม่กี่คลิก พร้อมลิงก์สำหรับใส่ในพอร์ตโฟลิโอทันที",

    "projects.title": "ตัวอย่างโปรเจกต์ที่ผู้เรียนจะได้สร้าง",
    "projects.desc": "ทุกชิ้นงานเน้นการนำไปใช้งานจริงและสามารถต่อยอดเป็นพอร์ตโฟลิโอส่วนตัวได้",
    "projects.p1": "เว็บไซต์แนะนำตัวและรวมผลงานพร้อมโหมดกลางวัน/กลางคืน ฟิลเตอร์หมวดหมู่ผลงาน และฟอร์มติดต่อที่รองรับทุกหน้าจอ",
    "projects.p2": "เว็บแอปช่วยวางแผนการอ่านหนังสือ มีตัวจับเวลา Pomodoro รายการสิ่งที่ต้องทำ และบันทึกข้อมูลอัตโนมัติในเบราว์เซอร์",
    "projects.p3": "โปรเจกต์จบตามความสนใจ เช่น เว็บแนะนำร้านค้าท้องถิ่น แอปคำนวณรายรับ-รายจ่าย หรือสื่อการเรียนรู้แบบโต้ตอบ",

    "assessment.title": "เกณฑ์การวัดและประเมินผล",
    "assessment.desc": "ประเมินจากกระบวนการคิด การสื่อสารกับ AI คุณภาพของผลงาน และความเข้าใจโค้ดที่นำไปใช้งานจริง",
    "assessment.scoreTitle": "สัดส่วนคะแนนรวม 100%",
    "assessment.s1": "งานปฏิบัติการรายสัปดาห์ & Prompt Log",
    "assessment.s2": "มินิโปรเจกต์กลางภาค (Interactive Web)",
    "assessment.s3": "โปรเจกต์จบ (Final Project & Demo Day)",
    "assessment.s4": "การมีส่วนร่วมในชั้นเรียน & Peer Review",
    "assessment.reqTitle": "ข้อกำหนดเบื้องต้นในการเรียน",
    "assessment.r1": "คอมพิวเตอร์โน้ตบุ๊ก (Windows / macOS) ที่เชื่อมต่ออินเทอร์เน็ตได้",
    "assessment.r2": "ไม่ต้องมีพื้นฐานเขียนโปรแกรมมาก่อน ขอเพียงมีความสนใจอยากทดลองสร้าง",
    "assessment.r3": "บัญชี GitHub และบัญชีผู้ใช้งาน AI Assistant (แบบฟรีสามารถเรียนได้ครบทุกบท)",
    "assessment.r4": "เน้นการอธิบายได้ว่าโค้ดทำงานอย่างไร ไม่ใช่แค่คัดลอกวางโดยไม่ตรวจสอบ",

    "faq.title": "คำถามที่พบบ่อย",
    "faq.q1": "ไม่มีพื้นฐานการเขียนโค้ดเลย สามารถเรียนวิชานี้ได้ไหม?",
    "faq.a1": "เรียนได้ครับ วิชานี้ออกแบบมาให้เริ่มตั้งแต่ศูนย์ โดยปูความเข้าใจโครงสร้างเว็บพื้นฐานควบคู่ไปกับการใช้ AI ช่วยสร้างโค้ดทีละขั้นตอน",
    "faq.q2": "ต้องสมัครแพ็กเกจ AI แบบเสียเงินหรือไม่?",
    "faq.a2": "ไม่จำเป็นครับ เครื่องมือ AI และแพลตฟอร์ม Deploy ที่แนะนำในรายวิชาล้วนมีแพ็กเกจฟรีที่เพียงพอสำหรับการทำแบบฝึกหัดและโปรเจกต์จบ",
    "faq.q3": "ใช้ AI เขียนโค้ดให้หมด แล้วผู้เรียนจะได้ความรู้อะไร?",
    "faq.a3": "ผู้เรียนจะได้ฝึกทักษะที่สำคัญมากในยุคปัจจุบัน ได้แก่ การวิเคราะห์โจทย์ การออกแบบโครงสร้างระบบ การเขียน Prompt เชิงเทคนิค การตรวจสอบบั๊ก และการปรับแต่ง UX/UI ให้ใช้งานได้จริง",
    "faq.q4": "ผลงานที่สร้างในวิชานี้สามารถนำไปใช้ในพอร์ตโฟลิโอได้ไหม?",
    "faq.a4": "ได้เต็มที่เลยครับ ในโมดูลสุดท้ายทุกคนจะได้ Deploy เว็บไซต์ของตัวเองขึ้นออนไลน์จริง พร้อมลิงก์สาธารณะสำหรับแนบในเรซูเม่หรือพอร์ตโฟลิโอ",

    "contact.title": "พร้อมเริ่มต้นเส้นทาง AI Vibe Coding แล้วหรือยัง?",
    "contact.desc": "สอบถามรายละเอียดเพิ่มเติมเกี่ยวกับรายวิชา ตารางเรียน หรือขอเอกสาร Course Syllabus ฉบับเต็มได้ที่ช่องทางด้านล่าง (สามารถปรับแก้ข้อมูลอาจารย์ผู้สอนและช่องทางติดต่อได้ตามต้องการ)",
    "contact.instructorLabel": "อาจารย์ผู้สอน:",
    "contact.instructorValue": "อ.ผู้สอนประจำรายวิชา AI Vibe Code",
    "contact.scheduleLabel": "เวลาเรียน:",
    "contact.scheduleValue": "วันอังคาร / พฤหัสบดี 13:00 – 16:00 น.",
    "contact.emailLabel": "อีเมลติดต่อ:",
    "contact.btnPrimary": "ติดต่อสอบถาม / ลงทะเบียน",
    "contact.btnTop": "กลับขึ้นด้านบน",

    "footer.copy": "© 2026 AI Vibe Code. สร้างขึ้นเพื่อการศึกษาและเป็นต้นแบบรายวิชา"
  },

  en: {
    pageTitle: "AI Vibe Code — Build Real Websites & Software with AI",
    "topbar.visitorsLabel": "Visitors:",
    "topbar.visitorsUnit": "views",
    "template.pastel": "Sweet Pastel",
    "template.minimal": "Minimal Clean",
    "template.candy": "Playful Candy",
    "theme.day": "Day",
    "theme.night": "Night",
    "nav.about": "About",
    "nav.syllabus": "Syllabus",
    "nav.tools": "Tools",
    "nav.projects": "Projects",
    "nav.assessment": "Assessment",
    "nav.faq": "FAQ",
    "nav.cta": "Enroll / Contact",

    "hero.badge": "Modern Elective Course • Hands-on Project Based",
    "hero.titlePrefix": "Turn Your Ideas into Real Software with",
    "hero.subtitle":
      "Master the art of Vibe Coding — structured prompt design, collaborating with AI coding agents, debugging code, and shipping live websites. Beginner-friendly with no prior coding background required.",
    "hero.ctaPrimary": "Explore Full Syllabus",
    "hero.ctaSecondary": "View Sample Projects",
    "hero.stat1Value": "6 Modules",
    "hero.stat1Label": "End-to-End Curriculum",
    "hero.stat2Value": "12 Weeks",
    "hero.stat2Label": "100% Hands-on Labs",
    "hero.stat3Value": "Beginner–Mid",
    "hero.stat3Label": "Skill Level",

    "prompt.copy": "Copy Prompt",
    "prompt.copied": "Copied ✓",
    "prompt.copyFail": "Copy failed",
    "prompt.tabLanding": "Build Page",
    "prompt.tabDebug": "Fix Layout Bug",
    "prompt.tabFeature": "Add JS Feature",
    "prompt.status": "AI Agent ready to generate HTML / CSS / JS",

    "about.title": "What is AI Vibe Coding?",
    "about.desc":
      'A modern software creation approach where learners act as "designers and directors" — communicating clear intent to AI to build, test, and iterate quickly while understanding code structure and quality.',
    "about.card1Title": "Who Is This For?",
    "about.card1Item1": "Students from any major who want to build their own websites or tools",
    "about.card1Item2": "Beginners curious about web creation with AI as a pair programmer",
    "about.card1Item3": "Designers, makers, and entrepreneurs who want to prototype fast",
    "about.card2Title": "Learning Outcomes",
    "about.card2Item1": "Write clear, structured prompts to generate layouts and features accurately",
    "about.card2Item2": "Read, understand, and review HTML / CSS / JS code produced by AI",
    "about.card2Item3": "Debug issues and iterate on features systematically with AI",
    "about.card2Item4": "Deploy live websites online using GitHub Pages or Vercel",
    "about.card3Title": "Teaching Format",
    "about.card3Item1": "30% core concepts + 70% hands-on studio practice",
    "about.card3Item2": "Mini-project milestones every two weeks",
    "about.card3Item3": "Final Project Demo Day with live, working web apps",

    "syllabus.title": "Course Syllabus & Learning Path",
    "syllabus.desc": "Six structured modules taking you from core Vibe Coding foundations to shipping your own live web project.",
    "syllabus.expandAll": "Expand All",
    "syllabus.collapseAll": "Collapse All",
    "syllabus.deliverableLabel": "Module Deliverable:",

    "m1.tag": "Module 01 • Weeks 1–2",
    "m1.title": "AI Vibe Coding Foundations & Modern Mindset",
    "m1.desc": "Understand how AI is reshaping software creation, the human role in system design, and where AI excels or needs guidance.",
    "m1.t1": "Vibe Coding vs. Traditional Coding: key differences and workflows",
    "m1.t2": "Essential web building blocks (HTML, CSS, JavaScript) to recognize",
    "m1.t3": "Setting up your AI coding workspace and browser tools",
    "m1.deliv": "Your first AI-assisted personal profile webpage",

    "m2.tag": "Module 02 • Weeks 3–4",
    "m2.title": "Prompt Engineering for Code & Web Architecture",
    "m2.desc": "Break big ideas into clear, actionable instructions so AI produces clean designs and accurate functionality.",
    "m2.t1": "High-impact prompt anatomy: Context, Goal, Constraints, Style",
    "m2.t2": "Drafting simple wireframes and specs before generating code",
    "m2.t3": "Iterative prompting to refine one section at a time safely",
    "m2.deliv": "Reusable Prompt Blueprint & 1-page Landing Website",

    "m3.tag": "Module 03 • Weeks 5–6",
    "m3.title": "AI Coding Tools & Agentic Workflow",
    "m3.desc": "Work smoothly with AI IDEs and coding agents across multiple files, backed by Git version control.",
    "m3.t1": "Collaborating with AI IDEs (Antigravity, Cursor, VS Code + AI)",
    "m3.t2": "Organizing HTML, CSS, JavaScript, and asset folders cleanly",
    "m3.t3": "Git & GitHub basics for safe checkpoints and version history",
    "m3.deliv": "Multi-section website version-controlled on GitHub",

    "m4.tag": "Module 04 • Weeks 7–8",
    "m4.title": "Rapid Prototyping Interactive Web Apps",
    "m4.desc": "Move beyond static pages to interactive web apps powered by JavaScript, forms, filters, and localStorage.",
    "m4.t1": "Responsive UI/UX design for mobile, tablet, and desktop",
    "m4.t2": "Building interactive widgets: forms, filters, quizzes, or planners",
    "m4.t3": "Saving user state with localStorage and structured JSON data",
    "m4.deliv": "1 working interactive mini web application",

    "m5.tag": "Module 05 • Weeks 9–10",
    "m5.title": "Debugging, Code Review & Basic Web Safety",
    "m5.desc": "Develop the most essential Vibe Coder skill: spotting AI mistakes, inspecting with DevTools, and improving code quality.",
    "m5.t1": "Using Browser DevTools to read errors and give clear context to AI",
    "m5.t2": "Refactoring for readability, speed, and accessibility",
    "m5.t3": "Safety essentials: protecting API keys, privacy, and licensing",
    "m5.deliv": "Bug-fix & web quality improvement report",

    "m6.tag": "Module 06 • Weeks 11–12",
    "m6.title": "Online Deployment & Final Project Demo Day",
    "m6.desc": "Publish your finished project to the web and present your concept, prompting journey, and live demo.",
    "m6.t1": "Free deployment with GitHub Pages, Vercel, or Netlify",
    "m6.t2": "Basic SEO, mobile polish, and performance checklist",
    "m6.t3": "Demo Day: showcase your Final Project and share feedback",
    "m6.deliv": "Live Final Project with a public shareable URL",

    "tools.title": "Tools & Tech Stack",
    "tools.desc": "Industry-relevant tools with generous free tiers so every learner can build without barriers.",
    "tools.t1": "Use AI IDEs and assistants like Antigravity, Gemini, Claude, or ChatGPT to plan and build code.",
    "tools.t2": "Core web languages that run in every browser — learn the fundamentals to guide and verify AI output.",
    "tools.t3": "Track every change, roll back safely when experimenting, and submit projects professionally.",
    "tools.t4": "Publish your website live in minutes with a public link ready for your portfolio.",

    "projects.title": "Sample Student Projects",
    "projects.desc": "Every project focuses on real-world usefulness and doubles as a portfolio piece.",
    "projects.p1": "A personal portfolio site featuring Day/Night mode, project category filters, and a responsive contact section.",
    "projects.p2": "A study planner web app with a Pomodoro timer, to-do checklist, and automatic browser saving via localStorage.",
    "projects.p3": "Your own capstone app — such as a local cafe showcase, personal budget tracker, or interactive learning tool.",

    "assessment.title": "Grading & Assessment",
    "assessment.desc": "Evaluated on problem framing, prompting quality, working deliverables, and your understanding of the final code.",
    "assessment.scoreTitle": "Score Breakdown (100%)",
    "assessment.s1": "Weekly Lab Exercises & Prompt Log",
    "assessment.s2": "Midterm Mini-Project (Interactive Web)",
    "assessment.s3": "Final Project & Demo Day",
    "assessment.s4": "Class Participation & Peer Review",
    "assessment.reqTitle": "Course Prerequisites",
    "assessment.r1": "A laptop (Windows or macOS) with internet access",
    "assessment.r2": "No prior coding experience required — just curiosity and willingness to build",
    "assessment.r3": "A free GitHub account and free AI Assistant account",
    "assessment.r4": "Focus on understanding how your app works, not blind copy-pasting",

    "faq.title": "Frequently Asked Questions",
    "faq.q1": "Can I join this course with zero coding experience?",
    "faq.a1": "Yes! The course starts from scratch, teaching you essential web structure alongside step-by-step AI-assisted building.",
    "faq.q2": "Do I need to pay for premium AI subscriptions?",
    "faq.a2": "No. All recommended AI tools and deployment platforms offer free plans that are more than enough for every lab and the final project.",
    "faq.q3": "If AI writes the code, what skills will I actually learn?",
    "faq.a3": "You will build high-value modern skills: problem decomposition, system structure, technical prompting, debugging with DevTools, and UX/UI polish.",
    "faq.q4": "Can I include my class projects in my portfolio?",
    "faq.a4": "Absolutely. By Module 6, you will deploy your projects live online with shareable URLs ready for resumes and portfolios.",

    "contact.title": "Ready to Start Your AI Vibe Coding Journey?",
    "contact.desc": "Reach out for class schedules, registration details, or the full syllabus PDF. (Instructor details below can be customized anytime.)",
    "contact.instructorLabel": "Instructor:",
    "contact.instructorValue": "AI Vibe Code Course Instructor",
    "contact.scheduleLabel": "Schedule:",
    "contact.scheduleValue": "Tue / Thu, 13:00 – 16:00",
    "contact.emailLabel": "Email:",
    "contact.btnPrimary": "Inquire / Register",
    "contact.btnTop": "Back to Top",

    "footer.copy": "© 2026 AI Vibe Code. Created for education and course showcase."
  }
};

const PROMPT_EXAMPLES = {
  th: {
    landing: {
      text: `สร้างหน้าเว็บรายวิชา "AI Vibe Code" ด้วย HTML/CSS/JS
- โทนสี: พาสเทลหวานๆ (ชมพู ลาเวนเดอร์ มิ้นต์)
- ฟีเจอร์: เลือกโหมดกลางวัน/กลางคืน และสลับภาษา TH/EN ได้
- โครงสร้าง: Navbar, Hero, แผนการเรียน, ตัวอย่างโปรเจกต์ และ FAQ`,
      tip: "Tip: ระบุเป้าหมาย + โทนสี + ฟีเจอร์หลักให้ชัดเจน"
    },
    debug: {
      text: `ช่วยตรวจสอบ CSS Grid ในส่วน .projects-grid บนหน้าจอมือถือ
- ปัญหาที่พบ: การ์ดล้นขอบหน้าจอเมื่อความกว้างน้อยกว่า 768px
- สิ่งที่ต้องการ: ปรับให้เรียงเป็น 1 คอลัมน์ และคงระยะห่าง 20px
- กรุณาอธิบายสาเหตุสั้นๆ ก่อนแก้ไขโค้ด`,
      tip: "Tip: บอกอาการที่พบ + ผลลัพธ์ที่คาดหวังเสมอ"
    },
    feature: {
      text: `เพิ่มฟีเจอร์ปุ่มสลับภาษา TH / EN และโหมดกลางวัน-กลางคืน
- เก็บค่าที่เลือกล่าสุดไว้ใน localStorage
- อัปเดต attribute data-theme และ lang บน <html>
- เขียนด้วย Vanilla JS ไม่ต้องใช้ไลบรารีเสริม`,
      tip: "Tip: สั่งเพิ่มทีละฟีเจอร์เพื่อให้ตรวจสอบโค้ดง่าย"
    }
  },
  en: {
    landing: {
      text: `Build a course website for "AI Vibe Code" with HTML/CSS/JS
- Palette: Sweet pastel tones (blush pink, lavender, mint)
- Features: Day/Night mode toggle & Thai/English language switcher
- Sections: Navbar, Hero, Syllabus accordion, Projects, and FAQ`,
      tip: "Tip: State the goal, visual palette, and key features clearly"
    },
    debug: {
      text: `Please inspect the CSS Grid in .projects-grid on mobile screens
- Issue: Cards overflow horizontally below 768px viewport width
- Expected: Stack into a single column with a 20px gap
- Briefly explain the root cause before editing the code`,
      tip: "Tip: Always describe the symptom and expected behavior"
    },
    feature: {
      text: `Add a TH / EN language switcher and Day / Night theme toggle
- Persist user preferences in localStorage
- Update data-theme and lang attributes on <html>
- Implement in clean Vanilla JS with zero external libraries`,
      tip: "Tip: Add one feature at a time for easy verification"
    }
  }
};

let currentLang = "th";
let currentPromptKey = "landing";

document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initThemeToggle();
  initTemplateSwitcher();
  initFontSizeControls();
  initVisitorCounter();
  initMobileNav();
  initPromptShowcase();
  initAccordions();
  initScrollReveal();
  initActiveNavHighlight();
});

/* 1. Language Switcher (TH / EN) */
function initLanguage() {
  const savedLang = localStorage.getItem("ai-vibe-lang");
  if (savedLang === "th" || savedLang === "en") {
    currentLang = savedLang;
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== currentLang) {
        currentLang = nextLang;
        localStorage.setItem("ai-vibe-lang", currentLang);
        applyLanguage();
      }
    });
  });

  applyLanguage();
}

function applyLanguage() {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;
  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  updateThemeButtonUI();
  updateCurrentDate();
  renderPrompt(currentPromptKey);
  updateSyllabusToggleLabel();
}

/* 1.5 Live Date Display (Thai Buddhist Era / English Gregorian) */
function updateCurrentDate() {
  const dateEl = document.getElementById("currentDateText");
  if (!dateEl) return;
  const now = new Date();
  if (currentLang === "th") {
    const formatted = new Intl.DateTimeFormat("th-TH-u-ca-buddhist", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(now);
    dateEl.textContent = formatted;
  } else {
    const formatted = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(now);
    dateEl.textContent = formatted;
  }
}

/* 1.6 Visitor Counter (localStorage) */
function initVisitorCounter() {
  const countEl = document.getElementById("visitorCountText");
  if (!countEl) return;
  const storageKey = "ai-vibe-visitor-count";
  const current = parseInt(localStorage.getItem(storageKey) || "0", 10);
  const nextCount = Number.isNaN(current) ? 1 : current + 1;
  localStorage.setItem(storageKey, String(nextCount));
  countEl.textContent = nextCount.toLocaleString();
}

/* 1.7 Website Template Switcher */
function initTemplateSwitcher() {
  const root = document.documentElement;
  const select = document.getElementById("templateSelect");
  if (!select) return;

  const valid = ["pastel", "minimal", "candy"];
  const saved = localStorage.getItem("ai-vibe-template");
  const active = valid.includes(saved) ? saved : "pastel";

  root.setAttribute("data-template", active);
  select.value = active;

  select.addEventListener("change", () => {
    const chosen = valid.includes(select.value) ? select.value : "pastel";
    root.setAttribute("data-template", chosen);
    localStorage.setItem("ai-vibe-template", chosen);
  });
}

/* 1.8 Font Size Adjuster (A- / A / A+) */
function initFontSizeControls() {
  const root = document.documentElement;
  const buttons = document.querySelectorAll(".font-btn");
  if (buttons.length === 0) return;

  const valid = ["sm", "md", "lg"];
  const saved = localStorage.getItem("ai-vibe-font-size");
  const initial = valid.includes(saved) ? saved : "md";

  const applyFontSize = (size) => {
    root.setAttribute("data-font-size", size);
    localStorage.setItem("ai-vibe-font-size", size);
    buttons.forEach((btn) => {
      const isActive = btn.dataset.font === size;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const size = btn.dataset.font;
      if (valid.includes(size)) applyFontSize(size);
    });
  });

  applyFontSize(initial);
}

/* 2. Day / Night Theme Toggle */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");

  const savedTheme = localStorage.getItem("ai-vibe-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  } else {
    root.setAttribute("data-theme", "light");
  }

  updateThemeButtonUI();

  toggleBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ai-vibe-theme", next);
    updateThemeButtonUI();
  });
}

function updateThemeButtonUI() {
  const root = document.documentElement;
  const icon = document.querySelector("#themeToggle .theme-icon");
  const label = document.getElementById("themeLabel");
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;
  const isNight = root.getAttribute("data-theme") === "dark";

  if (icon) icon.textContent = isNight ? "🌙" : "☀️";
  if (label) label.textContent = isNight ? dict["theme.night"] : dict["theme.day"];
}

/* 3. Mobile Navigation */
function initMobileNav() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* 4. Interactive Vibe Prompt Showcase */
function initPromptShowcase() {
  const copyBtn = document.getElementById("copyPromptBtn");
  const tabs = document.querySelectorAll(".prompt-tab");
  if (tabs.length === 0) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderPrompt(tab.dataset.prompt);
    });
  });

  copyBtn?.addEventListener("click", async () => {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;
    const text = PROMPT_EXAMPLES[currentLang]?.[currentPromptKey]?.text || "";
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = dict["prompt.copied"];
    } catch {
      copyBtn.textContent = dict["prompt.copyFail"];
    }
    setTimeout(() => {
      copyBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.th)["prompt.copy"];
    }, 1800);
  });

  renderPrompt(currentPromptKey);
}

function renderPrompt(key) {
  currentPromptKey = key;
  const output = document.getElementById("promptOutput");
  const tipEl = document.getElementById("promptTip");
  const item = PROMPT_EXAMPLES[currentLang]?.[key];
  if (!item) return;
  if (output) output.textContent = item.text;
  if (tipEl) tipEl.textContent = item.tip;
}

/* 5. Syllabus & FAQ Accordions */
function initAccordions() {
  const items = document.querySelectorAll(".accordion-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    trigger?.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      updateSyllabusToggleLabel();
    });
  });

  const toggleAllBtn = document.getElementById("toggleAllSyllabus");
  const syllabusItems = document.querySelectorAll("#syllabusList .accordion-item");
  if (!toggleAllBtn || syllabusItems.length === 0) return;

  toggleAllBtn.addEventListener("click", () => {
    const allOpen = Array.from(syllabusItems).every((el) => el.classList.contains("open"));
    syllabusItems.forEach((item) => {
      item.classList.toggle("open", !allOpen);
      const trigger = item.querySelector(".accordion-trigger");
      trigger?.setAttribute("aria-expanded", String(!allOpen));
    });
    updateSyllabusToggleLabel();
  });

  updateSyllabusToggleLabel();
}

function updateSyllabusToggleLabel() {
  const toggleAllBtn = document.getElementById("toggleAllSyllabus");
  const syllabusItems = document.querySelectorAll("#syllabusList .accordion-item");
  if (!toggleAllBtn || syllabusItems.length === 0) return;
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;
  const allOpen = Array.from(syllabusItems).every((el) => el.classList.contains("open"));
  toggleAllBtn.textContent = allOpen ? dict["syllabus.collapseAll"] : dict["syllabus.expandAll"];
}

/* 6. Scroll Reveal Animation */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* 7. Active Navigation Link on Scroll */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  if (sections.length === 0 || navLinks.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}
