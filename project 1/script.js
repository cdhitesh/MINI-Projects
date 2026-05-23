class Crop {
    constructor(name, space, profit) {
        this.name = name;
        this.space = space;
        this.profit = profit;
    }

    getProfitToSpaceRatio() {
        return this.profit / this.space;
    }
}

let crops = [];

function maximizeProfit(crops, availableSpace) {
    // Sort crops by profit-to-space ratio in descending order
    crops.sort((a, b) => b.getProfitToSpaceRatio() - a.getProfitToSpaceRatio());

    let totalProfit = 0;
    let usedSpace = 0;
    let selectedCrops = [];

    crops.forEach(crop => {
        if (usedSpace + crop.space <= availableSpace) {
            // If the whole crop fits, take it entirely
            usedSpace += crop.space;
            totalProfit += crop.profit;
            selectedCrops.push(`Crop: ${crop.name}, Space: ${crop.space}, Profit: ₹${crop.profit}`);
        } else {
            // If only part of the crop fits, take the fractional part
            let remainingSpace = availableSpace - usedSpace;
            let fraction = remainingSpace / crop.space;
            totalProfit += crop.profit * fraction;
            usedSpace += crop.space * fraction;  // Corrected to use fraction of crop space
            selectedCrops.push(`Crop: ${crop.name}, Space: ${remainingSpace.toFixed(2)}, Profit: ₹${(crop.profit * fraction).toFixed(2)} (partial)`);
        }
    });

    const outputDiv = document.getElementById("output");
    outputDiv.innerHTML = `
        <h3>Selected Crops to Maximize Profit:</h3>
        ${selectedCrops.length ? selectedCrops.join('<br>') : 'No crops can be selected with the given space.'}
        <h4>Total Profit: ₹${totalProfit.toFixed(2)}</h4>
        <h4>Total Space Used: ${usedSpace.toFixed(2)} / ${availableSpace.toFixed(2)}</h4>
    `;
}

document.getElementById("cropForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const cropName = document.getElementById("cropName").value;
    const profit = parseFloat(document.getElementById("profit").value);
    const space = parseFloat(document.getElementById("space").value);
    const availableSpace = parseFloat(document.getElementById("availableSpace").value);

    // Create a new crop and add it to the list
    const newCrop = new Crop(cropName, space, profit);
    crops.push(newCrop);

    // Clear the form inputs
    document.getElementById("cropName").value = '';
    document.getElementById("profit").value = '';
    document.getElementById("space").value = '';

    // Calculate the maximum profit and display results
    maximizeProfit(crops, availableSpace);
});
