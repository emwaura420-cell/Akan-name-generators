// Akan Name Generator

const maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
const femaleNames = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afia", "Ama"];
const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

document.getElementById('akanForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const day = parseInt(document.getElementById('day').value);
    const month = parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);
    const gender = document.querySelector('input[name="gender"]:checked').value;
    
    const date = new Date(year, month - 1, day);
    
    // Check if the date is valid
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
        document.getElementById('result').innerHTML = '<p style="color: red;">Invalid date. Please enter a valid date.</p>';
        return;
    }
    
    const dayIndex = date.getDay();
    const dayName = daysOfWeek[dayIndex];
    const akanName = gender === 'male' ? maleNames[dayIndex] : femaleNames[dayIndex];
    
    document.getElementById('result').innerHTML = `<p>You were born on a <strong>${dayName}</strong>, so your Akan name is <strong>${akanName}</strong>.</p>`;
});