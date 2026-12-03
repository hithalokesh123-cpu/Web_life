//^ normal cpoy operation 
// let array=['somu','rani','ramu','silk']
// let CoppiedArray =array
// console.log("Before adding")
// console.log(CoppiedArray)                 //['somu','rani','ramu','silk']
// console.log(array)                        //['somu','rani','ramu','silk']  //original array also changed
// CoppiedArray.push('gangu')
// console.log("After adding")
// console.log(CoppiedArray)                  //['somu','rani','ramu','silk','gangu']
// console.log(array)                         //['somu','rani','ramu','silk','gangu']  //original array also changed

//^ using spread operator
let array=['somu','rani','ramu','silk']
let CoppiedArray=[...array]
CoppiedArray.push('gangu')
console.log(CoppiedArray)                    //[ 'somu', 'rani', 'ramu', 'silk', 'gangu' ]
console.log(array)                           //[ 'somu', 'rani', 'ramu', 'silk' ]
