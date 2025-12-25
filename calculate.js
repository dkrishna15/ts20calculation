//////1.Additionnnn///////
var a = 100;
var b = 200;
var sum = a + b;
console.log("1.Sum=", a + b);
///////2.Subtraction///////
var c = 500;
var d = 100;
var sub = c - d;
console.log("2.Sub=", c - d);
/////////3.Multiply//////////
var e = 10;
var f = 20;
console.log("3.Multiplication=", e * f);
///////////4.Divideee///////////
var g = 200;
var h = 10;
console.log("4.Divide=", g / h);
//////////5.Area of Rectangle/////////
var leng = 20;
var breadth = 20;
var area = leng * breadth;
console.log("5.Area=", area);
//////////6.Area of Circle////////////
var r = 7;
var areaCircle = 3.14 * r * r;
console.log("6.Area of Circle= ", areaCircle);
/////////7.Even or Oddd///////////
var num = 6;
if (num % 2 === 0)
    console.log("7.The Number is Even");
else
    console.log("7.The Number is Odd");
/////////////8.Positive or Negative//////////////////
var val = -10;
if (val > 0)
    console.log("8.It is a positive Number");
else
    console.log("8.It is a negative Number");
//////////9.Simple Interest/////////////////
var principal = 1000;
var rate = 5;
var time = 2;
var si = (principal * rate * time) / 100;
console.log("9.Simple Interest=", si);
//////////////10.Largest of two Number ///////////////
var n1 = 20;
var n2 = 30;
if (n1 > n2)
    console.log("10.Largest = ", n1);
else
    console.log("10.Largest= ", n2);
//////////////////11. Student Pass or Fail ////////////////////
var marks = 50;
if (marks > 30)
    console.log("11. The student is pass");
else
    console.log("11. The student is fail");
/////////////12. Employyeee Salarryyy//////////////
var basic = 10000;
var allowance = 2000;
var totalSalary = basic + allowance;
console.log("12.Total Salary=", totalSalary);
/////////////////13. Average /////////////////
var m1 = 30;
var m2 = 40;
var m3 = 50;
var avg = (m1 + m2 + m3) / 3;
console.log("13.Average= ", avg);
///////////////////14. Celsius & Farenhite////////////////////////
var celsius = 45;
var fahrenheit = (celsius * 9 / 5) + 32;
console.log("14.Fahrenheit =", fahrenheit);
///////////////15. Electricity bill //////////////
var units = 70;
var bill = units * 3;
console.log("15.Electricity Bill =", bill);
/////////////16. Profit & Losss///////////////////
var costPrice = 300;
var sellingPrice = 500;
if (sellingPrice > costPrice)
    console.log("16.Profit =", sellingPrice - costPrice);
else
    console.log("16.Loss =", costPrice - sellingPrice);
/////////////////////17.Voting Eligibility//////////////
var age = 19;
if (age >= 18)
    console.log("17.Eligible to Vote");
else
    console.log("17.Not Eligible");
///////////////////18. Perimeter of Square////////////////////
var side = 8;
var perimeter = 4 * side;
console.log("18. Perimeter =", perimeter);
////////////////////19. Simple Discount////////////////////
var price = 10000;
var discount = 150;
var finalPrice = price - (price * discount / 100);
console.log("19. Final Price =", finalPrice);
/////////////////20. Simple Calculatorrrr//////////////
var num1 = 10;
var num2 = 5;
console.log("20.Addition =", num1 + num2);
console.log("   Subtraction =", num1 - num2);
console.log("   Multiplication =", num1 * num2);
console.log("   Division =", num1 / num2);
