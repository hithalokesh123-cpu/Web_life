//############## FUNCTION  ###################
// ############# 11-6-2026 ######################

//Write a function to check whether a number is even or odd
// function checkEvenOdd(num){
//     if (num%2==0){
//           console.log('it is even number')
//     }
//     else{
//         console.log('it is odd number')
//     }
// }
// checkEvenOdd(4)

//write a function to find the largest of two number
// function largest(a,b){
//     if (a>b){
//          console.log('a is greatest value')
//     }
//     else{
//         console.log('b is greatest value')
//     }
// }
// largest(10,20)

//write a function to find the square of a number
// let square=(a)=>a**2
// console.log(square(20))

//write a function to calculate the factorial of a number
// function factorial(n){
//    let fact=1
//    for(i=1;i<=n;i++){
//       fact=fact*i
//     }
// return fact    
// }
// console.log((factorial(5)))


//write the function to check whether the string is palindrome or not 
// function is_palindrome(str){
//     let rev=str.split('').reverse().join('')
//     if (str === rev){
//         console.log('it is palindrome')
//     }
//     else{
//          console.log('it is not palindrome')
//     }
// }
// is_palindrome('lal')


//write the function  to reverse a string
// function reverse(str){
//     word=' '
//     for(i=0;i<str.length;i++){
//         word=str[i]+word
//     }
//     return(word)
// }
// console.log(reverse('bad'))


//---------------------------------- DAY 4 --------------------------------------------------
// ARRAY RELATED PROBLEM
//find the sum of all the elements  in an array
// let arr=[1,2,3,4,5]
// let sum=0
// for(i=0;i<arr.length;i++){
//    sum=sum+arr[i]
   
// }
// console.log(sum)

//find the largest element in an array
// let a=[10,15,12,16,4]
// let largest=0
// for(i=0;i<a.length;i++){
//     if (a[i ] > largest){
//       largest=a[i]
//     }
// }
// console.log('The largest element in an array is :'+largest)

//Count even and odd numbers in an array
// a=[1,2,3,15,12,16,17]
// even=0
// odd=0
// for(i=0;i<a.length;i++){
//     if(a[i]%2 == 0){
//         even = even + 1
//     }
//     else{
//         odd = odd + 1
//     }
// }
// console.log('Even number='+even)
// console.log('Odd number='+odd)

//reverse an array without using reverse()
// a=[10,20,30,40,50]
// rev=[]
// for(i=a.length-1;i>=0;i--){
//     rev.push(a[i])
// }
// console.log(rev)

//Find the average of array element
// a=[10,20,30,40,50]
// sum=0
// for(i=0;i<a.length;i++){
//     sum=sum=a[i]
//     average=sum/a.length
// }
// console.log('Average='+average)

//------------------------------- DAY 5 ----------------------------------
//###################### ARRAY METHODS  ###################################
// Second largest in an array
// let a=[10,13,16,22,31,29,39]
// largest=0
// secondlargest=0
// for(i=0;i<a.length;i++){
//     if (a[i]> largest){
//         secondlargest=largest
//         largest=a[i]
//     }
//     else if(a[i]>secondlargest && a[i]<largest){
//         secondlargest=a[i]
//     }
// }
// console.log(secondlargest)

//remove the duplicate element from an array
// let a=[10,20,10,30,20,40]
// let result=[]
// for(i=0;i<a.length;i++){
//     if (!result.includes(a[i])){
//         result[result.length]=a[i]
//     }
    
// }
// console.log(result)

//find the frequency of each element 
// a=[10,20,10,30,20,10]
// let frequency={}
// for(i=0;i<a.length;i++){
//     if(frequency[a[i]] === undefined){
//        frequency[a[i]]=1
//     } else{
//         frequency[a[i]]=frequency[a[i]]+1
//     }
// }
// console.log(frequency)


//####################### DAY 6 ##########################
//String method using  program 
// let s='javascript'
// console.log(s.split('').reverse().join(""))

//count character without the space 
// let s='hello world'
// console.log(s.replaceAll(" ","").length)

