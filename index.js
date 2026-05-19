let text = document.getElementById("my-h1");
let fontFamily = document.getElementById("fontfamily");
// what am i trying to do?
// im trying to get my h1 text to be dynamic. such that when a font is selected from a dropdown menu with different fonts, 
// it changes according to the font selected

fontFamily.addEventListener("change", function(){
    let selectedFont = fontFamily.value;

    if (selectedFont === "jost"){
    text.style.fontFamily = "Jost"

} else if (selectedFont==="purse"){
    text.style.fontFamily = "Purple Purse"

}else if(selectedFont === "montserrat"){
    text.style.fontFamily = "Montserrat"

}else if(selectedFont === "google-sans"){
    text.style.fontFamily = "Google Sans"

}else{text.style.fontFamily = "Roboto"}


})

let color = document.getElementById("colors");

color.addEventListener("change", function(){
    let selectedColor = color.value;

    if (selectedColor === "brown"){
        text.style.color = "#4B4038"
    } else if(selectedColor === "green"){
        text.style.color = "#CCD67F"
    }else if(selectedColor === "yellow"){
        text.style.color = "#FFD65A"
    }else if(selectedColor === "red"){
        text.style.color = "#FF0000"
    }else if(selectedColor ==="pink"){
        text.style.color = "#FFB6C1"
    }else if (selectedColor === "orange"){
        text.style.color = "#FF653F"
    }else if (selectedColor === "purple"){
        text.style.color = "#744577"
    }else{text.style.color = ""}

})

let fontSize = document.getElementById("font-size");

fontSize.addEventListener("change", function(){
    let selectedSize = fontSize.value;

    if (selectedSize === "small"){
        text.style.fontSize = "15px"
    } else if (selectedSize === "medium"){
        text.style.fontSize = "24px"
    } else if (selectedSize === "large"){
        text.style.fontSize = "50px"
    } else{text.style.fontSize = "65px"}



})


