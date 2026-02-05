let timeoutId;
 function exercises(){
  let number=1;
  console.log(`Number: ${number}`);
 var name = "irem";
 console.log("Name: " + name);
 console.log("Data type: ", typeof name);

 const arrays=new Array();
 let size =arrays.length;
 console.log("Size: " + size);
 arrays.push(1,2,3,4,5);
 for(let i=0; i<arrays.length; i++){
   console.log(arrays[i]);}

 const num2=new Set();
 num2.add(1);
 num2.add(1);
 num2.add(1);
 num2.add(1);
 console.log("Set number:", num2);


timeout=setTimeout(exercises,4000);

 }
 exercises();
setTimeout(() => {
  clearTimeout(timeout);
  console.log(" timeout stop done")
}, 1000);


function exercises2() {

  const cars = new Set();
  cars.add("Saab");
  cars.add("Volvo");
  cars.add("BMW");
  cars.add("Hyundai");

  console.log("Set cars :", cars);

  for (const item of cars) {
    console.log(item);
  }
}

exercises2();
setTimeout(exercises2,5000);

function exercises3() {
let x=1;
console.log("x: ", x);
x=2;
console.log("x: ", x);
}
exercises3();
setTimeout(exercises3,6000);

function exercises4() {
  const arrays = ["irem", "Ahmet", "Canan"];
  console.log(arrays);

  arrays[0] = "Mahmut";
  arrays[3] = "Demet";

  for (let i = 0; i < arrays.length; i++) {
    console.log(`arrays[${i}] == ${arrays[i]}`);
  }
}

exercises4();
setTimeout(exercises4, 7000);

const count = true;

let countValue = new Promise(function (resolve, reject) {
    if (count) {
        resolve("There is a count value.");
    } else {
        reject("There is no count value");
    }
});

countValue
  .then(function successValue(result) {
    console.log(result);
  })

  .then(function successValue1() {
    console.log("You can call multiple functions this way.");
  });