//Convert the first letter to uppercase
// let s='python programming'
// console.log(s.replace('p','P'))

//Count the vowel in the string 
// let s="javascript programming"
// vowel=0
// for(i=0;i<s.length;i++){
//     if ('aeiou'.includes(s[i])){
//         vowel=vowel+1
//     }
// }
// console.log(vowel)

//check whether the string is pallindrome or not 
// let s='madam'
// let rev=s.split('').reverse().join("")
// if (s == rev){
//     console.log(rev+ ' is palindrome')
// }
// else{
//     console.log(rev+ ' is not palindrome')
// }

//Find the frequncy of each character in a string 
// let s="banana"
// frequency={}
// for(i=0;i<s.length;i++){
//     if (frequency[s[i]] == undefined){
//         frequency[s[i]]=1
//     }
//     else{
//         frequency[s[i]]=frequency[s[i]]+1
//     }
// }
// console.log(frequency)


//Find the longest word in a sentence
// let s=" i am learning javascript programming"
// longest=' '
// word=s.split(' ')
// for(i=0;i<word.length;i++){
//     if (word[i].length >longest.length){
//        longest=word[i]
//     }
// }
// console.log(longest)

// let s='hello world in the day'
// res=' '
//  word=s.split(' ')
//  console.log(word)
// for(i=-1;i>=-word.length;i--){
//     console.log(word.at(i))
//     ch=word.at(i)
    
//     for(j=-1;j>=-ch.length; j--){
//         // console.log(ch)
//         res=res.concat(ch.at(j))
//     }  
//     res=res+' '
// }
// console.log(res)


//##########################  DAY 8 ######################################
// ************************ FUNCTION *************************************
// Calculate the sum of even and odd number
// function calEvenOdd(arg){
//     let even=0
//     let odd=0
//     for(i=0;i<arg.length;i++){
//         if (arg[i]%2==0){
//             even=even+arg[i]
//         }
//         else{
//             odd=odd+arg[i]
//         }
//     }
//     console.log("Sum of even numbers:", even)
//     console.log("Sum of odd numbers:", odd)
// }
// calEvenOdd([1,2,3,4,5,6,7,8,9,10])


//find the common elements between two array
// let a=[10,20,30,40,50]
// let b=[30,40,50,60,70]
// let c=[]
// function findCommon(a,b){
//     for(i=0;i<a.length;i++){
//         for(j=0;j<b.length;j++){
//             if (a[i] == b[j]){
//                 c.push(a[i])
//             }
//         }
//     }
//     return c
// }
// console.log(findCommon(a,b))


//check whether a number is a Strong Number
// let is_Strong=(n)=>{
//     temp=n
//     sum=0
//     while (n>0){
//         d=n%10
//         fact=1
//         for(i=1;i<=d;i++){
//             fact=fact*i
//             // sum=sum+fact
//         }
//     sum=sum+fact
//     n=Math.floor(n/10)
//     }
//     return sum == temp
// }
// console.log(is_Strong(125))

//Move all  zeros to the end of an array without changing the order of the other element 
// let a=[0,5,0,3,8,0,2]
// function moveZerosToEnd(a){
//     let result=[]
//     let count=0
//     for(i=0;i<a.length;i++){
//         if (a[i] != 0){
//             result.push(a[i])
//         }
//         else{
//             count++
//         }
//     }
// for(i=0;i<count;i++){
//     result.push(0)
// }
// return result
// }
// console.log(moveZerosToEnd(a))
 
//###########################  DAY 10  ######################################
//########################### CALLLBACK  FUNCTION  ####################################

//write a function calculate() that accepts two numbers and a callback function to perform addition
// function task(func_add){
//     func_add(10,20)
// }

// task(function addition(a,b){
//     console.log(a+b)
// }
// )

//Welcome hitha
// function task(greet){
//     greet('Hitha')
// }
// task(function greet(name){
//         console.log("Welcome "+name)
// }
//)

