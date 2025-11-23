async function mistralChat(prompt) {
    const keyAPIvalue = document.querySelector("#key").value;

    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${keyAPIvalue}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "ministral-8b-2410",
            messages: [
                { role: "system", content: "You are a AI traveler assistant." },
                { role: "user", content: prompt }
            ],
            temperature: 0.7,
            max_tokens: 512
        })
    });

    const data = await response.json();
    return data.choices[0].message.content;
}

/* BEREGN-KNAP */
const button = document.querySelector("#click");

button.addEventListener("click", async function () {
    const countryValue = document.querySelector("#country").value;
    const budgetValue = document.querySelector("#budget").value;
    const daysValue = document.querySelector("#nDays").value;

    const outputDiv = document.querySelector("#output");
    outputDiv.textContent = "Waiting";

    const prompt = `
You are a travel budget assistant.

Destination: ${countryValue}
Budget: ${budgetValue} DKK
Days: ${daysValue}

Calculate approximate travel costs (accommodation, food, transport, activities). 
Then compare the total cost with the user's budget.

If the total cost is higher than the budget, adjust the plan so the trip fits within the budget.

Keep the text short and use these bold headings:
Accommodation:
Food and Drinks:
Transport:
Activities:
Total Estimated Cost:
Budget Result:

No long explanations.
`;

    const output = await mistralChat(prompt);
    outputDiv.textContent = output;
});

/* RESET-KNAP */
const resetBtn = document.querySelector("#resetBtn");

resetBtn.addEventListener("click", function () {
    document.querySelector("#country").value = "";
    document.querySelector("#budget").value = "";
    document.querySelector("#nDays").value = "";
    document.querySelector("#output").textContent = "";
});
