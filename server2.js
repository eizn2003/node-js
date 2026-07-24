import { createServer } from "http";

const users = [
  {
    id: 1,
    name: "John Doe",
  },
  {
    id: 2,
    name: "Jane Doe",
  },
  {
    id: 3,
    name: "Jane Smith",
  },
  {
    id: 4,
    name: "Ernest IZERE",
  },
];

const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

const createUserHandler = (req, res) => {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk.toString();
  });
  req.on("end", () => {
    const newUser = JSON.parse(body);
    users.push(newUser);
    res.statusCode = 201;
    res.write(JSON.stringify(newUser));
    res.end()
  });
};

const server = createServer((req, res) => {
  logger(req, res, () => {
    if (req.url === "/api/users" && req.method === "GET") {
      res.setHeader("Content-Type", "application/json");
      res.write(JSON.stringify(users[1].name));
      res.end();
    } else if (
      req.url.match(/\/api\/users\/([0-9]+)/) &&
      req.method === "GET"
    ) {
      const id = req.url.split("/")[3];
      const user = users.find((user) => user.id === parseInt(id));
      if (user) {
        res.setHeader("Content-Type", "application/json");
        res.write(JSON.stringify(user));
        res.end();
      } else {
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 404;
        res.write(JSON.stringify({ message: "User not found" }));
        res.end();
      }
    } else if (req.url === "/api/users" && req.method === "POST") {
      createUserHandler(req, res);
    } else {
      res.setHeader("Content-Type", "application/json");
      res.statusCode = 404;
      res.write(JSON.stringify({ message: "Path not found" }));
      res.end();
    }
  });
});

server.listen(process.env.PORT || 8000, () => {
  console.log(`Server runnig on port ${process.env.PORT || 8000}`);
});
