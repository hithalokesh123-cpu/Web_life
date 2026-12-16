

function calculatePercentage() {

    let sub1 = Number(prompt("Enter Subject 1 marks"));
    let sub2 = Number(prompt("Enter Subject 2 marks"));
    let sub3 = Number(prompt("Enter Subject 3 marks"));
    let sub4 = Number(prompt("Enter Subject 4 marks"));
    let sub5 = Number(prompt("Enter Subject 5 marks"));

    let total = sub1 + sub2 + sub3 + sub4 + sub5;

    let percentage = (total / 500) * 100;

    document.write("Total Marks: " + total + "<br>");
    document.write("Percentage: " + percentage + "%");
}

calculatePercentage();

