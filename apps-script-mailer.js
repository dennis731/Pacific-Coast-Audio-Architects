/**
 * Google Apps Script - Press Release Mailer
 * 
 * Instructions:
 * 1. Go to script.google.com and create a new project.
 * 2. Paste this code into Code.gs
 * 3. Create a new HTML file named "EmailTemplate.html" and paste the contents of press-release-email.html into it.
 * 4. Run the sendPressReleaseEmails() function.
 */

function sendPressReleaseEmails() {
  // 1. Get the HTML template
  const htmlTemplate = HtmlService.createTemplateFromFile('EmailTemplate');
  const htmlBody = htmlTemplate.evaluate().getContent();
  
  // 2. Define your partner contacts (architects, contractors)
  const contacts = [
    { email: 'architect@example.com', name: 'Jane Doe' },
    // add more contacts here, or read from a Google Sheet!
  ];
  
  const subject = "Integrating Audiophile Soundscapes into Architectural Excellence";
  
  // 3. Loop through and send
  contacts.forEach(contact => {
    try {
      GmailApp.sendEmail(contact.email, subject, '', {
        htmlBody: htmlBody,
        name: "Dennis | Pacific Coast AV Architects",
        replyTo: "dennis@hippiecampus.co.nz"
      });
      Logger.log("Sent email to: " + contact.email);
    } catch (e) {
      Logger.log("Failed to send to: " + contact.email + " - " + e.message);
    }
  });
}
