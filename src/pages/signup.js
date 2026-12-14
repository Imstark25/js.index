function renderSignupPage() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#2563eb" />
    <title>Create your account</title>
    <style>
      * {
        box-sizing: border-box;
      }

      body {
        display: grid;
        min-height: 100vh;
        place-items: center;
        margin: 0;
        padding: 24px;
        color: #182033;
        background:
          radial-gradient(ellipse at 15% 15%, rgba(116, 135, 255, 0.13), transparent 38%),
          radial-gradient(ellipse at 85% 85%, rgba(84, 191, 176, 0.12), transparent 38%),
          #2563eb;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }

      main {
        width: min(100%, 440px);
        padding: 40px;
        background: rgba(255, 255, 255, 0.96);
        border: 1px solid #e8ebf4;
        border-radius: 18px;
        box-shadow: 0 24px 70px rgba(35, 48, 86, 0.2);
      }

      .brand {
        display: grid;
        width: 42px;
        height: 42px;
        place-items: center;
        margin-bottom: 24px;
        color: white;
        background: #2563eb;
        border-radius: 13px;
        font-size: 18px;
        font-weight: 800;
      }

      h1 {
        margin: 0 0 8px;
        font-size: 28px;
        letter-spacing: -0.7px;
      }

      .intro {
        margin: 0 0 26px;
        color: #727b91;
        font-size: 14px;
        line-height: 1.6;
      }

      .field {
        margin-bottom: 17px;
      }

      label {
        display: block;
        margin-bottom: 8px;
        color: #343c50;
        font-size: 13px;
        font-weight: 650;
      }

      input {
        width: 100%;
        height: 46px;
        padding: 0 13px;
        color: #182033;
        background: white;
        border: 1px solid #dfe3ed;
        border-radius: 9px;
        font: inherit;
        font-size: 14px;
      }

      input:focus {
        border-color: #2563eb;
        outline: none;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
      }

      button {
        width: 100%;
        height: 46px;
        margin-top: 5px;
        color: white;
        background: #2563eb;
        border: 0;
        border-radius: 9px;
        cursor: pointer;
        font: inherit;
        font-size: 14px;
        font-weight: 700;
      }

      button:hover {
        background: #1d4ed8;
      }

      .status {
        min-height: 18px;
        margin: 14px 0 0;
        color: #4b5670;
        font-size: 12px;
        text-align: center;
      }

      .links {
        display: flex;
        justify-content: space-between;
        margin-top: 22px;
        font-size: 13px;
      }

      a {
        color: #2563eb;
        font-weight: 650;
        text-decoration: none;
      }

      a:hover {
        text-decoration: underline;
      }

      a:focus-visible,
      button:focus-visible {
        outline: 3px solid #93c5fd;
        outline-offset: 3px;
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
      <h1>Create your account</h1>
      <p class="intro">Sign up to continue and explore the portfolio.</p>
      <form id="signup-form">
        <div class="field">
          <label for="name">Your name</label>
          <input id="name" name="name" type="text" autocomplete="name" required />
        </div>
        <div class="field">
          <label for="email">Email address</label>
          <input id="email" name="email" type="email" autocomplete="email" required />
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input id="password" name="password" type="password" autocomplete="new-password" minlength="8" required />
        </div>
        <button type="submit">Sign up</button>
        <p class="status" id="signup-status" role="status" aria-live="polite"></p>
      </form>
      <nav class="links" aria-label="Account navigation">
        <a href="/about">Back to portfolio</a>
        <a href="/">Already have an account?</a>
      </nav>
    </main>
    <script>
      document.getElementById("signup-form").addEventListener("submit", (event) => {
        event.preventDefault();
        document.getElementById("signup-status").textContent =
          "This is a demo page. Account creation is not configured.";
      });
    </script>
  </body>
</html>`;
}

module.exports = renderSignupPage;
