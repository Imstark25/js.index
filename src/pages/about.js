function renderAboutPage() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#2563eb" />
    <title>Welcome to My Portfolio</title>
    <style>
      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        grid-template-rows: auto 1fr;
        padding: 28px;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        color: #182033;
        background:
          radial-gradient(ellipse at 12% 12%, rgba(147, 197, 253, 0.3), transparent 35%),
          linear-gradient(135deg, #1d4ed8, #2563eb 55%, #0f3eaa);
      }

      header {
        display: flex;
        width: min(100%, 1080px);
        align-items: center;
        justify-content: space-between;
        margin: 0 auto;
      }

      .brand {
        color: white;
        font-size: 19px;
        font-weight: 800;
        letter-spacing: -0.5px;
        text-decoration: none;
      }

      .signin {
        padding: 10px 16px;
        color: white;
        border: 1px solid rgba(255, 255, 255, 0.55);
        border-radius: 999px;
        font-size: 14px;
        font-weight: 650;
        text-decoration: none;
        transition: background 150ms ease, transform 150ms ease;
      }

      .signin:hover {
        background: rgba(255, 255, 255, 0.14);
        transform: translateY(-1px);
      }

      main {
        display: grid;
        width: min(100%, 1080px);
        align-items: center;
        margin: 48px auto;
      }

      .hero {
        max-width: 760px;
        padding: clamp(32px, 7vw, 76px);
        background: rgba(255, 255, 255, 0.96);
        border: 1px solid rgba(255, 255, 255, 0.65);
        border-radius: 28px;
        box-shadow: 0 28px 80px rgba(9, 30, 82, 0.24);
      }

      .eyebrow {
        display: inline-block;
        margin-bottom: 20px;
        color: #4b5c82;
        font-size: 12px;
        font-weight: 750;
        letter-spacing: 1.8px;
        text-transform: uppercase;
      }

      h1 {
        max-width: 650px;
        margin: 0;
        font-size: clamp(40px, 7vw, 68px);
        letter-spacing: -3px;
        line-height: 1.04;
      }

      h1 span {
        color: #2563eb;
      }

      .intro {
        max-width: 560px;
        margin: 22px 0 30px;
        color: #66728b;
        font-size: 17px;
        line-height: 1.75;
      }

      .details-link {
        display: inline-flex;
        min-height: 50px;
        align-items: center;
        gap: 12px;
        padding: 0 22px;
        color: white;
        background: #2563eb;
        border-radius: 10px;
        box-shadow: 0 10px 24px rgba(37, 99, 235, 0.23);
        font-size: 14px;
        font-weight: 700;
        text-decoration: none;
        transition: background 150ms ease, transform 150ms ease;
      }

      .details-link:hover {
        background: #1d4ed8;
        transform: translateY(-2px);
      }

      .details-link span {
        font-size: 18px;
      }

      a:focus-visible {
        outline: 3px solid #93c5fd;
        outline-offset: 4px;
      }

      @media (max-width: 600px) {
        body {
          padding: 20px;
        }

        main {
          margin: 28px auto;
        }

        .hero {
          border-radius: 20px;
        }

        h1 {
          letter-spacing: -1.8px;
        }
      }
    </style>
  </head>
  <body>
    <header>
      <a class="brand" href="/about">My Portfolio</a>
      <a class="signin" href="/">Sign in</a>
    </header>
    <main>
      <section class="hero" aria-labelledby="welcome-heading">
        <span class="eyebrow">A little about me</span>
        <h1 id="welcome-heading">Welcome to my <span>portfolio.</span></h1>
        <p class="intro">
          I enjoy creating thoughtful digital experiences and turning ideas into
          useful projects. Take a look around and get to know more about my work.
        </p>
        <a class="details-link" href="/signup">
          See full details
          <span aria-hidden="true">&rarr;</span>
        </a>
      </section>
    </main>
  </body>
</html>`;
}

module.exports = renderAboutPage;
