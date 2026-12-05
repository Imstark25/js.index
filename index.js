const http = require("http");
const serveLoginPage = require("./auth.js/controller");

const port = 3000;

const aboutPage = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>About</title>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: Arial, sans-serif;
        color: #172033;
        background: #eef4ff;
      }
      main {
        width: min(90%, 560px);
        padding: 48px 40px;
        text-align: center;
        background: white;
        border-radius: 20px;
        box-shadow: 0 16px 40px rgba(45, 76, 130, 0.12);
      }
      a { color: #4f46e5; font-weight: 700; }
    </style>
  </head>
  <body>
    <main>
      <h1>About</h1>
      <p>This is a simple Express web page.</p>
      <a href="/">Back to home</a>
    </main>
  </body>
</html>`;

const server = http.createServer((req, res) => {
  if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(aboutPage);
    return;
  }

  serveLoginPage(req, res);
});

server.listen(port, () => {
  console.log("Server is running at http://localhost:" + port);
});