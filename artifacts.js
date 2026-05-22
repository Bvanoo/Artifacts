const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function repeatTenTimes(characterName, typeAction) {
    const TOKEN = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6ImJ2YW5vb3N0dmVsZHRAZ21haWwuY29tIiwicGFzc3dvcmRfY2hhbmdlZCI6bnVsbH0.rM2ElnLC6aEn3zhbdlko38E2OG2gt582V765syoQnuM"; 
    const endpointAction = typeAction.toLowerCase(); 
    const url = `https://api.artifactsmmo.com/my/${characterName}/action/${endpointAction}`;
    const headers = {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": `Bearer ${TOKEN}`
    };
    const response = await fetch(url, { method: "POST", headers });
    const data = await response.json();
    if (data.error) {
        throw new Error(data.error.message);
    }
    
    
    for (let i = 0; i < 10; i++) {
        console.log(`\n🔄 [Loop ${i + 1}/10] Sending ${typeAction} request...`);
        
        try {
            const cooldown = data.cooldown.total_seconds;
            
            if (typeAction === "gathering") {
                const { details } = data;
                const dropsStr = details.items.map(item => `${item.quantity}x ${item.code}`).join(", ");
                console.log(`🪓 Gathered successfully! Gained: ${dropsStr}`);
                console.log(`🌟 XP gained.`); 
            } 
            else if (typeAction === "fight") {
                if(data.data.character.hp < 40){
                    const url = `https://api.artifactsmmo.com/my/${characterName}/action/rest`;
                    try {
                        const cd = data.cooldown.total_seconds;
                        const { hp_restored } = data;
                        const hp = data.character.hp;
                        const max_hp = data.character.max_hp;
                        
                        console.log(`🛏️  Rested and restored ${hp_restored} HP.`);
                        console.log(`❤️  Current HP: ${hp}/${max_hp}`);
                        } catch (error) {
                        console.error("❌ " + error);
                        }
                        sleep(cd*1000);
                }
                const { fight } = data;
                const fightStats = fight.characters[0];
                console.log(fight.result === "win" ? "🏆 Fight won!" : "💀 Fight lost!");
                console.log(`⚔️ XP gained: ${fightStats.xp} | HP remaining: ${fightStats.final_hp}`);
                
                if (fightStats.drops && fightStats.drops.length > 0) {
                    const dropsStr = fightStats.drops.map(d => `${d.quantity}x ${d.code}`).join(", ");
                    console.log(`🎁 Loot dropped: ${dropsStr}`);
                }
            } 
            else if (typeAction === "rest") {
                const { hp_restored, character } = data;
                console.log(`🛏️ Rested and restored ${hp_restored} HP.`);
                console.log(`❤️ Current HP: ${character.hp}/${character.max_hp}`);
            }

            console.log(`⏳ Cooldown active. Pausing script for ${cooldown} seconds...`);
            await sleep(cooldown * 1000);

        } catch (error) {
            console.error("❌ Action failed: " + error.message);
            console.log("⏳ Waiting 5 seconds before trying the next iteration due to error...");
            await sleep(5000); 
        }
    }
    console.log("\n✅ Finished 10 action cycles successfully!");
}

async function figth(characterName) {
    const TOKEN = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6ImJ2YW5vb3N0dmVsZHRAZ21haWwuY29tIiwicGFzc3dvcmRfY2hhbmdlZCI6bnVsbH0.rM2ElnLC6aEn3zhbdlko38E2OG2gt582V765syoQnuM"; 
    const endpointAction = typeAction.toLowerCase(); 
    const url = `https://api.artifactsmmo.com/my/${characterName}/action/${endpointAction}`;
    const headers = {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": `Bearer ${TOKEN}`
    };

}

async function move(characterName, X,Y) {
    const TOKEN = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6ImJ2YW5vb3N0dmVsZHRAZ21haWwuY29tIiwicGFzc3dvcmRfY2hhbmdlZCI6bnVsbH0.rM2ElnLC6aEn3zhbdlko38E2OG2gt582V765syoQnuM"; 
    const url = `https://api.artifactsmmo.com/my/${characterName}/action/move`;
    const headers = {
    "Accept": "application/json",
    "Content-Type": "application/json",
    "Authorization": `Bearer ${TOKEN}`
    };
    const body = JSON.stringify({ x: X, y: Y });

    try {
    const response = await fetch(url, { method: "POST", headers, body });
    const data = await response.json();
    
    if (data.error) throw new Error(data.error.message);
    
    const { destination, cooldown } = data.data;
    console.log(`✅ Moved to (${destination.x}, ${destination.y}) on ${destination.name}`);
    console.log(`⏳ Cooldown started: ${cooldown.total_seconds} seconds`);
    } catch (error) {
    console.error("❌ " + error);
    }
}

// move("Wks", 0, 1);
// figth("Wks");
repeatTenTimes("Wks", "fight");
