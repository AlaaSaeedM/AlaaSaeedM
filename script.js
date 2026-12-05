const projectCards = document.querySelectorAll(".project-card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.remove("hidden");
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

projectCards.forEach((card) => {
    card.classList.add("hidden");
    observer.observe(card);
});
const emailLink = document.getElementById("emailLink");
const myEmail = "alaasaeedmohamed243@gmail.com";

if (emailLink) {
    emailLink.addEventListener("click", (e) => {
        e.preventDefault();
        navigator.clipboard.writeText(myEmail);
        emailLink.textContent = "Copied: " + myEmail;
        setTimeout(() => {
            emailLink.textContent = "Email";
        }, 3000);
    });
}