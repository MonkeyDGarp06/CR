const { MongoClient } = require('mongodb');

async function checkNextMatchBug() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('RKS');
    
    // find any bracket
    const bracket = await db.collection('brackets').findOne({});
    if (!bracket) {
      console.log('No bracket found');
      return;
    }
    
    console.log(`Testing bracket: ${bracket.tournament_id}`);
    
    // Print out matches to see what they look like
    bracket.matches.forEach(m => {
      console.log(`${m.matchId} [${m.status}] W:${m.winner_tag} | P1: ${m.player1?.name} P2: ${m.player2?.name}`);
    });
    
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

checkNextMatchBug();
