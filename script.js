let heading =document.getElementById("mainHeading");
heading.textContent="Welcome to the DOM world";

let allParagraphs=document.getElementsByTagName("p");
for(let i=0;i<allParagraphs.length;i++){
    allParagraphs[i].style.color="blue";
}

let firstBox=document.querySelector(".container");
firstBox.style.backgroundColor="yellow";

