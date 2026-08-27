// Dynamic Greeting in the About Section
window.addEventListener('DOMContentLoaded', () => {
    const aboutSection = document.querySelector('#about');
    const greetingElement = document.createElement('p');
    
    const hours = new Date().getHours();
    let greeting = "Welcome to my portfolio!";
    
    if (hours < 12) {
        greeting = "Good morning! Thanks for stopping by.";
    } else if (hours < 18) {
        greeting = "Good afternoon! Thanks for stopping by.";
    } else {
        greeting = "Good evening! Thanks for stopping by.";
    }
    
    greetingElement.textContent = greeting;
    greetingElement.style.fontWeight = "bold";
    greetingElement.style.color = "#ff9500";
    greetingElement.style.marginTop = "10px";
    
    aboutSection.appendChild(greetingElement);
});

// Interactive Alert for Contact Info
const contactSection = document.querySelector('#contact');
contactSection.addEventListener('click', () => {
    console.log("Contact section clicked!");
});
