const db = require("../database");

db.serialize(() => {
  db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, tables) => {
    if (err) {
      console.error("Error fetching tables:", err);
      return;
    }

    tables.forEach(({ name }) => {
      if (name !== "sqlite_sequence") {
        db.run(`DROP TABLE IF EXISTS ${name}`, (delErr) => {
          if (delErr) {
            console.error(`Error dropping table ${name}:`, delErr);
          } else {
            console.log(`Dropped table: ${name}`);
          }
        });
      }
    });
  });
});
