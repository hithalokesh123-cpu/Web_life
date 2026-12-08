//^ modifying the HTML element using DOM
//* 1) innerHTML() => get  into the elements inside the html.it will understand html tags OR SET html content
// let section=document.getElementsByTagName('section')[0]    //&it selects first matched html element using tag name.if we not specify index number it will give html collection.
// console.log(section)                                       //?it will give html collection

// console.log(section.innerHTML);                             //?important 

// section.innerHTML='<h2>hello from js</h2>'               //?it will set html content inside the section tag. it will overide the existing content changed with new content


//************************************** */
let result =document.getElementsByTagName("main");
let heading=result[0].getElementsByTagName("h1");
heading[1].innerHTML="DOM MANIPULATION";                          //(HELLO WORLD 1,DOM MANIPULATION,HELLO WORLD 3)



