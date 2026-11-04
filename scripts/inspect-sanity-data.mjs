import { client } from "../src/sanity/client.ts";

async function main() {
  try {
    const athletes = await client.fetch('*[_type == "athlete"]{ _id, name, "slug": slug.current, nickname, weightClass, discipline, record }');
    console.log("Sanity Athletes:", athletes);

    const bouts = await client.fetch('*[_type == "bout"]{ _id, segment, order, weightClass, "fighterA": fighterA->name, "fighterB": fighterB->name }');
    console.log("Sanity Bouts:", bouts);

    const event = await client.fetch('*[_type == "event"][0]{ _id, name, title, date, venue, doors }');
    console.log("Sanity Event:", event);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

main();

