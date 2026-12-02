let ovy = document.getElementById("ovy");

const buy1 = document.getElementById("buy1");
const buy2 = document.getElementById("buy2");
const buy3 = document.getElementById("buy3");
const buy4 = document.getElementById("buy4");
const buy5 = document.getElementById("buy5");
const buy6 = document.getElementById("buy6");
const panier = document.querySelector('.panier');

buy1.addEventListener('mouseover', () => {
    buy1.classList.add('btnhover');
})
buy1.addEventListener('mouseout', () => {
    buy1.classList.remove('btnhover');
})

buy2.addEventListener('mouseover', () => {
    buy2.classList.add('btnhover');
})
buy2.addEventListener('mouseout', () => {
    buy2.classList.remove('btnhover');
})

buy3.addEventListener('mouseover', () => {
    buy3.classList.add('btnhover');
})
buy3.addEventListener('mouseout', () => {
    buy3.classList.remove('btnhover');
})

buy4.addEventListener('mouseover', () => {
    buy4.classList.add('btnhover');
})
buy4.addEventListener('mouseout', () => {
    buy4.classList.remove('btnhover');
})

buy5.addEventListener('mouseover', () => {
    buy5.classList.add('btnhover');
})
buy5.addEventListener('mouseout', () => {
    buy5.classList.remove('btnhover');
})

buy6.addEventListener('mouseover', () => {
    buy6.classList.add('btnhover');
})
buy6.addEventListener('mouseout', () => {
    buy6.classList.remove('btnhover');
})



buy1.addEventListener('click', () => {
    panier.classList.add('show-panier');

})
buy2.addEventListener('click', () => {
    panier.classList.add('show-panier');

})
buy3.addEventListener('click', () => {
    panier.classList.add('show-panier');

})
buy4.addEventListener('click', () => {
    panier.classList.add('show-panier');

})
buy5.addEventListener('click', () => {
    panier.classList.add('show-panier');

})
buy6.addEventListener('click', () => {
    panier.classList.add('show-panier');

})
const btn1 = document.getElementById('btn-1');
const btn2 = document.getElementById('btn-2');
btn1.addEventListener('click', function () {
    panier.style.display = 'none';
})
btn2.addEventListener('click', function () {
    panier.style.display = 'none';
})

const myform = document.getElementById('myform');

myform.addEventListener('submit', function (e) {
    const userName = document.getElementById('username');
    const myRegex = /^[a-zA-Z-_\s]+$/;
    const userMail = document.getElementById('usermail');
    const userNumber = document.getElementById('usernumber');
    const regex = /^[0-9\s]+$/;
    const reservationDate = document.getElementById('reserve');
    if (userName.value.trim() == "") {
        const Error = document.getElementById('error');
        Error.innerHTML = "Please,enter your name!";
        Error.classList.add('error');
        e.preventDefault();
    }

    else if (myRegex.test(userName.value) == false) {
        const Error = document.getElementById('error');
        Error.innerHTML = "The name shouldn't contain neither numbers nor special characters!";
        Error.classList.add('error');
        e.preventDefault();
    }

    else if (userName.value.length > 6 || userName.value.length < 6) {
        const Error = document.getElementById('error');
        Error.innerHTML = "The name should contain six characters";
        Error.classList.add('error');
        e.preventDefault();
    }
    else {
        const Error = document.getElementById('error');
        Error.textContent = "";
    }


    if (userMail.value.trim() == "") {
        const errors = document.getElementById('errors');
        errors.innerHTML = "You forget your email!";
        errors.classList.add('error');
        e.preventDefault();
    }
    else {
        const errors = document.getElementById('errors');
        errors.textContent = "";
    }


    if (userNumber.value.trim() == "") {
        const myError = document.getElementById('myerror');
        myError.innerHTML = "Please, enter your phone number!";
        myError.classList.add('error');
        e.preventDefault();
    }
    else if (regex.test(userNumber.value) == false) {
        const myError = document.getElementById('myerror');
        myError.innerHTML = "The number should just contain numbers";
        myError.classList.add('error');
        e.preventDefault();
    }
    else if (userNumber.value.length < 10 || userNumber.value.length > 10) {
        const myError = document.getElementById('myerror');
        myError.innerHTML = "The number should contain 10 numbers";
        myError.classList.add('error');
        e.preventDefault();
    }
    else {
        const myError = document.getElementById('myerror');
        myError.textContent = "";
    }


    if (reservationDate.value == "") {
        const dateError = document.getElementById('dateError');
        dateError.innerHTML = "You forget the date!";
        dateError.classList.add('error');
        e.preventDefault();
    }
    else {
        const dateError = document.getElementById('dateError');
        dateError.textContent = "";
    }

});
const mousemove = document.querySelector('.mousemove');

window.addEventListener('mousemove', (e) => {


})

// const title1 = document.getElementById('title1');
// title1.addEventListener('scroll', () => {
//     title1.classList.add('show-title');
// })


//------max-width=700px----

const menu = document.querySelector(".menu");
const showMenu = document.getElementById("showMenu");
const logo = document.querySelector('.logo');

menu.addEventListener('click', function () {
    menu.style.display = 'none';
    menu.style.marginLeft = '0px';
    showMenu.style.visibility = 'visible';
    showMenu.style.marginLeft = '530px';
    logo.style.color = '#27ae60';
})
showMenu.addEventListener('click', function () {
    menu.style.display = 'block';
    logo.style.color = '#fff';
})
window.addEventListener('scroll', function () {
    menu.style.display = 'none';
    menu.style.marginLeft = '0px';
    showMenu.style.visibility = 'visible';
    showMenu.style.marginLeft = '530px';
    logo.style.color = '#27ae60';
})





