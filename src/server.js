const createApp = require("./app");

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
const server = createApp();

server.listen(port, () => {
  console.log("Server is running at http://localhost:" + port);
});
