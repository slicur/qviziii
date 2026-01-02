const noteList = document.getElementById("noteList");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("modal");
const noteForm = document.getElementById("noteForm");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

let notes = [];
let editIndex = null;

function renderNotes() {
  noteList.innerHTML = "";

  const visible = notes
    .filter(n => {
      if (filter.value === "done") return n.done;
      if (filter.value === "undone") return !n.done;
      return true;
    })
    .filter(n => n.text.toLowerCase().includes(search.value.toLowerCase()));

  emptyState.style.display = visible.length ? "none" : "block";

  visible.forEach((note, index) => {
    const li = document.createElement("li");
    li.className = "note" + (note.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = note.done;
    checkbox.onchange = () => {
      note.done = !note.done;
      renderNotes();
    };

    const text = document.createElement("span");
    text.textContent = note.text;

    const actions = document.createElement("div");
    actions.className = "note-actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.onclick = () => {
      editIndex = index;
      noteForm.note.value = note.text;
      modal.classList.remove("hidden");
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.onclick = () => {
      notes.splice(index, 1);
      renderNotes();
    };

    actions.append(editBtn, deleteBtn);
    li.append(checkbox, text, actions);
    noteList.appendChild(li);
  });
}

addBtn.onclick = () => {
  editIndex = null;
  noteForm.reset();
  modal.classList.remove("hidden");
};

cancelBtn.onclick = () => {
  editIndex = null;
  modal.classList.add("hidden");
};

noteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(noteForm);
  const text = data.get("note").trim();
  if (!text) return;

  if (editIndex === null) {
    notes.push({ text, done: false });
  } else {
    notes[editIndex].text = text;
    editIndex = null;
  }

  noteForm.reset();
  modal.classList.add("hidden");
  renderNotes();
});

search.oninput = renderNotes;
filter.onchange = renderNotes;

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};
