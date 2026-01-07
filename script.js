function recommendRide() {
    const age = parseInt(document.getElementById("age").value);
    const thrill = document.getElementById("thrill").value;
    const type = document.getElementById("type").value;
    const container = document.getElementById("output-container");
    const svg = document.getElementById("pathways");

    container.innerHTML = ""; // Clear previous cards
    svg.innerHTML = ""; // Clear previous paths

    if (!age || !thrill || !type) {
        const card = createCard("⚠️ Please fill all the details!");
        container.appendChild(card);
        return;
    }

    let recommendations = [];

    // Decision logic
    if (age < 12) recommendations.push("🎠 Kids Fun Ride", "🎡 Mini Carousel");
    else if (age >= 12 && thrill === "low") {
        if (type === "water") recommendations.push("💦 Lazy River"); 
        else recommendations.push("🎡 Ferris Wheel");
    } 
    else if (age >= 12 && thrill === "medium") {
        if (type === "roller") recommendations.push("🎢 Medium Roller Coaster");
        else recommendations.push("🚣 Water Splash Ride");
    } 
    else if (age >= 16 && thrill === "high") {
        if (type === "roller") recommendations.push("🔥 Extreme Roller Coaster");
        else recommendations.push("🌊 High-Speed Water Slide");
    } 
    else recommendations.push("🎢 Family Adventure Ride");

    // Render cards with animated delay
    recommendations.forEach((ride, index) => {
        const card = createCard(ride);
        card.style.animationDelay = `${index * 0.2}s`;
        container.appendChild(card);

        // Draw animated pathway arrow
        if (index > 0) drawArrow(svg, index);
    });
}

// Helper to create ride card
function createCard(text) {
    const card = document.createElement("div");
    card.classList.add("ride-card");
    card.textContent = text;
    return card;
}

// Draw SVG arrow between cards
function drawArrow(svg, index) {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", 20);
    line.setAttribute("y1", index * 40 + 10);
    line.setAttribute("x2", 400);
    line.setAttribute("y2", index * 40 + 10);
    line.setAttribute("stroke", "#764ba2");
    line.setAttribute("stroke-width", "3");
    line.setAttribute("stroke-dasharray", "100");
    line.setAttribute("stroke-dashoffset", "100");
    line.style.animation = "drawLine 0.6s ease forwards";
    line.style.animationDelay = `${index * 0.2}s`;
    svg.appendChild(line);
}

