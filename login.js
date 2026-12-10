var inputemail = document.getElementById('in-email')
var inputpass = document.getElementById('in-pass')
var btnsend = document.getElementById('send')
var emstorage = localStorage.getItem('email')
var passtorage = localStorage.getItem('pass')

btnsend.addEventListener('click' , send)
function send() {
    if(inputemail.value === emstorage && inputpass.value === passtorage){
        setTimeout(() => {
            location = 'index.html'
        },1000)
    }
    else{
        alert('error')
    }
}