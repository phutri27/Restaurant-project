export class Contact{
    static createContact(){
        const content  = document.querySelector("#content");
        content.textContent = '';
        const div = document.createElement("div");
        div.classList.add("contact-content");
        const contact = document.createElement("div");
        contact.textContent = "Contact us";

        const phoneNumber = document.createElement("div");
        phoneNumber.innerHTML = `
        Phone Number:
        +555 123 4566
        `;

        const email = document.createElement("div");
        email.innerHTML = `
        Our Email: 
        phuCoffee@gmail.com
        `;
        
        div.append(contact, phoneNumber, email);
        content.appendChild(div);
    }
}