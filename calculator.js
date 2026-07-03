var input = document.getElementById("input");

var buttons = document.querySelectorAll("button")

var display = ""

for (var i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", (e) => {


        if (e.target.innerHTML == "=") {
            display = eval(display)
            input.value = display
        } else if (e.target.innerHTML == "Ac") {
            display = ""
            input.value = display
        }
        else if (e.target.innerHTML == "DEL") {
            display = display.slice(0, display.length - 1);
            input.value = display;
        }
        else {
            display = display + e.target.innerHTML
            input.value = display
        }


    })
}
