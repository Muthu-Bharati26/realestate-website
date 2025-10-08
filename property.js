function toggleFilter() {
    const filterPanel = document.getElementById('filterPanel');
    filterPanel.classList.toggle('active');
}

function applyFilters() {
    const potentialUse = document.getElementById('potentialUse').value;
    const location = document.getElementById('location').value;
    const budget = document.getElementById('budget').value;

    const boxes = document.querySelectorAll('.box');
    let hasResults = false; // Flag to track if any property matches

    boxes.forEach(box => {
        const use = box.getAttribute('data-use');
        const loc = box.getAttribute('data-location');
        const price = parseInt(box.getAttribute('data-budget'), 10);

        if (
            (potentialUse === 'all' || use === potentialUse) &&
            (location === 'all' || loc === location) &&
            (!budget || price <= budget)
        ) {
            box.style.display = 'block';
            hasResults = true; // At least one property matches
        } else {
            box.style.display = 'none';
        }
    });

    const noResultMessage = document.getElementById('noResultMessage');
    if (hasResults) {
        noResultMessage.style.display = 'none'; // Hide message if results exist
    } else {
        noResultMessage.style.display = 'block'; // Show message if no results found
    }
}

function togglePropertyForm() {
    document.getElementById("propertyForm").classList.toggle("active");
}

function addProperty() {
    const name = document.getElementById("propertyName").value;
    const type = document.getElementById("propertyType").value;
    const location = document.getElementById("propertyLocation").value;
    const area = document.getElementById("propertyArea").value;
    const price = document.getElementById("propertyPrice").value;
    const facing = document.getElementById("propertyFacing").value;
    const road = document.getElementById("propertyRoad").value;
    const electricity = document.getElementById("propertyElectricity").value;
    const water = document.getElementById("propertyWater").value;
    const imageFile = document.getElementById("propertyImage").files[0];
    
    if (!name || !type || !location || !area || !price || !imageFile) {
        alert("Please fill in all required fields and select an image.");
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function (event) {
        const imageUrl = event.target.result;
        
        const propertyCard = document.createElement("div");
        propertyCard.classList.add("box");
        propertyCard.innerHTML = `
            <img src="${imageUrl}" alt="">
            <h4>Potential Use: ${type}</h4>
            <h4>Location: ${location}</h4>
            <h4>Budget: ₹${price}</h4>
            <a href="property-details.html?name=${name}&type=${type}&location=${location}&area=${area}&price=${price}&facing=${facing}&road=${road}&electricity=${electricity}&water=${water}">
                <button>Explore Property</button>
            </a>
        `;
        
        document.querySelector(".list").appendChild(propertyCard);
        togglePropertyForm();
    };
    
    reader.readAsDataURL(imageFile);
}