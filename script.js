// Приклад даних (у майбутньому можна підвантажувати з бази)
const heroes = [
    {
        name: "Михайло Грушевський",
        years: "1866–1934",
        description: "Історик, голова Центральної Ради.",
    },
    {
        name: "Леся Українка",
        years: "1871–1913",
        description: "Поетеса, драматург, громадська діячка."
    }
];

function renderHeroes(list) {
    const container = document.getElementById("heroes-list");
    container.innerHTML = "";
    list.forEach(hero => {
        const card = document.createElement("div");
        card.className = "hero-card";
        card.innerHTML = `<h2>${hero.name}</h2>
                          <p><strong>${hero.years}</strong></p>
                          <p>${hero.description}</p>`;
        container.appendChild(card);
    });
}

document.getElementById("search").addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = heroes.filter(hero =>
        hero.name.toLowerCase().includes(query)
    );
    renderHeroes(filtered);
});

renderHeroes(heroes);
