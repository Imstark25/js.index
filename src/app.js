const http = require("http");
const serveLoginPage = require("./auth/controller");
const renderAboutPage = require("./pages/about");
const renderSignupPage = require("./pages/signup");

function createApp() {
  return http.createServer((req, res) => {
    if (req.url === "/signup") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(renderSignupPage());
      return;
    }

    if (req.url === "/about") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(renderAboutPage());
      return;
    }

    serveLoginPage(req, res);
  });
}

module.exports = createApp;