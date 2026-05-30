const pets = [
{
    name: "Bruno",
    age: "2 Years",
    breed: "Labrador",
    location: "Delhi",
    type: "Dog",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=900"
},
{
    name: "Milo",
    age: "1 Year",
    breed: "Persian Cat",
    location: "Mumbai",
    type: "Cat",
    image: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=900"
},
{
    name: "Snow",
    age: "3 Years",
    breed: "Rabbit",
    location: "Pune",
    type: "Rabbit",
    image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=900"
},
{
    name: "Rio",
    age: "1 Year",
    breed: "Parrot",
    location: "Jaipur",
    type: "Bird",
    image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=900"
}
];

let currentIndex = 0;

let matches =
JSON.parse(localStorage.getItem("petinder_matches")) || [];

let passed = 0;

const petImage = document.getElementById("petImage");
const petName = document.getElementById("petName");
const petInfo = document.getElementById("petInfo");
const petType = document.getElementById("petType");

const detailName = document.getElementById("detailName");
const detailAge = document.getElementById("detailAge");
const detailBreed = document.getElementById("detailBreed");
const detailLocation = document.getElementById("detailLocation");

const matchHistory = document.getElementById("matchHistory");

const matchCount = document.getElementById("matchCount");
const likedStat = document.getElementById("likedStat");
const passedStat = document.getElementById("passedStat");

const matchPopup = document.getElementById("matchPopup");

function loadPet() {

    const pet = pets[currentIndex];

    petImage.src = pet.image;
    petName.textContent = pet.name;

    petInfo.textContent =
    `${pet.age} • ${pet.breed} • ${pet.location}`;

    petType.textContent = pet.type;

    detailName.textContent = pet.name;
    detailAge.textContent = pet.age;
    detailBreed.textContent = pet.breed;
    detailLocation.textContent = pet.location;
}

function updateStats() {

    matchCount.textContent = matches.length;

    likedStat.textContent = matches.length;

    passedStat.textContent = passed;
}

function renderHistory() {

    if(matches.length === 0){

        matchHistory.innerHTML =
        "<div class='empty-state'>No matches yet ❤️</div>";

        return;
    }

    matchHistory.innerHTML = "";

    matches.forEach(pet => {

        const item = document.createElement("div");

        item.classList.add("match-item");

        item.innerHTML =
        `❤️ ${pet.name} (${pet.type})`;

        matchHistory.appendChild(item);
    });
}

function showPopup() {

    matchPopup.classList.add("show");

    setTimeout(() => {

        matchPopup.classList.remove("show");

    }, 1500);
}

function nextPet() {

    currentIndex++;

    if(currentIndex >= pets.length){

        currentIndex = 0;
    }

    loadPet();
}

document
.getElementById("likeBtn")
.addEventListener("click", () => {

    const pet = pets[currentIndex];

    matches.push(pet);

    localStorage.setItem(
        "petinder_matches",
        JSON.stringify(matches)
    );

    updateStats();

    renderHistory();

    showPopup();

    nextPet();
});

document
.getElementById("passBtn")
.addEventListener("click", () => {

    passed++;

    updateStats();

    nextPet();
});

document
.getElementById("resetBtn")
.addEventListener("click", () => {

    matches = [];

    passed = 0;

    localStorage.removeItem("petinder_matches");

    updateStats();

    renderHistory();
});

document
.getElementById("themeToggle")
.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");
});

loadPet();

updateStats();

renderHistory();