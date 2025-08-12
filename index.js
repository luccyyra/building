// // const watherform = document.querySelector(".watherform")
// // const cityinput = document.querySelector(".cityinput");
// // const card = document.querySelector(".card");
// // const apikey ="0e93e32746fafb4595e6fc6183be9c2a";

// // watherform .addEventListener("submit",event => {

// //     event.preventDefault();
// //     const city = cityinput.value;

// //     if(city){

// //     }
// //     else{
// //         displayerorr("places enter a city");
// //     }
// // });
// // async function getwatherdate(city) {

// // }
// // function displaywatherinfo (date){

// // }
// // function getwatherEmoji (watherid){

// // }
// // function displayerorr (massage){
// //     const erorrdisplay = document.createElement("p");
// //     erorrdisplay.textContent = massage;
// // }
// // const person = [
// //     {
// //         id: 1,
// //         name: "John",
// //         gender: 'male',
// //         age: 15,
// //         dob : "10/12/2022"
// //     },
// //     {
// //         id: 2,
// //         name: "John",
// //         gender: 'male',
// //         age: 15,
// //         dob : "10/12/2022",
// //     },
// //     {
// //         id: 3,
// //         name: "John",
// //         gender: 'male',
// //         age: 15,
// //         dob : "10/12/2022"
// //     },
// //     {
// //         id: 4,
// //         name: "John",
// //         gender: 'male',
// //         age: 15,
// //         dob : "10/12/2022"
// //     },

// // ];
// // // person.forEach(person => {
// // //     console.log("id    :"+ person.id);
// // //     console.log("name  :"+ person.name);
// // //     console.log("gender:"+ person.gender);
// // //     console.log("age   :"+ person.age);
// // //     console.log("dob   :"+person.dob);

// // // });
// // console.table(person);

// // //
// const { log, count } = require("console");
// const readline = require("readline");

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// const question = (question) =>
//   new Promise((resolve) => rl.question(question, resolve));

// const friut = {
//   id: null,
//   Name: null,
//   price: null,
// };
// let friuts = [];

// const input = async () => {
//   const id = await question("Enter friut id  : ");
//   const Name = await question("Enter friut Name :  ");
//   const price = await question("Enter friut price :");

//   return { id, Name, price };
// };
// const options = async () => {
//   console.log(`
// --------------------------------- [ MENU ] ---------------------------------
// 1. Add new fruit            2. Display data         3. Search a fruit
// 4. Update fruit data        5. Delete fruit         6. Sort data
// 7. Cash Money               8. Clear cash          9. Exit
// ------------------------------------------------------------------------------
//   `);
//   const op = parseInt(await question("Please enter your choice: "));
//   console.log(
//     "----------------------------------------------------------------------------"
//   );
//   return op;
// };
// let fruits = [];

// (async function main() {
//   do {
//     switch (await options()) {
//       case 1:
//         {
//           let count = parseInt(
//             await question("Enter count  of fruits to add : ")
//           );
//           for (let i = 0; i < count; i++) {
//             const friut = await input();

//             fruits.push(friut);
//           }
//         }
//         break;
//       case 2:
//         console.table(fruits);
//         break;
//       case 3:
//         let id = await question("Enter the fruit id to search: ");
//         const results = fruits.filter((friut) => id === fruits.id);
//         console.table(results);
//         break;
//         case 4: {
//           let id = await question("Please enter fruit id to update : ");
        
//           for (let fruit of fruits) {
//             if (fruit.id === id) {
//               const updated = await input();
//               Object.assign(fruit, updated);
//             }
//           }
        
//           console.table(fruits);
//           break;
//         }
//         case 5:
//           {
//             let id = await question("Enter the fruit id to delete: ");
//            const index = fruits.findIndex((fruit) => fruit.id  === id);
//            if(index > -1){
//               fruits.splice(index,1); 
//           }else{
//             console.table("fruits not found.");
//           }
//           break;
//         }
//         // case 6:
//         //   {
//         //     let sort = await question("Enter the fruit id to delete: ");
//         //    if(sort === "s"){
//         //     fruits.sort((a, b) => a.price - b.price);
//         //   }else if(sort === "r"){ 
//         //     fruits.sort((a, b) => b.price - a.price);
//         //   }else{
//         //     console.log("Invalid choice");
//         //   }
//         //     break;
//         //   }
//         case 6: {
//           let sortOrder = await question("Enter sort order (s for ascending, r for descending): "); 
//           if (sortOrder === "s") { 
//             fruits.sort((a, b) => a.price - b.price); 
//           } else if (sortOrder === "r") { 
//             fruits.sort((a, b) => b.price - a.price); 
//           } else {
//             console.log("Invalid choice");
//           }
//           break;
//         }
//         case 7: {
//           let total = 0.0;
//           for (let fruit of fruits) {
//               total += fruit.price;
//           }
//           console.log(`Total cash money: $${total.toFixed(2)}`);
//           let cash = 0.0;
//           let cashReturn = 0.0;
//           let ok = false;
//           while (!ok) {
//               cash = parseFloat(await question("Enter your cash amount : $"));
//               if (cash >= total) {
//                   cashReturn = cash - total;
//                   ok = true;
//               } else {
//                   console.log("Insufficient cash amount. Please try again.");
//               }
//           }
//           console.log(`Return cash amount: $${cashReturn.toFixed(2)}`);
//       } break;
//         case 8:
//           fruits = [];
//           console.log("Cash cleared.");
//           break;  
//       default:
//         console.log("Invalid choice. Please try again.");
//         break;
//     }
//   } while (true);2
// })();
// //pls sort logic more 
// class person {
//   constructor(id ,name, age ,male){
//     this.id = id; 
//     this.name = name;
//     this.gander = gander
//     this.age = age;     
    
//   }
//  toString(){
//    return `${this.name}, age : ${this.age}, gander : ${this.gander} ${this.id}`;
//  }
// }
// class Employee extends person{

//   constructor(name, age ,gander, salary ,position){
//     super(id ,name, age, gander);
//     this.salary = salary;
//     this.position = position;
//  } 
//  toString(){
//    return super.toString() + `, ${this.salary},  ${this.position}`;
//  }
// }
// const employee = new Employee(1,"Pheara","male","19y", "web developer", 1500);
// console.log(employee.toString());

// class Person {
//   constructor(id, name, age, gender) {
//     this.id = id;
//     this.name = name;
//     this.gender = gender;
//     this.age = age;
//   }

//   toString() {
//     return `${this.name}, age: ${this.age}, gender: ${this.gender}, ID: ${this.id}`;
//   }
// }

// class Employee extends Person {
//   constructor(id, name, age, gender, salary, position) {
//     super(id, name, age, gender);
//     this.salary = salary;
//     this.position = position;
//   }

//   toString() {
//     return super.toString() + `, salary: ${this.salary}, position: ${this.position}`;
//   }
// }

// const employee = new Employee(1, "Pheara", 19, "male", 1500, "web developer");
// console.log(employee.toString());

const text = document.querySelector("#text");
text.addEventListener("click", ()=> {
  text.innerText = "HI";
});