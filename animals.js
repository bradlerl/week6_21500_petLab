const petsData = [
    {
        petName: "Stella",
        age: 7,
        weightInKilos: 24,
        breed: "Dalmation"
    },
    {
        petName: "Cody",
        age: 8,
        weightInKilos: 22,
        breed: "Corgi"
    },
    {
        petName: "Mango",
        age: 2,
        weightInKilos: 11,
        breed: "Persian"
    },
    {
        petName: "Lucy",
        age: 4,
        weightInKilos: 35,
        breed: "Ball Python"
    },
    {
        petName: "Buhmie",
        age: 1,
        weightInKilos: 28,
        breed: "Bull-dog"
    }
];

function showInfo() {
    const userInput = document.querySelector("#petNum").value;
    const petIndex = parseInt(userInput) - 1;
    
    if (isNaN(petIndex) || petIndex < 0 || petIndex >= petsData.length) {
        document.querySelector(".selectedPetInfo").textContent = "Please enter a valid number between 1 and " + petsData.length;
        return;
    }

    const pet = petsData[petIndex];

    const message = `${pet.petName} is ${pet.age} years old. This ${pet.breed} weighs ${pet.weightInKilos} kilos.`;

    document.querySelector(".selectedPetInfo").textContent = message;
}