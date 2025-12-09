function convertWeight() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const unit = document.getElementById('unit').value;

    // Validation
    if (!weight || weight <= 0) {
        alert('Please enter a valid weight value');
        return;
    }

    if (!height || height <= 0) {
        alert('Please enter a valid height value');
        return;
    }

    // Convert weight to kg
    let weightKg;
    if (unit === 'kg') {
        weightKg = weight;
    } else if (unit === 'lbs') {
        weightKg = weight / 2.20462;
    } else if (unit === 'g') {
        weightKg = weight / 1000;
    }

    // Convert height to meters
    const heightM = height / 100;

    // Calculate BMI
    const bmi = weightKg / (heightM * heightM);

    // Display weight conversions
    document.getElementById('resultKg').textContent = weightKg.toFixed(2);
    document.getElementById('resultLbs').textContent = (weightKg * 2.20462).toFixed(2);
    document.getElementById('resultG').textContent = (weightKg * 1000).toFixed(2);

    // Display BMI value
    document.getElementById('bmiValue').textContent = bmi.toFixed(1);

    // Determine BMI category and update card styling
    const bmiCard = document.getElementById('bmiResult');
    const bmiStatus = document.getElementById('bmiStatus');
    const bmiCategory = document.getElementById('bmiCategory');

    // Remove all category classes
    bmiCard.classList.remove('underweight', 'normal', 'overweight', 'obese');

    let category = '';
    let statusMessage = '';

    if (bmi < 18.5) {
        category = 'underweight';
        statusMessage = '⚠️ Underweight';
        bmiCategory.textContent = 'BMI Range: Less than 18.5';
        bmiCard.classList.add('underweight');
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'normal';
        statusMessage = '✅ Normal Weight';
        bmiCategory.textContent = 'BMI Range: 18.5 - 24.9';
        bmiCard.classList.add('normal');
    } else if (bmi >= 25 && bmi < 30) {
        category = 'overweight';
        statusMessage = '⚠️ Overweight';
        bmiCategory.textContent = 'BMI Range: 25 - 29.9';
        bmiCard.classList.add('overweight');
        
        // Alert user if overweight
        alert(`⚠️ You are OVERWEIGHT!\n\nYour BMI: ${bmi.toFixed(1)}\n\nBMI Range: 25 - 29.9\n\nRecommendations:\n• Increase physical activity\n• Maintain a balanced diet\n• Consult a healthcare professional`);
    } else {
        category = 'obese';
        statusMessage = '🚨 Obese';
        bmiCategory.textContent = 'BMI Range: 30 or higher';
        bmiCard.classList.add('obese');
        
        // Alert user if obese
        alert(`🚨 You are OBESE!\n\nYour BMI: ${bmi.toFixed(1)}\n\nBMI Range: 30 or higher\n\nImportant:\n• Seek medical guidance\n• Start a fitness program\n• Consult a nutritionist\n• Regular health checkups are recommended`);
    }

    bmiStatus.textContent = statusMessage;

    // Add to history
    addToHistory(weightKg, height, bmi, category);
}

function addToHistory(weightKg, height, bmi, category) {
    const historyList = document.getElementById('historyList');
    const timestamp = new Date().toLocaleString();
    
    const listItem = document.createElement('li');
    listItem.textContent = `${timestamp} - Weight: ${weightKg.toFixed(2)}kg | Height: ${height}cm | BMI: ${bmi.toFixed(1)} (${category.toUpperCase()})`;
    
    historyList.insertBefore(listItem, historyList.firstChild);
    
    // Limit history to 10 items
    while (historyList.children.length > 10) {
        historyList.removeChild(historyList.lastChild);
    }
}

function clearHistory() {
    const historyList = document.getElementById('historyList');
    historyList.innerHTML = '';
    alert('History cleared!');
}