//Write a function checkNumber() that accepts a number , a callback function.the callback should check whether the number
//is even or odd
// function number(checkNumber){
//     checkNumber(2)
// }
// number(checkNumber=(num)=>{
//     if (num%2==0){
//         console.log(num+' is even number')
//     }
//     else{
//         console.log(num+' is odd number')
//     }
// })

//An array:[10,15,20,25,30,35] callback function to identify the even numbers
// function array(evneno){
//     evneno([10,15,20,25,30,35])
// }
// array(function evenno(arr){
//     res=[]
//     for(i=0;i<arr.length;i++){
//         if (i%2 == 0){
//              res.push(arr[i])
//         }
//     }
// })
// console.log(res)

//calculator which accepts addEventListener,sub,mul
// function calc(callbacks){
//     callbacks(10,20)
// }
// calc(function operation(a,b){
//     console.log('Addition = '+(a+b))
//     console.log('Subtraction = '+(b-a))
//     console.log('Multiplication = '+(a*b))
// })

//you order food using Swiggy or zomato
//after placing an order ,the app perform different actions:
//1.First,it confirms your order
//2.Then,it shows the delivery status
//3.Finally,it notifes you when the food is delivered

// function orderfood(callbacks){
//     console.log('Your order is placed successfully')
//     callbacks()
// }
// orderfood(function callbacks(){
//     console.log('Your food is being prepared')
//     console.log('Your food is out for delivery')
//     console.log('Food delivered!')
// })

//################################### DAY 11 ###############################################
//****************************** CALLBACK RELATED STRING **********************************/

//javascript => JAVASCRIPT 
// function processString(callback,str){
//     callback('javascript')
// }
// processString((str)=>{
//     console.log(str.toUpperCase())
// })



//PASS A STRING AND A CALLBACK TO COUNT A VOWEL
// function check_vowel(vowel,str){
//     vowel('hanUmAn')
// }
// check_vowel((str)=>{
//     count=0
//     for(i=0;i<str.length;i++){
//         if ('aeiouAEIOU'.includes(str[i])){
//              count++
             
//         }
//     }  
//     console.log('No of vowels is:'+count) 
// })



//PASS A STRING AND A CALLABCK TO REVERSE THE STRING 
// function reverseString(check,str){
//         check(str)
// }
// reverseString((str)=>{
//       console.log(str.split('').reverse().join(''))
// },'mangolia')

//without using function
// function reverseString(check,str){
//      let res=check(str)
//      console.log(res)
// }
// reverseString((str)=>{
//         rev=''
//         for(i=str.length-1;i>=0;i--){
//             rev=rev+str[i]
//         }
//         return rev
// },'mangolia')

//using return statement
// function reverseString(check,str){
//        let res= check(str)
//        console.log(res)
// }
// reverseString((str)=>{
//       let rev=str.split('').reverse().join('')
//       return rev
// },'mangolia')


//PASS STRING AND A CALLBACK TO CHECK WHWTER IT IS PALLINDROME
//using method
// function string(palindrome,str){
//    let res= palindrome(str)
//    console.log(res)
// }
// string((str)=>{
//     rev=str.split('').reverse().join('')
//     return str==rev
// },'mom')

// function string(palindrome,str){
//     let result= palindrome(str)
//     console.log(result)
// }
// string((str)=>{
//     temp=str
//     rev=''
//     for(i=str.length-1;i>=0;i--){
//         rev=rev+str[i]
//     }
//     if (temp == rev){
//         return 'it is palindrome'
//     }
// },'pop')



//PASS A STRING AND A CALLBACK TO COUNT THE NUMBER OF WORDS
// function wor_count(word,str){
//       word(str)
// }
// wor_count((str)=>{
//     count=0
//     for(i=0;i<str.length;i++){
//         count++
//     }
//     console.log(count)
// },'happiness')


//using method
// function wor_count(word,str){
//       word(str)
// }
// wor_count((str)=>{
//     count=str.length
//     console.log(count)
// },'happiness')


