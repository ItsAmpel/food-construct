const containers = {
    soup: document.querySelector("#soups"),
    main: document.querySelector("#main-dishes"),
    drink: document.querySelector("#drinks")
};

dishes.sort((a, b) => a.name.localeCompare(b.name, "ru"));

dishes.forEach(dish => {
    const card = document.createElement("div");

    card.className = "dish";
    card.dataset.dish = dish.keyword;

    card.innerHTML = `
        <img src="${dish.image}" alt="${dish.name}">
        <p class="price">${dish.price} ₽</p>
        <p class="name">${dish.name}</p>
        <p class="weight">${dish.count}</p>
        <button type="button">Добавить</button>
    `;

    containers[dish.category].appendChild(card);
});