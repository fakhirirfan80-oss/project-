
function showOutput(result) {
    document.getElementById("output").textContent = result;
}

// Task 20
function task20() {
    var firstNames = ["Ali", "Bilal"];
    var lastNames = ["Raza", "Khan"];

    var result = "";

    for (var i = 0; i < firstNames.length; i++) {
        for (var j = 0; j < lastNames.length; j++) {
            result += firstNames[i] + " " + lastNames[j] + "\n";
        }
    }

    showOutput(result);
}

// Task 21
function task21() {
    var city = prompt("Enter city name");

    showOutput(
        "Uppercase: " + city.toUpperCase() +
        "\nLowercase: " + city.toLowerCase()
    );
}

// Task 22
function task22() {
    var word = "JavaScript";

    showOutput(
        "Length: " + word.length +
        "\nFirst 4 Characters: " + word.slice(0, 4)
    );
}

// Task 23
function task23() {
    var sentence = "I am learning JavaScript";

    var index = sentence.indexOf("JavaScript");

    if (index !== -1) {
        showOutput("Found at index: " + index);
    } else {
        showOutput("Not found");
    }
}

// Task 24
function task24() {
    var name = "Fakhir";

    showOutput(
        "First: " + name.charAt(0) +
        "\nMiddle: " + name.charAt(3) +
        "\nLast: " + name.charAt(name.length - 1)
    );
}

// Task 25
function task25() {
    var text = "This is a bad day. Bad weather too.";

    var result1 = text.replace("bad", "good");
    var result2 = text.replaceAll(/bad/gi, "good");

    showOutput(
        "Replace: " + result1 +
        "\nReplace All: " + result2
    );
}

// Mini Assignment A
function miniA() {
    var name = prompt("Enter your name");

    name = name.trim().replace(/\s+/g, " ");
    name = name.toLowerCase();

    name = name.replace(/spam/gi, "***");

    showOutput("Clean Name: " + name);
}

// Task 26
function task26() {
    var num = 4.6;

    showOutput(
        "Round: " + Math.round(num) +
        "\nFloor: " + Math.floor(num) +
        "\nCeil: " + Math.ceil(num)
    );
}

// Task 27
function task27() {
    var dice = Math.floor(Math.random() * 6) + 1;
    var otp = Math.floor(Math.random() * 100) + 1;

    showOutput(
        "Dice Number: " + dice +
        "\nRandom Number: " + otp
    );
}

// Task 28
function task28() {
    var a = "45";
    var b = "19.99";

    var num1 = parseInt(a);
    var num2 = parseFloat(b);

    showOutput(
        "First Number: " + num1 +
        "\nSecond Number: " + num2 +
        "\nAddition: " + (num1 + num2)
    );
}

// Task 29
function task29() {
    var num = Number("120");
    var text = (120).toString();

    showOutput(
        "Number: " + num +
        "\nType: " + typeof num +
        "\nString: " + text +
        "\nType: " + typeof text
    );
}

// Task 30
function task30() {
    var bill = 123.45678;

    showOutput(
        "Original Bill: " + bill +
        "\nFinal Bill: " + bill.toFixed(2)
    );
}

// Mini Assignment B
function miniB() {
    var price = Number(prompt("Enter item price"));
    var quantity = Number(prompt("Enter quantity"));

    var total = price * quantity;

    var discount = total * 0.10;
    total = total - discount;

    var tax = total * 0.05;
    total = total + tax;

    var coupon = Math.floor(Math.random() * 10) + 1;

    showOutput(
        "Original Bill: " + (price * quantity).toFixed(2) +
        "\nDiscount: " + discount.toFixed(2) +
        "\nTax: " + tax.toFixed(2) +
        "\nFinal Bill: " + total.toFixed(2) +
        "\nLucky Coupon: " + coupon
    );
}

// Task 31
function task31() {
    var today = new Date();

    showOutput("Current Date and Time: " + today);
}

// Task 32
function task32() {
    var today = new Date();

    var year = today.getFullYear();
    var month = today.getMonth();
    var day = today.getDay();
    var hours = today.getHours();
    var minutes = today.getMinutes();

    showOutput(
        "Year: " + year +
        "\nMonth Index: " + month +
        "\nDay: " + day +
        "\nHours: " + hours +
        "\nMinutes: " + minutes
    );
}