//word count
// function wor_count(word,str){
//       word(str)
// }
// wor_count((str)=>{
//     let s=str.split(" ")
//     for(i=0;i<s.length;i++){
//         count=s[i].length+" "
//     }
//    console.log(count) 
// },'happiness is  joy')


// ############################ Day 14 ############################
//Static method
//Array.from()
//Array.isArray()
//Array.of()

// ch='nobelprice'
// console.log(Array.from(ch))

// let n = 6
// console.log(Array.from(n))

// let num=[1,2,3,4,5,6,7,8]
// let res=(Array.from(num,(num)=>num%2!=0))
// console.log(res)

// let user={
//     0:'nanu',
//     1:false,
//     2:true,
//     3:'married',
//     length:4
// }
// let res=(Array.from((user),(num)=>num*2))
// console.log(res)

// data=[1,4,6]
// if (Array.isArray(data)){
//     console.log('data received in structured way ')
// }
// else{
//     console.log("data not rececived in the structured way ")
// }

// let data=[1,[2,3],4,'hi',56,'hello',[3,7,10]]
// console.log(Array.of(data))

// a=[1,4,6]
// a.push('jamun',2,3,5)
// console.log(a)

// a=['good','god',345,456,200,'bad','man','royal']
// console.log(a.pop())

// a=['good','god',345,456,200,'bad','man','royal']
// // console.log(a.shift())
// // console.log(a)
// // console.log(a.pop())
// let res=(a.unshift("royal"))
// console.log(res)
// console.log(a)
// // console.log(a.push('good'))
// // console.log(a)

// a=['good','god',345,456,200,'bad','man','royal']
// console.log(a.slice(9))

// a=[10,20,30,40,50]
// x=[1,20,30]
// y=[30,40,50]


//##############################################################################################
//1.filter the student who had passed (marks greater than or equal to 35)
student=[
    {name:'manu',marks:45},
    {name:'nanu',marks:25},
    {name:'sanu',marks:55},
    {name:'panu',marks:15},
    {name:'tanu',marks:75}
]
// let pass=student.filter((x)=>x.marks>=35)
// console.log(pass)

//2. find the student who scored the highest marks
// let highestmarks=student.reduce((max,s)=>s.marks > max.marks? s:max)
// console.log(highestmarks)

//3. calculate the average marks
// let total=student.reduce((sum,s)=>sum+s.marks,0)
// let average=total/student.length;
// console.log(average)


//4.create a new array containg only student name
// let names= student.map((item)=>item.name)
// console.log(names)

//5.Sort student by marks in descending order without mutating the original array
// let sort = student.slice().sort((a,b)=>b.marks-a.marks)
// console.log(sort)

//################################## day 10 ############################################
const cart=[
    {id:1,name:'laptop',price:50000,quantity:1},
    {id:2,name:'mouse',price:500,quantity:2},
    {id:3,name:'keyboard',price:1500,quantity:1}
];
//calculate the total cart values
// let total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0)
// console.log(total)                                                                    //52500

//
//Find the product whose price is greater than 1000
// let highprice=cart.filter((item)=>item.price>=1000)
// console.log(highprice)

//output:[
//   { id: 1, name: 'laptop', price: 50000, quantity: 1 },
//   { id: 3, name: 'keyboard', price: 1500, quantity: 1 }
// ]

//create a new array containing only the product names
// let names=cart.map((item)=>item.name)
// console.log(names)                                                            //[ 'laptop', 'mouse', 'keyboard' ]

//find the product with id 2
// let product=cart.filter((item)=>item.id==2)
// console.log(product)                                                            //[ { id: 2, name: 'mouse', price: 500, quantity: 2 } ]

//increase the quantity of product id 1 without directly mutating the original array
// let update=cart.map((item)=>(item.id==1?{...item,quantity:item.quantity+1}:item))
// console.log(update)

//output:[
//   { id: 1, name: 'laptop', price: 50000, quantity: 2 },
//   { id: 2, name: 'mouse', price: 500, quantity: 2 },
//   { id: 3, name: 'keyboard', price: 1500, quantity: 1 }
// ]