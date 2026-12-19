const containers = {
    soup: document.getElementById("soups"),
    main: document.getElementById("main-dishes"),
    starter: document.getElementById("starters"),
    drink: document.getElementById("drinks"),
    dessert: document.getElementById("desserts")
};

dishes.sort((a, b) => a.name.localeCompare(b.name, "ru"));

dishes.forEach(dish => {
    const card = document.createElement("div");
    card.className = "dish";
    card.dataset.dish = dish.keyword;
    card.dataset.kind = dish.kind;

    const image = document.createElement("img");
    image.src = dish.image;
    image.alt = dish.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `${dish.price} ₽`;

    const name = document.createElement("p");
    name.className = "name";
    name.textContent = dish.name;

    const weight = document.createElement("p");
    weight.className = "weight";
    weight.textContent = dish.count;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Добавить";

    card.append(image, price, name, weight, button);
    containers[dish.category].append(card);
});

document.querySelectorAll(".filters").forEach(filters => {
    const buttons = filters.querySelectorAll("button[data-kind]");
    const cards = filters.closest("section").querySelectorAll(".dish");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const activeKind = button.classList.contains("active")
                ? null
                : button.dataset.kind;

            buttons.forEach(filterButton => {
                const isActive = filterButton.dataset.kind === activeKind;
                filterButton.classList.toggle("active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });

            cards.forEach(card => {
                card.hidden = activeKind !== null && card.dataset.kind !== activeKind;
            });
        });
    });
});