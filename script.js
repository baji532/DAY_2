function showMessage(type) {
    const displayBox = document.getElementById('info-display');
    const displayText = document.getElementById('display-text');

    
    displayBox.classList.remove('hidden');

    
    const chocolateFacts = {
        milk: "🍫 Milk Chocolate: Invented in Switzerland, this crowd-favorite contains at least 10% cocoa solids and 12% milk, offering a smooth and sweet melt.",
        dark: "🍫 Dark Chocolate: Rich and sophisticated! It contains a higher percentage of cocoa solids (often 70% or more) and is highly valued for its intense depth and health-boosting antioxidants.",
        white: "🍫 White Chocolate: technically not 'true' chocolate as it contains no cocoa solids, it is delightfully buttery and sweet, made by blending cocoa butter, sugar, and milk.",
        ruby: "🍫 Ruby Chocolate: The newest addition to the chocolate family! Discovered in 2017, it is made from unfermented ruby cocoa beans and offers a natural berry flavor and pink hue without artificial colors."
    };

    
    displayBox.style.opacity = 0;
    setTimeout(() => {
        displayText.textContent = chocolateFacts[type] || "others chocolate type.";
        displayBox.style.opacity = 1;
    }, 100);
}
