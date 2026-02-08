const mongoose = require("mongoose");
const chat = require("./models/chat");

async function main() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/projectone");
    console.log("Connection Successful");

    await chat.insertMany([
      { name: "jay", msg: "Bro, who finished the chips I kept on the table?" },
      { name: "ram", msg: "Not me, I was busy pretending to study" },
      { name: "laksh", msg: "Don’t look at me, I was asleep since 3 hours" },
      { name: "athu", msg: "Okay fine, I ate them… but I was emotionally hungry" },
      { name: "rahul", msg: "Emotional hunger doesnt finish family pack chip" }
    ]);

    console.log("ALL data inserted");
  } catch (err) 
  {
    console.log("Insert error:", err);
  } 
  finally {
    await mongoose.connection.close();
  }
}

main();
