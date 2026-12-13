/**
 * Google Apps Script — AI Vibe Code: Registration, QuizScores, ChatLogs, MenuLogs & AI Tutor
 * Target Google Sheet ID: 1frwacEGQne23VX_Ug_sKfZKvS7FwUuBB6WcxMfUIYIc
 *
 * รองรับ 5 ความสามารถในสคริปต์เดียว:
 * 1. แท็บ "Registrations" — ข้อมูลลงทะเบียนเรียน
 * 2. แท็บ "QuizScores"    — คะแนนแบบทดสอบความรู้รายโมดูล
 * 3. แท็บ "ChatLogs"      — บันทึกคำถาม-คำตอบของแชตบอทออฟไลน์
 * 4. แท็บ "MenuLogs"      — บันทึก Logfile การคลิกเมนูหลักทุกครั้ง
 * 5. แท็บ "TutorLogs" + AI Tutor Proxy — เรียก Google Gemini (gemini-flash-latest) อย่างปลอดภัย
 *    โดยเก็บ API Key ไว้ฝั่ง Apps Script ไม่เปิดเผยบน GitHub สาธารณะ
 *
 * วิธีอัปเดตโค้ดเดิม (ใช้ Web App URL เดิมได้ทันที):
 * 1. เปิด Extensions -> Apps Script ใน Google Sheet
 * 2. วางโค้ดนี้ทับโค้ดเดิม และใส่ GEMINI_API_KEY ของคุณลงในตัวแปรด้านล่าง แล้วกด Save
 * 3. กด Deploy -> Manage deployments -> กดรูปดินสอ (Edit)
 * 4. เปลี่ยน Version เป็น "New version" -> กด Deploy
 */

const SPREADSHEET_ID = "1frwacEGQne23VX_Ug_sKfZKvS7FwUuBB6WcxMfUIYIc";
const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE";
const GEMINI_MODEL = "gemini-flash-latest";

const REGISTRATION_SHEET = "Registrations";
const QUIZ_SHEET = "QuizScores";
const CHAT_SHEET = "ChatLogs";
const MENU_SHEET = "MenuLogs";
const TUTOR_SHEET = "TutorLogs";

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let data = {};
    if (e && e.parameter && Object.keys(e.parameter).length > 0) {
      data = e.parameter;
    } else if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    const now = Utilities.formatDate(new Date(), "Asia/Bangkok", "yyyy-MM-dd HH:mm:ss");

    if (data.type === "tutor") {
      return handleTutorRequest(ss, data, now);
    }

    if (data.type === "quiz") {
      let sheet = ss.getSheetByName(QUIZ_SHEET);
      if (!sheet) sheet = ss.insertSheet(QUIZ_SHEET);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow([
          "Timestamp", "Learner Name", "Student ID / Email",
          "Module", "Score", "Total", "Percentage", "Language"
        ]);
        sheet.getRange(1, 1, 1, 8).setFontWeight("bold");
      }
      sheet.appendRow([
        now, data.learnerName || "", data.learnerId || "",
        data.moduleTitle || data.moduleId || "",
        Number(data.score || 0), Number(data.total || 5),
        data.percentage || "", data.lang || "th"
      ]);
      return jsonResponse({ status: "success", type: "quiz", timestamp: now });
    }

    if (data.type === "chat") {
      let sheet = ss.getSheetByName(CHAT_SHEET);
      if (!sheet) sheet = ss.insertSheet(CHAT_SHEET);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow([
          "Timestamp", "Learner Name", "Question", "Answer", "Matched Topic", "Language"
        ]);
        sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
      }
      sheet.appendRow([
        now, data.learnerName || "Guest", data.question || "",
        data.answer || "", data.topic || "out_of_scope", data.lang || "th"
      ]);
      return jsonResponse({ status: "success", type: "chat", timestamp: now });
    }

    if (data.type === "menu_log") {
      let sheet = ss.getSheetByName(MENU_SHEET);
      if (!sheet) sheet = ss.insertSheet(MENU_SHEET);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow([
          "Timestamp", "Learner Name", "Menu Key", "Menu Label",
          "Target Section", "Device", "Language", "Theme", "Template"
        ]);
        sheet.getRange(1, 1, 1, 9).setFontWeight("bold");
      }
      sheet.appendRow([
        now, data.learnerName || "Guest", data.menuKey || "",
        data.menuLabel || "", data.target || "", data.device || "",
        data.lang || "th", data.theme || "light", data.template || "pastel"
      ]);
      return jsonResponse({ status: "success", type: "menu_log", timestamp: now });
    }

    // Default: Course Registration
    let sheet = ss.getSheetByName(REGISTRATION_SHEET);
    if (!sheet) sheet = ss.insertSheet(REGISTRATION_SHEET);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp", "Full Name", "Student ID / Org", "Email",
        "Phone", "Coding Level", "Project Idea / Goal", "Language"
      ]);
      sheet.getRange(1, 1, 1, 8).setFontWeight("bold");
    }
    sheet.appendRow([
      now, data.fullName || "", data.studentId || "", data.email || "",
      data.phone || "", data.level || "", data.goal || "", data.lang || "th"
    ]);
    return jsonResponse({ status: "success", type: "registration", timestamp: now });
  } catch (err) {
    return jsonResponse({ status: "error", message: String(err) });
  }
}

