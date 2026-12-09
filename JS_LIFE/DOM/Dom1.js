//^ modifying the HTML content using DOM
//* 1) innerHTML() => get  into the elements inside the html.it will understand html tags OR SET html content
// let section=document.getElementsByTagName('section')[0]    //&it selects first matched html element using tag name.if we not specify index number it will give html collection.
// console.log(section)                                       //?it will give html collection

// console.log(section.innerHTML);                             //?important 

// section.innerHTML='<h2>hello from js</h2>'               //?it will set html content inside the section tag. it will overide the existing content changed with new content


//************************************** */
// let result =document.getElementsByTagName("main");
// let heading=result[0].getElementsByTagName("h1");
// heading[1].innerHTML="DOM MANIPULATION";                          //(HELLO WORLD 1,DOM MANIPULATION,HELLO WORLD 3)

//* 2)innerText=>get or set html content
// let section=document.getElementsByTagName('section')[0] 
// console.log(section.innerText)                                      //gives all the three h1 elements(hello world 1,hello world 2,hello world 3)

// section.innerText='HEllo javaScript'                              //ALL THREE REMOVED AND GIVE => 'HEllo javaScript'
// section.innerText='<h1>HEllo javaScript</h1>'                     //gives AS IT IS =><h1>HEllo javaScript</h1>

// section.innerHTML="<img src='./image.png'>"                      //REPLACE WITH IMAGE

//^ Inserting Styling

//* particular h1 to be havethe style 
//1.way
//     let section=document.querySelector('section :nth-child(2)')
//     section.style.color='pink'

//2.way
// let section=document.getElementsByTagName('section')
// let heading=section[0].getElementsByTagName('h1')
// heading[1].style.color='yellow'


//^Modifying Attributes
//* 1)getAttribute
// let image=document.getElementsByTagName('img')[0]
// console.log(image.getAttribute('src'))

//* 2)setAttribute
// let image=document.getElementsByTagName('img')[0]
// image.setAttribute('alt','jslife file structure ')
// console.log(image.getAttribute('alt'))

//* 3)removeAttribute
// let image=document.getElementsByTagName('img')[0]
// image.removeAttribute('src')
// console.log(image.getAttribute('src'))

//* 4)hasAttribute (check present or not)
let image=document.getElementsByTagName('img')[0]
console.log(image.hasAttribute('src'))                                    //true