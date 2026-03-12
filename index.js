
//declaration of variables
let itemPrice=25;
let tax =5;

// addition
let total =itemPrice + tax;
console.log(total);

// subtraction
let total2 = itemPrice - tax;
console.log(total2);

//division
let total3 = itemPrice / tax;
console.log(total3);

//multiplication
let total4 = itemPrice * tax;
console.log(total4);

//power
let total5 = itemPrice ** tax;
console.log(total5);

let flourWeight = 500;
let sugarWeight = 200;

//modulus
let total6 = flourWeight % sugarWeight;
console.log(total6);


let bankBalance = 1000;
console.log(bankBalance + "  " + 'initial balance');
bankBalance += 500; //bankBalance = bankBalance + 500
console.log(bankBalance + "  " + 'updated balance to be added on by 500');

bankBalance -= 150; //bankBalance = bankBalance - 150
console.log(bankBalance + "  " + 'updated balance to be subtracted by 150');

bankBalance *= 2; //bankBalance = bankBalance * 2
console.log(bankBalance + "  " + 'updated balance to be multiplied by 2')

let a=22;
let b="22";


//equality operator




let userAge = 18;
 console.log(userAge ===21);//strict equality
  console.log(userAge >= 18);//loose equality 
    console.log(userAge !==13);//not equality


let hasTicket = true;
let isVip = false;

  // and condition 
console.log(hasTicket && isVip);  // both conditions must be true 

    // or condition
    console.log(hasTicket || isVip); // at least one condition must be true

    let isNotLoggedIn = true;
    console.log(!isNotLoggedIn);



    let cartTotal = 100;
    let PremiumMember = true;
    let hasDiscountCode = true;
    let isFraudulent = false;

    console.log(cartTotal > 100 || PremiumMember || hasDiscountCode && !isFraudulent);