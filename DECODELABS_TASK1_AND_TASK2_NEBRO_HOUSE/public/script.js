const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click",function(){
    navLinks.classList.toggle("show");
});

const heroButton = document.querySelector(".hero-button");
heroButton.addEventListener("click",function(event){
    event.preventDefault();
    const message = document.createElement("div");
    message.textContent = "Thank you for your interest! Please contact us through our social media channels to plan your visit.";
    message.classList.add("message");
    document.body.appendChild(message);
    setTimeout(function(){
        message.remove();

        document.querySelector("#contact").scrollIntoView({behavior: "smooth"});
    },2000);
});

const contactForm = document.querySelector("#contact-form");
contactForm.addEventListener("submit",function(event){
    event.preventDefault();
    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message").value;

    const data = {
        name: name,
        email: email,
        message: message
    };

    fetch("/api/messages", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        
        body: JSON.stringify(data)
        
        
    })
    .then(function(response){
        return response.json();
    })

    .then(function(result){
        const formResponse = document.querySelector("#form-response");
        formResponse.textContent = result.message;

        if(result.success){
            formResponse.style.color = "green";
            contactForm.reset();
        }
        else{
            formResponse.style.color = "red";
        }
    })

    .catch(function(error){
        const formResponse = document.querySelector("#form-response");

        formResponse.textContent = "An error occurred while submitting the form. Please try again later.";
        formResponse.style.color = "red";

        console.error("Error submitting form:", error);
    })

});