/**
 * Google Apps Script — AI Vibe Code Course Registration Receiver
 * Target Google Sheet ID: 1frwacEGQne23VX_Ug_sKfZKvS7FwUuBB6WcxMfUIYIc
 *
 * วิธีติดตั้ง (Setup):
 * 1. เปิด Google Sheet: https://docs.google.com/spreadsheets/d/1frwacEGQne23VX_Ug_sKfZKvS7FwUuBB6WcxMfUIYIc/edit
 * 2. ไปที่เมนู Extensions (ส่วนขยาย) -> Apps Script
 * 3. ลบโค้ดเดิมออก แล้ววางโค้ดไฟล์นี้ทั้งหมดลงไป จากนั้นกด Save (💾)
 * 4. กด Deploy (ทำให้ใช้งานได้) -> New deployment (การทำให้ใช้งานได้รายการใหม่)
 * 5. เลือกประเภทเป็น Web app (เว็บแอป)
 *    - Execute as (ดำเนินการในฐานะ): Me (ฉัน)
 *    - Who has access (ผู้ที่มีสิทธิ์เข้าถึง): Anyone (ทุกคน)
 * 6. กด Deploy และกด Allow (อนุญาตสิทธิ์)
 * 7. คัดลอก Web app URL (ขึ้นต้นด้วย https://script.google.com/macros/s/...)
 *    มาวางในตัวแปร GOOGLE_APPS_SCRIPT_URL ในไฟล์ script.js
 */

const SPREADSHEET_ID = "1frwacEGQne23VX_Ug_sKfZKvS7FwUuBB6WcxMfUIYIc";
const SHEET_NAME = "Registrations";

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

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

    let data = {};
    if (e && e.parameter && Object.keys(e.parameter).length > 0) {
      data = e.parameter;
    } else if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    const now = Utilities.formatDate(new Date(), "Asia/Bangkok", "yyyy-MM-dd HH:mm:ss");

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
      .createTextOutput(JSON.stringify({ status: "success", timestamp: now }))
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
      service: "AI Vibe Code Registration API",
      spreadsheetId: SPREADSHEET_ID
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
