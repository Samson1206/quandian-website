(function () {
  const recipient = "anna@suntranier.com";
  const whatsappNumber = "8615002905503";
  const whatsappText = "Hello Anna, I would like to inquire about c-eye Expert Drop Eyes.";

  function createFloatingContact() {
    const container = document.createElement("div");
    container.className = "floating-contact";
    container.innerHTML = `
      <a class="floating-contact-button floating-contact-whatsapp" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}" target="_blank" rel="noopener" aria-label="Contact us on WhatsApp" title="WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 3.5a8.3 8.3 0 0 0-7.13 12.56L4 20.5l4.56-1.2a8.3 8.3 0 1 0 3.48-15.8Zm0 1.7a6.6 6.6 0 0 1 5.64 10.04 6.6 6.6 0 0 1-8.78 2.44l-.33-.18-2.1.55.55-2.03-.2-.34A6.6 6.6 0 0 1 12.04 5.2Zm-2.35 3.56c-.15 0-.4.06-.6.3-.2.23-.78.76-.78 1.85s.8 2.15.91 2.3c.11.16 1.56 2.5 3.86 3.4 1.9.75 2.3.6 2.72.56.42-.04 1.34-.55 1.53-1.08.19-.53.19-.98.13-1.08-.05-.1-.21-.16-.44-.27-.23-.12-1.34-.66-1.55-.74-.21-.08-.36-.12-.51.11-.15.23-.59.74-.72.89-.13.15-.27.17-.5.06-.23-.12-.98-.36-1.86-1.15-.68-.6-1.15-1.36-1.28-1.59-.13-.23-.01-.36.1-.47.1-.1.23-.27.34-.4.12-.13.16-.23.23-.38.08-.15.04-.28-.02-.4-.06-.11-.51-1.24-.7-1.7-.18-.44-.37-.45-.52-.46h-.4Z"/>
        </svg>
      </a>
      <a class="floating-contact-button floating-contact-email" href="mailto:${recipient}" aria-label="Email us" title="Email">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.75 5.75h14.5c.69 0 1.25.56 1.25 1.25v10c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25V7c0-.69.56-1.25 1.25-1.25Zm.75 2.17v8.33h13V7.92l-6.02 4.2a.85.85 0 0 1-.98 0L5.5 7.92Zm1.1-.67 5.4 3.77 5.4-3.77H6.6Z"/>
        </svg>
      </a>
    `;
    document.body.appendChild(container);
  }

  function value(formData, key) {
    return String(formData.get(key) || "").trim();
  }

  createFloatingContact();

  document.querySelectorAll("[data-inquiry-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const product = value(formData, "product") || "Quandian product inquiry";
      const subject = `Product inquiry - ${product}`;
      const lines = [
        "Hello Anna,",
        "",
        "I would like to request product information or a quotation.",
        "",
        `Product: ${product}`,
        `Name: ${value(formData, "name")}`,
        `Email: ${value(formData, "email")}`,
        `Company: ${value(formData, "company") || "-"}`,
        `Country / Region: ${value(formData, "country") || "-"}`,
        `Estimated quantity: ${value(formData, "quantity") || "-"}`,
        `Delivery destination: ${value(formData, "destination") || "-"}`,
        "",
        "Message:",
        value(formData, "message"),
        "",
        "Regards,"
      ];

      window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    });
  });
})();
