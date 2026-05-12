const baseUrl = "";

let complaints = [];
let currentUser = null;

const statusLabels = {
    PENDING: "Pending",
    IN_PROGRESS: "In Progress",
    RESOLVED: "Resolved",
    REJECTED: "Rejected"
};

const departments = [
    "ELECTRICITY_DEPARTMENT",
    "WATER_DEPARTMENT",
    "HOSTEL_DEPARTMENT",
    "MAINTENANCE_DEPARTMENT",
    "CLEANING_DEPARTMENT"
];

function showAuthTab(tab) {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const loginTab = document.getElementById("loginTab");
    const registerTab = document.getElementById("registerTab");

    const isLogin = tab === "login";
    loginForm.classList.toggle("hidden", !isLogin);
    registerForm.classList.toggle("hidden", isLogin);
    loginTab.classList.toggle("active", isLogin);
    registerTab.classList.toggle("active", !isLogin);
}

async function registerUser(event) {
    event.preventDefault();

    const user = {
        name: valueOf("name"),
        email: valueOf("email"),
        password: valueOf("password")
    };

    try {
        await request("/api/auth/register", {
            method: "POST",
            body: JSON.stringify(user)
        });

        showToast("Account created. You can login now.");
        document.getElementById("registerForm").reset();
        document.getElementById("loginEmail").value = user.email;
        showAuthTab("login");
    } catch (error) {
        showToast(error.message || "Registration failed");
    }
}

async function loginUser(event) {
    event.preventDefault();

    const loginData = {
        email: valueOf("loginEmail"),
        password: valueOf("loginPassword")
    };

    try {
        const data = await request("/api/auth/login", {
            method: "POST",
            body: JSON.stringify(loginData)
        });

        currentUser = data;
        document.getElementById("activeUser").textContent = data.name || data.email;
        document.getElementById("authMessage").textContent = "Logged in";
        document.getElementById("createdByName").value = data.name || "";
        document.getElementById("createdByEmail").value = data.email || "";
        showToast("Login successful");
    } catch (error) {
        showToast(error.message || "Login failed");
    }
}

async function createComplaint(event) {
    event.preventDefault();

    const complaint = {
        title: valueOf("title"),
        description: valueOf("description"),
        category: valueOf("category"),
        location: valueOf("location"),
        createdByName: valueOf("createdByName"),
        createdByEmail: valueOf("createdByEmail")
    };

    try {
        await request("/api/complaints", {
            method: "POST",
            body: JSON.stringify(complaint)
        });

        event.target.reset();
        if (currentUser) {
            document.getElementById("createdByName").value = currentUser.name || "";
            document.getElementById("createdByEmail").value = currentUser.email || "";
        }
        showToast("Complaint submitted");
        await loadComplaints();
    } catch (error) {
        showToast(error.message || "Complaint submission failed");
    }
}

async function loadComplaints() {
    try {
        complaints = await request("/api/complaints");
        renderComplaints();
        updateStats();
        document.getElementById("listMessage").textContent = "Showing latest complaint records";
    } catch (error) {
        document.getElementById("listMessage").textContent = "Unable to load complaints";
        showToast(error.message || "Unable to load complaints");
    }
}

function renderComplaints() {
    const list = document.getElementById("complaints");
    const searchText = valueOf("searchText").toLowerCase();
    const status = valueOf("statusFilter");
    const category = valueOf("categoryFilter");

    const filtered = complaints.filter((complaint) => {
        const searchable = [
            complaint.title,
            complaint.description,
            complaint.location,
            complaint.createdByName,
            complaint.createdByEmail,
            complaint.assignedDepartment
        ].join(" ").toLowerCase();

        const matchesSearch = searchable.includes(searchText);
        const matchesStatus = !status || complaint.status === status;
        const matchesCategory = !category || complaint.category === category;

        return matchesSearch && matchesStatus && matchesCategory;
    });

    if (filtered.length === 0) {
        list.innerHTML = `<div class="empty-state">No complaints found</div>`;
        return;
    }

    list.innerHTML = filtered.map((complaint) => complaintTemplate(complaint)).join("");
}

