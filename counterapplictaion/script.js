function decrease(){
    var count = document.getElementById("count");
    var value = parseInt(count.innerText);
    value--;
    count.innerText = value;

}
function increase(){
    var count = document.getElementById("count");
    var value = parseInt(count.innerText);
    value++;
    count.innerText = value;
}
function reset(){
    var count = document.getElementById("count");
    count.innerText = 0;
}   

