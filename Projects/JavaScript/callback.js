function mul(a,b) {
    return a * b;
}

function add(a,b) {
    return a + b;
}

function sub(a,b) {
    return a - b;
}
function calc(a,b, callback) {
    return callback(a,b);
}
let product = calc(24,45,mul);
let sum = calc(23,78, add);
let difference = calc(55,33,sub);

//console.log(sum);
//console.log(product);
//console.log(difference);



function circle(radius) {
    return Math.PI * radius * radius;
}

function triangle(side) {
    return side * side * side;
}

function cone() {
    
}

function Area(value,callback1) {
    return callback1(value);
}


let cArea = Area(7,circle);
console.log(cArea.toFixed(2));
console.log(cArea.toFixed(4));


console.log(Math.sqrt(47).toFixed(2));