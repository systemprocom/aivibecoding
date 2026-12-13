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
    "nav.cta": "ลงทะเบียนเรียน",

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
    "reg.title": "ลงทะเบียนเรียนรายวิชา AI Vibe Code",
    "reg.desc": "กรอกข้อมูลด้านล่างเพื่อลงทะเบียนเข้าร่วมเรียน ข้อมูลจะถูกบันทึกเข้าสู่ Google Sheet ของรายวิชาโดยอัตโนมัติ",
    "reg.fullNameLabel": "ชื่อ-นามสกุล *",
    "reg.fullNamePh": "เช่น สมชาย ใจดี",
    "reg.studentIdLabel": "รหัสนักศึกษา / หน่วยงาน",
    "reg.studentIdPh": "เช่น 67010001 หรือ คณะ/สาขา",
    "reg.emailLabel": "อีเมล *",
    "reg.phoneLabel": "เบอร์โทรศัพท์ *",
    "reg.levelLabel": "ระดับพื้นฐานการเขียนโค้ด",
    "reg.level1": "ไม่มีพื้นฐานเลย (Beginner)",
    "reg.level2": "มีพื้นฐาน HTML/CSS บ้าง (Basic)",
    "reg.level3": "เขียนโค้ดได้บ้างแล้ว (Intermediate)",
    "reg.goalLabel": "สิ่งที่อยากสร้างหรือคาดหวังจากวิชานี้",
    "reg.goalPh": "เช่น อยากสร้างเว็บพอร์ตโฟลิโอ หรือเว็บแอปช่วยจัดการงาน...",
    "reg.submit": "ส่งข้อมูลลงทะเบียน",
    "reg.submitting": "กำลังบันทึกข้อมูล...",
    "reg.sheetNote": "เชื่อมต่อ Google Sheet อัตโนมัติแล้ว",
    "reg.successSheet": "ลงทะเบียนสำเร็จ! ข้อมูลของคุณถูกส่งไปบันทึกยัง Google Sheet เรียบร้อยแล้วครับ",
    "reg.successLocalOnly": "บันทึกข้อมูลลงเครื่องเรียบร้อยแล้ว — กรุณานำ Web App URL จาก Google Apps Script มาใส่ใน script.js เพื่อให้ส่งเข้า Google Sheet (1frwac...IYIc) อัตโนมัติครับ",
    "reg.error": "เกิดข้อผิดพลาดในการส่งข้อมูล กรุณาลองใหม่อีกครั้งครับ",
    "qr.title": "สแกนเข้าสู่เว็บไซต์",
    "qr.subtitle": "เปิดดูบนสมาร์ตโฟนได้ทันที",
    "qr.copy": "คัดลอกลิงก์เว็บ",
    "qr.copied": "คัดลอกลิงก์แล้ว ✓",

    "footer.copy": "© 2026 AI Vibe Code. สร้างขึ้นเพื่อการศึกษาและเป็นต้นแบบรายวิชา",
    "chat.title": "ผู้ช่วยถามตอบรายวิชา",
    "chat.status": "Offline • ข้อมูลในเว็บไซต์นี้เท่านั้น",
    "chat.fab": "ถามตอบ",
    "chat.send": "ส่ง",
    "chat.placeholder": "พิมพ์คำถามเกี่ยวกับรายวิชา AI Vibe Code..."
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
    "nav.cta": "Register Now",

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
    "reg.title": "Register for AI Vibe Code",
    "reg.desc": "Fill out the form below to enroll. Your registration is automatically saved to the course Google Sheet.",
    "reg.fullNameLabel": "Full Name *",
    "reg.fullNamePh": "e.g., Alex Rivera",
    "reg.studentIdLabel": "Student ID / Organization",
    "reg.studentIdPh": "e.g., 67010001 or Department",
    "reg.emailLabel": "Email *",
    "reg.phoneLabel": "Phone Number *",
    "reg.levelLabel": "Coding Experience Level",
    "reg.level1": "No prior experience (Beginner)",
    "reg.level2": "Some HTML/CSS basics (Basic)",
    "reg.level3": "Comfortable coding (Intermediate)",
    "reg.goalLabel": "What would you like to build in this course?",
    "reg.goalPh": "e.g., A personal portfolio or a productivity web app...",
    "reg.submit": "Submit Registration",
    "reg.submitting": "Saving...",
    "reg.sheetNote": "Connected to Google Sheet",
    "reg.successSheet": "Registration successful! Your details have been saved to the Google Sheet.",
    "reg.successLocalOnly": "Saved locally in your browser — deploy google-apps-script.gs and paste your Web App URL into script.js to sync automatically with Google Sheet (1frwac...IYIc).",
    "reg.error": "Something went wrong while submitting. Please try again.",
    "qr.title": "Scan to Open Website",
    "qr.subtitle": "Instant access on mobile",
    "qr.copy": "Copy Website URL",
    "qr.copied": "URL Copied ✓",

    "footer.copy": "© 2026 AI Vibe Code. Created for education and course showcase.",
    "chat.title": "Course Q&A Assistant",
    "chat.status": "Offline • Website content only",
    "chat.fab": "Q&A Chat",
    "chat.send": "Send",
    "chat.placeholder": "Ask about the AI Vibe Code course..."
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
  initOfflineChatbot();
  initQrCopyButton();
  initRegistrationForm();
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
  updateChatbotLocale();
  updateRegistrationPlaceholders();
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

