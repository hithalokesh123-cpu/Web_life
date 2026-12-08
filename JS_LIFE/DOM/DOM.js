// ^DOM=>Document object model interacts with html structure .it converts html file into js object(object like structure). we can access html elements using DOM.

// console.log(document);    //?it gives entry point(access) to the html file.vry important to access html elements using DOM.
// console.log(window.document);

//^DOM MANIPULATION
// *selecting the HTML elements using DOM methods

//* 1) getElememtById() => it target the element using the id attribute of the html element
// let heading=document.getElementById('header1')
// console.log(heading)                                          //Welcome in red color
// heading.style.color='red'


//* 2)getElementByClassName() => it target the group of element using the class attribute of the html element
// let header=document.getElementsByClassName('head')
// console.log(header)                                     //HTML collection => multiple match element, it is like array of html element
// console.log(header[1])                                  //access individual element from the html collection 

// ~output when we inspect it in browser: 
// HTMLCollection(3) [h1.head, h1.head, h1.head]
// 0: h1.head
// 1: h1.head
// 2: h1.head
// length: 3
// [[Prototype]]: HTMLCollection

//* 3) getElementByTagName() => it targetthe html element using tag name atttribute of the html element,it return the HTML collection
// let tag=document.getElementsByTagName("h1")
// console.log(tag)

//~output when inspect it 
// HTMLCollection(3) [h1, h1, h1]  =>(JAVA,JAVASCRIPT,PHP) only this are selected
// 0: h1
// 1: h1
// 2: h1
// length: 3
// [[Prototype]]: HTMLCollection


//* 4)querySelector()=> it target the first match html element ie., ex: #id, .class, tag
// let qs=document.querySelector("#box")
// console.log(qs)                                                      //<p><span id="box">hi1</span></p>
// let qs1=document.querySelector(".mind")
// console.log(qs1)                                                    //<div class="mind">hello1</div>
// let qs2=document.querySelector("div")
// console.log(qs2)                                                    //<div class="mind">hello1</div>  

// * 5)querySelectorAll() => it target the all matched html element ie., ex: #id, .class, tag ,it return HTML collection
// let qsa=document.querySelectorAll('.mon')
// console.log(qsa)

//~OUTPUT WHEN WE INSPECT IT
//NodeList(3) [div.mon, div.mon, div.mon]        (booth1,booth2,booth3)
// 0: div.mon
// 1: div.mon
// 2: div.mon
// length: 3
// [[Prototype]]: NodeList﻿

// let qsa1=document.querySelectorAll('span')
// console.log(qsa1)

//~OUTPUT WHEN WE INSPECT IT
//NodeList(2) [span#devi, span#devi]                 => (god1,god3)
// 0: span#devi
// 1: span#devi
// length: 2
// [[Prototype]]: NodeList




