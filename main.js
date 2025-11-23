
document.querySelector("#generateBtn").addEventListener("click", generatePlan);

async function generatePlan() {

    const key = document.querySelector("#mistralKey").value;
    const currentKm = document.querySelector("#currentKm").value;
    const targetKm = document.querySelector("#targetKm").value;
    const days = document.querySelector("#daysPerWeek").value;
    const weeks = document.querySelector("#planWeeks").value;

    const outputText = document.querySelector("#outputText");
    const runningPlan = document.querySelector("#runningPlan");

    outputText.textContent = "Generating plan...";
    runningPlan.textContent = "";

    const prompt = `
Create a progressive running plan inspired by Hal Higdon.
Inputs:
- Current weekly km: ${currentKm}
- Target weekly km: ${targetKm}
- Days per week: ${days}
- Total plan length: ${weeks} weeks

First give a short explanation of the progression.
Then provide a week-by-week schedule.
Be concise but helpful.
`;

    try {
        const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + key,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "ministral-8b-2410",
                messages: [
                    { role: "system", content: "You are a concise running coach assistant." },
                    { role: "user", content: prompt }
                ],
                temperature: 0.7,
                max_tokens: 1200
            })
        });

        const data = await response.json();
        const text = data.choices?.[0]?.message?.content || "No response received.";


        // Split explanation & plan
        const parts = text.split("Week 1");
        outputText.textContent = parts[0].trim();
        runningPlan.textContent = "Week 1" + parts[1];

    } catch (error) {
        outputText.textContent = "Error: Invalid Mistral API key";
    }
}

