// TEXT FORMATTING (Bold, Italic, Underline)

function formatText(command) {

document.execCommand(command, false, null);

}


// CHANGE FONT FAMILY

function changeFont(font) {

document.execCommand("fontName", false, font);

}


// CHANGE FONT SIZE

function changeSize(size) {

document.execCommand("fontSize", false, size);

}


// SAVE NOTE TO LOCAL STORAGE

function saveNote() {

let content = document.getElementById("editor").innerHTML;

localStorage.setItem("note", content);

alert("Note Saved!");

}


// LOAD SAVED NOTE WHEN PAGE OPENS

window.onload = function () {

let saved = localStorage.getItem("note");

if (saved) {

document.getElementById("editor").innerHTML = saved;

}

};