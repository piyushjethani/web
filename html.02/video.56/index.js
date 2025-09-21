console.log("hey i am piyush")

// let a = 1;
// // console.log(a)
// // console.log(a+1)
// // console.log(a+2)
// for (let i = 0; i<100; i++){
//     console.log(a + i);
// }

let obj = {
    name: "piyush",
    role: "programmer",
    company: "techwithpiyush"
}
for (const key in obj) {
     {
        const element = obj[key];
        console.log(key,element)
        
    }
}