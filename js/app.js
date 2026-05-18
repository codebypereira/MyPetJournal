const STORAGE_KEY = "mypetjournal_pets";


const petForm = document.getElementById("petForm");

if (petForm) {
    petForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const pet = {
            id: Date.now(),

            name: document
                .getElementById("name")
                .value,

            species: document
                .getElementById("species")
                .value,

            birthDate: document
                .getElementById("birthDate")
                .value,

            notes: document
                .getElementById("notes")
                .value,

            weight: document
                .getElementById("weight")
                .value
        };

        const pets =
            JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || [];

        pets.push(pet);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(pets)
        );

        alert("Animal adicionado com sucesso!");

        
        petForm.reset();
    });
}


const petList =
    document.getElementById("petList");

if (petList) {
    renderPets();
}

function renderPets() {

    const pets =
        JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        ) || [];

    petList.innerHTML = "";

    if (pets.length === 0) {
        petList.innerHTML =
            "<p>Nenhum animal registado.</p>";
        return;
    }

    pets.forEach((pet) => {

        const card =
            document.createElement("div");

        card.className = "pet-card";

        card.innerHTML = `
            <h3>${pet.name}</h3>

            <p>
                <strong>Espécie:</strong>
                ${pet.species}
            </p>

            <p>
                <strong>Nascimento:</strong>
                ${pet.birthDate}
            </p>

            <p>
                <strong>Peso:</strong>
                ${pet.weight} kg
            </p>

            <p>
                <strong>Notas:</strong>
                ${pet.notes || "Sem notas"}
            </p>

            <button
                class="share-btn"
                onclick="sharePet(
                    '${pet.name}',
                    '${pet.notes}'
                )"
            >
                Partilhar
            </button>
        `;

        petList.appendChild(card);
    });
}


const resetBtn =
    document.getElementById("resetBtn");

if (resetBtn) {

    resetBtn.addEventListener(
        "click",
        function () {

            const confirmReset =
                confirm(
                    "Apagar todos os registos?"
                );

            if (confirmReset) {

                localStorage.removeItem(
                    STORAGE_KEY
                );

                renderPets();
            }
        }
    );
}

const name = document.getElementById("name");

name.addEventListener("invalid", () => {
    name.setCustomValidity("O seu pet tem um nome, né?");
});

name.addEventListener("change", () => {
    name.setCustomValidity("");
});

const species = document.getElementById("species");

species.addEventListener("invalid", () => {
    species.setCustomValidity("Escolhe a espécie do teu pet!");
});

species.addEventListener("change", () => {
    species.setCustomValidity("");
});

async function sharePet(
    name,
    notes
) {

    if (navigator.share) {

        try {

            await navigator.share({
                title: "MyPetJournal",
                text:
                    `Animal: ${name}\n\n` +
                    `Notas: ${notes}`
            });

        } catch (error) {
            console.log(
                "Erro ao partilhar",
                error
            );
        }

    } else {

        alert(
            "Partilha não suportada neste dispositivo."
        );
    }
}