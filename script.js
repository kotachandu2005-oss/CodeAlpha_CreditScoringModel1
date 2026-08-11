// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all tech cards and feature items
document.querySelectorAll('.tech-card, .features-list li').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Log page load
console.log('Credit Scoring Model - Page loaded successfully');

// Credit Score Prediction Logic
document.getElementById('creditForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const age = parseInt(document.getElementById('age').value);
    const income = parseInt(document.getElementById('income').value);
    const creditHistory = parseInt(document.getElementById('creditHistory').value);
    const loanAmount = parseInt(document.getElementById('loanAmount').value);
    const debtRatio = parseFloat(document.getElementById('debtRatio').value);
    const employmentStatus = document.getElementById('employmentStatus').value;
    
    // Calculate credit score based on random forest model simulation
    let score = 100; // Base score
    
    // Age factor (optimal between 30-60)
    if (age >= 30 && age <= 60) {
        score += 15;
    } else if (age >= 25 && age < 30) {
        score += 10;
    } else if (age > 60 && age <= 75) {
        score += 8;
    } else {
        score -= 5;
    }
    
    // Income factor
    if (income >= 75000) {
        score += 20;
    } else if (income >= 50000) {
        score += 15;
    } else if (income >= 30000) {
        score += 10;
    } else {
        score -= 10;
    }
    
    // Credit history factor
    if (creditHistory >= 10) {
        score += 20;
    } else if (creditHistory >= 5) {
        score += 12;
    } else if (creditHistory >= 2) {
        score += 5;
    } else {
        score -= 15;
    }
    
    // Debt to income ratio factor (lower is better)
    if (debtRatio <= 20) {
        score += 18;
    } else if (debtRatio <= 35) {
        score += 12;
    } else if (debtRatio <= 50) {
        score += 5;
    } else {
        score -= 15;
    }
    
    // Employment status factor
    if (employmentStatus === 'employed') {
        score += 15;
    } else if (employmentStatus === 'self-employed') {
        score += 10;
    } else if (employmentStatus === 'retired') {
        score += 8;
    } else {
        score -= 20;
    }
    
    // Loan to income ratio factor
    const loanToIncomeRatio = (loanAmount / income) * 100;
    if (loanToIncomeRatio <= 300) {
        score += 10;
    } else if (loanToIncomeRatio <= 500) {
        score += 5;
    } else {
        score -= 10;
    }
    
    // Normalize score to 0-100
    score = Math.max(0, Math.min(100, score));
    
    // Determine creditworthiness
    let prediction = '';
    let isNegative = false;
    
    if (score >= 80) {
        prediction = 'EXCELLENT';
    } else if (score >= 65) {
        prediction = 'GOOD';
    } else if (score >= 50) {
        prediction = 'FAIR';
    } else if (score >= 35) {
        prediction = 'POOR';
        isNegative = true;
    } else {
        prediction = 'VERY POOR';
        isNegative = true;
    }
    
    // Display result
    displayResult(prediction, score, isNegative, {age, income, creditHistory, debtRatio});
});

function displayResult(prediction, score, isNegative, data) {
    const resultContainer = document.getElementById('resultContainer');
    const resultBox = document.getElementById('result');
    
    const creditStatus = isNegative ? 'NOT APPROVED' : 'APPROVED';
    const statusClass = isNegative ? ' negative' : '';
    
    resultBox.className = 'result-box' + statusClass;
    resultBox.innerHTML = `
        <h3>Credit Assessment Result</h3>
        <div class="prediction">${prediction}</div>
        <div style="font-size: 1.2rem; margin: 0.5rem 0;">Credit Score: ${score.toFixed(1)}/100</div>
        <div style="font-size: 1.3rem; font-weight: bold; margin-top: 1rem;">
            Application Status: <span style="color: ${isNegative ? '#ffcccb' : '#90EE90'};">${creditStatus}</span>
        </div>
        <div class="score-details">
            <p><strong>Recommendation:</strong> ${getRecommendation(prediction, data)}</p>
        </div>
    `;
    
    resultContainer.style.display = 'block';
    resultContainer.scrollIntoView({behavior: 'smooth', block: 'nearest'});
}

function getRecommendation(prediction, data) {
    if (prediction === 'EXCELLENT' || prediction === 'GOOD') {
        return 'You are eligible for favorable loan terms and interest rates.';
    } else if (prediction === 'FAIR') {
        return 'You may qualify with slightly higher interest rates. Consider improving your credit history.';
    } else if (prediction === 'POOR') {
        return 'Consider working on your credit profile before applying. Focus on reducing debt ratio.';
    } else {
        return 'You currently do not meet credit approval criteria. Recommended to improve financial profile.';
    }
}

function resetForm() {
    document.getElementById('creditForm').reset();
    document.getElementById('resultContainer').style.display = 'none';
}
