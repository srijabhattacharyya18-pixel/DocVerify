
# DocVerify - Document Review System

DocVerify is an educational web-based document review system developed using HTML, CSS and JavaScript. It allows users to upload sample document images, preview them, extract text using OCR technology and check for the presence of selected sample field labels.

## About the Project

The main purpose of DocVerify is to demonstrate how document text extraction and basic field checking can be performed through a web application.

The application provides a simple and user-friendly interface with a dashboard, document preview, review report and review history.

## Features

- Upload sample document images.
- Supports JPG, JPEG, PNG and WEBP formats.
- Maximum upload size of 5 MB.
- Preview uploaded documents.
- Extract text using Tesseract.js OCR.
- Check for selected sample field labels.
- Generate document review reports.
- Download reports as TXT files.
- Dashboard with review statistics.
- Recent review history.
- Clear review history.

## Technologies Used

- HTML5 - Website structure.
- CSS3 - Styling and layout.
- JavaScript - Application functionality.
- Tesseract.js - Optical Character Recognition (OCR).

## Project Structure

```text
DocVerify/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.
4. Upload a fictional sample document image.
5. View the document preview.
6. Click the Review Document button.
7. View and download the generated report.

An internet connection is required to load the Tesseract.js library from its CDN.

## How It Works

1. The user uploads a sample document image.
2. The application displays an image preview.
3. Tesseract.js extracts text from the uploaded image.
4. JavaScript checks whether selected sample field labels are present.
5. A review report is generated.
6. The dashboard statistics and review history are updated.

## Future Improvements

- Improve OCR text recognition.
- Add PDF document support.
- Improve the user interface.
- Add more sample field checks.
- Introduce more detailed review reports.
- Improve error handling.

## Important Disclaimer

DocVerify is an educational prototype. It performs basic OCR and sample field-label checks only. It does not verify official document authenticity, detect sophisticated alterations or establish whether an identity document is genuine.

Use fictional sample documents for testing. Do not upload real identity documents or sensitive personal information.

## Author

**Srija Bhattacharyya**

B.Tech Computer Science and Engineering Student

## License

This project is created for educational and learning purposes.
