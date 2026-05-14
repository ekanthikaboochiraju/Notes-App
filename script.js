let notes = JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

function addNote(){

  let input = document.getElementById("noteInput");

  if(input.value === ""){
    return;
  }

  notes.push(input.value);

  localStorage.setItem("notes", JSON.stringify(notes));

  input.value = "";

  displayNotes();
}

function displayNotes(){

  let container = document.getElementById("notesContainer");

  container.innerHTML = "";

  notes.forEach((note, index) => {

    container.innerHTML += `
      <div class="note">

        <span>${note}</span>

        <button class="delete" onclick="deleteNote(${index})">
          Delete
        </button>

      </div>
    `;
  });
}

function deleteNote(index){

  notes.splice(index, 1);

  localStorage.setItem("notes", JSON.stringify(notes));

  displayNotes();
}