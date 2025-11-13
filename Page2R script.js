let educationEntries = [];

// Function to generate the correct label based on index
function getEducationLabel(index) {
    if (index === 1) return "Latest Education";
    else if (index === 2) return "2nd Last Education";
    else if (index === 3) return "3rd Last Education";
    else return `${index}th Last Education`;
}

// Function to create an education entry with a delete button for entries beyond the third
function createEducationEntry(index) {
    const label = getEducationLabel(index);
    return `
        <div class="education-entry" id="education-entry-${index}">
            <h3>${label}</h3>
            <label>Where Studies</label>
            <div class="input-line">
                <input type="text" placeholder="Enter institution name" id="institution-${index}" required>
            </div>
            <div class="input-line">
                <input type="text" placeholder="Enter field of study" id="field-${index}" required>
            </div>
            <div class="input-line">
                <input type="text" placeholder="Enter CGPA or Percentage" id="cgpa-${index}" required>
            </div>
            <label>Location</label>
            <div class="input-line">
                <input type="text" placeholder="City" id="city-${index}" required>
                <input type="text" placeholder="State" id="state-${index}" required>
                <input type="text" placeholder="Country" id="country-${index}" required>
            </div>
            <label>Starting Date</label>
            <div class="input-line">
                <input type="text" placeholder="Month" id="start-month-${index}" required>
                <input type="text" placeholder="Year" id="start-year-${index}" required>
            </div>
            <label>Ending Date</label>
            <div class="input-line">
                <input type="text" placeholder="Month" id="end-month-${index}" required>
                <input type="text" placeholder="Year" id="end-year-${index}" required>
            </div>
            ${index > 3 ? `<button type="button"class="cross-nav-button" onclick="deleteEducationEntry(${index})">×</button>` : ''}
        </div>`;
}

// Function to add a new education entry
function addEducationEntry(index = null) {
    if (educationEntries.length >= 5) {
        alert("You can only add up to 5 education entries.");
        return;
    }

    if (!index) index = educationEntries.length + 1; // Increment index if not provided
    const container = document.getElementById("education-container");
    educationEntries.push(index); // Add to the array
    container.insertAdjacentHTML('beforeend', createEducationEntry(index));
    loadEducationData(index); // Load saved data for this entry if it exists
}

// Function to delete an education entry (only for entries beyond the third)
function deleteEducationEntry(index) {
    if (index > 3) {
        document.getElementById(`education-entry-${index}`).remove();
        educationEntries = educationEntries.filter((i) => i !== index);
    } else {
        alert("You cannot delete the initial three entries.");
    }
}

// Function to save education data to sessionStorage
function saveEducationData() {
    educationEntries.forEach((index) => {
        const educationData = {
            institution: document.getElementById(`institution-${index}`).value,
            field: document.getElementById(`field-${index}`).value,
            cgpa: document.getElementById(`cgpa-${index}`).value,
            city: document.getElementById(`city-${index}`).value,
            state: document.getElementById(`state-${index}`).value,
            country: document.getElementById(`country-${index}`).value,
            startMonth: document.getElementById(`start-month-${index}`).value,
            startYear: document.getElementById(`start-year-${index}`).value,
            endMonth: document.getElementById(`end-month-${index}`).value,
            endYear: document.getElementById(`end-year-${index}`).value
        };
        sessionStorage.setItem(`education-${index}`, JSON.stringify(educationData));
    });
    sessionStorage.setItem("formFilled", "true");
}

// Function to load saved education data from sessionStorage
function loadEducationData(index) {
    const savedData = JSON.parse(sessionStorage.getItem(`education-${index}`));
    if (savedData) {
        document.getElementById(`institution-${index}`).value = savedData.institution || '';
        document.getElementById(`field-${index}`).value = savedData.field || '';
        document.getElementById(`cgpa-${index}`).value = savedData.cgpa || '';
        document.getElementById(`city-${index}`).value = savedData.city || '';
        document.getElementById(`state-${index}`).value = savedData.state || '';
        document.getElementById(`country-${index}`).value = savedData.country || '';
        document.getElementById(`start-month-${index}`).value = savedData.startMonth || '';
        document.getElementById(`start-year-${index}`).value = savedData.startYear || '';
        document.getElementById(`end-month-${index}`).value = savedData.endMonth || '';
        document.getElementById(`end-year-${index}`).value = savedData.endYear || '';
    }
}

// Function to load all saved entries
function loadAllEntries() {
    let index = 1;
    while (sessionStorage.getItem(`education-${index}`)) {
        addEducationEntry(index);
        index++;
    }
}

// Function to validate all inputs
function validateInputs() {
    const inputs = document.querySelectorAll(".education-entry input[required]");
    for (const input of inputs) {
        if (!input.value.trim()) {
            alert("Please fill out all required fields.");
            input.focus();
            return false; 
        }
    }
    return true; 
}

// Navigation functions with validation
function goToSkills() {
    if (validateInputs()) {
        saveEducationData();
        window.location.href = "Page3R index.html"; 
    }
}

function goBack() {
    if (validateInputs()) {
        saveEducationData();
        window.location.href = "Page1R index.html"; 
    }
}

// Load all entries on page load
window.onload = function() {
    if (sessionStorage.getItem("formFilled")) {
        loadAllEntries();
    } else {
        addEducationEntry(); 
    }
};