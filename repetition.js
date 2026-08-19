// Din befintliga kod
const button = document.getElementById("test");

button.addEventListener("click", () => {
    const namn = "Sarah";
    let antalProjekt = 3;
    if (antalProjekt >= 3) {
        console.log(`${namn} har en välfylld portfolio.`);
    } else {
        console.log(`${namn} behöver lägga till fler projekt.`);
    }
});

// 
const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});




// const button = document.getElementById("test2");

// button.addEventListener("click", () => {
//     document.body.classList.toggle("dark-mode");
// });