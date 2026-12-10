var inputfna = document.getElementById('fna')
var inputlna = document.getElementById('lna')
var inputemail = document.getElementById('email')
var inputpass = document.getElementById('pass')
var btnsend = document.getElementById('send')


btnsend.addEventListener('click' , send)
function send () {
    if(inputemail.value === '' || inputfna.value === '' || inputlna.value === '' ||
        inputpass.value === ''
    ){alert('error');}
    else{
        localStorage.setItem('fna' , inputfna.value)
        localStorage.setItem('lna' , inputlna.value)
        localStorage.setItem('email' , inputemail.value)
        localStorage.setItem('pass' , inputpass.value)
setTimeout(() => {
    location = 'login.html'
},1000)
    }
}
