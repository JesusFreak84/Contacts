
"use strict";

// Array of contact strings: each element is "id|name|email|phone"
const contacts = [
    "1|Scott|scott@murach.com|1-559-555-5555",
    "2|Joel|joel@murach.com|1-409-555-5555",
    "3|Mike|mike@murach.com|1-363-555-5555"
];

// Build a table row string from a pipe-delimited contact string
function buildRow(contactString) {
    const parts = contactString.split("|");
    const id    = parts[0];
    const name  = parts[1];
    const email = parts[2];
    const phone = parts[3];
    return `<tr><td>${id}</td><td>${name}</td><td>${email}</td><td>${phone}</td></tr>`;
}

// Sort a copy of contacts numerically by ID using nested loops and a conditional swap
function getSortedContacts() {
    const sorted = contacts.slice();
    for (let i = 0; i < sorted.length - 1; i++) {
        for (let j = i + 1; j < sorted.length; j++) {
            const idA = parseInt(sorted[i].split("|")[0]);
            const idB = parseInt(sorted[j].split("|")[0]);
            if (idA > idB) {
                const temp = sorted[i];
                sorted[i]  = sorted[j];
                sorted[j]  = temp;
            }
        }
    }
    return sorted;
}

// List all contacts sorted by ID
function listContacts() {
    const tbody = document.getElementById("contactBody");
    tbody.innerHTML = "";
    const sorted = getSortedContacts();
    for (let i = 0; i < sorted.length; i++) {
        tbody.innerHTML += buildRow(sorted[i]);
    }
    document.getElementById("contactTable").style.display = "table";
}

// Find one contact by ID; return message if not found
function getContact(id) {
    const tbody = document.getElementById("contactBody");
    tbody.innerHTML = "";
    let found = false;
    for (let i = 0; i < contacts.length; i++) {
        if (contacts[i].split("|")[0] === id) {
            tbody.innerHTML = buildRow(contacts[i]);
            found = true;
            break;
        }
    }
    if (!found) {
        document.getElementById("contactTable").style.display = "none";
        return `Contact with ID "${id}" not found.`;
    }
    document.getElementById("contactTable").style.display = "table";
    return "";
}

// Process the typed command and update the message area
function processCommand() {
    const input   = document.getElementById("commandInput").value.trim();
    const message = document.getElementById("message");
    message.textContent = "";
    document.getElementById("commandInput").value = "";

    if (input === "") {
        message.textContent = "Please enter a command.";
        return;
    }

    // Split input into command word(s) using string methods
    const parts   = input.split(" ");
    const command = parts[0].toLowerCase();

    // If the user typed just a number, treat it as "get #"
    if (/^\d+$/.test(input)) {
        const result = getContact(input);
        if (result !== "") {
            message.textContent = "Invalid command.";
        }
    } else if (command === "list") {
        listContacts();
    } else if (command === "get") {
        if (parts.length < 2 || parts[1].trim() === "") {
            message.textContent = "Usage: get #  (e.g. get 1)";
        } else {
            const result = getContact(parts[1].trim());
            if (result !== "") {
                message.textContent = result;
            }
        }
    } else if (command === "exit") {
        exitApp();
    } else {
        message.textContent = `"${input}" is not a valid command.`;
    }
}

// Exit the app — hide the UI and show the exit message
function exitApp() {
    document.getElementById("app").style.display = "none";
    document.getElementById("exitMessage").style.display = "block";
}

// Allow pressing Enter in the command input to submit
document.getElementById("commandInput")
    .addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            processCommand();
        }
    });

// Show all contacts on page load
listContacts();