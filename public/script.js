const input = document.getElementById('input');
const greet = document.getElementById('greet')

function response(){
    if(input.value){
        greet.textContent = `Hello ${input.value}`
    }
}