/* ==========================================================================
   8. Offline Q&A Chatbot (Strictly Website Content Only)
   ========================================================================== */
const CHAT_KB = [
  {
    id: "greeting",
    keywords: ["สวัสดี", "หวัดดี", "ทักทาย", "hello", "hi", "hey", "ช่วยอะไรได้", "help"],
    th: "สวัสดีครับ! ผมคือผู้ช่วยถามตอบแบบ Offline ของรายวิชา AI Vibe Code\nสามารถถามได้ทุกเรื่องที่อยู่ในเว็บไซต์นี้ เช่น:\n• AI Vibe Coding คืออะไร\n• แผนการเรียน 6 โมดูล (12 สัปดาห์)\n• เครื่องมือที่ใช้และตัวอย่างโปรเจกต์\n• เกณฑ์คะแนนและข้อกำหนด\n• ช่องทางติดต่ออาจารย์ผู้สอน",
    en: "Hello! I'm the offline Q&A assistant for the AI Vibe Code course.\nAsk me anything covered on this website, such as:\n• What AI Vibe Coding is\n• The 6-module (12-week) syllabus\n• Tools & sample student projects\n• Grading breakdown & prerequisites\n• Instructor schedule & contact info"
  },
  {
    id: "about",
    keywords: [
      "คืออะไร", "เกี่ยวกับวิชา", "vibe coding", "vibe code", "อธิบาย", "รูปแบบการเรียน",
      "เหมาะกับใคร", "เหมาะสำหรับใคร", "ผลลัพธ์", "สิ่งที่ได้", "what is", "about", "overview", "outcomes", "who is"
    ],
    th: "AI Vibe Code คือรายวิชาเลือกแบบลงมือทำจริง (บรรยาย 30% + ปฏิบัติ 70%) เรียนรู้แนวคิด Vibe Coding โดยผู้เรียนทำหน้าที่ออกแบบและสื่อสาร Prompt อย่างเป็นระบบกับ AI เพื่อสร้าง ทดสอบ แก้บั๊ก และนำเว็บไซต์ขึ้นออนไลน์จริง\n\n• เหมาะสำหรับ: นักศึกษาทุกสาขา ผู้เริ่มต้น สายไอเดีย/ดีไซน์/ธุรกิจ\n• สิ่งที่ทำได้หลังเรียน: เขียน Prompt สร้างเว็บได้แม่นยำ อ่านและแก้โค้ด HTML/CSS/JS ร่วมกับ AI และ Deploy เว็บจริงได้",
    en: "AI Vibe Code is a hands-on elective course (30% core concepts + 70% practice) teaching Vibe Coding — acting as designer and director to guide AI in building, testing, debugging, and deploying real websites.\n\n• Who it's for: Students from any major, beginners, designers, and makers\n• Outcomes: Structured prompting, reading/debugging HTML/CSS/JS, and deploying live sites"
  },
  {
    id: "module1",
    keywords: ["module 1", "module 01", "โมดูล 1", "โมดูล1", "สัปดาห์ 1", "สัปดาห์ที่ 1", "สัปดาห์ 2", "mindset", "ปูพื้นฐาน"],
    th: "Module 01 (สัปดาห์ที่ 1–2): ปูพื้นฐาน AI Vibe Coding & Mindset ยุคใหม่\n• เปรียบเทียบ Vibe Coding vs Traditional Coding\n• โครงสร้างพื้นฐานเว็บ HTML, CSS, JavaScript\n• ตั้งค่าเครื่องมือและพื้นที่ทำงาน (Workspace Setup)\n• ชิ้นงานประจำบท: หน้าโปรไฟล์แนะนำตัวชิ้นแรกด้วย AI",
    en: "Module 01 (Weeks 1–2): AI Vibe Coding Foundations & Modern Mindset\n• Vibe Coding vs. Traditional Coding\n• Essential web building blocks (HTML, CSS, JS)\n• Workspace setup\n• Deliverable: Your first AI-assisted personal profile webpage"
  },
  {
    id: "module2",
    keywords: ["module 2", "module 02", "โมดูล 2", "โมดูล2", "สัปดาห์ 3", "สัปดาห์ 4", "prompt", "พรอมต์", "wireframe"],
    th: "Module 02 (สัปดาห์ที่ 3–4): ศิลปะการเขียน Prompt เพื่อสร้างโค้ดและโครงสร้างเว็บ\n• โครงสร้าง Prompt คุณภาพสูง (Context, Goal, Constraints, Style)\n• ร่าง Wireframe และ Specification ก่อนสั่ง AI\n• เทคนิค Iterative Prompting ปรับแก้ทีละส่วน\n• ชิ้นงานประจำบท: ชุด Prompt Blueprint และ Landing Page 1 หน้า",
    en: "Module 02 (Weeks 3–4): Prompt Engineering for Code & Web Architecture\n• Prompt anatomy (Context, Goal, Constraints, Style)\n• Simple wireframes & specs before generating code\n• Iterative prompting to refine safely\n• Deliverable: Prompt Blueprint & 1-page Landing Website"
  },
  {
    id: "module3",
    keywords: ["module 3", "module 03", "โมดูล 3", "โมดูล3", "สัปดาห์ 5", "สัปดาห์ 6", "agent workflow", "ai ide", "cursor", "antigravity"],
    th: "Module 03 (สัปดาห์ที่ 5–6): การใช้งาน AI Coding Tools & Agent Workflow\n• ทำงานร่วมกับ AI IDE (Antigravity, Cursor, VS Code + AI)\n• จัดระเบียบไฟล์โปรเจกต์ HTML / CSS / JS และรูปภาพ\n• พื้นฐาน Git & GitHub สำหรับบันทึกเวอร์ชัน\n• ชิ้นงานประจำบท: เว็บไซต์หลายหน้าพร้อมเก็บโค้ดบน GitHub",
    en: "Module 03 (Weeks 5–6): AI Coding Tools & Agentic Workflow\n• Working with AI IDEs (Antigravity, Cursor, VS Code + AI)\n• Organizing HTML, CSS, JS, and assets\n• Git & GitHub version control basics\n• Deliverable: Multi-section website version-controlled on GitHub"
  },
  {
    id: "module4",
    keywords: ["module 4", "module 04", "โมดูล 4", "โมดูล4", "สัปดาห์ 7", "สัปดาห์ 8", "interactive", "prototyping", "localstorage", "responsive"],
    th: "Module 04 (สัปดาห์ที่ 7–8): สร้าง Interactive Web App แบบ Rapid Prototyping\n• ออกแบบ UI/UX รองรับมือถือ (Responsive Design)\n• สร้างฟีเจอร์โต้ตอบ เช่น ฟอร์ม ฟิลเตอร์ กราฟ ควิซ หรือบอร์ดจัดการงาน\n• เก็บข้อมูลด้วย localStorage และ JSON\n• ชิ้นงานประจำบท: มินิเว็บแอปพลิเคชันที่ใช้งานได้จริง 1 ชิ้น",
    en: "Module 04 (Weeks 7–8): Rapid Prototyping Interactive Web Apps\n• Responsive UI/UX for mobile, tablet, and desktop\n• Interactive features: forms, filters, quizzes, planners\n• Saving state with localStorage & JSON\n• Deliverable: 1 working interactive mini web application"
  },
  {
    id: "module5",
    keywords: ["module 5", "module 05", "โมดูล 5", "โมดูล5", "สัปดาห์ 9", "สัปดาห์ 10", "debug", "แก้บั๊ก", "devtools", "ความปลอดภัย", "refactor"],
    th: "Module 05 (สัปดาห์ที่ 9–10): การตรวจสอบ แก้ไขบั๊ก (Debugging) และความปลอดภัยเบื้องต้น\n• ใช้ Browser DevTools อ่าน Error และส่งบริบทให้ AI แก้ไข\n• Refactor โค้ดให้อ่านง่าย โหลดเร็ว และรองรับ Accessibility\n• ข้อควรระวังเรื่อง API Key ความเป็นส่วนตัว และลิขสิทธิ์โค้ด\n• ชิ้นงานประจำบท: รายงานการตรวจแก้และปรับปรุงประสิทธิภาพเว็บ",
    en: "Module 05 (Weeks 9–10): Debugging, Code Review & Basic Web Safety\n• Using Browser DevTools to inspect errors and guide AI fixes\n• Refactoring for readability, speed, and accessibility\n• Safety essentials: API keys, privacy, and licensing\n• Deliverable: Bug-fix & web quality improvement report"
  },
  {
    id: "module6",
    keywords: ["module 6", "module 06", "โมดูล 6", "โมดูล6", "สัปดาห์ 11", "สัปดาห์ 12", "deploy", "ขึ้นออนไลน์", "demo day", "final project"],
    th: "Module 06 (สัปดาห์ที่ 11–12): การ Deploy ขึ้นออนไลน์ และนำเสนอ Final Project\n• Deploy เว็บฟรีด้วย GitHub Pages, Vercel หรือ Netlify\n• ตรวจ SEO พื้นฐาน การแสดงผลบนมือถือ และความเร็วเว็บ\n• Demo Day นำเสนอโปรเจกต์จบ\n• ชิ้นงานประจำบท: Final Project ออนไลน์พร้อมลิงก์ใช้งานจริง",
    en: "Module 06 (Weeks 11–12): Online Deployment & Final Project Demo Day\n• Free deployment via GitHub Pages, Vercel, or Netlify\n• Basic SEO, mobile polish, and performance checks\n• Demo Day final presentation\n• Deliverable: Live Final Project with a public URL"
  },
  {
    id: "syllabus",
    keywords: ["แผนการเรียน", "เนื้อหา", "บทเรียน", "กี่สัปดาห์", "กี่โมดูล", "เรียนอะไร", "syllabus", "curriculum", "modules", "weeks", "duration"],
    th: "รายวิชานี้เรียนทั้งหมด 12 สัปดาห์ แบ่งเป็น 6 โมดูลหลัก:\n1. Module 01 (สัปดาห์ 1–2): ปูพื้นฐาน AI Vibe Coding & Mindset\n2. Module 02 (สัปดาห์ 3–4): ศิลปะการเขียน Prompt สร้างเว็บ\n3. Module 03 (สัปดาห์ 5–6): AI Coding Tools & Agent Workflow\n4. Module 04 (สัปดาห์ 7–8): สร้าง Interactive Web App\n5. Module 05 (สัปดาห์ 9–10): Debugging และความปลอดภัยเบื้องต้น\n6. Module 06 (สัปดาห์ 11–12): Deploy ออนไลน์ & Final Project",
    en: "The course runs for 12 weeks across 6 core modules:\n1. Module 01 (Weeks 1–2): AI Vibe Coding Foundations & Mindset\n2. Module 02 (Weeks 3–4): Prompt Engineering for Web Architecture\n3. Module 03 (Weeks 5–6): AI Coding Tools & Agentic Workflow\n4. Module 04 (Weeks 7–8): Rapid Prototyping Interactive Web Apps\n5. Module 05 (Weeks 9–10): Debugging, Code Review & Web Safety\n6. Module 06 (Weeks 11–12): Online Deployment & Final Project"
  },
  {
    id: "tools",
    keywords: ["เครื่องมือ", "โปรแกรม", "ภาษา", "เทคโนโลยี", "stack", "tools", "github", "vercel", "html", "css", "javascript", "gemini", "claude", "chatgpt"],
    th: "เครื่องมือและเทคโนโลยีที่ใช้ในรายวิชา (มีแพ็กเกจฟรีทั้งหมด):\n• AI Coding Agents: Antigravity, Gemini, Claude หรือ ChatGPT\n• Web Core: HTML5 / CSS3 / JavaScript\n• Version Control: Git & GitHub\n• Deployment: GitHub Pages, Vercel หรือ Netlify",
    en: "Tools & tech stack used in this course (all have free plans):\n• AI Coding Agents: Antigravity, Gemini, Claude, or ChatGPT\n• Web Core: HTML5 / CSS3 / JavaScript\n• Version Control: Git & GitHub\n• Deployment: GitHub Pages, Vercel, or Netlify"
  },
  {
    id: "projects",
    keywords: ["โปรเจกต์", "ผลงาน", "ชิ้นงาน", "portfolio", "พอร์ต", "pomodoro", "planner", "project", "showcase"],
    th: "ตัวอย่างโปรเจกต์ที่ผู้เรียนจะได้สร้าง (นำไปใส่พอร์ตโฟลิโอได้จริง):\n1. Interactive Portfolio Website — เว็บแนะนำตัวพร้อมโหมดกลางวัน/กลางคืน และฟิลเตอร์ผลงาน\n2. Study Planner & Pomodoro App — เว็บแอปวางแผนอ่านหนังสือพร้อมจับเวลาและบันทึกข้อมูล\n3. Custom Micro-Web Solution — โปรเจกต์จบตามความสนใจ เช่น เว็บร้านค้าท้องถิ่น หรือแอปบันทึกรายรับ-รายจ่าย",
    en: "Sample projects you will build (all portfolio-ready):\n1. Interactive Portfolio Website — personal site with Day/Night mode & filters\n2. Study Planner & Pomodoro App — planner with timer, checklist, and localStorage\n3. Custom Micro-Web Solution — your own capstone web app deployed live"
  },
  {
    id: "assessment",
    keywords: ["คะแนน", "เกณฑ์", "ประเมิน", "ตัดเกรด", "สัดส่วน", "ข้อกำหนด", "อุปกรณ์", "โน้ตบุ๊ก", "assessment", "grading", "score", "prerequisite", "laptop"],
    th: "เกณฑ์การประเมินผลรวม 100%:\n• งานปฏิบัติการรายสัปดาห์ & Prompt Log: 30%\n• มินิโปรเจกต์กลางภาค (Interactive Web): 25%\n• โปรเจกต์จบ (Final Project & Demo Day): 35%\n• การมีส่วนร่วมในชั้นเรียน & Peer Review: 10%\n\nข้อกำหนดเบื้องต้น: มีโน้ตบุ๊ก (Windows/macOS) ต่อเน็ตได้ และบัญชี GitHub + AI แบบฟรี",
    en: "Grading breakdown (100%):\n• Weekly Labs & Prompt Log: 30%\n• Midterm Mini-Project (Interactive Web): 25%\n• Final Project & Demo Day: 35%\n• Class Participation & Peer Review: 10%\n\nPrerequisites: A Windows/macOS laptop with internet and free GitHub + AI accounts."
  },
  {
    id: "faq_beginner",
    keywords: ["ไม่มีพื้นฐาน", "มือใหม่", "เริ่มจากศูนย์", "ไม่เคยเขียนโค้ด", "เรียนได้ไหม", "ยากไหม", "beginner", "no experience", "zero"],
    th: "ไม่มีพื้นฐานการเขียนโค้ดก็เรียนได้ครับ! วิชานี้ออกแบบให้เริ่มตั้งแต่ศูนย์ ปูความเข้าใจโครงสร้างเว็บพื้นฐานควบคู่กับการใช้ AI ช่วยสร้างโค้ดทีละขั้นตอน",
    en: "Yes! Beginners with zero coding experience are welcome. The course starts from scratch, teaching web fundamentals alongside step-by-step AI-assisted building."
  },
  {
    id: "faq_cost",
    keywords: ["เสียเงิน", "ฟรี", "ค่าใช้จ่าย", "แพ็กเกจ", "จ่ายเงิน", "ราคา", "free", "paid", "cost", "subscription", "price"],
    th: "ไม่ต้องสมัครแพ็กเกจ AI แบบเสียเงินครับ เครื่องมือ AI และแพลตฟอร์ม Deploy ที่ใช้ในรายวิชาล้วนมีแพ็กเกจฟรีที่เพียงพอสำหรับทุกบทเรียนและโปรเจกต์จบ",
    en: "No paid AI subscriptions are required. Every recommended AI tool and deployment platform offers a free tier sufficient for all labs and the final project."
  },
  {
    id: "contact",
    keywords: ["ติดต่อ", "อาจารย์", "ผู้สอน", "เวลาเรียน", "ตารางเรียน", "ลงทะเบียน", "อีเมล", "email", "contact", "instructor", "schedule", "register", "enroll"],
    th: "ข้อมูลอาจารย์ผู้สอนและช่องทางติดต่อ:\n• อาจารย์ผู้สอน: อ.ผู้สอนประจำรายวิชา AI Vibe Code\n• เวลาเรียน: วันอังคาร / พฤหัสบดี 13:00 – 16:00 น.\n• อีเมลติดต่อ: aivibecode@example.edu",
    en: "Instructor & Contact Details:\n• Instructor: AI Vibe Code Course Instructor\n• Schedule: Tue / Thu, 13:00 – 16:00\n• Email: aivibecode@example.edu"
  },
  {
    id: "site_features",
    keywords: ["ขนาดตัวอักษร", "template", "ธีม", "กลางวัน", "กลางคืน", "สลับภาษา", "ผู้เข้าชม", "วันที่", "font size", "dark mode", "theme", "visitor"],
    th: "บนแถบด้านบนของเว็บไซต์นี้ คุณสามารถ:\n• ดูวัน เดือน ปี ปัจจุบัน และจำนวนผู้เข้าชม\n• เปลี่ยน Template ได้ 3 แบบ (พาสเทลหวานละมุน / มินิมอลคลีน / แคนดี้สดใส)\n• ปรับขนาดตัวอักษร (A- / A / A+)\n• สลับภาษา ไทย / อังกฤษ (TH / EN) และโหมดกลางวัน / กลางคืน",
    en: "In the top bar of this website, you can:\n• View today's date and the visitor counter\n• Switch between 3 templates (Sweet Pastel / Minimal Clean / Playful Candy)\n• Adjust font size (A- / A / A+)\n• Toggle Thai / English (TH / EN) and Day / Night mode"
  }
];

