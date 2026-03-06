
function scrollProjects(){
document.getElementById("projects").scrollIntoView({
behavior:"smooth"
});
}

function projectAlert(name){
alert(name + " project created during my Web Development Internship.");
}

document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault();

document.getElementById("msg").innerText =
"Message sent successfully! Thank you for contacting.";

});