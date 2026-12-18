
const calculateButton = document.getElementById("calculateButton");

calculateButton.addEventListener("click", function() {

    // Retrieve module name
    const moduleName = document.getElementById("module").value;

    // Retrieve assessment marks
    const assignmentMark = Number(document.getElementById("assignment").value);
    const testMark = Number(document.getElementById("test").value);
    const examMark = Number(document.getElementById("exam").value);

    // Retrieve assessment weights
    const assignmentWeight = Number(document.getElementById("assignmentWeight").value);
    const testWeight = Number(document.getElementById("testWeight").value);
    const examWeight = Number(document.getElementById("examWeight").value);

    // 4. Storing values in arrays
    const marks = [assignmentMark, testMark, examMark];
    const weights = [assignmentWeight, testWeight, examWeight];

    // Calculate total weight
    const totalWeight = assignmentWeight + testWeight + examWeight;

    // Validate inputs
    if (
        moduleName.trim() === "" ||
        marks.some(mark => !Number.isFinite(mark) || mark < 0 || mark > 100) ||
        weights.some(weight => !Number.isFinite(weight) || weight < 0 || weight > 100) ||
        totalWeight !== 100
    ) {
        alert("Please enter valid marks and weights. Total weight must equal 100%.");
        return;
    }

    // Calculation
    const finalMark =
        (assignmentMark * assignmentWeight +
         testMark * testWeight +
         examMark * examWeight) / 100;

    // isplay
    document.getElementById("finalResult").textContent =
        moduleName + ": " + finalMark.toFixed(1) + "%";

});
