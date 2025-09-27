const popup = document.querySelector('.popup');
const popupNote = document.querySelector('.popupNote');
const noteGrid = document.querySelector('.gridNote');
let numberOfNotes = 0;

let arrayOfTexts = [];
let arrayOfTitles = [];

// CODICE PER IMPORTARE TUTTE LE NOTE
if(localStorage.getItem('numberOfNotes')!==null)
{
    document.querySelector('.notesCounter').innerHTML = 'Current notes: ' + localStorage.getItem('numberOfNotes');
    arrayOfTexts = JSON.parse(localStorage.getItem('texts'));
    arrayOfTitles = JSON.parse(localStorage.getItem('titles'));

    for(let i = 0;i < (localStorage.getItem('numberOfNotes')); i++)
    {
        noteGrid.insertAdjacentHTML('beforeend','<button onclick="popNote(' + i + ');" class="noteButton">' + arrayOfTitles[i] + '</button>');
    }
}

function popUp()
{
    popup.style.display = 'inherit';
}

function exit()
{
    popup.style.display = 'none';
}

function createNote()
{
    const title = document.querySelector('.titleBar').value;
    const text = document.querySelector('.textBar').value;

    if(localStorage.getItem('numberOfNotes') !== null)
    {
        numberOfNotes = Number(localStorage.getItem('numberOfNotes'));
    }
    
    noteGrid.insertAdjacentHTML('beforeend','<button onclick="popNote(' + numberOfNotes + ');" class="noteButton">' + title + '</button>');

    if(localStorage.getItem('texts') !== null && localStorage.getItem('title'))
    {
        arrayOfTexts = JSON.parse(localStorage.getItem('texts'));
        arrayOfTitles = JSON.parse(localStorage.getItem('titles'));
    }
    
    arrayOfTexts[numberOfNotes] = text;
    arrayOfTitles[numberOfNotes] = title;

    localStorage.setItem('texts',JSON.stringify(arrayOfTexts));
    localStorage.setItem('titles',JSON.stringify(arrayOfTitles));

    document.querySelector('.titleBar').value = "";
    document.querySelector('.textBar').value = "";

    numberOfNotes++;
    document.querySelector('.notesCounter').innerHTML = 'Current notes: ' + numberOfNotes;
    localStorage.setItem('numberOfNotes',String(numberOfNotes));

    exit();
}

function popNote(identifier)
{
    popupNote.style.display = "inherit";

    arrayOfTexts = JSON.parse(localStorage.getItem('texts'));
    arrayOfTitles = JSON.parse(localStorage.getItem('titles'));

    document.querySelector('.noteTitle').innerHTML = arrayOfTitles[identifier];
    document.querySelector('.noteText').innerHTML = arrayOfTexts[identifier];
}

function exitNote()
{
    popupNote.style.display = "none";
}

function clear2()
{
    document.querySelector('.notesCounter').innerHTML = 'Current notes: 0';
    localStorage.clear();
    noteGrid.innerHTML = '';
}