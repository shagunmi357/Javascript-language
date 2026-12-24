let myDate = new Date();
console.log(myDate.toString());
console.log(myDate.toLocaleString());
 console.log(typeof myDate);

 let myCreatedDate = new Date(2023 , 0 , 23);
 console.log(myCreatedDate.toDateString());

 let myTimeStamp = Date.now();   //calculate from 1 jan 1970
 console.log(myTimeStamp);

 console.log(myCreatedDate.getTime());

 let newDate = new Date();

 console.log(newDate);

 console.log(newDate.getMonth() + 1);

 console.log(newDate.toLocaleString('default', {
    weekday : "long"
 }))