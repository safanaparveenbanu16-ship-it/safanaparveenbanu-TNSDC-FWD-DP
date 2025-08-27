// Smooth scroll to section

function scrollToSection(id) {

  document.getElementById(id).scrollIntoView({ behavior: "smooth" });

}

// Contact form alert

document.querySelector("form").addEventListener("submit", function(e) {

  e.preventDefault();

  alert("Message sent successfully!");

});