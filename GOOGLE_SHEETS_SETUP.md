# Save every website enquiry to a Google Sheet

Use the Status column to follow each enquiry: New, Replied, Toured, Joined or Lost.

The contact form and the tour form send each enquiry to `/api/leads`. That route passes it to a small Google
script, which adds a row to your sheet and emails you. Until this is set up, the forms still open WhatsApp, and
the page tells the visitor to press send there.

## 1. Create the sheet and script

1. Sign in to the Google account that should receive enquiries, and create a new Google Sheet.
2. In the sheet, open **Extensions > Apps Script**.
3. Delete what is there, paste the code below and save.

```javascript
// Leave empty to email the Google account that owns this script.
const NOTIFY_EMAIL = '';

const COLUMNS = ['Received', 'Form', 'Name', 'Phone', 'Email', 'Interested in',
  'Tour date', 'Tour time', 'Message', 'Page', 'Came from', 'Status', 'Reason lost'];
const KEYS = ['form', 'name', 'phone', 'email', 'interest',
  'preferredDate', 'preferredTime', 'message', 'page', 'source'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const p = e.parameter;
    if (!p.name || !p.phone) throw new Error('Name and phone are required');

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);

    // The leading apostrophe stores +91 numbers, and anything typed by a visitor, as plain text.
    const values = KEYS.map(function (key) { return p[key] ? "'" + p[key] : ''; });
    sheet.appendRow([new Date()].concat(values, ['New']));
    SpreadsheetApp.flush();
  } catch (error) {
    console.error(error);
    return answer(false);
  } finally {
    lock.releaseLock();
  }

  // The row is already safe, so a failed email must not report a failed enquiry.
  try {
    const p = e.parameter;
    MailApp.sendEmail({
      to: NOTIFY_EMAIL || Session.getEffectiveUser().getEmail(),
      subject: 'New ' + p.form + ' enquiry: ' + p.name,
      body: KEYS.filter(function (key) { return p[key]; })
        .map(function (key) { return COLUMNS[KEYS.indexOf(key) + 1] + ': ' + p[key]; })
        .join('\n'),
    });
  } catch (error) {
    console.error(error);
  }
  return answer(true);
}

function answer(success) {
  return ContentService.createTextOutput(JSON.stringify({ success: success }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## 2. Publish the script

1. Choose **Deploy > New deployment**, then the gear icon, then **Web app**.
2. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
3. Choose **Deploy**, approve the permissions Google asks for, and copy the **Web app URL**. It ends in `/exec`.

Treat this URL like a password: anyone who has it can add rows to the sheet. Do not put it in the code.

## 3. Add it to Vercel

1. In Vercel, open the website project, then **Settings > Environment Variables**.
2. Add `GOOGLE_SHEETS_WEB_APP_URL` with the web app URL, for Production.
3. Open **Deployments** and redeploy the latest one.

## 4. Test it

Send an enquiry from the contact page. A row should appear within a few seconds, an email should arrive, and the
page should say "We have your enquiry".

If you edit the script later, choose **Deploy > Manage deployments > Edit > New version**, so the URL stays the same.
