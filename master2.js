const offers = document.querySelector('.offers-items');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;

function slide(to) {
  const total = offers.children.length;
  index = (index + to + total) % total;
  offers.style.transform = `translateX(-${index * 100}%)`;
}

next.onclick = () => slide(1);
prev.onclick = () => slide(-1);
setInterval(() => slide(1), 5000);
// =================================================
// =================================================
var menuItems = [
    { name: "LASAL CHEESE", price: "$18.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food1.png"},
    { name: "JUMBO CRAB SHRIMP", price: "$24.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food2.png"},
    { name: "KOKTAIL JUICE", price: "$12.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food3.png"},
    { name: "CAPO STEAK", price: "$60.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food4.png"},
    { name: "ORGANIC FRUIT SALAD", price: "$8.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food5.png"},
    { name: "CHEESE PIZZA", price: "$18.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food6.png"},
    { name: "KOFTA MEAT", price: "$40.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food7.jpeg"},
    { name: "SPANISH PIES", price: "$14.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food8.jpeg"},
    { name: "CHEESE TOST", price: "$6.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food9.jpeg"},
    { name: "FRUIT SALAD", price: "$14.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food10.jpeg"},
    { name: "CHICKEN SHAWARMA", price: "$20.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food11.jpeg"},
    { name: "MEGA CHEESE PIZZA", price: "$30.00", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.", image: "./img/food12.jpeg"}
];





const leftMenu = document.getElementById("leftMenu");
const rightMenu = document.getElementById("rightMenu");

// أول 6 عناصر
for (let i = 0; i < 6; i++) {
    leftMenu.innerHTML += `
        <div class="menu-item">
            <img src="${menuItems[i].image}" alt="">
            <div>
                <h3>${menuItems[i].name} <span>${menuItems[i].price}</span></h3>
                <p>${menuItems[i].description}</p>
            </div>
        </div>
    `;
}

// آخر 6 عناصر
for (let i = 6; i < 12; i++) {
    rightMenu.innerHTML += `
        <div class="menu-item">
            <img src="${menuItems[i].image}" alt="">
            <div>
                <h3>${menuItems[i].name} <span>${menuItems[i].price}</span></h3>
                <p>${menuItems[i].description}</p>
            </div>
        </div>
    `;
}
// ====================================================
// ========================================================

// Select elements
document.addEventListener("DOMContentLoaded", function() {

  /* ===== FIX BtnClose ERROR ===== */
  var BtnClose = document.getElementById("BtnClose");
  if (BtnClose) {
    BtnClose.addEventListener("click", function () {
      // كودك القديم زي ما هو (لو كان موجود)
    });
  }
  /* ============================= */

  document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();

    var nameError = document.getElementById("name-error");
    var emailError = document.getElementById("email-error");
    var subjectError = document.getElementById("subject-error");
    var messageError = document.getElementById("message-error");

    // Reset errors
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    var valid = true;

    // Name Validation
    if (name === "") {
      nameError.textContent = "Please enter your name.";
      valid = false;
    } else if (name.length < 3 || name.length > 15) {
      nameError.textContent = "Name must be 3–15 characters.";
      valid = false;
    }

    // Email Validation
    if (email === "") {
      emailError.textContent = "Please enter your email.";
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      emailError.textContent = "Please enter a valid email.";
      valid = false;
    }

    // Subject Validation
    if (subject !== "" && subject.length < 3) {
      subjectError.textContent = "Subject must be at least 3 characters.";
      valid = false;
    }

    // Message Validation
    if (message !== "" && message.length < 5) {
      messageError.textContent = "Message must be at least 5 characters.";
      valid = false;
    }

    // Submit success
    if (valid) {
      alert("Form submitted successfully!");
      document.getElementById("contactForm").reset();
    }
  });
});