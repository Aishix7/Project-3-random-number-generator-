// firstly write a function to generate a random number
// second, write an on click function
// make sure on click we get random number function output
// add this to using document.innerText of the span tag
function random_number() {
  let number = Math.ceil(Math.random() * 1000);
  return number;
}

const GenerateBtn = document.getElementById("generate-btn");
GenerateBtn.addEventListener("click", () => {
  document.getElementById("random-number").innerText = random_number();
});
