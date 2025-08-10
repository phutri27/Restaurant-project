export class Home{

    static createHome(){
        const content  = document.querySelector("#content");
        content.textContent = '';
        const div = document.createElement("div");
        div.classList.add("home-style");
        const name = document.createElement("h1");
        name.textContent = "Phu Coffee Shop";

        const description = document.createElement("p");
        description.id = "description"
        description.textContent = `
        Phu Coffee Shop has the best coffee and food, 
        making it a must-visit spot for anyone who appreciates 
        quality and comfort. Each cup of coffee is brewed with 
        freshly roasted beans, delivering rich aromas and bold 
        flavors that keep customers coming back for more. 
        The food menu is equally impressive, offering a variety 
        of delicious dishes made with fresh, locally sourced 
        ingredients
        `;

        const hoursDiv = document.createElement("div");
        const hours = document.createElement ("h2")
        const hoursContent = document.createElement("div");
        hours.textContent = "Hours";
        hoursContent.innerHTML = `
        <p>Sunday: 8am - 8pm</p>
        <p>Monday: 6am - 6pm</p>
        <p>Tuesday: 6am - 6pm</p>
        <p>Wednesday: 6am - 6pm</p>
        <p>Thursday: 6am - 10pm</p>
        <p>Friday: 6am - 10pm</p>
        <p>Saturday: 8am - 10pm</p>
        `
        hoursDiv.classList.add("hours-div");
        hoursDiv.appendChild(hours)
        hoursDiv.appendChild(hoursContent);

        const location = document.createElement("div");
        location.classList.add("location")
        location.innerHTML = `
        <h2>Location</h2>
        <p>39 Yen Lang</p>
        `;

        div.appendChild(name);
        div.appendChild(description);
        div.appendChild(hoursDiv);
        div.appendChild(location);
        content.appendChild(div);
    }
    
}