// for ლუპი კოდის გამეორებისთვის გამოიყენება, იქამდე მოხდეს მოქმედება სანამ პირობა არ შესრულდება
// for (ცვლადი რომელიც ითვლის ციკლის რაოდენობას; სანამ ეს არის თრუ ციკლის იმუშავებს; რამდენჯერ გაიზარდოს ლუპის დროს) 
for (let i = 0; i < 5; i++) {
  console.log(i);
}
for (let i = 5; i > 0; i--) {
  console.log(i);
}

// ფორ ლუპი მასივზე
let color = ["red", "green", "blue"];

for (let i = 0; i < color.length; i++) {
  console.log(color[i]);
}

// ვაილ ციკლი რაიმე პირობამდე როცა გვინდა ვატრიალოთ
let ii = 0;

while (ii < 5) {
  console.log(i);
  ii++; // აუცილებელია, წინააღმდეგ შემთხვევაში ციკლი ვერ გაჩერდება (infinite loop)
}

let iii = 5;

while (iii > 0) {
  console.log(iii);
  iii--;
}

let colors = ["red", "green", "blue"];
let i = 0;

while (i < colors.length) {
  console.log(colors[i]);
  i++;
}

// break წყვეტს ციკლის მოქმედებას მიუხედავად იმისა თუ true იქნება
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break; // ციკლი სრულდება
  }
  console.log(i);
}

// continue ამოიღებს კონკრეტულ რაუნდს
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    continue; // ლუწ რიცხვებს გამოტოვებს
  }
  console.log(i);
}

// while ლუპზე გამოყენება
let idd = 0;

while (idd < 10) {
  idd++;
  if (idd === 7) {
    break; // გაჩერდება როდესაც idd=7
  }
  if (idd % 2 === 0) {
    continue; // გადაევლის შემდეგ რაუნდზე ლუწ რიცხვს
  }
  console.log(idd);
}