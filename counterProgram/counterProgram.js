document.getElementById("b3").onclick = function () {
  let valueElement = document.getElementById("myh2");
 let value = Number(valueElement.innerText);
  value++;
  valueElement.innerText = value;
//   window.alert(`the value is Increased to : ${valueElement.innerText}`);
};
document.getElementById("b1").onclick = function () {
  let valueElement = document.getElementById("myh2");
 let value = Number(valueElement.innerText);
  value--;
  valueElement.innerText = value;
//   window.alert(`the value is Increased to : ${valueElement.innerText}`);
};
document.getElementById("b2").onclick = function () {
document.getElementById("myh2").innerText=0;
};

