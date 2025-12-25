//////1.Additionnnn///////
const a: number=100;
const b: number=200;
const sum: number= a+b;
console.log("1.Sum=", a+b);



///////2.Subtraction///////
const c: number=500;
const d: number=100;
const sub: number= c-d;
console.log("2.Sub=", c-d);


/////////3.Multiply//////////
const e: number=10;
const f: number=20;
console.log("3.Multiplication=", e * f);


///////////4.Divideee///////////
const g: number=200;
const h: number=10;
console.log("4.Divide=", g/h);


//////////5.Area of Rectangle/////////
const leng: number=20;
const breadth: number=20;
const area: number= leng * breadth;
console.log("5.Area=", area);


//////////6.Area of Circle////////////
const r: number=7;
const areaCircle: number= 3.14 * r * r;
console.log("6.Area of Circle= ", areaCircle);

/////////7.Even or Oddd///////////
const num: number=6;
if(num % 2 ===0)
    console.log("7.The Number is Even");
else 
    console.log("7.The Number is Odd");
    
    
/////////////8.Positive or Negative//////////////////
const val: number = -10;
if(val >0)
    console.log("8.It is a positive Number");
else
    console.log("8.It is a negative Number");

//////////9.Simple Interest/////////////////

const principal: number=1000;
const rate: number=5;
const time: number=2;
const si: number = (principal* rate*time)/100;
console.log("9.Simple Interest=", si);



//////////////10.Largest of two Number ///////////////

const n1: number=20;
const n2: number=30;
if(n1>n2)
    console.log("10.Largest = ",n1);
else 
    console.log("10.Largest= ",n2);
    
//////////////////11. Student Pass or Fail ////////////////////

const marks: number=50;
if(marks>30)
    console.log("11.The student is pass");
else
    console.log("11.The student is fail");
    

/////////////12. Employyeee Salarryyy//////////////
const basic: number=10000;
const allowance: number=2000;
const totalSalary: number= basic+allowance;
console.log("12.Total Salary=", totalSalary);

    
/////////////////13. Average /////////////////
const m1: number=30;
const m2: number=40;
const m3: number=50;

const avg: number=(m1 +m2+m3)/3;
console.log("13.Average= ", avg);



///////////////////14. Celsius & Farenhite////////////////////////
const celsius: number = 45;
const fahrenheit: number = (celsius * 9 / 5) + 32;

console.log("14.Fahrenheit =", fahrenheit);


///////////////15. Electricity bill //////////////
const units: number = 70;
const bill: number = units * 3;

console.log("15.Electricity Bill =", bill);


/////////////16. Profit & Losss///////////////////
const costPrice: number = 300;
const sellingPrice: number = 500;

if (sellingPrice > costPrice)
    console.log("16.Profit =", sellingPrice - costPrice);
else
    console.log("16.Loss =", costPrice - sellingPrice);


/////////////////////17.Voting Eligibility//////////////
const age: number = 19;

if (age >= 18)
    console.log("17.Eligible to Vote");
else
    console.log("17.Not Eligible");

///////////////////18. Perimeter of Square////////////////////
const side: number = 8;
const perimeter: number = 4 * side;

console.log("18. Perimeter =", perimeter);


////////////////////19. Simple Discount////////////////////
const price: number = 10000;
const discount: number = 150;

const finalPrice: number = price - (price * discount / 100);
console.log("19. Final Price =", finalPrice);

    
/////////////////20. Simple Calculatorrrr//////////////
const num1: number = 10;
const num2: number = 5;

console.log("20.Addition =", num1 + num2);
console.log("   Subtraction =", num1 - num2);
console.log("   Multiplication =", num1 * num2);
console.log("   Division =", num1 / num2);







