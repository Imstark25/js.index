const loginPageModel = require("./model");

function renderLoginPage() {
  const model = loginPageModel;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f5f7ff" />
    <title>${model.pageTitle}</title>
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
        overflow: hidden;
        background:
          radial-gradient(ellipse at 15% 15%, rgba(116, 135, 255, 0.13), transparent 38%),
          radial-gradient(ellipse at 85% 85%, rgba(84, 191, 176, 0.12), transparent 38%),
          #f5f7ff;
      }

      body::before,
      body::after {
        content: "";
        position: fixed;
        z-index: -1;
        width: 260px;
        height: 260px;
        border-radius: 50%;
        filter: blur(8px);
        opacity: 0.38;
        animation: float-orb 14s ease-in-out infinite alternate;
      }

      body::before {
        top: -90px;
        left: -70px;
        background: rgba(101, 92, 232, 0.16);
      }

      body::after {
        right: -80px;
        bottom: -110px;
        background: rgba(84, 191, 176, 0.16);
        animation-delay: -7s;
      }

      main {
        width: min(100%, 420px);
        padding: 40px;
        background: rgba(255, 255, 255, 0.94);
        border: 1px solid #e8ebf4;
        border-radius: 18px;
        box-shadow: 0 24px 70px rgba(35, 48, 86, 0.12);
        animation: card-enter 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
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
        box-shadow: 0 10px 24px rgba(81, 72, 217, 0.22);
        animation: brand-enter 500ms 180ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      h1 {
        margin: 0 0 8px;
        font-size: 28px;
        letter-spacing: -0.7px;
        animation: content-enter 500ms 220ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      .intro {
        margin: 0 0 28px;
        color: #727b91;
        font-size: 14px;
        line-height: 1.6;
        animation: content-enter 500ms 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      .field {
        margin-bottom: 18px;
        animation: content-enter 500ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      .field:nth-of-type(1) {
        animation-delay: 340ms;
      }

      .field:nth-of-type(2) {
        animation-delay: 400ms;
      }

      .options {
        animation: content-enter 500ms 460ms cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      button {
        animation: content-enter 500ms 520ms cubic-bezier(0.22, 1, 0.36, 1) both;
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
        position: relative;
        color: white;
        background: #5148d9;
        border: 0;
        border-radius: 9px;
        cursor: pointer;
        font: inherit;
        font-size: 14px;
        font-weight: 700;
        transition: background 150ms ease, transform 150ms ease, box-shadow 150ms ease;
      }

      button:hover {
        background: #4239c2;
        transform: translateY(-1px);
        box-shadow: 0 10px 24px rgba(81, 72, 217, 0.22);
      }

      button:active {
        transform: translateY(0) scale(0.98);
      }

      button.is-loading {
        color: transparent;
        pointer-events: none;
      }

      button.is-loading::after {
        content: "";
        position: absolute;
        width: 18px;
        height: 18px;
        margin: -9px 0 0 -9px;
        border: 2px solid rgba(255, 255, 255, 0.45);
        border-top-color: white;
        border-radius: 50%;
        animation: spin 700ms linear infinite;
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
        transition: opacity 180ms ease, transform 180ms ease;
      }

      .status.is-visible {
        animation: status-enter 260ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      @media (max-width: 480px) {
        main {
          padding: 32px 24px;
        }
      }

      @keyframes card-enter {
        from {
          opacity: 0;
          transform: translateY(18px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      @keyframes brand-enter {
        from {
          opacity: 0;
          transform: scale(0.72) rotate(-8deg);
        }
        to {
          opacity: 1;
          transform: scale(1) rotate(0);
        }
      }

      @keyframes content-enter {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes status-enter {
        from {
          opacity: 0;
          transform: translateY(4px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes float-orb {
        from {
          transform: translate3d(0, 0, 0) scale(1);
        }
        to {
          transform: translate3d(34px, 24px, 0) scale(1.08);
        }
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          scroll-behavior: auto !important;
          animation-duration: 0.01ms !important;
          animation-delay: 0ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }
    </style>
  </head>
  <body>
    <main>
      <div class="brand" aria-hidden="true">${model.brand}</div>
      <h1>${model.heading}</h1>
      <p class="intro">${model.intro}</p>
      <form id="login-form">
        <div class="field">
          <label for="email">${model.emailLabel}</label>
          <input id="email" name="email" type="email" placeholder="${model.emailPlaceholder}" autocomplete="username" required />
        </div>
        <div class="field">
          <label for="password">${model.passwordLabel}</label>
          <input id="password" name="password" type="password" placeholder="${model.passwordPlaceholder}" autocomplete="current-password" required />
        </div>
        <div class="options">
          <label class="remember"><input name="remember" type="checkbox" /> ${model.rememberLabel}</label>
          <a href="#" id="forgot-link">${model.forgotPasswordLabel}</a>
        </div>
        <button type="submit">${model.submitLabel}</button>
        <p class="status" id="form-status" role="status" aria-live="polite"></p>
      </form>
      <p class="signup">${model.signupPrompt} <a href="#" id="signup-link">${model.signupLabel}</a></p>
    </main>
    <script>
      const form = document.getElementById("login-form");
      const status = document.getElementById("form-status");
      const submitButton = form.querySelector("button[type='submit']");

      function showStatus(message) {
        status.textContent = message;
        status.classList.remove("is-visible");
        void status.offsetWidth;
        status.classList.add("is-visible");
      }

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        submitButton.classList.add("is-loading");
        submitButton.setAttribute("aria-busy", "true");
        status.textContent = "";
        status.classList.remove("is-visible");

        window.setTimeout(() => {
          submitButton.classList.remove("is-loading");
          submitButton.removeAttribute("aria-busy");
          showStatus("This is a demo login page. Authentication is not configured.");
        }, 700);
      });

      document.getElementById("forgot-link").addEventListener("click", (event) => {
        event.preventDefault();
        showStatus("Password recovery is not configured yet.");
      });

      document.getElementById("signup-link").addEventListener("click", (event) => {
        event.preventDefault();
        showStatus("Account creation is not configured yet.");
      });
    </script>
  </body>
</html>`;
}

module.exports = renderLoginPage;
