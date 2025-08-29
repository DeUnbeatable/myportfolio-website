// ===== Portfolio Frontend JavaScript =====

// Load projects dynamically
async function loadProjects() {
  try {
    const res = await fetch("/api/projects");
    const projects = await res.json();

    const container = document.getElementById("projects-container");
    container.innerHTML = ""; // Clear old content

    projects.forEach(project => {
      const card = document.createElement("div");
      card.classList.add("project-card");

      card.innerHTML = `
        <img src="${project.image}" alt="${project.title}" class="project-img">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      `;

      container.appendChild(card);
    });
  } catch (error) {
    console.error("❌ Error loading projects:", error);
  }
}

// Handle contact form submission
async function handleContactForm(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const status = document.getElementById("status");

  if (!name || !email || !message) {
    status.textContent = "⚠️ Please fill in all fields.";
    status.style.color = "red";
    return;
  }

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });

    const data = await res.json();

    if (data.success) {
      status.textContent = "✅ Message sent successfully!";
      status.style.color = "green";
      document.getElementById("contact-form").reset();
    } else {
      status.textContent = "⚠️ " + data.message;
      status.style.color = "red";
    }
  } catch (error) {
    console.error("❌ Error sending message:", error);
    status.textContent = "⚠️ Server error. Try again later.";
    status.style.color = "red";
  }
}

// Run scripts after page loads
document.addEventListener("DOMContentLoaded", () => {
  // Load projects into page
  if (document.getElementById("projects-container")) {
    loadProjects();
  }

  // Contact form
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactForm);
  }
});
