// const alertResult = alert("alert is here");
// const isConfirmed = confirm("are u sure?");
// const userInput = prompt("enter your name");
// console.log(userInput);

// if (userInput) {
//   const h1 = document.getElementById("name");
//   h1.innerHTML = userInput;
// }

// const message = "hello";

const accountId = 12222;
let accountEmail = "abc@gmail.com";
let accountPassword = "1234";
accountCity = "pyuthan";

/* prefer not to use var for variable bcoz of issue in block scope and functional scope. */

// accountId = 2; //not allowed

accountEmail = "def@gmail.com";
accountPassword = "3434";
accountCity = "ktm";

console.table({ accountId, accountEmail, accountPassword, accountCity });
