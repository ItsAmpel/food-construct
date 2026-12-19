const selected = {
    soup: null,
    main: null,
    starter: null,
    drink: null,
    dessert: null
};

const fields = {
    soup: "soup",
    main: "dish",
    starter: "starter",
    drink: "drink",
    dessert: "dessert"
};

const orderForm = document.querySelector(".order form");
const dishCards = document.querySelectorAll(".dish");

function updateOrder() {
    let total = 0;
    let hasOrder = false;

    for (const [category, dish] of Object.entries(selected)) {
        const text = document.getElementById(`selected-${category}`);
        const input = document.getElementById(fields[category]);

        if (dish) {
            text.textContent = `${dish.name} ${dish.price} ₽`;
            input.value = dish.keyword;
            total += dish.price;
            hasOrder = true;
        } else {
            text.textContent = category === "drink"
                ? "Напиток не выбран"
                : "Блюдо не выбрано";
            input.value = "";
        }
    }

    document.getElementById("empty-order").hidden = hasOrder;
    document.getElementById("selected-dishes").hidden = !hasOrder;
    document.getElementById("total-price").textContent = `${total} ₽`;

    dishCards.forEach(card => {
        const isSelected = Object.values(selected).some(
            dish => dish?.keyword === card.dataset.dish
        );
        card.classList.toggle("selected", isSelected);
    });
}

dishCards.forEach(card => {
    card.querySelector("button").addEventListener("click", () => {
        const dish = dishes.find(item => item.keyword === card.dataset.dish);
        selected[dish.category] = dish;
        updateOrder();
    });
});

orderForm.addEventListener("reset", () => {
    for (const category of Object.keys(selected)) {
        selected[category] = null;
    }

    updateOrder();
});