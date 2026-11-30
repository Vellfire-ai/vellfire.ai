// Mailing-list box (30 Nov). Posts only after the person ticks the (unticked-by-default) consent box.
(function () {
  var form = document.getElementById("optin");
  if (!form) return;
  var URL = "https://vellfire-signup.vellfire-signup-worker.workers.dev/subscribe";
  var msg = form.querySelector(".of-msg");
  function say(text, bad) { msg.className = "of-msg" + (bad ? " bad" : ""); msg.textContent = text; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = form.elements.email.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) { say("Please check your email address.", true); return; }
    if (!form.elements.consent.checked) { say("Please tick the box to join the list.", true); return; }
    var btn = form.querySelector("button"); btn.disabled = true; say("Sending...", false);
    fetch(URL, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, name: form.elements.name.value.trim(), consent: true,
                             source: form.getAttribute("data-source") || "site", website: form.elements.website.value })
    }).then(function (r) {
      if (r.ok) {
        msg.className = "of-msg"; msg.textContent = "Thanks, you're on the list. ";
        var a = document.createElement("a"); a.href = "checklist.html"; a.textContent = "Open the risk-first checklist";
        msg.appendChild(a); form.reset(); return;
      }
      return r.json().catch(function () { return {}; }).then(function (j) {
        btn.disabled = false; say(j.error || "Sorry, that did not work. Please try again later.", true);
      });
    }).catch(function () { btn.disabled = false; say("Sorry, that did not work. Please try again later.", true); });
  });
})();