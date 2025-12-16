// OS Habits Survey JavaScript
// This script collects user information and displays a personalized summary

// Collect user inputs using prompts
const userName = prompt("What is your name?");

const operatingSystem = prompt("What is your primary operating system?\n(e.g., Windows, macOS, Linux, ChromeOS)");

const folderInput = prompt("How many folders do you usually keep in your main work directory?");

// Convert folder count to a number and validate
let folderCount = Number(folderInput);

// Check if the input is a valid number
if (isNaN(folderCount)) {
    alert("Looks like that wasn't a number—using 0.");
    folderCount = 0;
}

// Create a personalized summary using template literals
const summary = `
    <div class="summary-content">
        <h2>📋 Your OS Habits Summary</h2>
        
        <div class="info-card">
            <div class="info-item">
                <span class="label">👤 Name:</span>
                <span class="value">${userName}</span>
            </div>
            
            <div class="info-item">
                <span class="label">💻 Operating System:</span>
                <span class="value">${operatingSystem}</span>
            </div>
            
            <div class="info-item">
                <span class="label">📁 Folder Count:</span>
                <span class="value">${folderCount} folders</span>
            </div>
        </div>
        
        <div class="analysis">
            <h3>🔍 Quick Analysis:</h3>
            <p>${getAnalysis(folderCount, operatingSystem)}</p>
        </div>
        
        <div class="message">
            <p>Thanks for sharing, <strong>${userName}</strong>! 
            ${getOrganizationMessage(folderCount)}</p>
        </div>
    </div>
`;

// Display the summary in the output element
document.getElementById("output").innerHTML = summary;

// Helper function to provide analysis based on folder count
function getAnalysis(count, os) {
    if (count === 0) {
        return "You keep your work directory super clean! That's either impressive organization or you haven't started using it yet. 😄";
    } else if (count <= 5) {
        return "You maintain a minimalist approach with just a few folders. Very organized!";
    } else if (count <= 15) {
        return `You have a moderate number of folders. This is a healthy balance for most ${os} users!`;
    } else if (count <= 30) {
        return "You're managing quite a few folders! You must be working on multiple projects.";
    } else {
        return "Wow! That's a lot of folders! You're either very busy or might benefit from some subfolder organization. 📂";
    }
}

// Helper function to provide organization message
function getOrganizationMessage(count) {
    if (count === 0) {
        return "Time to start organizing your files!";
    } else if (count <= 10) {
        return "Your folder structure looks well-managed!";
    } else if (count <= 25) {
        return "You're handling your file organization like a pro!";
    } else {
        return "Consider using subfolders to group related content together!";
    }
}

// Log to console for debugging
console.log("Survey completed!");
console.log("Name:", userName);
console.log("OS:", operatingSystem);
console.log("Folder Count:", folderCount);
