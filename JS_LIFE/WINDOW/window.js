//^ 1)Windows-->access a global object in the browser.we cannot execute in node environment
//* window object is a global object in the browser environment. 
// *It represents the browser window and provides various properties and methods to interact with the browser and manipulate the content of the web page.
// * The window object is automatically created by the browser when a web page is loaded, and it serves as the top-level object in the JavaScript hierarchy.

// console.log(window)                                                    // Window object feactures alert,fetch ,set timeout,localStorage,sessionStorage,document,location etc

//! if it run this in node environment
// console.log(window)                                                   //!ReferenceError: window is not defined
// console.log(this)                                                     //!{}   ==> this keyword will not work in  node

//*if it rum in browser environment
// console.log(this)                                                       //Window object alert,fetch ,set timeout,localStorage,sessionStorage,document,location etc

//^ 2) want to access global obj in node environment -->we have to use global
// console.log(global)                                                     //global object features setTimeout,setInterval,console,process,Buffer etc

//^3)unversal way to access global object in both browser and node environment
// console.log(globalThis)                                                   //globalThis object features alert,fetch ,set timeout,localStorage,sessionStorage,document,location etc in browser and setTimeout,setInterval,console,process,Buffer etc in node environment




//& some important properties of window object  //execute in browser environment
// console.log(window.innerHeight)                                     //height of the window viewport in pixels   //631
// console.log(window.innerWidth)                                      //width of the window viewport in pixels    //528

// console.log(window.outerHeight)                                     //height of the entire browser window in pixels   //768
// console.log(window.outerWidth)                                      //width of the entire browser window in pixels    //1366

// console.log(window.screen.availHeight)                              //height of the available screen area in pixels   //768
// console.log(window.screen.availWidth)                               //width of the available screen area in pixels    //1366

// console.log(window.screen)                                          //Screen {availWidth: 528, availHeight: 631, width: 528, height: 631, colorDepth: 24, …}

// console.log(window.location)                                       //Location {ancestorOrigins: DOMStringList, href: 'http://127.0.0.1:5501/JS_LIFE/WINDOW/WINDOW.html',origin: 'http://
// console.log(window.location.href)                                  //http://127.0.0.1:5501/JS_LIFE/WINDOW/WINDOW.html
// console.log(window.location.port)                                   //5501
