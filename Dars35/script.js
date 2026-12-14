// const matn = document.querySelector("#matn");
// const btn = document.querySelector("#btn");


// btn.addEventListener("click", ()=>{
//     matn.textContent = "tugma bosildi!";
//     matn.style.color = "red";
// });

// const ism = document.querySelector("#ism");
// const preview = document.querySelector("#preview");

//  ism.addEventListener("input", () => {
//    preview.textContent = ism.value;
//    preview.style.color = "blue";
//  });

const parol = document.querySelector("#parol");
const kuz =document.querySelector("#kuz");

kuz.addEventListener("click", () => {
    if(parol.type === "password") {
        parol.type = "text";
        kuz.textContent = "🫡";
    }else {
        parol.type = "password";
    }
});


