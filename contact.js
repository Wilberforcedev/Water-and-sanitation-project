const enquiryForm = document.querySelector("[data-email-form]");
const topicSelect = document.querySelector("#contact-topic");
const statusMessage = document.querySelector(".form-status");
const emailFallback = document.querySelector("[data-email-fallback]");
const preparedMessage = document.querySelector("[data-prepared-message]");
const copyEnquiryButton = document.querySelector("[data-copy-enquiry]");
const fallbackStatus = document.querySelector(".fallback-status");

if (topicSelect) {
  const requestedTopic = new URLSearchParams(window.location.search).get("subject")?.toLocaleLowerCase();
  const matchingOption = [...topicSelect.options].find((option) =>
    option.value && option.textContent.toLocaleLowerCase() === requestedTopic
  );
  if (matchingOption) topicSelect.value = matchingOption.value;
}

if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;

    const fields = new FormData(enquiryForm);
    const topic = String(fields.get("topic"));
    const subject = "Water for All enquiry: " + topic;
    const body = [
      "Name: " + fields.get("name"),
      "Reply email: " + fields.get("email"),
      "Topic: " + topic,
      "",
      String(fields.get("message")),
    ].join("\n");
    const mailto = "mailto:contact@waterforall.org?" + new URLSearchParams({ subject, body });

    if (preparedMessage) preparedMessage.value = subject + "\n\n" + body;
    if (emailFallback) emailFallback.hidden = false;

    if (mailto.length <= 1800) {
      if (statusMessage) statusMessage.textContent = "Your email app should open with this enquiry. If it does not, copy the prepared text below.";
      window.location.href = mailto;
    } else if (statusMessage) {
      statusMessage.textContent = "This enquiry is too long to open reliably in an email app. Copy the prepared text below and email it to contact@waterforall.org.";
    }
  });
}

if (copyEnquiryButton && preparedMessage) {
  copyEnquiryButton.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(preparedMessage.value);
        if (fallbackStatus) fallbackStatus.textContent = "Enquiry copied. Paste it into an email to contact@waterforall.org.";
        return;
      }
    } catch {
      // Fall back to selecting the prepared text for manual copying.
    }

    preparedMessage.focus();
    preparedMessage.select();
    if (fallbackStatus) fallbackStatus.textContent = "Prepared text selected. Copy it and paste it into an email to contact@waterforall.org.";
  });
}
