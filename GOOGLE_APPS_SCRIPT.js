/* eslint-disable @typescript-eslint/no-unused-vars */
/**
 * GOOGLE APPS SCRIPT HANDLER FOR BUILDTHON FORM
 * 
 * Instructions:
 * 1. Open your Google Sheet.
 * 2. Go to Extensions -> Apps Script.
 * 3. Delete any existing code and paste this.
 * 4. Click 'Deploy' -> 'New Deployment'.
 * 5. Type: 'Web App' | Execute as: 'Me' | Access: 'Anyone'.
 * 6. Copy the Web App URL and add it to your .env.local as NEXT_PUBLIC_APPS_SCRIPT_URL.
 * 
 * To update code: Deploy -> Manage Deployments -> New Version.
 */

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);

  // Define column headers
  const headers = [
    "Timestamp", "Team Name", "Group ID", "Lead Name", "Lead Role", "Email", "Phone", "College/Org",
    "Team Size", "Project Idea", "GitHub", "Slides", "Rating", "Followed Socials",
    "Member 2 Name", "Member 2 Role", "Member 3 Name", "Member 3 Role", "Member 4 Name", "Member 4 Role"
  ];

  // Add headers on first run (if sheet is empty)
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
  }

  // Map incoming JSON to columns
  const row = [
    data.timestamp || new Date().toLocaleString(),
    data.teamName || "N/A",
    data.groupId || "N/A",
    data.name || "N/A",
    data.lead_role || "Lead",
    data.email || "N/A",
    data.phone || "N/A",
    data.college || "N/A",
    data.teamSize || 1,
    data.projectIdea || "N/A",
    data.githubLink || "",
    data.slidesLink || "",
    data.rating || "N/A",
    data.followedSocials || "N/A",
    data.member2_name || "",
    data.member2_role || "",
    data.member3_name || "",
    data.member3_role || "",
    data.member4_name || "",
    data.member4_role || ""
  ];

  sheet.appendRow(row);

  return ContentService.createTextOutput(JSON.stringify({ status: "ok" }))
    .setMimeType(ContentService.MimeType.JSON);
}
