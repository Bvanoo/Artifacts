const TOKEN = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6ImJ2YW5vb3N0dmVsZHRAZ21haWwuY29tIiwicGFzc3dvcmRfY2hhbmdlZCI6bnVsbH0.rM2ElnLC6aEn3zhbdlko38E2OG2gt582V765syoQnuM";

document.getElementById('send').addEventListener('click', () => {

    const value = document.getElementById('Pseudo').value;

    console.log(value);

});

const CHARACTER_NAME = value;

    // API endpoint → move, fight, rest, gathering, unequip, crafting, equip   
    // Authentication headers — your token identifies you on the server
    const headers = {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": `Bearer ${TOKEN}`
    };
    
    //Move
async function move(x,y) {
    const url = `https://api.artifactsmmo.com/my/${CHARACTER_NAME}/action/move`;
    // Target coordinates: move to tile (0, 1) where the chicken is
    const body = JSON.stringify({ x: 0, y: 1 });
        
    try {
        const  response = await fetch(url, { method: "POST", headers, body });
        const data = await response.json();
        
        if (data.error) throw new Error(data.error.message);
        
        const { destination, cooldown } = data.data;
        console.log(`✅ Moved to (${destination.x}, ${destination.y}) on ${destination.name}`);
        console.log(`⏳ Cooldown started: ${cooldown.total_seconds} seconds`);
    } catch (error) {
        console.error("❌ " + error);
    }
}

//Fight
// try {
    //   const response = await fetch(url, { method: "POST", headers });
    //   const data = await response.json();
    
    //   if (data.error) throw new Error(data.error.message);
    
    //   const { fight, cooldown } = data.data;
    //   const fightStats = fight.characters[0];
    
    //   console.log(fight.result === "win" ? "🏆 Fight won!" : "💀 Fight lost!");
    //   console.log(`⚔️  XP gained: ${fightStats.xp} | HP remaining: ${fightStats.final_hp}`);
    
    //   if (fightStats.drops && fightStats.drops.length > 0) {
        //     const dropsStr = fightStats.drops.map(d => `${d.quantity}x ${d.code}`).join(", ");
        //     console.log(`🎁 Loot dropped: ${dropsStr}`);
        //   }
        // } catch (error) {
            //   console.error("❌ " + error);
            // }
            
            // //rest
            // try {
                //   const response = await fetch(url, { method: "POST", headers });
                //   const data = await response.json();
                
                //   if (data.error) throw new Error(data.error.message);
                
                //   const { hp_restored } = data.data;
                //   const hp = data.data.character.hp;
                //   const max_hp = data.data.character.max_hp;
                
                //   console.log(`🛏️  Rested and restored ${hp_restored} HP.`);
                //   console.log(`❤️  Current HP: ${hp}/${max_hp}`);
                // } catch (error) {
//   console.error("❌ " + error);
// }
