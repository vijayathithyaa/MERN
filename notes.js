// Array to store all notes
let notes = [];

// Load notes from LocalStorage when page loads
if (localStorage.getItem("notes")) {
    notes = JSON.parse(localStorage.getItem("notes"));
}

// Access HTML elements
const titleInput = document.getElementById("noteTitle");
const contentInput = document.getElementById("noteContent");
const addBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

// Event listener for Add Note button
addBtn.addEventListener("click", function () {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    // Validation
    if (title === "" || content === "") {
        alert("Please fill all fields");
        return;
    }

    // Create note object
    const note = {
        title: title,
        content: content
    };

    // Add note to array
    notes.push(note);

    // Save to LocalStorage
    saveNotes();

    // Display notes
    displayNotes();

    // Clear input fields
    titleInput.value = "";
    contentInput.value = "";
});

// Function to save notes to LocalStorage
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Function to display notes on screen
function displayNotes() {
    notesContainer.innerHTML = "";

    notes.forEach(function (note, index) {
        const noteDiv = document.createElement("div");
        noteDiv.className = "note";

        noteDiv.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button onclick="deleteNote(${index})">Delete</button>
        `;

        notesContainer.appendChild(noteDiv);
    });
}

// Function to delete a note
function deleteNote(index) {
    notes.splice(index, 1);
    saveNotes();
    displayNotes();
}

// Display notes on initial load
displayNotes();
