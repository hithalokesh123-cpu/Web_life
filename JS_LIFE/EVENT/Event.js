//^ Events
//^Handling the events
//* 1) inline Event handling 
//  & onclick()
// function handlingclick(){
//     console.log("data submitted sucessfully")                    //browser= submit button       //inspect:console=>data submitted sucessfully
// }

//& ondblclick()
// function handlingevent(){
//     console.log("form submitted sucessfully")                    //browser= Form button       //inspect:console=>data submitted sucessfully
// }

//* 2)Assign the event property
// let btn=document.getElementById('btn')
// btn.onclick=function print(){
//     console.log("hello js")                                         //browser= click button      //inspect:console=>hello js
// }

//* 3)AddEventListner()
// let btn = document.getElementById('btn')
// btn.addEventListener("mouseenter", function () {
//     console.log("Mouse entered")                                       //browser=click buttom       //inspect:console=> mouse entered
// })

//* 4) Event object => pointer object
//1 way to write it 
// let btn = document.getElementsByTagName('button')[0]
// function handlingClick(e){
//     console.log(e.target)                                                  //<button id="btn">Click</button>
//        console.log(e.target.innerText)                                     //Click
//        console.log(e.target.value)
// }
// btn.addEventListener('click',handlingClick)

// 2) way to write it 
// let btn = document.getElementById('btn')
// btn.addEventListener('click',function(e){
//     console.log(e.target)                                                  //<button id="btn">Click</button>
//        console.log(e.target.innerText)                                     //Click
//        console.log(e.target.value)
// })