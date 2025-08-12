// JavaScript code to create a flower design dynamically

// Create the flower container
const flowerContainer = document.createElement('div');
flowerContainer.style.position = 'relative';
flowerContainer.style.width = '100px';
flowerContainer.style.height = '100px';
flowerContainer.style.margin = 'auto';
flowerContainer.style.top = '50%';
flowerContainer.style.transform = 'translateY(-50%)';

document.body.style.backgroundColor = '#f0f8ff';
document.body.style.height = '100vh';
document.body.style.display = 'flex';
document.body.style.justifyContent = 'center';
document.body.style.alignItems = 'center';
document.body.style.margin = 0;
document.body.appendChild(flowerContainer);

// Function to create petals
function createPetal(index, totalPetals) {
    const angle = (360 / totalPetals) * index;
    const petal = document.createElement('div');
    petal.style.position = 'absolute';
    petal.style.width = '50px';
    petal.style.height = '100px';
    petal.style.backgroundColor = '#ff69b4';
    petal.style.borderRadius = '50%';
    petal.style.transformOrigin = 'bottom center';
    petal.style.transform = `rotate(${angle}deg) translateY(-50%)`;
    petal.style.animation = `grow 2s infinite ease-in-out ${index * 0.25}s`;
    flowerContainer.appendChild(petal);
}

// Create petals
const totalPetals = 8;
for (let i = 0; i < totalPetals; i++) {
    createPetal(i, totalPetals);
}

// Create the flower center
const center = document.createElement('div');
center.style.position = 'absolute';
center.style.top = '50%';
center.style.left = '50%';
center.style.width = '40px';
center.style.height = '40px';
center.style.backgroundColor = '#ffa500';
center.style.borderRadius = '50%';
center.style.transform = 'translate(-50%, -50%)';
flowerContainer.appendChild(center);

// Add animations
const style = document.createElement('style');
style.innerHTML = `
    @keyframes grow {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
`;
document.head.appendChild(style);
