// ==============================
// MOBILE MENU
// ==============================

function toggleMenu() {
    const navLinks = document.querySelector(".nav-links");
    navLinks.classList.toggle("active");
}


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    try {

        const response = await fetch(
            "http://localhost:5000/api/contact",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message
                })
            }
        );

        const data = await response.json();

        alert(data.message);

        contactForm.reset();

    } catch (error) {

        console.error("Error:", error);

        alert("Unable to send message. Please try again.");

    }

});


// ==============================
// LOAD PROJECTS FROM MONGODB
// ==============================

async function loadProjects() {

    const projectsContainer =
        document.getElementById("projectsContainer");

    try {

        const response = await fetch(
            "http://localhost:5000/api/projects"
        );

        const data = await response.json();

        if (!data.success) {

            projectsContainer.innerHTML =
                "<p>Failed to load projects.</p>";

            return;
        }

        if (data.projects.length === 0) {

            projectsContainer.innerHTML =
                "<p>No projects available.</p>";

            return;
        }

        // Clear "Loading projects..."
        projectsContainer.innerHTML = "";

        // Create project cards
        data.projects.forEach(project => {

            const projectCard =
                document.createElement("div");

            projectCard.className = "project-card";

            projectCard.innerHTML = `
                
                <div class="project-icon">💻</div>

                <h3>${project.title}</h3>

                <p>
                    ${project.description}
                </p>

                <div class="technologies">

                    ${project.technologies.map(tech => `
                        <span>${tech}</span>
                    `).join("")}

                </div>

                ${
                    project.github
                    ? `
                        <a
                            href="${project.github}"
                            target="_blank"
                            class="btn"
                        >
                            GitHub
                        </a>
                    `
                    : ""
                }

                ${
                    project.demo
                    ? `
                        <a
                            href="${project.demo}"
                            target="_blank"
                            class="btn"
                        >
                            Live Demo
                        </a>
                    `
                    : ""
                }

            `;

            projectsContainer.appendChild(projectCard);

        });

    } catch (error) {

        console.error(
            "Error loading projects:",
            error
        );

        projectsContainer.innerHTML = `
            <p>
                Unable to connect to the server.
                Please make sure the backend is running.
            </p>
        `;
    }
}


// ==============================
// LOAD PROJECTS WHEN PAGE OPENS
// ==============================

loadProjects();