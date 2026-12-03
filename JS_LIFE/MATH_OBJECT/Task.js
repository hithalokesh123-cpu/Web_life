//^ generate the otp
// let otp = Math.floor(Math.random() * 1000000);
// console.log(otp);                             //346856

//^create  a dice
// let dice = Math.floor(Math.random() * 6) + 1;
// console.log(dice);                             //1-6

//^compare two dates and get which one is heavier
// let date1 = new Date('2023-01-01');
// let date2 = new Date('2023-06-01');
// console.log(date1 > date2 ? date1 : date2);     //2023-06-01T00:00:00.000Z


//^caculate difffetrece between two dates in days
// let date1 = new Date('2023-01-01');
// let date2 = new Date('2023-06-01');
// let diffInMs = Math.abs(date2 - date1);
// let diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
// console.log(diffInDays);                         //153


//^extract the random array element every time
let arr = ['apple', 'banana', 'cherry', 'date', 'elderberry'];
let randomIndex = Math.floor(Math.random() * arr.length);
let randomElement = arr[randomIndex];
console.log(randomElement);                      //random element from the array