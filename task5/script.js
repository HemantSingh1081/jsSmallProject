const textarea = document.getElementById("textInput");
const counter = document.getElementById("count");
textarea.addEventListener("input",function(){
    counter.textContent = textarea.value.length;
})
