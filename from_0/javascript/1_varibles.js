// ცვლადი არის ადგილი მეხსიერებაში რომელშიც ვინახავთ რაიმე მონაცემებს
// let name = "Vano";
// console.log(name);

// name = "Giorgi";
// console.log(name); 

// const age = 20;
// console.log(age);

// ცვლადები უნდა იწყებოდეს ასოებით ან _ ტირით
// Name და name სხვადასხვა ცვლადებია რადგან ქეისენსიტივია
//ქემელქეისებიც შეიძლება userName totalPrice
//==============================================================================================

//ჯავასკრიპტში ორი კატეგორიის მონაცემთა ტიპია primitive და non-primitive
let name = "Vano";
let message = 'Hello World';
let greet = `Hi ${name}!`; // template literal

console.log(name);     // Vano
console.log(message);  // Hello World
console.log(greet); 


let age = 25;
let price = 19.99;

console.log(age + price);

//undefind ცვლადი შექმნილია მაგრამ არ აქვს ველიუ
let user;
console.log(user);

//null ცვლადს წინასწარ აქვს განსაზღვრული რომ ცარიელიიყოს
let car = null;
console.log(car);


//non-primitive ტიპი არის რთული მაგალითად ობჯექტი ერეი ან ფუნქცია