const API_URL = "http://127.0.0.1:8000";

let allContacts = [];
let toastTimer;

// API Request Handler
async function apiRequest(path, options = {}) {
    const response = await fetch(`${API_URL}${path}`, options);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            typeof data.detail === "string"
                ? data.detail
                : "Request failed. Please check your details."
        );
    }

    return data;
}

// Load All Contacts
async function loadContacts() {
    try {
        const data = await apiRequest("/contacts");

        allContacts = data.contacts;

        updateStats();
        filterContacts();

    } catch (error) {
        showToast("Unable to connect to backend!", "error");
        console.error(error);
    }
}

// Update Dashboard Statistics
function updateStats() {
    document.getElementById("total-contacts").textContent =
        allContacts.length;

    document.getElementById("email-contacts").textContent =
        allContacts.filter(c => c.email && c.email.trim()).length;

    document.getElementById("phone-contacts").textContent =
        allContacts.filter(c => c.phone && c.phone.trim()).length;
}

// Display Contacts
function displayContacts(contacts) {
    const contactList = document.getElementById("contact-list");
    const emptyState = document.getElementById("empty-state");

    contactList.innerHTML = "";
    emptyState.hidden = contacts.length !== 0;

    contacts.forEach(contact => {
        const row = document.createElement("tr");

        const values = [
            contact.id,
            contact.name,
            contact.phone,
            contact.email || "-",
            contact.address || "-"
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        // Edit Button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editContact(contact.id);

        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteContact(contact.id);

        actions.append(editButton, deleteButton);

        row.appendChild(actions);
        contactList.appendChild(row);
    });
}

// Open Add Contact Form
function showForm() {
    document.getElementById("contact-id").value = "";
    document.getElementById("form-title").textContent =
        "Add New Contact";

    document.getElementById("save-btn").textContent =
        "Save Contact";

    clearForm();

    document.getElementById("contact-form").style.display =
        "flex";

    document.getElementById("name").focus();
}

// Close Contact Form
function closeForm() {
    document.getElementById("contact-form").style.display =
        "none";

    clearForm();

    document.getElementById("contact-id").value = "";
}

// Clear Form Fields
function clearForm() {
    ["name", "phone", "email", "address"].forEach(id => {
        document.getElementById(id).value = "";
    });
}

// Save or Update Contact
async function saveContact() {
    const id = document.getElementById("contact-id").value;

    const contact = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        email: document.getElementById("email").value.trim(),
        address: document.getElementById("address").value.trim()
    };

    // Input Validation
    if (!contact.name || !contact.phone) {
        showToast("Name and phone are required!", "error");
        return;
    }

    if (!/^\+?[0-9]{7,15}$/.test(contact.phone)
        || contact.phone.length > 15) {
        showToast("Enter a valid phone number!", "error");
        return;
    }

    const emailInput = document.getElementById("email");

    if (!emailInput.checkValidity()) {
        showToast("Enter a valid email address!", "error");
        return;
    }

    const saveButton = document.getElementById("save-btn");
    saveButton.disabled = true;
    saveButton.textContent = "Saving...";

    try {
        const path = id ? `/contacts/${id}` : "/contacts";
        const method = id ? "PUT" : "POST";

        await apiRequest(path, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contact)
        });

        showToast(
            id
                ? "Contact updated successfully!"
                : "Contact added successfully!",
            "success"
        );

        closeForm();
        await loadContacts();

    } catch (error) {
        showToast(error.message, "error");

    } finally {
        saveButton.disabled = false;
        saveButton.textContent =
            id ? "Update Contact" : "Save Contact";
    }
}

// Edit Contact
function editContact(id) {
    const contact = allContacts.find(c => c.id === id);

    if (!contact) {
        showToast("Contact not found!", "error");
        return;
    }

    document.getElementById("contact-id").value = contact.id;

    document.getElementById("name").value = contact.name;

    document.getElementById("phone").value = contact.phone;

    document.getElementById("email").value =
        contact.email || "";

    document.getElementById("address").value =
        contact.address || "";

    document.getElementById("form-title").textContent =
        "Edit Contact";

    document.getElementById("save-btn").textContent =
        "Update Contact";

    document.getElementById("contact-form").style.display =
        "flex";

    document.getElementById("name").focus();
}

// Delete Contact
async function deleteContact(id) {
    const contact = allContacts.find(c => c.id === id);

    const confirmed = confirm(
        `Are you sure you want to delete ${contact?.name || "this contact"}?`
    );

    if (!confirmed) return;

    try {
        await apiRequest(`/contacts/${id}`, {
            method: "DELETE"
        });

        showToast("Contact deleted successfully!", "success");

        await loadContacts();

    } catch (error) {
        showToast(error.message, "error");
    }
}

// Search Contacts
function filterContacts() {
    const search = document.getElementById("search")
        .value.trim().toLowerCase();

    const filteredContacts = allContacts.filter(contact =>
        contact.name.toLowerCase().includes(search) ||
        contact.phone.includes(search) ||
        (contact.email || "").toLowerCase().includes(search) ||
        (contact.address || "").toLowerCase().includes(search)
    );

    displayContacts(filteredContacts);
}

document.getElementById("search")
    .addEventListener("input", filterContacts);

// Toast Notification
function showToast(message, type = "success") {
    const toast = document.getElementById("toast");

    clearTimeout(toastTimer);

    toast.textContent = message;
    toast.className = `toast show ${type}`;

    toastTimer = setTimeout(() => {
        toast.className = "toast";
    }, 3000);
}

// Close Modal by Clicking Outside
document.getElementById("contact-form")
    .addEventListener("click", function(event) {
        if (event.target === this) {
            closeForm();
        }
    });

// Close Modal Using Escape Key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeForm();
    }
});

// Initialize Application
loadContacts();