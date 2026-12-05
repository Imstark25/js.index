const http = require("http");

const port = 3000;

const homePage = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f5f7ff" />
    <title>Sign in</title>
    <style>
      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 24px;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        color: #182033;
        background:
          radial-gradient(ellipse at 15% 15%, rgba(116, 135, 255, 0.13), transparent 38%),
          radial-gradient(ellipse at 85% 85%, rgba(84, 191, 176, 0.12), transparent 38%),
          #f5f7ff;
      }

      main {
        width: min(100%, 420px);
        padding: 40px;
        background: rgba(255, 255, 255, 0.94);
        border: 1px solid #e8ebf4;
        border-radius: 18px;
        box-shadow: 0 24px 70px rgba(35, 48, 86, 0.12);
      }

      .brand {
        display: inline-grid;
        width: 42px;
        height: 42px;
        place-items: center;
        margin-bottom: 28px;
        color: white;
        background: #5148d9;
        border-radius: 13px;
        font-size: 20px;
        font-weight: 800;
      }

      h1 {
        margin: 0 0 8px;
        font-size: 28px;
        letter-spacing: -0.7px;
      }

      .intro {
        margin: 0 0 28px;
        color: #727b91;
        font-size: 14px;
        line-height: 1.6;
      }

      .field {
        margin-bottom: 18px;
      }

      label {
        display: block;
        margin-bottom: 8px;
        color: #343c50;
        font-size: 13px;
        font-weight: 650;
      }

      input[type="email"],
      input[type="password"] {
        width: 100%;
        height: 46px;
        padding: 0 13px;
        color: #182033;
        background: #fff;
        border: 1px solid #dfe3ed;
        border-radius: 9px;
        font: inherit;
        font-size: 14px;
        transition: border-color 150ms ease, box-shadow 150ms ease;
      }

      input::placeholder {
        color: #a0a7b6;
      }

      input[type="email"]:focus,
      input[type="password"]:focus {
        border-color: #655ce8;
        outline: none;
        box-shadow: 0 0 0 3px rgba(101, 92, 232, 0.14);
      }

      .options {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 2px 0 24px;
        font-size: 12px;
      }

      .remember {
        display: flex;
        align-items: center;
        gap: 7px;
        margin: 0;
        color: #626c81;
        font-weight: 400;
      }

      input[type="checkbox"] {
        accent-color: #5148d9;
      }

      a {
        color: #5148d9;
        text-decoration: none;
        font-weight: 600;
      }

      a:hover {
        text-decoration: underline;
      }

      button {
        width: 100%;
        height: 46px;
        color: white;
        background: #5148d9;
        border: 0;
        border-radius: 9px;
        cursor: pointer;
        font: inherit;
        font-size: 14px;
        font-weight: 700;
        transition: background 150ms ease, transform 150ms ease;
      }

      button:hover {
        background: #4239c2;
        transform: translateY(-1px);
      }

      button:focus-visible,
      a:focus-visible,
      input[type="checkbox"]:focus-visible {
        outline: 3px solid #b8b3ff;
        outline-offset: 3px;
      }

      .signup {
        margin: 24px 0 0;
        color: #727b91;
        font-size: 13px;
        text-align: center;
      }

      .status {
        min-height: 18px;
        margin: 14px 0 0;
        color: #4b5670;
        font-size: 12px;
        text-align: center;
      }

      @media (max-width: 480px) {
        main {
          padding: 32px 24px;
        }
      }
    </style>
  </head>
  <body>
    <main>
      <div class="brand" aria-hidden="true">S</div>
      <h1>Welcome back</h1>
      <p class="intro">Sign in to your account to continue.</p>
      <form id="login-form">
        <div class="field">
          <label for="email">Email address</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" autocomplete="username" required />
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input id="password" name="password" type="password" placeholder="Enter your password" autocomplete="current-password" required />
        </div>
        <div class="options">
          <label class="remember"><input name="remember" type="checkbox" /> Remember me</label>
          <a href="#" id="forgot-link">Forgot password?</a>
        </div>
        <button type="submit">Sign in</button>
        <p class="status" id="form-status" role="status" aria-live="polite"></p>
      </form>
      <p class="signup">Don't have an account? <a href="#" id="signup-link">Create one</a></p>
    </main>
    <script>
      const form = document.getElementById("login-form");
      const status = document.getElementById("form-status");

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        status.textContent = "This is a demo login page. Authentication is not configured.";
      });

      document.getElementById("forgot-link").addEventListener("click", (event) => {
        event.preventDefault();
        status.textContent = "Password recovery is not configured yet.";
      });

      document.getElementById("signup-link").addEventListener("click", (event) => {
        event.preventDefault();
        status.textContent = "Account creation is not configured yet.";
      });
    </script>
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