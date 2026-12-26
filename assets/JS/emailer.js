function sendEmail() {
  var subject = "SOFTWARE SALES"; // Custom subject
  var body = "Hello there, I would like to order for  software_name and need to know about its availability and price"; // Custom body text
  var recipient = "sales@minetechug.com"; // Recipient email address

  // Construct mailto link with parameters
  var mailtoLink = "mailto:" + recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

  // Open user's email client with pre-filled email parameters
  var mailWindow = window.open(mailtoLink, "_self");

  // Fallback if window.open is blocked or returns null
  if (!mailWindow) {
    window.location.href = mailtoLink;
  }
}
