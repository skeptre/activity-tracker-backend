const db = require("../database");

db.serialize(() => {
  db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, tables) => {
    if (err) {
      console.error("Error fetching tables:", err);
      return;
    }

    tables.forEach(({ name }) => {
      if (name !== "sqlite_sequence") {
        db.run(`DELETE FROM ${name}`, (delErr) => {
          if (delErr) {
            console.error(`Error clearing table ${name}:`, delErr);
          } else {
            console.log(`Cleared table: ${name}`);
          }
        });
      }
    });
  });
});