const CHAT_QUICK_QUESTIONS = {
  th: [
    "AI Vibe Code คืออะไร?",
    "แผนการเรียนมีกี่โมดูล?",
    "ไม่มีพื้นฐานเรียนได้ไหม?",
    "ใช้เครื่องมืออะไรบ้าง?",
    "สัดส่วนคะแนนเป็นอย่างไร?",
    "ติดต่ออาจารย์ผู้สอน"
  ],
  en: [
    "What is AI Vibe Code?",
    "How many modules & weeks?",
    "Can beginners join?",
    "What tools are used?",
    "Grading breakdown?",
    "Instructor & schedule"
  ]
};

const CHAT_FALLBACK = {
  th: "ขออภัยครับ ผมสามารถตอบได้เฉพาะข้อมูลที่อยู่ในเว็บไซต์รายวิชา AI Vibe Code เท่านั้นครับ ลองเลือกคำถามแนะนำด้านล่าง หรือถามเกี่ยวกับแผนการเรียน 6 โมดูล เครื่องมือ โปรเจกต์ เกณฑ์คะแนน หรือช่องทางติดต่อได้เลยครับ",
  en: "Sorry, I can only answer questions based on the information in this AI Vibe Code website. Try tapping a quick question below or ask about the 6-module syllabus, tools, projects, grading, or contact details!"
};

