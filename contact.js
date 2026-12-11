
// COPYRIGHT
const one = document.getElementById('one');
const year = new Date().getFullYear();

if (one) {
    one.textContent = `© ${year} Miguel Laguna Lawn Services. All Rights Reserved`;
}


// VALIDAR NOMBRE
const names = document.getElementById('name');

names.addEventListener('input', function () {

    this.value = this.value.replace(/[^\p{L}\s'-]/gu, '');

    if (this.value.trim().length < 3) {
        this.setCustomValidity('The name must have at least 3 characters.');
    }
    else if (this.value.trim().length > 30) {
        this.setCustomValidity('The name is too long.');
    }
    else {
        this.setCustomValidity('');
    }
    
});


// VALIDAR TELEFONO
const tel = document.getElementById('tel');

tel.addEventListener('input', function () {

    this.value = this.value.replace(/[^0-9]/g, '');

    if (this.value.length !== 10) {
        this.setCustomValidity('The number must have exactly 10 digits.');
    }
    else {
        this.setCustomValidity('');
    }
 
});


// VALIDAR MENSAJE
const message = document.getElementById('message');

message.addEventListener('input', function () {

    const texto = this.value.trim();

    if (texto.length < 10) {
        this.setCustomValidity('The message must have at least 10 characters.');
    }
    else if (texto.length > 100) {
        this.setCustomValidity('The message cannot exceed 100 characters.');
    }
    else {
        this.setCustomValidity('');
    }
    
});

document.querySelector('form').addEventListener('submit', () => {

    setTimeout(() => {
        names.value = '';
        tel.value = '';
        message.value = '';
    }, 4000);

});





// document.querySelector('button').addEventListener('submit', () => {
//     setTimeout(() => {
//         names.value = ' ';
//     }, 4000);
//     setTimeout(() => {
//         tel.value = ' ';
//     }, 4000);
//     setTimeout(() => {
//         message.value = ' ';
//     }, 4000);
// });
