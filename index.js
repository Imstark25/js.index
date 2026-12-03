const http = require("http");

const port = 3000;

const homePage = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Welcome</title>
    <style>
      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: Arial, sans-serif;
        color: #172033;
        background: linear-gradient(135deg, #eef4ff, #f8fbff);
      }

      main {
        width: min(90%, 560px);
        padding: 48px 40px;
        text-align: center;
        background: white;
        border: 1px solid #e6ebf5;
        border-radius: 20px;
        box-shadow: 0 16px 40px rgba(45, 76, 130, 0.12);
      }

      h1 {
        margin: 0 0 12px;
        font-size: clamp(32px, 8vw, 52px);
      }

      p {
        margin: 0 0 28px;
        color: #65718a;
        line-height: 1.6;
      }

      a {
        display: inline-block;
        padding: 12px 22px;
        color: white;
        background: #4f46e5;
        border-radius: 10px;
        text-decoration: none;
        font-weight: 700;
        transition: transform 150ms ease, background 150ms ease;
      }

      a:hover {
        background: #3730a3;
        transform: translateY(-2px);
      }

      a:focus-visible {
        outline: 3px solid #a5b4fc;
        outline-offset: 3px;
      }
    </style>
  </head>
  <body>
    <main>
      <h1>Hello!</h1>
      <p>Welcome to your first simple web page.</p>
      <a href="/about">Learn more</a>
    </main>
  </body>
</html>`;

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
  const page = req.url === "/about" ? aboutPage : homePage;

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(page);
});

server.listen(port, () => {
  console.log("Server is running at http://localhost:" + port);
});