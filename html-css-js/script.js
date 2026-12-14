const ADMISSIONS_PHONE = "916395054442";

/**
 * Open a WhatsApp chat pre-filled with a topic or course enquiry.
 * @param {string} topic
 */
function openWhatsAppWithTopic(topic) {
  const message = encodeURIComponent(
    `Hi PAL College Admissions team, I would like to enquire about: ${topic}. Please guide me.`
  );
  window.open(`https://wa.me/${ADMISSIONS_PHONE}?text=${message}`, "_blank", "noopener,noreferrer");
}

/**
 * Toggle the floating WhatsApp chatbox visibility.
 */
function toggleWhatsAppChatbox() {
  const chatbox = document.getElementById("whatsapp-chatbox");
  const toggleBtn = document.getElementById("whatsapp-toggle-btn");
  if (!chatbox || !toggleBtn) return;

  const isHidden = chatbox.classList.toggle("hidden");
  toggleBtn.setAttribute("aria-expanded", String(!isHidden));
}

/**
 * Handle the Hero callback form submission and route the enquiry to WhatsApp.
 * @param {SubmitEvent} event
 */
function handleAdmissionsForm(event) {
  event.preventDefault();

  const name = document.getElementById("student_name")?.value.trim() || "";
  const phone = document.getElementById("student_phone")?.value.trim() || "";
  const email = document.getElementById("student_email")?.value.trim() || "";
  const course = document.getElementById("student_course")?.value || "";
  const query = document.getElementById("student_query")?.value.trim() || "";

  const emailPart = email ? `, Email: ${email}` : "";
  const summaryMessage = encodeURIComponent(
    `Hello Admissions Team, my name is ${name} (Phone: ${phone}${emailPart}). I am interested in ${course}. Query: ${
      query || "Admissions 2027 guidance"
    }`
  );

  alert(
    `Thank you ${name}! We have recorded your callback request. Opening WhatsApp to connect with our admissions officer directly.`
  );
  window.open(
    `https://wa.me/${ADMISSIONS_PHONE}?text=${summaryMessage}`,
    "_blank",
    "noopener,noreferrer"
  );
}

document.addEventListener("DOMContentLoaded", () => {
  const admissionsForm = document.getElementById("admissions-form");
  const toggleBtn = document.getElementById("whatsapp-toggle-btn");
  const closeBtn = document.getElementById("whatsapp-close-btn");
  const mobileNavToggle = document.getElementById("mobile-nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  admissionsForm?.addEventListener("submit", handleAdmissionsForm);
  toggleBtn?.addEventListener("click", toggleWhatsAppChatbox);
  closeBtn?.addEventListener("click", toggleWhatsAppChatbox);

  if (mobileNavToggle && mobileNav) {
    const closeMobileNav = () => {
      mobileNav.classList.add("hidden");
      mobileNavToggle.setAttribute("aria-expanded", "false");
    };

    mobileNavToggle.addEventListener("click", () => {
      const isHidden = mobileNav.classList.toggle("hidden");
      mobileNavToggle.setAttribute("aria-expanded", String(!isHidden));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && !mobileNav.classList.contains("hidden")) {
        closeMobileNav();
      }
    });
  }

  // Wire up course "Ask about it" buttons and WhatsApp quick chips
  document.querySelectorAll("[data-whatsapp-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      const topic = button.getAttribute("data-whatsapp-topic");
      if (topic) openWhatsAppWithTopic(topic);
    });
  });

  // Pre-select the course dropdown when clicking "Course details ->"
  document.querySelectorAll("[data-course]").forEach((link) => {
    link.addEventListener("click", () => {
      const courseValue = link.getAttribute("data-course");
      const courseSelect = document.getElementById("student_course");
      if (courseValue && courseSelect) {
        courseSelect.value = courseValue;
      }
    });
  });

  // Allow closing the chatbox and mobile menu with Escape
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const chatbox = document.getElementById("whatsapp-chatbox");
    if (chatbox && !chatbox.classList.contains("hidden")) {
      toggleWhatsAppChatbox();
    }

    if (mobileNav && mobileNavToggle && !mobileNav.classList.contains("hidden")) {
      mobileNav.classList.add("hidden");
      mobileNavToggle.setAttribute("aria-expanded", "false");
    }
  });
});
