function sendEmail() {    
    const templateParams = {
        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        subject: document.querySelector("#subject").value,
        message: document.querySelector("#message").value,
    };
    const serviceID = "service_z3kph12";      
    const templateID = "template_sw9bruj";    

    emailjs.send(serviceID,templateID,templateParams
    )
    .then(() => alert("Email sent!")).catch(() => alert("Email not sent!"));
}