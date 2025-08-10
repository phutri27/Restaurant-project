import "./style/styles.css";
import {Home, Menu, Contact} from "./modules/loadPage.js"

document.querySelector(".home").addEventListener("click", (e) => {
    Home.createHome();
})

document.querySelector(".menu").addEventListener("click", () => {
    Menu.createMenu();
})

document.querySelector(".contact").addEventListener("click", () => {
    Contact.createContact();
})
