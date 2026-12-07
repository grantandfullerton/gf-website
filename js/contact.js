(function () {
  var form = document.querySelector("[data-contact-form]");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (typeof form.checkValidity === "function" && !form.checkValidity()) {
      if (typeof form.reportValidity === "function") form.reportValidity();
      return;
    }

    var data = new FormData(form);
    var role = String(data.get("role") || "Enquiry");
    var phone = String(data.get("phone") || "").trim();
    var organisation = String(data.get("organisation") || "").trim();
    var lines = [
      "Name: " + String(data.get("name") || "").trim(),
      "Email: " + String(data.get("email") || "").trim(),
      "Phone: " + (phone || "Not given"),
      "Organisation: " + (organisation || "Not given"),
      "Enquiry from: " + role,
      "",
      String(data.get("message") || "").trim()
    ];

    var url = "mailto:info@grantandfullertonpropertygroupltd.com"
      + "?subject=" + encodeURIComponent("Website enquiry - " + role)
      + "&body=" + encodeURIComponent(lines.join("\n"));

    var status = document.getElementById("form-status");
    if (status) {
      status.textContent = "Your email app should open with this message ready to send. Please send it from there. If nothing opens, email info@grantandfullertonpropertygroupltd.com directly.";
    }

    window.location.href = url;
  });
})();
