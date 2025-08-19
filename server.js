const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  console.log(req.url);
  const method = req.method;
  const data = fs.readFileSync("./data.json", "utf8");
  if (method === "GET") {
    console.log("GET methodiin code ajillaj bga");
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(data);
  } else if (method === "POST") {
    console.log("POST methodiin code ajillaj bga");
    let body = "";
    req.on("data", (chunk) => {
      body = body + chunk;
    });
    req.on("end", () => {
      const newUser = JSON.parse(body);
      console.log(newUser);
      const jsonUsers = fs.readFileSync("./data.json", "utf8");
      const users = JSON.parse(jsonUsers);
      users.push(newUser);
      fs.writeFileSync("./data.json", JSON.stringify(users), "utf8");
      res.end("Amjilttai User nemsen !!!");
    });
  } else if (method === "PUT") {
    console.log("PUT methodiin code ajillaj bga");
    const url = req.url;
    const a = url.split("=");
    const name = a[1];
    let body = "";
    req.on("data", (chunk) => {
      body = body + chunk;
    });
    req.on("end", () => {
      const jsonUsers = fs.readFileSync("./data.json", "utf8");
      const users = JSON.parse(jsonUsers);
      const userInfo = JSON.parse(body);

      for (let i = 0; i < users.length; i++) {
        if (users[i].name === name) {
          users[i] = {
            name: userInfo.name,
            age: userInfo.age,
            gender: userInfo.gender,
          };
        }
      }
      fs.writeFileSync("./data.json", JSON.stringify(users), "utf8");
      res.end("Amjilttai duusla !!!");
    });
  } else if (method === "DELETE") {
    console.log("DELETE methodiin code ajillaj bga");

    const url = req.url;
    const a = url.split("=");
    const name = a[1];
    const jsonUsers = fs.readFileSync("./data.json", "utf8");
    const users = JSON.parse(jsonUsers);

    for (let i = 0; i < users.length; i++) {
      if (users[i].name === name) {
        users.splice(i, 1);
      }
    }
    fs.writeFileSync("./data.json", JSON.stringify(users), "utf8");
    res.end("Amjilttai ustlaa !!!");
  }
});

server.listen(3000, () => {
  console.log("Amjilttai alilaj bna");
});
