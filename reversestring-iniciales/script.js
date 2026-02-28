document.addEventListener('DOMContentLoaded', () => {
    // 1. Grab DOM elements
    const textInput = document.getElementById('textInput');
    const resultDiv = document.getElementById('result');

    // 2. Core inversion logic
    const invertString = (str) => {
        return str.split('').reverse().join('');
    };

    // 3. Handler function
    const handleInvert = () => {
        const inputText = textInput.value;
        
        // If the input is empty, clear the result display
        if (!inputText) {
            resultDiv.textContent = '';
            return;
        }

        // Output the inverted text instantly
        resultDiv.textContent = invertString(inputText);
    };

    // 4. Real-time Event Listener
    // The 'input' event fires immediately on typing, pasting, or deleting
    textInput.addEventListener('input', handleInvert);
});