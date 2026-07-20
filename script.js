const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");

const word = document.getElementById("word");
const phonetic = document.getElementById("phonetic");
const partOfSpeech = document.getElementById("partOfSpeech");
const definition = document.getElementById("definition");
const example = document.getElementById("example");
const synonyms = document.getElementById("synonyms");
const error = document.getElementById("error");

const audio = document.getElementById("audio");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const searchWord = input.value.trim();

    if(searchWord){

        fetchWord(searchWord);

    }

});

async function fetchWord(searchWord){

    clearResults();

    try{

        const response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${searchWord}`
        );

        if(!response.ok){

            throw new Error("Word not found.");

        }

        const data = await response.json();

        displayWord(data[0]);

    }

    catch(err){

        error.textContent = err.message;

    }

}

function displayWord(data){

    word.textContent = data.word;

    phonetic.textContent =
        "Pronunciation: " +
        (data.phonetic || "Not available");

    const meaning = data.meanings[0];

    partOfSpeech.textContent =
        "Part of Speech: " +
        meaning.partOfSpeech;

    definition.textContent =
        "Definition: " +
        meaning.definitions[0].definition;

    example.textContent =
        "Example: " +
        (meaning.definitions[0].example || "No example available");

    if(meaning.definitions[0].synonyms.length > 0){

        synonyms.textContent =
            "Synonyms: " +
            meaning.definitions[0].synonyms.join(", ");

    }else{

        synonyms.textContent =
            "Synonyms: None";

    }

    if(data.phonetics.length > 0 &&
       data.phonetics[0].audio !== ""){

        audio.src = data.phonetics[0].audio;

        audio.hidden = false;

    }

}

function clearResults(){

    word.textContent = "";
    phonetic.textContent = "";
    partOfSpeech.textContent = "";
    definition.textContent = "";
    example.textContent = "";
    synonyms.textContent = "";
    error.textContent = "";

    audio.hidden = true;
    audio.src = "";

}