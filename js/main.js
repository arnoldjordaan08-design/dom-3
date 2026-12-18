let rotated = false;
const form = document.getElementById("login-form");
const modal = document.getElementById("errorModal");

modal.style.display = "none";

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("uname").value;
    const password = document.getElementById("pwd").value;

    if (uname.value === 'arnold' && pwd.value === 'dizzy8') {
        alert("Login successful!");
        window.location.href='index.html'
    } else {
    document.querySelector(".modal").style.display = "block";
}

});

// Close modal 
function dismissModal() {
  modal.style.display = "none";
}

//const sidebar = document.querySelector(".nav-sidebar");
//const navLinks = document.querySelectorAll(".nav-main");
//const toggleBtn = document.querySelector(".btn-toggle-nav");


function toggleNav() {
  let btnnavbar = document.querySelector('.btn-toggle-nav');
  btnnavbar.style.display = 'inline-block';
btnnavbar.style.transition = 'transform 0.1s ease';

   rotated = !rotated;
  btnnavbar.style.transform = rotated ? 'rotate(90deg)' : 'rotate(0deg)'; 

  let side = document.querySelector('.nav-sidebar');
  side.style.transition = 'width 0.3s ease';
  if (rotated) {
    side.style.width = '50px'
    links.style.opacity = '10';
  }else{
    side.style.width = '272px'
    links.style.opacity = '0.1';
}
}