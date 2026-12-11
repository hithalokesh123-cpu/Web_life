inputField=document.getElementById("text")
apply=document.querySelector("#btn2")


//* handling btn2
apply.addEventListener("click",function(e){
    console.log("hi")
    e.preventDefault()
    let color=["red","green","pink","puple","blue","gold","orange","gold","black","yellow","white"]
    let value = inputField.value.trim().toLowerCase()

    color.includes(value)? document.body.style.backgroundColor =value === "white" ? "blue":value : alert("Invalid Color")
    console.log(value)
    inputField.value=""
})

//*handling btn1
 random=document.querySelector("#btn1")
 random.addEventListener("click",function(e){
    e.preventDefault()
    let r=Math.floor(Math.random()*256)
    let g=Math.floor(Math.random()*256)
    let b=Math.floor(Math.random()*256)

    let randomcolor=`rgb(${r},${g} ,${b})`
    console.log(randomcolor)
    inputField.value=randomcolor;
    document.body.style.backgroundColor=randomcolor;
 })


