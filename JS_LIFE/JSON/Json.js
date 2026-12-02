//^ object format
// let userinfo={
//     firstname:"somu",
//     bestfriedname:"raj",
//     age:29,
//     height:189,
//     flag:false ,
//        coding:function(){
//         console.log("coding")
//        }
// }
// console.log(userinfo)
// console.log(typeof userinfo)

//^ JSON can create in two ways 
//* 1)JSON.stringfy()=> which help us to convert javascript object to JSON data
// let userinfo={
//     firstname:"somu",
//     bestfriedname:"raj",
//     age:29,
//     height:189,
//     flag:false 
// }
// let JSONData=JSON.stringify(userinfo)
// console.log(JSONData)                                                //{"firstname":"somu","bestfriedname":"raj","age":29,"height":189,"flag":false}
// console.log(typeof JSONData)                                         //string


//* to perform the crud operation on data when it is JSON format
// let userinfo={
//     firstname:"somu",
//     bestfriedname:"raj",
//     age:29,
//     height:189,
//     flag:false 
// }
// let JSONData=JSON.stringify(userinfo)
// console.log(JSONData.firstname)                               //undefined  due to it is in string format we can't able to access it                             


//^ to make it accessable we need to convert it back to object 
//* 2) that can be achieve by method => JSON parse() =>help us to convert JSON data into javascript object
let userinfo={
    firstname:"somu",
    bestfriedname:"raj",
    age:29,
    height:189,
    flag:false 
}
let JSONData=JSON.stringify(userinfo)
let convertdata=JSON.parse(JSONData)
console.log(convertdata)
console.log(convertdata.firstname)                      //somu