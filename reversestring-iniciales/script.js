document.addEventListener('DOMContentLoaded', () => {
    // 1. Grab DOM elements
    const textInput = document.getElementById('textInput');
    const invertBtn = document.getElementById('invertBtn');
    const resultDiv = document.getElementById('result');

    // 2. Core inversion logic
    const invertString = (str) => {
        // split('') converts string to array
        // reverse() reverses the array in place
        // join('') converts the array back to a string
        return str.split('').reverse().join('');
    };

    // 3. Handler function
    const handleInvert = () => {
        const inputText = textInput.value;
        
        if (!inputText.trim()) {
            resultDiv.textContent = 'Please enter some text.';
            resultDiv.style.color = '#d9534f'; // red for error
            return;
        }

        const invertedText = invertString(inputText);
        resultDiv.textContent = invertedText;
        resultDiv.style.color = '#333'; // reset color
    };

    // 4. Event Listeners
    // Trigger on button click
    invertBtn.addEventListener('click', handleInvert);

    // Trigger on 'Enter' key press for better UX
    textInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            handleInvert();
        }
    });
});