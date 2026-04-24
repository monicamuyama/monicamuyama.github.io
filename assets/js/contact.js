/* contact.js — form submission for contact.qmd
   Replace YOUR_FORM_ID with your Formspree form ID.
   Get one free at https://formspree.io
*/

(function () {
  var FORMSPREE_ID = "YOUR_FORM_ID";

  var btn     = document.getElementById("cf-submit");
  var name    = document.getElementById("cf-name");
  var email   = document.getElementById("cf-email");
  var topic   = document.getElementById("cf-topic");
  var message = document.getElementById("cf-message");

  if (!btn) return; /* guard: script loaded on a page without the form */

  btn.addEventListener("click", function (e) {
    e.preventDefault();

    /* basic validation */
    if (!name.value.trim())    { showError(name,    "Please enter your name.");    return; }
    if (!email.value.trim())   { showError(email,   "Please enter your email.");   return; }
    if (!message.value.trim()) { showError(message, "Please enter a message.");    return; }

    setLoading(true);

    fetch("https://formspree.io/f/" + FORMSPREE_ID, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name:    name.value.trim(),
        email:   email.value.trim(),
        topic:   topic ? topic.value : "",
        message: message.value.trim()
      })
    })
    .then(function (r) {
      if (r.ok) {
        setSuccess();
      } else {
        setError();
      }
    })
    .catch(function () {
      setError();
    });
  });

  /* ── helpers ── */

  function setLoading(on) {
    btn.disabled = on;
    btn.textContent = on ? "Sending\u2026" : "Send message \u2192";
  }

  function setSuccess() {
    btn.textContent = "Message sent \u2713";
    btn.classList.add("cf-sent");
    name.value = "";
    email.value = "";
    message.value = "";
    if (topic) topic.selectedIndex = 0;
  }

  function setError() {
    setLoading(false);
    showSiteError("Something went wrong \u2014 please email me directly at muyamamonica@gmail.com");
  }

  function showError(field, msg) {
    field.focus();
    field.classList.add("cf-invalid");
    field.addEventListener("input", function () {
      field.classList.remove("cf-invalid");
    }, { once: true });
    showSiteError(msg);
  }

  function showSiteError(msg) {
    var existing = document.getElementById("cf-error-banner");
    if (existing) existing.remove();

    var banner = document.createElement("p");
    banner.id = "cf-error-banner";
    banner.className = "cf-error-banner";
    banner.textContent = msg;
    btn.parentNode.insertBefore(banner, btn.nextSibling);

    setTimeout(function () { banner.remove(); }, 6000);
  }
})();