const CHAT_WELCOME = {
  th: "สวัสดีครับ! ถามข้อมูลเกี่ยวกับรายวิชา AI Vibe Code ได้เลย (ทำงานแบบ Offline และตอบเฉพาะข้อมูลในเว็บไซต์นี้เท่านั้น)",
  en: "Hi! Ask me anything about the AI Vibe Code course (works 100% offline using this website's information only)."
};

function initOfflineChatbot() {
  const toggleBtn = document.getElementById("chatbotToggle");
  const closeBtn = document.getElementById("chatbotClose");
  const clearBtn = document.getElementById("chatbotClear");
  const win = document.getElementById("chatbotWindow");
  const form = document.getElementById("chatbotForm");
  const input = document.getElementById("chatbotInput");
  if (!toggleBtn || !win || !form || !input) return;

  const setOpen = (isOpen) => {
    win.classList.toggle("open", isOpen);
    win.setAttribute("aria-hidden", String(!isOpen));
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      setTimeout(() => input.focus(), 120);
    }
  };

  toggleBtn.addEventListener("click", () => {
    setOpen(!win.classList.contains("open"));
  });

  closeBtn?.addEventListener("click", () => setOpen(false));

  clearBtn?.addEventListener("click", () => {
    resetChatConversation();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    handleUserChatQuery(text);
    input.value = "";
  });

  resetChatConversation();
  updateChatbotLocale();
}

