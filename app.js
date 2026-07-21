// First step
let features = ["multiplayer", "story mode", "co-op", "open world"];
let prices = [3000, 3500, 1200, 4000];
let glitches = [3, 15, 19, 9];

for(let i = 0; i < glitches.length; i++) {
    if (glitches[i] > 30) {
        glitches.splice(i, 1);
        prices.splice(i, 1);
        features.splice(i, 1);
    }
}
console.log(glitches, prices, features);

// Second step
let gameName;
while (true) {
    gameName = prompt("Type name of game");
    if (gameName === null || gameName === " " || !isNaN(gameName)) {
        alert("try again")
    } else {
        break;
    }
}


let studioName;
while (true) {
    studioName = prompt("Type name of studio");
    if (studioName === null || studioName === " " || !isNaN(studioName)) {
        alert("try again")
    } else {
        break;
    }
}

let money;
while (true) {
    money = Number(prompt("How much momey do you give us?"));
    if (money === null || money === " " || isNaN(money)) {
        alert("try again")
    } else {
        break;
    }
}

let gameTime;
while (true) {
    gameTime = parseInt(prompt("Type how much time do we have to create game (enter number in month)"));
    if (gameTime === null || gameTime === " ") {
        alert("try again")
    } else {
        break;
    }
}

// third step
let quality;
while (true) {
    quality = prompt("standart quality or deluxe?").toLowerCase();


    switch (quality) {
    case "standard":
    alert("Quality of game will be standard.");
    break;

    case "deluxe":
    alert("Quality of game will be deluxe.");
    features.push("voice chat", "modes");
    prices.push(1200, 2900);
    glitches.push(11, 22);
    console.log(glitches, prices, features);
    break;
    default: false;
    break;
}
break;
}

// fourth step
while (true) {
    let deleteFeatures = prompt(`${features.join(", ")} what to delete?`).toLowerCase();
    let index = features.indexOf(deleteFeatures);

    if (index !== -1 || index !== null) {
        glitches.splice(index, 1);
        prices.splice(index, 1);
        features.splice(index, 1);
        alert(`${deleteFeatures} has been deleted`)

        break;

    } else {
        alert("feature not found");
    }    
}

// fifth step
let total = 0;

for(let i = 0; i < prices.length; i++) {
    total += prices[i];
}
alert(total);

if (gameTime >= 12) {
    total = total * 1.15;
} else if (gameTime <= 6) {
    total = total * 0.9;
}  

let finalBalance = money - total;

if (finalBalance >= 0) {
    let notes = "releasee succesful!\n\n";
    notes += "Studio: " + studioName +"\n";
    notes += "Game: " + gameName + "\n";
    notes += "Time: " + gameTime + "month\n";
    notes += "----------------------------\n";
    notes += "Features:\n";

    for(let i = 0; i < features.length; i++){
        notes += "• " + features[i] + " (Cost: $" + prices[i] +", Bugs: " + glitches[i] +")\n"
    }
    notes += "-----------------------------------\n";
    notes += "Total cost: $" + total.toFixed(2) + "\n";
    notes += "Remain budget: $" + finalBalance.toFixed(2);

    alert(notes);
} else {
    let bankrupt = total - money;
    alert("Studio bankrupt!\n\nStudio " + studioName + "failed to realease " + gameName + ".\n\nbankrupt: $" +bankrupt.toFixed(2));
}