function complaintTemplate(complaint) {
    const statusClass = statusToClass(complaint.status);
    const department = complaint.assignedDepartment || "Not assigned";
    const creator = complaint.createdByName || "Unknown user";
    const email = complaint.createdByEmail || "No email";

    return `
        <article class="complaint-card">
            <div class="complaint-head">
                <div>
                    <h3>${escapeHtml(complaint.title)}</h3>
                    <div class="complaint-meta">
                        <span class="pill ${statusClass}">${statusLabels[complaint.status] || complaint.status}</span>
                        <span class="pill">${escapeHtml(complaint.category || "OTHER")}</span>
                        <span class="pill">${escapeHtml(complaint.location || "No location")}</span>
                    </div>
                </div>
                <span class="pill">${escapeHtml(department)}</span>
            </div>

            <p class="complaint-body">${escapeHtml(complaint.description || "")}</p>

            <div class="complaint-meta">
                <span class="pill">By: ${escapeHtml(creator)}</span>
                <span class="pill">${escapeHtml(email)}</span>
            </div>

            <div class="complaint-actions">
                <select id="status-${complaint.id}">
                    ${statusOption("PENDING", complaint.status)}
                    ${statusOption("IN_PROGRESS", complaint.status)}
                    ${statusOption("RESOLVED", complaint.status)}
                    ${statusOption("REJECTED", complaint.status)}
                </select>
                <button class="mini-btn" type="button" onclick="updateStatus(${complaint.id})">Update Status</button>

                <select id="department-${complaint.id}">
                    <option value="">Select Department</option>
                    ${departments.map((departmentName) => departmentOption(departmentName, complaint.assignedDepartment)).join("")}
                </select>
                <button class="mini-btn" type="button" onclick="assignDepartment(${complaint.id})">Assign</button>
            </div>
        </article>
    `;
}

async function updateStatus(id) {
    const status = valueOf(`status-${id}`);

    try {
        await request(`/api/complaints/${id}/status?status=${status}`, {
            method: "PATCH"
        });

        showToast("Status updated");
        await loadComplaints();
    } catch (error) {
        showToast(error.message || "Status update failed");
    }
}

async function assignDepartment(id) {
    const department = valueOf(`department-${id}`);

    if (!department) {
        showToast("Please select a department");
        return;
    }

    try {
        await request(`/api/complaints/${id}/assign`, {
            method: "PATCH",
            body: JSON.stringify({ department })
        });

        showToast("Department assigned");
        await loadComplaints();
    } catch (error) {
        showToast(error.message || "Department assignment failed");
    }
}

async function request(path, options = {}) {
    const response = await fetch(baseUrl + path, {
        headers: {
            "Content-Type": "application/json"
        },
        ...options
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
        throw new Error(data?.message || text || "Request failed");
    }

    return data;
}

function updateStats() {
    document.getElementById("totalCount").textContent = complaints.length;
    document.getElementById("pendingCount").textContent = countStatus("PENDING");
    document.getElementById("progressCount").textContent = countStatus("IN_PROGRESS");
    document.getElementById("resolvedCount").textContent = countStatus("RESOLVED");
}

function countStatus(status) {
    return complaints.filter((complaint) => complaint.status === status).length;
}

function valueOf(id) {
    return document.getElementById(id).value.trim();
}

function statusOption(value, selected) {
    const isSelected = value === selected ? "selected" : "";
    return `<option value="${value}" ${isSelected}>${statusLabels[value]}</option>`;
}

function departmentOption(value, selected) {
    const isSelected = value === selected ? "selected" : "";
    return `<option value="${value}" ${isSelected}>${value.replaceAll("_", " ")}</option>`;
}

function statusToClass(status) {
    if (status === "IN_PROGRESS") return "in-progress";
    return (status || "").toLowerCase();
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

document.addEventListener("DOMContentLoaded", loadComplaints);
