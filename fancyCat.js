
const fs = require('fs');

const filename = process.argv[2];

// Step 1: Check filename
if (!filename) {
    console.log("Please provide a filename.");
}

// Step 2: Check if file exists
else if (!fs.existsSync(filename)) {
    console.log("Error: File does not exist.");
}

// Step 3: Read file and display content
else {
    const data = fs.readFileSync(filename, 'utf8');

    // Step 4: Check if file is empty
    if (data.length === 0) {
        console.log("File is empty.");
        console.log("Total Lines: 0");
    }

    else {
        // Display file content
        console.log("----- File Content -----");
        console.log(data);

        // Count lines
        const lines = data.split('\n');
        const totalLines = data.endsWith('\n')
            ? lines.length - 1
            : lines.length;

        // Display line count
        console.log("------------------------");
        console.log("Total Lines:", totalLines);
    }
}
