/**
 * Google Apps Script — AI Vibe Code: Registration, Quiz Scores, ChatLogs & MenuLogs
 * Target Google Sheet ID: 1frwacEGQne23VX_Ug_sKfZKvS7FwUuBB6WcxMfUIYIc
 *
 * รองรับการบันทึก 4 แท็บอัตโนมัติในไฟล์ Google Sheet เดียวกัน:
 * 1. แท็บ "Registrations" — ข้อมูลลงทะเบียนเรียน
 * 2. แท็บ "QuizScores"    — คะแนนแบบทดสอบความรู้รายโมดูล (5 ข้อ/หัวข้อ)
 * 3. แท็บ "ChatLogs"      — บันทึกคำถามและคำตอบของแชตบอท
 * 4. แท็บ "MenuLogs"      — บันทึก Logfile การคลิกเมนูหลักทั้ง 7 เมนูทุกครั้ง
 *
 * วิธีอัปเดตโค้ดเดิม (ใช้ Web App URL เดิมได้ทันที):
 * 1. เปิด Extensions -> Apps Script ใน Google Sheet
 * 2. วางโค้ดนี้ทับโค้ดเดิมทั้งหมด แล้วกด Save
 * 3. กด Deploy -> Manage deployments -> กดรูปดินสอ (Edit)
 * 4. เปลี่ยน Version เป็น "New version" -> กด Deploy
 */

const SPREADSHEET_ID = "1frwacEGQne23VX_Ug_sKfZKvS7FwUuBB6WcxMfUIYIc";
const REGISTRATION_SHEET = "Registrations";
const QUIZ_SHEET = "QuizScores";
const CHAT_SHEET = "ChatLogs";
const MENU_SHEET = "MenuLogs";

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

    if (data.type === "quiz") {
      let sheet = ss.getSheetByName(QUIZ_SHEET);
      if (!sheet) sheet = ss.insertSheet(QUIZ_SHEET);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow([
          "Timestamp",
          "Learner Name",
          "Student ID / Email",
          "Module",
          "Score",
          "Total",
          "Percentage",
          "Language"
        ]);
        sheet.getRange(1, 1, 1, 8).setFontWeight("bold");
      }

      sheet.appendRow([
        now,
        data.learnerName || "",
        data.learnerId || "",
        data.moduleTitle || data.moduleId || "",
        Number(data.score || 0),
        Number(data.total || 5),
        data.percentage || "",
        data.lang || "th"
      ]);

      return ContentService
        .createTextOutput(JSON.stringify({ status: "success", type: "quiz", timestamp: now }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (data.type === "chat") {
      let sheet = ss.getSheetByName(CHAT_SHEET);
      if (!sheet) sheet = ss.insertSheet(CHAT_SHEET);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow([
          "Timestamp",
          "Learner Name",
          "Question",
          "Answer",
          "Matched Topic",
          "Language"
        ]);
        sheet.getRange(1, 1, 1, 6).setFontWeight("bold");
      }

      sheet.appendRow([
        now,
        data.learnerName || "Guest",
        data.question || "",
        data.answer || "",
        data.topic || "out_of_scope",
        data.lang || "th"
      ]);

      return ContentService
        .createTextOutput(JSON.stringify({ status: "success", type: "chat", timestamp: now }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (data.type === "menu_log") {
      let sheet = ss.getSheetByName(MENU_SHEET);
      if (!sheet) sheet = ss.insertSheet(MENU_SHEET);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow([
          "Timestamp",
          "Learner Name",
          "Menu Key",
          "Menu Label",
          "Target Section",
          "Device",
          "Language",
          "Theme",
          "Template"
        ]);
        sheet.getRange(1, 1, 1, 9).setFontWeight("bold");
      }

      sheet.appendRow([
        now,
        data.learnerName || "Guest",
        data.menuKey || "",
        data.menuLabel || "",
        data.target || "",
        data.device || "",
        data.lang || "th",
        data.theme || "light",
        data.template || "pastel"
      ]);

      return ContentService
        .createTextOutput(JSON.stringify({ status: "success", type: "menu_log", timestamp: now }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // Default: Course Registration
    let sheet = ss.getSheetByName(REGISTRATION_SHEET);
    if (!sheet) sheet = ss.insertSheet(REGISTRATION_SHEET);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Full Name",
        "Student ID / Org",
        "Email",
        "Phone",
        "Coding Level",
        "Project Idea / Goal",
        "Language"
      ]);
      sheet.getRange(1, 1, 1, 8).setFontWeight("bold");
    }

    sheet.appendRow([
      now,
      data.fullName || "",
      data.studentId || "",
      data.email || "",
      data.phone || "",
      data.level || "",
      data.goal || "",
      data.lang || "th"
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", type: "registration", timestamp: now }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      status: "ok",
      service: "AI Vibe Code Registration, Quiz, ChatLogs & MenuLogs API",
      spreadsheetId: SPREADSHEET_ID,
      sheets: [REGISTRATION_SHEET, QUIZ_SHEET, CHAT_SHEET, MENU_SHEET]
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
