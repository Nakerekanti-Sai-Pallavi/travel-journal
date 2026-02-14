const saveBtn = document.getElementById("saveMemory");
const container = document.getElementById("journalContainer");
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");

const placeInput = document.getElementById("place");
const dateInput = document.getElementById("date");
const descInput = document.getElementById("description");
const moodInput = document.getElementById("mood");

let memories = JSON.parse(localStorage.getItem("memories")) || [];

/* Image preview */
imageInput.addEventListener("change", () => {
    const reader = new FileReader();
    reader.onload = e => {
        preview.src = e.target.result;
        preview.style.display = "block";
    };
    if (imageInput.files[0]) reader.readAsDataURL(imageInput.files[0]);
});

/* Save memory */
saveBtn.addEventListener("click", () => {
    if (!placeInput.value) {
        alert("Destination required");
        return;
    }

    memories.push({
        id: Date.now(),
        place: placeInput.value,
        date: dateInput.value,
        description: descInput.value,
        mood: moodInput.value,
        image: preview.src
    });

    localStorage.setItem("memories", JSON.stringify(memories));
    render();
    clearForm();
});

/* Render memories */
function render() {
    container.innerHTML = "";
    memories.forEach(m => {
        const card = document.createElement("div");
        card.className = `card ${m.mood}`;
        card.innerHTML = `
            <span class="deleteBtn" onclick="removeMemory(${m.id})">✖</span>
            ${m.image ? `<img src="${m.image}">` : ""}
            <h3>${m.place}</h3>
            <small>${m.date}</small>
            <p>${m.description}</p>
        `;
        container.appendChild(card);
    });
}

function removeMemory(id) {
    memories = memories.filter(m => m.id !== id);
    localStorage.setItem("memories", JSON.stringify(memories));
    render();
}

function clearForm() {
    placeInput.value = "";
    dateInput.value = "";
    descInput.value = "";
    preview.style.display = "none";
}

/* Auto slider */
const slides = document.getElementById("slides");
let index = 0;

setInterval(() => {
    index++;
    if (index > slides.children.length - 4) index = 0;
    slides.style.transform = `translateX(-${index * 25}%)`;
}, 3000);

render();