function updateChatbotLocale() {
  const input = document.getElementById("chatbotInput");
  const quickContainer = document.getElementById("chatbotQuick");
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;

  if (input && dict["chat.placeholder"]) {
    input.placeholder = dict["chat.placeholder"];
  }

  if (quickContainer) {
    quickContainer.innerHTML = "";
    const questions = CHAT_QUICK_QUESTIONS[currentLang] || CHAT_QUICK_QUESTIONS.th;
    questions.forEach((q) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quick-chip";
      btn.textContent = q;
      btn.addEventListener("click", () => handleUserChatQuery(q));
      quickContainer.appendChild(btn);
    });
  }

  // Update initial welcome bubble if conversation has only the welcome message
  const messagesEl = document.getElementById("chatbotMessages");
  if (messagesEl && messagesEl.children.length === 1 && messagesEl.firstElementChild?.dataset.welcome === "true") {
    messagesEl.firstElementChild.textContent = CHAT_WELCOME[currentLang] || CHAT_WELCOME.th;
  }
}

function resetChatConversation() {
  const messagesEl = document.getElementById("chatbotMessages");
  if (!messagesEl) return;
  messagesEl.innerHTML = "";
  const welcomeEl = appendChatMessage(CHAT_WELCOME[currentLang] || CHAT_WELCOME.th, "bot");
  if (welcomeEl) welcomeEl.dataset.welcome = "true";
}

