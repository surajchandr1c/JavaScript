var istatus = document.querySelector("h5");

var add = document.querySelector("#add");
var chack = 0;

add.addEventListener("click", function(){
    if(chack == 0){
        istatus.innerHTML = "Friends";
        istatus.style.color = "green";
        add.innerHTML = "Remove"
        chack = 1
    }else{
        istatus.innerHTML = "Stranger";
        istatus.style.color = "red";
        add.innerHTML = "Add Friends"
        chack = 0;
    }

})


