//^ MATH_OBJECT
//* Math.PI
// let pi=Math.PI
// console.log(pi)                            //3.141592653589793

//*Round values
//*1.Math.round()
//&      val<.5 rounds down the value
//&      val>=.5 rounds up the value
// console.log(Math.round(10.5))              //11
// console.log(Math.round(10.4))              //10

//* 2. Math.floor() => Rounds down the value
// console.log(Math.floor(7.3))                  //7
// console.log(Math.floor(7.9))                  //7
// console.log(Math.floor(-7.9))                 //-8
// console.log(Math.floor(-7.2))                //-8

//* 3. Math.ceil()=> Rounds up the value
// console.log(Math.ceil(8.3))                     //9
// console.log(Math.ceil(7.56))                    //8

//*4. Math.truc()=> removes the decimal
// console.log(Math.trunc(-7.56))                    //-7
// console.log(Math.ceil(8.09))                      //8

//^min and max
//*Math.min()
// console.log(Math.min(20,40,50))                   //20
// console.log(Math.min([20,40,50]))                 //NaN

//*Math.max()
// console.log(Math.max(20,-40,50))                    //50
// console.log(Math.max([20,-40,50]))                     //NaN

//^pow sqrt cbrt
//*Math.pow()
// console.log(Math.pow(5,2))                     //25

//*Math.sqrt()
// console.log(Math.sqrt(8))                       //2.8284271247461903
// console.log(Math.sqrt(25))                      //5

//*Math.cbrt()
// console.log(Math.cbrt(8))                           //2
// console.log(Math.cbrt(10.99))                       //2.223305952883101
// console.log(Math.cbrt(64))                          //4

//^ Math.random() => every time generate the new value
// console.log(Math.random())                          //0.02663848084883802

//*range 0 to 10
// console.log(Math.random()*10)                          //9.952683085227086 last (10 is not included)

//* range 1 to 10
// console.log(Math.random()*10+1)                          //10.482127404878838

//* any different range
// let min=20
// let max=50
// console.log(Math.floor(Math.random()*(max-min+min)))              //10

//^Math.abs()
// console.log(Math.abs(15.73))                                        //15.73
// console.log(Math.abs(-15.73))                                       //15.73


//^ mATTH.E()
console.log(Math.E)