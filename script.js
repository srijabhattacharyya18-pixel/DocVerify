
// ==========================================
// DOCVERIFY - DOCUMENT REVIEW SYSTEM
// ==========================================


// 1. GET HTML ELEMENTS

const documentInput = document.getElementById("documentInput");
const verifyBtn = document.getElementById("verifyBtn");
const resultContent = document.getElementById("resultContent");

const previewImage = document.getElementById("previewImage");
const previewMessage = document.getElementById("previewMessage");

const downloadBtn = document.getElementById("downloadBtn");

const totalReviewsDisplay = document.getElementById("totalReviews");
const successfulReviewsDisplay = document.getElementById("successfulReviews");
const issueReviewsDisplay = document.getElementById("issueReviews");

const reviewHistory = document.getElementById("reviewHistory");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");


// 2. VARIABLES

let selectedFile = null;
let latestReport = "";

let reviewCount = 0;
let successfulCheckCount = 0;
let issueReviewCount = 0;


// 3. ALLOWED FILE TYPES

const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

const maxFileSize = 5 * 1024 * 1024;


// 4. CHECK HTML ELEMENTS

if (
    !documentInput ||
    !verifyBtn ||
    !resultContent ||
    !previewImage ||
    !previewMessage ||
    !downloadBtn ||
    !totalReviewsDisplay ||
    !successfulReviewsDisplay ||
    !issueReviewsDisplay ||
    !reviewHistory ||
    !clearHistoryBtn
) {
    console.error(
        "DocVerify error: One or more HTML elements could not be found. Check the element IDs in index.html."
    );
}


// ==========================================
// 5. DOCUMENT UPLOAD AND IMAGE PREVIEW
// ==========================================

documentInput.addEventListener("change", function () {

    const file = documentInput.files[0];

    if (!file) {
        return;
    }

    // Check file format

    if (!allowedTypes.includes(file.type)) {

        alert("Please upload a JPG, PNG or WEBP image.");

        documentInput.value = "";
        selectedFile = null;

        previewImage.src = "";
        previewImage.style.display = "none";
        previewMessage.style.display = "block";

        return;
    }

    // Check file size

    if (file.size > maxFileSize) {

        alert("File size must be less than 5 MB.");

        documentInput.value = "";
        selectedFile = null;

        previewImage.src = "";
        previewImage.style.display = "none";
        previewMessage.style.display = "block";

        return;
    }

    selectedFile = file;

    // Display image preview

    const reader = new FileReader();

    reader.onload = function (event) {

        previewImage.src = event.target.result;

        previewImage.style.display = "block";

        previewMessage.style.display = "none";

    };

    reader.onerror = function () {

        alert("Unable to preview the selected image.");

    };

    reader.readAsDataURL(selectedFile);

});


// ==========================================
// 6. CHECK SAMPLE DOCUMENT FIELDS
// ==========================================

function checkSampleFields(extractedText) {

    const requiredFields = [
        "Name",
        "Date of Birth",
        "Sample ID",
        "Address"
    ];

    let issues = [];

    requiredFields.forEach(function (field) {

        if (
            !extractedText.toLowerCase().includes(
                field.toLowerCase()
            )
        ) {

            issues.push(field + " field not found.");

        }

    });

    let report;

    if (issues.length === 0) {

        report = "All sample field labels were found.";

    } else {

        report = issues.join("\n");

    }

    return {
        issues: issues,
        report: report
    };

}


// ==========================================
// 7. REVIEW DOCUMENT USING OCR
// ==========================================

verifyBtn.addEventListener("click", async function () {

    if (!selectedFile) {

        alert("Please upload a sample document first.");

        return;

    }

    if (
        typeof Tesseract === "undefined" ||
        typeof Tesseract.recognize !== "function"
    ) {

        alert("OCR library could not load. Check your internet connection and refresh the page.");

        return;

    }

    verifyBtn.disabled = true;

    verifyBtn.textContent = "Reviewing...";

    resultContent.textContent =
        "Extracting text from your sample document. Please wait...";

    try {

        // Extract text using Tesseract OCR

        const result = await Tesseract.recognize(
            selectedFile,
            "eng"
        );

        const extractedText = result.data.text;

        // Check sample fields

        const fieldReport = checkSampleFields(extractedText);

        // Update counters

        reviewCount++;

        if (fieldReport.issues.length === 0) {

            successfulCheckCount++;

        } else {

            issueReviewCount++;

        }

        // Get current date and time

        const currentDate = new Date().toLocaleString();

        // Generate report

        latestReport =
            "DOCUMENT REVIEW REPORT\n" +
            "================================\n\n" +

            "File Name: " + selectedFile.name + "\n\n" +

            "Review Date: " + currentDate + "\n\n" +

            "EXTRACTED TEXT:\n" +
            "--------------------------------\n" +
            extractedText + "\n\n" +

            "SAMPLE FIELD CHECK:\n" +
            "--------------------------------\n" +
            fieldReport.report + "\n\n" +

            "ISSUES FOUND:\n" +
            "--------------------------------\n" +

            (
                fieldReport.issues.length > 0
                    ? fieldReport.issues.join("\n")
                    : "No missing sample field labels."
            ) +

            "\n\n" +

            "IMPORTANT NOTE:\n" +
            "This is an educational text and field review only. It does not establish the authenticity of an official document.";

        // Display report

        resultContent.textContent = latestReport;

        // Update dashboard

        updateDashboard();

        // Add to history

        addToHistory(selectedFile.name, currentDate);

    }

    catch (error) {

        console.error("Document review error:", error);

        resultContent.textContent =
            "An error occurred while reviewing the document.\n\n" +
            error.message;

    }

    finally {

        verifyBtn.disabled = false;

        verifyBtn.textContent = "Review Document";

    }

});


// ==========================================
// 8. UPDATE DASHBOARD
// ==========================================

function updateDashboard() {

    totalReviewsDisplay.textContent = reviewCount;

    successfulReviewsDisplay.textContent =
        successfulCheckCount;

    issueReviewsDisplay.textContent =
        issueReviewCount;

}


// ==========================================
// 9. ADD DOCUMENT TO REVIEW HISTORY
// ==========================================

function addToHistory(fileName, date) {

    if (reviewCount === 1) {

        reviewHistory.innerHTML = "";

    }

    const historyItem = document.createElement("p");

    historyItem.textContent =
        fileName + " - Reviewed on " + date;

    reviewHistory.prepend(historyItem);

}


// ==========================================
// 10. DOWNLOAD REVIEW REPORT
// ==========================================

downloadBtn.addEventListener("click", function () {

    if (!latestReport) {

        alert("Please review a document before downloading the report.");

        return;

    }

    const blob = new Blob(
        [latestReport],
        { type: "text/plain" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "DocVerify_Report.txt";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

});


// ==========================================
// 11. CLEAR REVIEW HISTORY
// ==========================================

clearHistoryBtn.addEventListener("click", function () {

    if (reviewCount === 0) {

        alert("There is no review history to clear.");

        return;

    }

    const confirmation = confirm(
        "Are you sure you want to clear the review history?"
    );

    if (confirmation) {

        reviewCount = 0;

        successfulCheckCount = 0;

        issueReviewCount = 0;

        reviewHistory.innerHTML =
            "<p>No reviews yet.</p>";

        updateDashboard();

        resultContent.textContent =
            "Review history has been cleared.";

        latestReport = "";

    }

});


// ==========================================
// 12. INITIALIZE DASHBOARD
// ==========================================

updateDashboard();

console.log("DocVerify JavaScript loaded successfully.");
