const http = require("http");
const app = require("./app");
const { env } = require("./config");

const server = http.createServer(app);

server.listen(env.PORT, () => {
  console.log("Backend running on port", env.PORT);
  console.log("http://localhost:" + env.PORT);
});