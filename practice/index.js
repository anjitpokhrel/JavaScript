// let a = `Akkal Dhami`;

// a = true;

// console.log(a);

// // this is wrong in real world project

const user = {
  name: "Akkal Dhami",
  email: "dh@gm.com",
  "roll no": 123,
  printName(){ // method or function
    console.log(this.name)
  }
};

//? can we change the value of const ??

// user.name = "Anjit" // => correct

// but not this
// user = {
//     name: "Anjit"
// }

// console.log(user);

// console.log(user.name);
// console.log(user["roll no"]);

// const { email, name } = user; // obj destructuring
// console.log(email, name);

const arr = [1, 2, 3, 4, "1", { name: "Akkal" }];
// console.log(arr);
// console.log(arr[0]);

// const [a, b, c] = arr; // array destructuring
// console.log(a, b, c);

// const [, , , d] = arr;
// console.log(d);

// how to copy array or object ??
// const newUser = user // bad way never do this
const newUser = { ...user }; // this is goo way

user["roll no"] = 1;

console.log(user);
console.log(user.printName());
// console.log("copied: ", newUser);

const newArr = [...arr];
// console.log(newArr);
