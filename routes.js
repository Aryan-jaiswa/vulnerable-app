const express = require("express");
const { exec } = require("child_process");

// TODO: Manual fix required

app.get("/ping", (req, res) => {

  const host = req.query.host;

  // ❌ COMMAND INJECTION
// Avoid exec(). Use execFile() or spawn()

    res.send(stdout);

  });

});

module.exports = app;