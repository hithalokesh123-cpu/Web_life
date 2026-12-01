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
// let data=fetch('https://fakestoreapi.com/products')
// async function HandlingFetch(){
//     try{
//         let result= await data
//         let final=await result.json()
//         console.log(final)
//     }
//     catch(err){
//         console.log(err)
//     }
// }
// HandlingFetch()


//*dummy json api in image
//'https://dummyjson.com/image/200x100'
// let data=fetch('https://dummyjson.com/image/200x100')
// .then((result)=>{
//     console.log(result)
//     return result.json()
// })
// .then((dummydata)=>{
//     console.log(dummydata)
// })
// .catch((err)=>{
//     console.log(err)
// })


let data = fetch('https://dummyjson.com/image/200x100')
async function handlingFetch() {
    try {
        let result = await data
        let dummydata = await result.json()
        console.log(dummydata)
    }
    catch (err) {
        console.log(err)
    }
}
handlingFetch()