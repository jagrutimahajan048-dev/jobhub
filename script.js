
let jobs = [
    {id:1, title:"Java Developer", company:"TCS", category:"IT", location:"Bangalore"},
    {id:2, title:"System Engineer", company:"Infosys", category:"IT", location:"Pune"},
    {id:3, title:"Software Developer", company:"Wipro", category:"IT", location:"Hyderabad"},
    {id:4, title:"Relationship Manager", company:"HDFC Bank", category:"Banking", location:"Mumbai"},
    {id:5, title:"Marketing Executive", company:"Amazon", category:"Marketing", location:"Delhi"},
    {id:6, title:"Sales Executive", company:"Google", category:"Sales", location:"Pune"},
    {id:7, title:"Accountant", company:"Accenture", category:"Finance", location:"Mumbai"},
    {id:8, title:"Web Designer", company:"Microsoft", category:"Design", location:"Bangalore"}
];
// Store current jobs
let filteredJobs = [...jobs];

// =====================================
// DISPLAY JOBS
// =====================================

function displayJobs(jobArray) {
    const container = document.getElementById("jobsContainer");
    const noJobs = document.getElementById("noJobs");

    if (!container) return;

    container.innerHTML = "";

    if (jobArray.length === 0) {
        if (noJobs) noJobs.style.display = "block";
        return;
    }

    if (noJobs) noJobs.style.display = "none";

    jobArray.forEach((job, index) => {
        const card = document.createElement("div");
        card.className = "job-card";

        card.innerHTML = `
            <div class="job-info">
                <h3>${job.title}</h3>
                <p><strong>${job.company}</strong></p>
                <p>📍 ${job.location}</p>
                <p>Category: ${job.category}</p>
                <p>Job Type: ${job.type}</p>
                <p>Salary: ${job.salary}</p>
                <button onclick="applyJob(${index})">
                    Apply Now
                </button>
            </div>
        `;

        container.appendChild(card);
    });
}

// =====================================
// SEARCH JOBS
// =====================================

function searchJobs() {
    const searchInput = document.getElementById("searchInput");
    const locationInput = document.getElementById("locationInput");

    const keyword = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const location = locationInput
        ? locationInput.value.toLowerCase().trim()
        : "";

    filteredJobs = jobs.filter(job => {
        const matchesKeyword =
            job.title.toLowerCase().includes(keyword) ||
            job.company.toLowerCase().includes(keyword) ||
            job.category.toLowerCase().includes(keyword);

        const matchesLocation =
            job.location.toLowerCase().includes(location);

        return matchesKeyword && matchesLocation;
    });

    displayJobs(filteredJobs);
}

// =====================================
// CATEGORY FILTER
// =====================================

function filterCategory(category) {
    filteredJobs = jobs.filter(job =>
        job.category.toLowerCase() === category.toLowerCase()
    );

    displayJobs(filteredJobs);

    const jobsSection = document.getElementById("jobs");
    if (jobsSection) {
        jobsSection.scrollIntoView({ behavior: "smooth" });
    }
}

// =====================================
// SHOW ALL JOBS
// =====================================

function showAllJobs() {
    filteredJobs = [...jobs];

    const searchInput = document.getElementById("searchInput");
    const locationInput = document.getElementById("locationInput");

    if (searchInput) searchInput.value = "";
    if (locationInput) locationInput.value = "";

    displayJobs(filteredJobs);
}

// =====================================
// LOGIN MODAL
// =====================================

function openModal(type) {
    const loginModal = document.getElementById("loginModal");
    const registerModal = document.getElementById("registerModal");

    if (loginModal) loginModal.style.display = "none";
    if (registerModal) registerModal.style.display = "none";

    if (type === "register") {
        if (registerModal) registerModal.style.display = "block";
    } else {
        if (loginModal) loginModal.style.display = "block";
    }
}

function closeModal() {
    document.querySelectorAll(".modal").forEach(modal => {
        modal.style.display = "none";
    });
}

// =====================================
// DEMO REGISTER
// =====================================

function register() {
    const name = document.getElementById("registerName");
    const email = document.getElementById("registerEmail");
    const password = document.getElementById("registerPassword");

    if (!name || !email || !password) return;

    if (!name.value.trim() || !email.value.trim() || !password.value) {
        alert("Please fill all fields.");
        return;
    }

    alert("Registration demo successful! You can now login.");

    openModal("login");
}

// =====================================
// DEMO LOGIN
// =====================================

function login() {
    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");

    if (!email || !password) return;

    if (!email.value.trim() || !password.value) {
        alert("Please enter email and password.");
        return;
    }

    // Demo only: no real account authentication
    sessionStorage.setItem("jobhub_demo_user", email.value.trim());

    alert("Demo login successful!");

    closeModal();
    updateLoginStatus();
}

// =====================================
// LOGOUT
// =====================================

function logoutUser() {
    sessionStorage.removeItem("jobhub_demo_user");
    alert("You have logged out.");
    updateLoginStatus();
}

function updateLoginStatus() {
    const user = sessionStorage.getItem("jobhub_demo_user");
    const loginButtons = document.querySelectorAll(".login-btn");
    const logoutButtons = document.querySelectorAll(".logout-btn");

    loginButtons.forEach(button => {
        button.style.display = user ? "none" : "";
    });

    logoutButtons.forEach(button => {
        button.style.display = user ? "" : "none";
    });
}

// =====================================
// APPLY FOR JOB
// =====================================

function applyJob(index) {
    const job = filteredJobs[index];

    if (!job) return;

    const user = sessionStorage.getItem("jobhub_demo_user");

    if (!user) {
        alert("Please login first to apply for a job.");
        openModal("login");
        return;
    }

    alert("Demo application submitted for " + job.title + " at " + job.company + ".");
}

// =====================================
// MOBILE MENU
// =====================================

function toggleMenu() {
    const menu = document.querySelector(".nav-links");

    if (menu) {
        menu.classList.toggle("active");
    }
}

// =====================================
// FORM HANDLERS
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    displayJobs(jobs);
    updateLoginStatus();

    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();
            login();
        });
    }

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();
            register();
        });
    }

    // Close modal when clicking outside
    window.addEventListener("click", function (event) {
        if (event.target.classList.contains("modal")) {
            closeModal();
        }
    });

});


     

  