function handleTutorRequest(ss, data, now) {
  const apiKey = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY") || GEMINI_API_KEY;
  if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY_HERE") {
    return jsonResponse({ status: "error", message: "GEMINI_API_KEY is not configured in Apps Script." });
  }

  const question = (data.question || "").trim();
  if (!question) {
    return jsonResponse({ status: "error", message: "Question is empty." });
  }

  const lang = data.lang || "th";
  const systemInstruction = lang === "en"
    ? "You are a friendly, knowledgeable AI Tutor on the AI Vibe Code course website. Answer any question clearly, accurately, and concisely in English (or match the user's language)."
    : "คุณคือ AI Tutor ที่เป็นมิตรและรอบรู้ประจำเว็บไซต์รายวิชา AI Vibe Code ตอบคำถามได้ทุกเรื่องอย่างชัดเจน ถูกต้อง เข้าใจง่าย และเป็นระเบียบ (ตอบตามภาษาที่ผู้ใช้ถาม)";

  let history = [];
  if (data.history) {
    try {
      history = JSON.parse(data.history);
    } catch (ignore) {
      history = [];
    }
  }

  const contents = [];
  history.slice(-6).forEach(function (turn) {
    if (turn && turn.text) {
      contents.push({
        role: turn.role === "model" ? "model" : "user",
        parts: [{ text: String(turn.text) }]
      });
    }
  });
  contents.push({ role: "user", parts: [{ text: question }] });

  const url = "https://generativelanguage.googleapis.com/v1beta/models/" + GEMINI_MODEL + ":generateContent?key=" + encodeURIComponent(apiKey);
  const payload = {
    system_instruction: { parts: [{ text: systemInstruction }] },
    contents: contents
  };

  const resp = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  const code = resp.getResponseCode();
  const body = JSON.parse(resp.getContentText() || "{}");
  if (code < 200 || code >= 300) {
    const errMsg = (body.error && body.error.message) ? body.error.message : ("HTTP " + code);
    return jsonResponse({ status: "error", message: errMsg });
  }

  const answer = (
    body.candidates &&
    body.candidates[0] &&
    body.candidates[0].content &&
    body.candidates[0].content.parts &&
    body.candidates[0].content.parts[0] &&
    body.candidates[0].content.parts[0].text
  ) || "ไม่สามารถสร้างคำตอบได้ในขณะนี้";

  // Log Tutor Q&A to Google Sheet
  let sheet = ss.getSheetByName(TUTOR_SHEET);
  if (!sheet) sheet = ss.insertSheet(TUTOR_SHEET);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Learner Name", "Question", "Answer", "Model", "Language"]);
    sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
  }
  sheet.appendRow([now, data.learnerName || "Guest", question, answer, GEMINI_MODEL, lang]);

  return jsonResponse({
    status: "success",
    type: "tutor",
    model: GEMINI_MODEL,
    answer: answer,
    timestamp: now
  });
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonResponse({
    status: "ok",
    service: "AI Vibe Code Registration, Quiz, ChatLogs, MenuLogs & AI Tutor API",
    spreadsheetId: SPREADSHEET_ID,
    model: GEMINI_MODEL,
    sheets: [REGISTRATION_SHEET, QUIZ_SHEET, CHAT_SHEET, MENU_SHEET, TUTOR_SHEET]
  });
}
