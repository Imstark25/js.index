const renderLoginPage = require("./view");

function serveLoginPage(req, res) {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(renderLoginPage());
}

module.exports = serveLoginPage;
