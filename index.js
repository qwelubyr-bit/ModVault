const slaidy = document.querySelectorAll(".slaid");
const indikatory = document.querySelectorAll(".indikator");
const knopkaVpered = document.querySelector("#next-slide");
const knopkaNazad = document.querySelector("#prev-slide");
let tekushiySlaid = 0;
function pokazatSlaid(nomer) {
if (nomer >= slaidy.length) {
    nomer = 0;
}
if (nomer < 0) {
    nomer = slaidy.length - 1;
}
tekushiySlaid = nomer;
slaidy.forEach((slaid, index) => {
    slaid.classList.toggle(
        "active",
        index === tekushiySlaid
    );
});
indikatory.forEach((indikator, index) => {
    indikator.classList.toggle(
        "active",
        index === tekushiySlaid
    );
});
}
knopkaVpered.addEventListener("click", function () {
    pokazatSlaid(tekushiySlaid + 1);
});
knopkaNazad.addEventListener("click", function () {
    pokazatSlaid(tekushiySlaid - 1);
});
indikatory.forEach((indikator, index) => {
    indikator.addEventListener("click", function () {
        pokazatSlaid(index);
    });
});
setInterval(function () {
    pokazatSlaid(tekushiySlaid + 1);
}, 10000);