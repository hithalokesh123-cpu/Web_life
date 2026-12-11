//* NAME
let inputname=document.getElementById('name')
inputname.addEventListener('change',handleName)
let nameinput=''
function handleName(e){
    nameinput=e.target.value
}


//* EMAIL
let inputemail=document.getElementById('email')
inputemail.addEventListener('change',handleEmail)
let emailinput=''
function handleEmail(e){
    emailinput=e.target.value
}


//* PHONE NO
let inputphn=document.getElementById('phn')
inputphn.addEventListener('change',handlePhn)
let phninput=''
function handlePhn(e){
    phninput=e.target.value
}

// * DOB
let inputdob=document.getElementById('dob')
inputdob.addEventListener('change',handleDOB)
let dobinput=''
function handleDOB(e){
    dobinput=e.target.value
}

//*  address
let inputaddress=document.getElementById('address')
inputaddress.addEventListener('change',handleAddress)
let addressinput=''
function handleAddress(e){
    addressinput=e.target.value
}

let btn=document.getElementsByTagName('button')[0]
btn.addEventListener('click',handlingSubmit)
function handlingSubmit(e){
    e.preventDefault()                                        
    console.log(nameinput)
    console.log(emailinput)
    console.log(phninput)
    console.log(dobinput)
    console.log(addressinput)

    
let righthalf=document.getElementsByClassName("righthalf")[0]
righthalf.style.display="block"

// let lefthalf=document.getElementsByClassName("lefthalf")[0]
// lefthalf.style.display='none'

let heading=document.createElement("h2")
heading.innerText='Student Details'

 let avatar=document.createElement('img')
 avatar.setAttribute('src','https://t4.ftcdn.net/jpg/09/61/69/75/240_F_961697523_EFd1m8P4tdcwB0TYvlQAagqKR1xHSuwk.jpg')
avatar.setAttribute('alt','profile photo')
avatar.style.height="125px"
avatar.style.width="125px"
avatar.style.borderRadius="50%"
avatar.style.backgroundSize='cover'
avatar.style.backgroundRepeat='norepeat'

let s=document.createElement("div")
s.innerText=`
Name: ${nameinput}
Email:${emailinput}
Phoneno:${phninput}
DOB:${dobinput}
Address:${addressinput}`

s.style.lineHeight='30px'
// s.style.textAlign='center'
righthalf.append(heading,avatar,s)
}


