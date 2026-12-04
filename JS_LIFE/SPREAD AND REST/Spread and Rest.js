//^ normal copy operation 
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
//*USE CASE= 1) Copy operation
// let array=['somu','rani','ramu','silk']
// let CoppiedArray=[...array]
// CoppiedArray.push('gangu')
// console.log(CoppiedArray)                    //[ 'somu', 'rani', 'ramu', 'silk', 'gangu' ]
// console.log(array)                           //[ 'somu', 'rani', 'ramu', 'silk' ]


//*2) Combine the multiple arrays
// let a=[1,'janu']
// let b=[2,'manu']
// console.log([...a,...b])                        //[ 1, 'janu', 2, 'manu' ]
                    
//*3) updating the array
// let a=["manu",35]
// console.log([...a,true])                         //[ 'manu', 35, true ]


//*min and max
// a=[10,20,30,40,100]
// console.log(Math.max(...a))                          //100



//^ Spread using object 
//* copy operation
// let info={
//     name:'somu',
//     age :30
// }
// let coppiedObj={...info}
// coppiedObj.flag=true
// console.log(coppiedObj)                          //{ name: 'somu', age: 30, flag: true }
// console.log(info)                                //{ name: 'somu', age: 30 }

//*combine the multiple object
// let info1={
//     name:'somu',
//     age :30
// }
// let info2={
//     name:'rani',
//     age:36
// }
// console.log({...info1,...info2})                                    //{ name: 'rani', age: 36 } overidden the first info1


//* update object 
// let info1={
//     name:'somu',
//     age :30
// }
// console.log({...info1,flag:false})                                     //{ name: 'somu', age: 30, flag: false }


//^ Spread using function
// function addition(a,b,c,d,e){
//     let result=a+b+c+d+e
//     console.log(result)
// }
// let marks=[20,50,80,90,68]
// addition(...marks)                                                       //308


//^ Spread with string 
// s='javascript'
// console.log(...s)                                                      //j a v a s c r i p t
// console.log([...s])                                                    //[ 'j', 'a', 'v', 'a','s', 'c', 'r', 'i', 'p', 't']


//& REST
//* REST WITH FUNCTION 
// function addition(...a){
//     console.log(a)
// }
// addition(10,20,30)                                                      //[10,20,30]

// function stud(name,friend,...marks){
//     console.log(name) 
//     console.log(friend)                                                    //Hitha
//     console.log(marks)                                                    //[ 40, 30, 20 ]
// }
// stud("Hitha",'anu',40,30,20)

function add(...a){
    let sum=0
     for (let i of a){
        sum=sum+i
     }
     console.log(sum)
}
add(10,20,30)                                                    //60

//*REST with array
// let a=[1,2,3,4,5882,3083,30]
// let [n1,n2,...other]=a
// console.log(n1)                                         //1
// console.log(n2)                                         //2
// console.log(...other)                                   //3 4 5882 3083 30


//*REST with Object
// let info1={
//     name:'somu',
//     age :30,
//     flag:true,
//     loc:'bangalore'
// }
// let {name,age,...other}=info1
// console.log({...other})                                 //{ flag: true, loc: 'bangalore' }