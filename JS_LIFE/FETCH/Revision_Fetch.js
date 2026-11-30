//*traditional way
// let data=fetch('https://fakestoreapi.com/products')
// .then((result)=>{
//     console.log(result)
//     return result.json()
// })
// .then((fakedata)=>{
//       console.log(fakedata)
// })
// .catch((err)=>{
//      console.log(err)
// })


//*modern way
let data=fetch('https://fakestoreapi.com/products')
async function HandlingFetch(){
    try{
        let result= await data
        let final=await result.json()
        console.log(final)
    }
    catch(err){
        console.log(err)
    }
}
HandlingFetch()