// Task 33
function task33() {
    var eventDate = new Date("December 25, 2026");

    var milliseconds = eventDate.getTime();

    var today = new Date();

    var difference = milliseconds - today.getTime();

    showOutput(
        "Event Date: " + eventDate +
        "\nMilliseconds: " + milliseconds +
        "\nDifference: " + difference
    );
}

// Task 34
function task34() {
    var date = new Date();

    date.setFullYear(2027);
    date.setMonth(5);
    date.setDate(15);

    showOutput("Updated Date: " + date);
}

// Mini Assignment C
function miniC() {
    var month = Number(prompt("Enter month (1-12)"));
    var day = Number(prompt("Enter day"));

    var year = new Date().getFullYear();

    var eventDate = new Date(year, month - 1, day);

    if (
        month < 1 || month > 12 ||
        day < 1 ||
        eventDate.getMonth() !== month - 1 ||
        eventDate.getDate() !== day
    ) {
        showOutput("Invalid Date");
    } else {
        var result =
            year + "-" +
            String(month).padStart(2, "0") + "-" +
            String(day).padStart(2, "0");

        showOutput("Event Date: " + result);
    }
}

// Task 35
function task35() {
    function greetStudent() {
        return "Welcome Student!";
    }

    showOutput(greetStudent());
}

// Task 36
function task36() {
    function calculateArea(width, height) {
        return width * height;
    }

    var area = calculateArea(5, 10);

    showOutput("Area: " + area);
}

// Task 37
function task37() {
    function applyDiscount(price, discountPercent) {
        var discount = price * discountPercent / 100;

        return price - discount;
    }

    var finalPrice = applyDiscount(1000, 20);

    showOutput("Final Price: " + finalPrice);
}

// Task 38
function task38() {
    var name = "Ali";

    function showName() {
        var age = 18;

        return "Name: " + name +
               "\nAge: " + age;
    }

    showOutput(
        showName() +
        "\nGlobal variable is accessible outside." +
        "\nLocal variable is not accessible outside."
    );
}

// Task 39
function task39() {
    var day = Number(prompt("Enter day number (1-7)"));

    switch (day) {
        case 1:
            showOutput("Monday");
            break;

        case 2:
            showOutput("Tuesday");
            break;

        case 3:
            showOutput("Wednesday");
            break;

        case 4:
            showOutput("Thursday");
            break;

        case 5:
            showOutput("Friday");
            break;

        case 6:
            showOutput("Saturday");
            break;

        case 7:
            showOutput("Sunday");
            break;
    }
}

// Task 40
function task40() {
    var grade = prompt("Enter Grade A, B or C");

    switch (grade.toUpperCase()) {
        case "A":
            showOutput("Excellent");
            break;

        case "B":
            showOutput("Good");
            break;

        case "C":
            showOutput("Average");
            break;

        default:
            showOutput("Invalid Grade");
    }
}

// Mini Assignment D
function miniD() {

    var english = Number(prompt("Enter English Marks"));
    var maths = Number(prompt("Enter Maths Marks"));
    var computer = Number(prompt("Enter Computer Marks"));

    function calculateTotal(a, b, c) {
        return a + b + c;
    }

    function calculatePercentage(total) {
        return (total / 300) * 100;
    }

    var total = calculateTotal(
        english, maths, computer
    );

    var percentage = calculatePercentage(total);

    var grade;

    if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    var remark;

    switch (grade) {
        case "A":
            remark = "Excellent";
            break;

        case "B":
            remark = "Very Good";
            break;

        case "C":
            remark = "Good";
            break;

        case "D":
            remark = "Pass";
            break;

        case "F":
            remark = "Fail";
            break;

        default:
            remark = "Invalid Grade";
    }

    showOutput(
        "Total Marks: " + total + "/300" +
        "\nPercentage: " + percentage.toFixed(2) + "%" +
        "\nGrade: " + grade +
        "\nRemark: " + remark
    );
}
