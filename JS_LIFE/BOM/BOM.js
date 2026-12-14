//^ window.alert()
// window.alert("Logged in successfully...")

//^window.confirm()
// window.confirm("Are you sure")

//^ window.prompt()
// let data=window.prompt("what's your age")
// console.log(data)

//^ window.open()
// function handleclick(){
//     if(true){
//         window.open('https://www.google.com',
//             '_blank',
//             "width:400px,height:500px"
//         )
//     }
// }

//^ window.close()
// function handleclick(){
//     if(true){
//         window.close()
//     }
// }

//^location object
// console.log(location.href)
// console.log(location.pathname)
// console.log(location.host)
// console.log(location.port)

//location.assign()
// location.assign("https://www.instagram.com")


//loacation.reload()
// function handlereload(){
//     location.reload()
// }

//^ localStorage()
// let email='rani@gmail.com'
// let password='ux45678765'

//* setItem()                   
// localStorage.setItem(email,password)

// again even though we are not setting the data we can get the value

//*getItem()
// let res=localStorage.getItem(email)
// console.log(res)
// console.log(localStorage.key[0])


//^ sessionStorge()
let email='rani@gmail.com'
let password='ux45678765'

//* setItem()                   
// sessionStorage.setItem(email,password)

//if comment the setItem() we will not get value instead we will get null

//*getItem()
let res=sessionStorage.getItem(email)
console.log(res)
// console.log(sessionStorage.key[0])