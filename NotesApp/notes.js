let title = document.querySelector(".note-title-input");
let textArea = document.querySelector(".note-textarea");
let addNoteButton = document.querySelector(".add-button");
let container = document.querySelector(".container");
let notesList=document.querySelector('.notes-list');
let notes = [];
function addNotes() {
  let newTitle = title.value;
  let note = textArea.value;
  newTitle.trim();
  note.trim();
  if (note === "") {
    alert("note is empty");
    return;
  }
  const noteObj = {
    title: newTitle,
    text: note,
    id: Date.now(),
  };
  notes.push(noteObj);
  title.value=''
  textArea.value=''
  showNotes();
}
function showNotes() {
  let res = "";
  for (let i = 0; i < notes.length; i++) {
    res =
      res +
      `    <div class='note'>
        <h2 class='title-2'>${notes[i].title}</h2>
        <span class='text'>${notes[i].text}</span>
        <button>Delete</button>
    </div>`;
  }
  console.log(res);
  notesList.innerHTML=res;
}
if (addNoteButton) {
  addNoteButton.addEventListener("click", addNotes);
}
