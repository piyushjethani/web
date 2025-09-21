// let obj = {
//     a: 1,
//     b: "harry"
// }
// console.log(obj)

// let animal = {
//     eats: true
// };

// let rabbit ={
//     jumps: true
// };
// rabbit.__proto__ = animal;

// class Animal{
//     constructor(name){
//         this.name = name

//         console.log("object is created...")
//     }
//     eats(){
//         console.log("kha raha hoon")
//     }
//     jumps(){
//         console.log('kood raha ho0m')
//     }
// }

// class Lion extends Animal {
//     constructor(name){
//         super(name)
//         console.log("objectbis crested and he is a lion...")
        
//     }
//     eats(){
//         console,log("kha raha hoon")
//     }

// }
// let a = new Animal("Bunny")
// console.log(a)

// let l = new Animal("Shera")
// console.log(l)




// Video.82

// async function sleep() {
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve(45)
//         }, 1000);
//     })
// }
// (async function main() {
//     let a = await sleep()
//     console.log(a)
//     let b = await sleep()
//     console.log(b)
    
// })()

let [x,y,...rest] =[1,3,6,7,4,7,]
console.log(x,y,rest)

let obj= {
    a: 2,
    b: 3,
    c: 6

}
let {a,b}= obj
console.log(a,b)

let arr = [1,4,6]
console.log(arr[0] + arr[1] + arr[2])
console.log(...arr)