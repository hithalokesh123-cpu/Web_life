// let date=new Date()
// console.log(date)                                          //2026-12-02T06:17:15.427Z


//^CUSTOM DATE FORMAT
//*STRING FORMAT              MONTH=1
// let date=new Date('2013-0-26')
// console.log(date)                                            //Invalid Date

// let date=new Date("2013-04-26")                                 //2013-04-26T00:00:00.000Z
// console.log(date)


//* NUMBER FORMAT           MONTH=0
// let date=new Date(2013-0-26)                                 //1970-01-01T00:00:01.987ZN =>0-> JAN
// console.log(date)

// let date=new Date(0) 
// console.log(date)                                              //1970-01-01T00:00:00.000Z                       


//*date  object method
//&  getter()
// let date=new Date() 
// console.log(" CUREENT DATE IS :"+date.getDate())
// console.log(" CUREENT MONTH IS :"+date.getMonth())
// console.log(" CUREENT YEAR IS :"+date.getFullYear())
// console.log(" CUREENT DAY IS :"+date.getDay())             //FROM SUNDAY =>COUNT  OF DAYS IN WEEK=> 3   
// console.log(" CUREENT TIME IS :"+date.getTime())
// console.log(" CUREENT HOUR IS :"+date.getHours())
// console.log(" CUREENT DATE IS :"+date.getDate())
// console.log(" CUREENT DATE IS :"+date.getSeconds())


// console.log(" CUREENT  UTC DATE IS :"+date.getUTCDate())

//& SETTER()
let date=new Date()
date.setDate(30)                                                     //2026-12-24T06:45:38.443Z
date.setMonth(12)                                                       //2027-01-24T06:47:29.386Z
// date.setHours(5)                                                        //2027-01-23T23:49:55.714Z
console.log(date)                                             
