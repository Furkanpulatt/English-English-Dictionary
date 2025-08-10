const wordInput = document.getElementById('word');
const button = document.querySelector('button');
const translatedDiv = document.getElementById('translateDiv');
const title = document.getElementById('title');
const meaning = document.getElementById('meaning');
const audio = document.getElementById('audio');

async function fetchApi() {
    const word = wordInput.value.trim();

    if (!word) {
        alert("Lütfen bir kelime girin.");
        return;
    }

    translatedDiv.style.display = 'none';
    title.textContent = "Yükleniyor...";
    meaning.textContent = "";
    audio.src = "";
    audio.style.display = "none";

    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    
    try {
        const result = await fetch(url).then(res => res.json());
        console.log(result);

        if (result.title === "No Definitions Found") {
            title.textContent = "Kelime bulunamadı";
            meaning.textContent = "";
            audio.src = "";
            audio.style.display = "none";
            translatedDiv.style.display = "block";
        } else {
            translatedDiv.style.display = 'block';
            title.textContent = result[0].word;
            meaning.textContent = result[0].meanings[0].definitions[0].definition;

            if (result[0].phonetics && result[0].phonetics[0] && result[0].phonetics[0].audio) {
                audio.src = result[0].phonetics[0].audio;
                audio.style.display = "block";
            } else {
                audio.src = "";
                audio.style.display = "none";
            }
        }
    } catch (error) {
        console.error("API hatası:", error);
        title.textContent = "Bir hata oluştu";
        meaning.textContent = "";
        audio.style.display = "none";
        translatedDiv.style.display = "block";
    }
}

button.addEventListener('click', fetchApi);
