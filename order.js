const selected = {
    soup: null,
    main: null,
    drink: null
};

const fields = {
    soup: "soup",
    main: "dish",
    drink: "drink"
};

function updateOrder() {
    let total = 0;
    let hasOrder = false;

    for (const category in selected) {
        const dish = selected[category];

        const text = document.querySelector(
            "#selected-" + category
        );

        const input = document.getElementById(fields[category]);

        if (dish) {
            text.textContent = dish.name + " " + dish.price + " ₽";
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

    document.querySelector("#empty-order").hidden = hasOrder;
    document.querySelector("#selected-dishes").hidden = !hasOrder;
    document.querySelector("#total-price").textContent = total + " ₽";
}

document.querySelectorAll(".dish button").forEach(button => {
    button.addEventListener("click", () => {
        const card = button.closest(".dish");

        const dish = dishes.find(
            item => item.keyword === card.dataset.dish
        );

        if (selected[dish.category]) {
            const previous = selected[dish.category];

            document.querySelector(
                `[data-dish="${previous.keyword}"]`
            ).classList.remove("selected");
        }

        selected[dish.category] = dish;
        card.classList.add("selected");

        updateOrder();
    });
});

document.querySelector(".order form").addEventListener("reset", () => {
    selected.soup = null;
    selected.main = null;
    selected.drink = null;

    document.querySelectorAll(".dish.selected").forEach(card => {
        card.classList.remove("selected");
    });

    updateOrder();
});