function appendChatMessage(text, role) {
  const messagesEl = document.getElementById("chatbotMessages");
  if (!messagesEl) return null;
  const bubble = document.createElement("div");
  bubble.className = `chat-msg ${role}`;
  bubble.textContent = text;
  messagesEl.appendChild(bubble);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return bubble;
}

function handleUserChatQuery(query) {
  appendChatMessage(query, "user");
  const answer = findOfflineCourseAnswer(query);
  appendChatMessage(answer, "bot");
}

function findOfflineCourseAnswer(rawQuery) {
  const q = rawQuery.toLowerCase().trim();
  let bestEntry = null;
  let bestScore = 0;

  for (const entry of CHAT_KB) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw.toLowerCase())) {
        // Longer, more specific keyword matches get higher weight
        score += kw.length >= 6 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return bestEntry[currentLang] || bestEntry.th;
  }
  return CHAT_FALLBACK[currentLang] || CHAT_FALLBACK.th;
}

/* 9. Copy Website URL Button (QR Card) */
function initQrCopyButton() {
  const btn = document.getElementById("copySiteUrlBtn");
  if (!btn) return;
  const siteUrl = "https://systemprocom.github.io/aivibecoding/";

  btn.addEventListener("click", async () => {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;
    try {
      await navigator.clipboard.writeText(siteUrl);
      btn.textContent = dict["qr.copied"];
    } catch {
      btn.textContent = dict["prompt.copyFail"];
    }
    setTimeout(() => {
      btn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.th)["qr.copy"];
    }, 1800);
  });
}

