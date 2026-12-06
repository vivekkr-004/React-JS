
// A closure in js is when an inner function remembers the variables of its outer function, even after the outer function has finished executing.
function outer () {
    var b = 10;
    function inner() {
        var a = 20;
        console.log(a+b);
    }
    return inner;
}

let result = outer(); // return kar raha hai inner fun pura and store in result var.
// result() // 30