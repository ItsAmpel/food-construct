const dishes = [
    // Супы
    {keyword: "borscht", name: "Борщ", price: 250, category: "soup", count: "300 г", image: "images/борщ.jpg", kind: "meat"},
    {keyword: "chicken_soup", name: "Куриный суп", price: 220, category: "soup", count: "300 г", image: "images/куриный_суп.png", kind: "meat"},
    {keyword: "mushroom_soup", name: "Грибной суп", price: 240, category: "soup", count: "300 г", image: "images/грибной%20суп.jpg", kind: "veg"},
    {keyword: "salmon_soup", name: "Суп с лососем", price: 350, category: "soup", count: "300 г", image: "images/salmon_soup.jpg", kind: "fish"},
    {keyword: "fish_soup", name: "Уха", price: 290, category: "soup", count: "300 г", image: "images/fish_soup.jpg", kind: "fish"},
    {keyword: "gazpacho", name: "Гаспачо", price: 195, category: "soup", count: "350 г", image: "images/gazpacho.jpg", kind: "veg"},

    // Главные блюда
    {keyword: "chicken_cutlet", name: "Куриная котлета с пюре", price: 320, category: "main", count: "350 г", image: "images/котлета_с_пюре.png", kind: "meat"},
    {keyword: "pasta", name: "Паста с овощами", price: 290, category: "main", count: "280 г", image: "images/Паста%20с%20овощами.jpg", kind: "veg"},
    {keyword: "buckwheat", name: "Гречка с грибами", price: 210, category: "main", count: "250 г", image: "images/гречка%20с%20грибами.jpg", kind: "veg"},
    {keyword: "salmon_rice", name: "Лосось с рисом", price: 450, category: "main", count: "350 г", image: "images/salmon_rice.jpg", kind: "fish"},
    {keyword: "fried_fish", name: "Рыба с картофелем", price: 370, category: "main", count: "350 г", image: "images/fried_fish.jpg", kind: "fish"},
    {keyword: "beef_goulash", name: "Гуляш с пюре", price: 390, category: "main", count: "350 г", image: "images/beef_goulash.jpg", kind: "meat"},

    // Салаты и стартеры
    {keyword: "tuna_salad", name: "Салат с тунцом", price: 350, category: "starter", count: "250 г", image: "images/tuna_salad.jpg", kind: "fish"},
    {keyword: "caesar_salad", name: "Цезарь с курицей", price: 320, category: "starter", count: "220 г", image: "images/caesar_salad.jpg", kind: "meat"},
    {keyword: "greek_salad", name: "Греческий салат", price: 230, category: "starter", count: "200 г", image: "images/greek_salad.jpg", kind: "veg"},
    {keyword: "caprese", name: "Капрезе", price: 290, category: "starter", count: "235 г", image: "images/caprese.jpg", kind: "veg"},
    {keyword: "fries", name: "Картофель фри", price: 180, category: "starter", count: "200 г", image: "images/fries.jpg", kind: "veg"},
    {keyword: "vegetable_salad", name: "Овощной салат", price: 190, category: "starter", count: "200 г", image: "images/vegetable_salad.jpg", kind: "veg"},

    // Напитки
    {keyword: "orange_juice", name: "Апельсиновый сок", price: 120, category: "drink", count: "300 мл", image: "images/апельсиновый%20сок.jpg", kind: "cold"},
    {keyword: "apple_juice", name: "Яблочный сок", price: 90, category: "drink", count: "300 мл", image: "images/яблочный%20сок.jpg", kind: "cold"},
    {keyword: "carrot_juice", name: "Морковный сок", price: 110, category: "drink", count: "300 мл", image: "images/морковный%20сок.jpg", kind: "cold"},
    {keyword: "cappuccino", name: "Капучино", price: 180, category: "drink", count: "300 мл", image: "images/cappuccino.jpg", kind: "hot"},
    {keyword: "green_tea", name: "Зелёный чай", price: 100, category: "drink", count: "300 мл", image: "images/green_tea.jpg", kind: "hot"},
    {keyword: "black_tea", name: "Чёрный чай", price: 90, category: "drink", count: "300 мл", image: "images/black_tea.jpg", kind: "hot"},

    // Десерты
    {keyword: "brownie", name: "Брауни", price: 150, category: "dessert", count: "80 г", image: "images/brownie.jpg", kind: "small"},
    {keyword: "macaron", name: "Макарон", price: 100, category: "dessert", count: "40 г", image: "images/macaron.jpg", kind: "small"},
    {keyword: "ice_cream", name: "Мороженое", price: 120, category: "dessert", count: "80 г", image: "images/ice_cream.jpg", kind: "small"},
    {keyword: "cheesecake", name: "Чизкейк", price: 250, category: "dessert", count: "150 г", image: "images/cheesecake.jpg", kind: "medium"},
    {keyword: "chocolate_cake", name: "Шоколадный торт", price: 270, category: "dessert", count: "150 г", image: "images/chocolate_cake.jpg", kind: "medium"},
    {keyword: "donuts", name: "Пончики (3 штуки)", price: 410, category: "dessert", count: "300 г", image: "images/donuts.jpg", kind: "large"}
];