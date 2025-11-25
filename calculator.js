// semua variabel di awal
const angkaTombol = document.querySelectorAll(".tombol.angka");
const operatorTombol = document.querySelectorAll(".tombol.operator");
const samaDenganTombol = document.querySelector(".tombol.sama-dengan");
const resetTombol = document.querySelector(".tombol.reset");
const tampilan = document.getElementById("tampilan");

let sementara = "";
let angka1 = "";
let operator = "";
let hasilBaru = false;

// Tombol angka
for (let t = 0; t < angkaTombol.length; t++) {
  angkaTombol[t].addEventListener("click", function () {
    if (hasilBaru) {
      sementara = "";
      hasilBaru = false;
    }
    sementara += this.textContent;
    tampilan.value = sementara;
  });
}

// Tombol operator
for (let index = 0; index < operatorTombol.length; index++) {
  operatorTombol[index].addEventListener("click", function () {
    if (sementara === "" && this.textContent !== "-") {
      return;
    }
    if (operator !== "") {
      return;
    }
    angka1 = sementara;
    operator = this.textContent;
    sementara = "";
    tampilan.value = "";
  });
}

// Tombol sama dengan
samaDenganTombol.addEventListener("click", function () {
  let angka2 = sementara;
  let hasil = 0;
  
  if (operator === "+") {
    hasil = parseFloat(angka1) + parseFloat(angka2);
  } else if (operator === "-") {
    hasil = parseFloat(angka1) - parseFloat(angka2);
  } else if (operator === "x") {
    hasil = parseFloat(angka1) * parseFloat(angka2);
  } else if (operator === "/") {
    hasil = parseFloat(angka1) / parseFloat(angka2);
  }
  
  tampilan.value = hasil;
  sementara = hasil;
  operator = "";
  hasilBaru = true;
});

// Tombol reset
resetTombol.addEventListener("click", function () {
  sementara = "";
  angka1 = "";
  operator = "";
  hasilBaru = false;
  tampilan.value = "";
});