/* ==========================================================================
   10. Course Registration Form -> Google Sheets (Apps Script Web App)
   Target Spreadsheet ID: 1frwacEGQne23VX_Ug_sKfZKvS7FwUuBB6WcxMfUIYIc
   ========================================================================== */
const GOOGLE_SHEET_ID = "1frwacEGQne23VX_Ug_sKfZKvS7FwUuBB6WcxMfUIYIc";
const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxK6ae1WJWTduzcDCIAiHxpYpfQYLg1dU8IGgzYE6uCeaT857PxUMppccm4ao9T3bLpfA/exec";

function updateRegistrationPlaceholders() {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;
  const fullName = document.getElementById("regFullName");
  const studentId = document.getElementById("regStudentId");
  const goal = document.getElementById("regGoal");
  if (fullName && dict["reg.fullNamePh"]) fullName.placeholder = dict["reg.fullNamePh"];
  if (studentId && dict["reg.studentIdPh"]) studentId.placeholder = dict["reg.studentIdPh"];
  if (goal && dict["reg.goalPh"]) goal.placeholder = dict["reg.goalPh"];
}

function initRegistrationForm() {
  const form = document.getElementById("registrationForm");
  const submitBtn = document.getElementById("regSubmitBtn");
  const statusEl = document.getElementById("regStatus");
  if (!form || !submitBtn || !statusEl) return;

  updateRegistrationPlaceholders();

  const showStatus = (message, type) => {
    statusEl.textContent = message;
    statusEl.className = `form-status ${type}`;
    statusEl.hidden = false;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.th;

    const payload = {
      fullName: form.fullName.value.trim(),
      studentId: form.studentId.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      level: form.level.value,
      goal: form.goal.value.trim(),
      lang: currentLang,
      spreadsheetId: GOOGLE_SHEET_ID,
      submittedAt: new Date().toISOString()
    };

    // Save a local backup in browser localStorage
    try {
      const existing = JSON.parse(localStorage.getItem("ai-vibe-registrations") || "[]");
      existing.push(payload);
      localStorage.setItem("ai-vibe-registrations", JSON.stringify(existing));
    } catch {
      // Ignore storage quota errors
    }

    if (!GOOGLE_APPS_SCRIPT_URL) {
      showStatus(dict["reg.successLocalOnly"], "warning");
      form.reset();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = dict["reg.submitting"];

    try {
      const formBody = new URLSearchParams(payload);
      const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        body: formBody
      });
      if (response.ok) {
        const result = await response.json().catch(() => ({ status: "success" }));
        if (result.status === "error") {
          throw new Error(result.message || "Apps Script error");
        }
      }
      showStatus(dict["reg.successSheet"], "success");
      form.reset();
    } catch {
      try {
        await fetch(GOOGLE_APPS_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          body: new URLSearchParams(payload)
        });
        showStatus(dict["reg.successSheet"], "success");
        form.reset();
      } catch {
        showStatus(dict["reg.error"], "error");
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.th)["reg.submit"];
    }
  });
}
