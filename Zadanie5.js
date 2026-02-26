const display = document.getElementById('display');
const pressedKeys = new Set();
const displayedKeys = new Set();

document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key.length > 1) return;
    if (pressedKeys.has(key)) {
        if (!displayedKeys.has(key)) {
            display.textContent += key + " ";
            displayedKeys.add(key);
        }
    } else {
        pressedKeys.add(key);
    }
});