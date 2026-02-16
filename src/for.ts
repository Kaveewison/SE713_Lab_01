// let i = 0;
// for (i = 0; i < 10; i++) {
//   console.log(i);
// }

// let color = ["red", "blue", "green", "yellow", "orange", "purple"];
// for (let i = 0; i < color.length; i++) {
//   console.log(color[i]);
// }

let names: string[] = ["Anna", "Bob", "Charlie", "David", "Eva"];
for (let i = 0; i < names.length; i++) {
  let number = 0;
  if (typeof names[i]?.length === "number") {
    number = Number(names[i]?.length);
  }
  if (number > 6) {
    console.log(`สวัสดีคุณ ${names[i]}`);
  } else {
    console.log(`Hello ${names[i]}`);
  }
}
