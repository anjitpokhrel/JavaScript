// const alertResult = alert("alert is here");
// const isConfirmed = confirm("are u sure?");
const userInput = prompt("enter your name");
console.log(userInput);

if (userInput) {
  const h1 = document.getElementById("name");
  h1.innerHTML = userInput;
}

