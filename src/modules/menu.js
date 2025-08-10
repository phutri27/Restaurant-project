import matcha from "../assets/matcha_latte.png";
import americano from "../assets/americano.jpg"
import icetea from  "../assets/ice tea.jpg"
import pesto from "../assets/pesto.jpg";
import lobster from "../assets/lobster.jpg";
import pizza from "../assets/pizza.jpg";

export class Menu{
    static drinks = [{
        name: "Matcha Latte",
        content: `Creamy, earthy matcha latte with vibrant green 
                color, smooth texture, and a naturally sweet, 
                calming flavor.`,
        img: matcha,
        price: 3
    },
   {
        name: "Americano",
        content: `Bold, smooth Americano with deep aroma, 
        rich espresso flavor, and a clean, refreshing coffee finish.`,
        img: americano,
        price: 2
    },
    {
        name: "Ice Tea",
        content: `Refreshing, chilled iced tea with crisp flavor, subtle sweetness, 
        and a light, thirst-quenching finish.`,
        img: icetea,
        price: 2.5
    },]

    static foods = [{
        name: "Pesto Pasta",
        content:`
        Fragrant pesto pasta with fresh basil, garlic, 
        Parmesan, and olive oil, offering a rich, savory flavor.`,
        img: pesto,
        price: 5
    },
    {
        name: "Magheritta Pizza",
        content:`
        Classic Margherita pizza with fresh mozzarella, ripe tomatoes,
        basil leaves, and a perfectly crisp, golden crust.`,
        img: pizza,
        price: 5
    },
{
        name: "Lobster Sandwich",
        content:`
        Succulent lobster sandwich with tender meat, creamy dressing, 
        crisp lettuce, and soft, buttery toasted bread.`,
        img: lobster,
        price: 5
    },]
    static createMenu(){
        const content  = document.querySelector("#content");
        content.textContent = '';
        const div = document.createElement("div");
        div.classList.add("menu-content");
        const name = document.createElement("h1");
        name.textContent = "Menu";

        const beverages = document.createElement("div");
        beverages.classList.add("beverages");
        beverages.textContent = "Beverages";
        Menu.drinks.forEach((drink)=>{
            const card = document.createElement("article");

            const drinkName = document.createElement("p");
            drinkName.classList.add("p1");
            drinkName.textContent = drink.name;

            const description = document.createElement("p");
            description.classList.add("p2");
            description.textContent = drink.content;

            const image = document.createElement("img");
            image.src = drink.img;

            const price = document.createElement("p");
            price.classList.add("p3");
            price.textContent = drink.price + "$";
            
            card.append(drinkName, description, image, price);
            beverages.appendChild(card);
        })

        const food = document.createElement("div");
        food.classList.add("food");
        food.textContent = "Food";
        Menu.foods.forEach((elem) => {
            const card = document.createElement("article");

            const foodName = document.createElement("p");
            foodName.classList.add("p1");
            foodName.textContent = elem.name;

            const description = document.createElement("p");
            description.classList.add("p2");
            description.textContent = elem.content;

            const image = document.createElement("img");
            image.src = elem.img;

            const price = document.createElement("p");
            price.classList.add("p3")
            price.textContent = elem.price + "$";
            
            card.append(foodName, description, image, price);
            food.appendChild(card);
        })

        div.appendChild(name);
        div.appendChild(beverages);
        div.appendChild(food);
        content.appendChild(div);
    }
}