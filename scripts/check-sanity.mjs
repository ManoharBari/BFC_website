import { client } from "../src/sanity/client.ts";

async function main() {
  try {
    const docs = await client.fetch('*[_type in ["athlete", "bout", "event", "fightResult", "rankingTable", "mediaItem", "partner", "post"]]{ _type, _id, title, name }');
    console.log(`Found ${docs.length} documents in Sanity:`);
    const byType = {};
    for (const d of docs) {
      byType[d._type] = (byType[d._type] || 0) + 1;
    }
    console.log(byType);
  } catch (err) {
    console.error("Sanity query error:", err.message);
  }
}

main();

