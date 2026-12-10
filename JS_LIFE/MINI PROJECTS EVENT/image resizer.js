//^ handling the form
//*handling the input field
let inputField = document.getElementById('input');
 inputField.addEventListener('change', handlingInput) 
 let inputValue=""
 function handlingInput(e){
     inputValue=e.target.value                                       
 }

 //*handling the form submit
let btn=document.getElementsByTagName('button')[0]
btn.addEventListener('click',handlingSubmit)
function handlingSubmit(e){
    e.preventDefault()                                                //prevent the default behaviour of the form
    console.log(inputValue) 

//* create new image
let image=document.createElement("img")
image.setAttribute('src',inputValue)
image.setAttribute('alt','red panda img')


//*styling image
image.style.height="100px"
image.style.width="100px"
image.style.borderRadius="50%"

document.body.append(image)
}                                         
