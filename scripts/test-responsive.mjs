import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const publicHtml = readFileSync(resolve(root, "index.html"), "utf8");
const publicJs = readFileSync(resolve(root, "assets/site.js"), "utf8");

// Only source code that is already public may be linked. Private product sources must never ship.
const PUBLIC_SOURCE_LINKS = [];
const withoutPublicSources = text => PUBLIC_SOURCE_LINKS.reduce((result, url) => result.split(url).join(""), text);
assert.doesNotMatch(withoutPublicSources(publicHtml + publicJs), /github\.com|repositori|repository/i, "Internal repository details must not ship in public source");

// Expected portfolio shape. Update these numbers together with PRODUCTS in assets/site.js.
const EXPECTED_PRODUCTS = 17;
const EXPECTED_BUSINESS = 5;
const EXPECTED_RELEASED = 2;
const EXPECTED_DIAGRAM_NODES = 7;
const FOUNDER_PROFILE = "https://jhonnyminian92.github.io/";
const PRODUCTION_APP_LINKS = {
  hefesto: "https://ecuapp.net/el-veci/",
  mercurio: "https://ecuapp.net/app-mercurio-ec",
  tyr: "https://ecuapp.net/app-tyr-ec"
};

const port = 4173;
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8"
};

const server = createServer((request, response) => {
  try {
    const url = new URL(request.url ?? "/", "http://127.0.0.1");
    const pathname = decodeURIComponent(url.pathname);
    const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
    const file = resolve(root, relative);
    if (file !== root && !file.startsWith(root + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    if (!existsSync(file)) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, {
      "content-type": mime[extname(file)] ?? "application/octet-stream",
      "cache-control": "no-store"
    });
    response.end(readFileSync(file));
  } catch {
    response.writeHead(400).end("Bad request");
  }
});

await new Promise((resolveListen, reject) => {
  server.once("error", reject);
  server.listen(port, "127.0.0.1", resolveListen);
});

let browser;
const failures = [];
const pageErrors = [];
const viewports = [
  { width: 280, height: 760 }, { width: 300, height: 760 }, { width: 320, height: 800 },
  { width: 344, height: 800 }, { width: 360, height: 800 }, { width: 375, height: 812 },
  { width: 390, height: 844 }, { width: 414, height: 896 }, { width: 430, height: 900 },
  { width: 480, height: 900 }, { width: 520, height: 900 }, { width: 600, height: 900 },
  { width: 640, height: 900 }, { width: 641, height: 900 }, { width: 700, height: 900 },
  { width: 701, height: 900 }, { width: 760, height: 900 }, { width: 768, height: 900 },
  { width: 820, height: 900 }, { width: 900, height: 900 }, { width: 901, height: 900 },
  { width: 1024, height: 900 }, { width: 1080, height: 900 }, { width: 1120, height: 900 },
  { width: 1150, height: 900 }, { width: 1151, height: 900 }, { width: 1280, height: 900 },
  { width: 1440, height: 1000 }, { width: 1920, height: 1080 }
];
const waitForCatalog = page => page.waitForFunction(count => document.querySelectorAll("#product-grid .product-card").length === count, EXPECTED_PRODUCTS, { timeout: 5000 });
// Center the target first so the sticky header never covers it on small screens.
const clickCentered = async locator => {
  await locator.evaluate(element => element.scrollIntoView({ block: "center", behavior: "auto" }));
  await locator.click();
};

try {
  const launchOptions = { headless: true, args: ["--no-sandbox"] };
  if (process.env.PUBLIC_AUDIT_BROWSER_CHANNEL) launchOptions.channel = process.env.PUBLIC_AUDIT_BROWSER_CHANNEL;
  if (process.env.PUBLIC_AUDIT_BROWSER_EXECUTABLE) launchOptions.executablePath = process.env.PUBLIC_AUDIT_BROWSER_EXECUTABLE;
  browser = await chromium.launch(launchOptions);
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: false
  });
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") pageErrors.push("console: " + message.text());
  });

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto("http://127.0.0.1:" + port + "/", { waitUntil: "load" });
    await waitForCatalog(page);
    await page.waitForTimeout(80);

    const layout = await page.evaluate(() => {
      const rect = element => {
        const box = element.getBoundingClientRect();
        return { left: box.left, right: box.right, top: box.top, bottom: box.bottom, width: box.width, height: box.height };
      };
      const overlaps = boxes => {
        const collisions = [];
        for (let i = 0; i < boxes.length; i++) {
          for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i];
            const b = boxes[j];
            const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (overlapX > 1 && overlapY > 1) collisions.push([i, j]);
          }
        }
        return collisions;
      };
      const nodes = [...document.querySelectorAll("#network-nodes .network-node")];
      const products = [...document.querySelectorAll("#product-grid .product-card")];
      const mnemosineTabs = [...document.querySelectorAll(".mnemosine-story .interface-step")];
      const processSteps = [...document.querySelectorAll(".process-step")];
      const parts = [
        document.querySelector(".network-core"),
        ...nodes,
        document.querySelector(".hero-code-panel")
      ].filter(Boolean);
      const header = rect(document.querySelector(".site-header"));
      const headerContent = rect(document.querySelector(".header-inner"));
      const visual = document.querySelector(".hero-visual");
      return {
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
        header,
        headerContent,
        productCount: products.length,
        nodeCount: nodes.length,
        visualDisplay: getComputedStyle(visual).display,
        diagramNodePosition: nodes[0] ? getComputedStyle(nodes[0]).position : "missing",
        productColumns: getComputedStyle(document.querySelector("#product-grid")).gridTemplateColumns.split(" ").length,
        serviceColumns: getComputedStyle(document.querySelector(".service-grid")).gridTemplateColumns.split(" ").length,
        statusTableDisplay: getComputedStyle(document.querySelector(".status-table")).display,
        mobileToggleDisplay: getComputedStyle(document.querySelector(".mobile-menu-toggle")).display,
        desktopNavDisplay: getComputedStyle(document.querySelector(".desktop-nav")).display,
        heroCodePanel: rect(document.querySelector(".hero-code-panel")),
        heroCodeCopy: rect(document.querySelector(".hero-code-panel .code-copy")),
        heroCodeHeaderText: rect(document.querySelector(".hero-code-panel .code-panel-top > span:nth-child(2)")),
        contactColumns: getComputedStyle(document.querySelector(".contact-band")).gridTemplateColumns.split(" ").length,
        revealCount: document.querySelectorAll(".reveal").length,
        statusLabels: [...document.querySelectorAll(".status-table tbody td")].filter(cell => cell.dataset.label).length,
        heroCollisions: overlaps(parts.map(rect)),
        nodeCollisions: overlaps(nodes.map(rect)),
        productCollisions: overlaps(products.map(rect)),
        mnemosineTabCount: mnemosineTabs.length,
        mnemosineTabCollisions: overlaps(mnemosineTabs.map(rect)),
        mnemosineFrame: rect(document.querySelector("#mnemosine-screen")),
        processCollisions: overlaps(processSteps.map(rect)),
        founderCard: rect(document.querySelector(".founder-card")),
        headerWithinViewport: headerContent.left >= -1 && headerContent.right <= window.innerWidth + 1
      };
    });

    const at = " at " + viewport.width + "px";
    assert.equal(layout.productCount, EXPECTED_PRODUCTS, "Expected " + EXPECTED_PRODUCTS + " rendered products" + at);
    assert.equal(layout.nodeCount, EXPECTED_DIAGRAM_NODES, "Expected " + EXPECTED_DIAGRAM_NODES + " ecosystem nodes" + at);
    assert.ok(layout.documentWidth <= viewport.width + 1, "Horizontal document overflow" + at + ": " + layout.documentWidth);
    if (viewport.width <= 700) assert.ok(layout.documentWidth <= viewport.width, "Small-screen document must not scroll horizontally" + at);
    assert.ok(layout.bodyWidth <= viewport.width + 1, "Horizontal body overflow" + at + ": " + layout.bodyWidth);
    assert.ok(layout.header.left >= -1 && layout.header.right <= viewport.width + 1, "Header escapes viewport" + at);
    assert.equal(layout.headerWithinViewport, true, "Header content overflows" + at);
    assert.ok(layout.heroCodePanel.left >= -1 && layout.heroCodePanel.right <= viewport.width + 1,
      "Hero code panel escapes viewport" + at + ": " + JSON.stringify(layout.heroCodePanel));
    const codeHeaderOverlap = layout.heroCodeCopy.left < layout.heroCodeHeaderText.right - 1 &&
      layout.heroCodeCopy.right > layout.heroCodeHeaderText.left + 1 &&
      layout.heroCodeCopy.top < layout.heroCodeHeaderText.bottom - 1 &&
      layout.heroCodeCopy.bottom > layout.heroCodeHeaderText.top + 1;
    assert.equal(codeHeaderOverlap, false, "Hero code copy button overlaps its header" + at);
    if (viewport.width <= 700) assert.equal(layout.contactColumns, 1, "Contact block must stack into one column" + at);
    assert.ok(layout.revealCount >= 30, "Reveal targets were not initialized" + at);
    assert.deepEqual(layout.nodeCollisions, [], "Product nodes overlap" + at);
    assert.deepEqual(layout.heroCollisions, [], "Hero diagram elements overlap" + at);
    assert.deepEqual(layout.productCollisions, [], "Product cards overlap" + at);
    assert.equal(layout.mnemosineTabCount, 6, "Mnemosine story should have six tabs" + at);
    assert.deepEqual(layout.mnemosineTabCollisions, [], "Mnemosine tabs overlap" + at);
    assert.ok(layout.mnemosineFrame.left >= -1 && layout.mnemosineFrame.right <= viewport.width + 1,
      "Mnemosine screenshot escapes viewport" + at + ": " + JSON.stringify(layout.mnemosineFrame));
    assert.ok(layout.mnemosineFrame.height > 80, "Mnemosine screenshot frame collapsed" + at);
    assert.deepEqual(layout.processCollisions, [], "Process steps overlap" + at);
    assert.ok(layout.founderCard.left >= -1 && layout.founderCard.right <= viewport.width + 1, "Founder card escapes viewport" + at);
    if (viewport.width <= 1150) {
      assert.equal(layout.visualDisplay, "grid", "Tablet/mobile diagram should use grid" + at);
      assert.equal(layout.diagramNodePosition, "relative", "Tablet/mobile nodes must be in normal flow" + at);
      assert.equal(layout.desktopNavDisplay, "none", "Desktop navigation must yield to the mobile menu" + at);
      assert.equal(layout.mobileToggleDisplay, "flex", "Mobile menu control missing" + at);
    } else {
      assert.notEqual(layout.desktopNavDisplay, "none", "Desktop navigation should be visible above 1150px");
    }
    assert.equal(layout.productColumns, viewport.width <= 640 ? 1 : viewport.width <= 900 ? 2 : 3,
      "Unexpected product grid columns" + at + ": " + layout.productColumns);
    assert.equal(layout.serviceColumns, viewport.width <= 640 ? 1 : viewport.width <= 900 ? 2 : 3,
      "Unexpected service grid columns" + at + ": " + layout.serviceColumns);
    assert.equal(layout.statusTableDisplay, viewport.width <= 700 ? "block" : "table",
      "Status table should become stacked cards on small screens" + at);
    assert.equal(layout.statusLabels, EXPECTED_PRODUCTS * 3, "Responsive table labels are missing or stale" + at);
    console.log("Responsive viewport OK:", viewport.width + "x" + viewport.height);
  }

  // Interaction smoke tests at a common mobile viewport.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://127.0.0.1:" + port + "/", { waitUntil: "load" });
  await waitForCatalog(page);

  // Every reveal target must become visible after a normal page scroll.
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const targets = [...document.querySelectorAll(".reveal")];
    for (const target of targets) {
      target.scrollIntoView({ block: "center", behavior: "auto" });
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(() => [...document.querySelectorAll(".reveal")].every(element => element.classList.contains("is-visible")), { timeout: 6000 });
  // The last revealed block may still be mid-fade (about 0.7s); let transitions settle before measuring.
  await page.waitForFunction(() => [...document.querySelectorAll(".reveal")].every(element => Number(getComputedStyle(element).opacity) >= 0.98), { timeout: 3000 }).catch(() => {});
  const hiddenRevealCount = await page.evaluate(() => [...document.querySelectorAll(".reveal")].filter(element => Number(getComputedStyle(element).opacity) < 0.98).length);
  assert.equal(hiddenRevealCount, 0, "Some page sections remain visually hidden after scrolling");

  await page.locator(".theme-toggle").click();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark", "Theme toggle did not switch to dark");
  await page.locator(".theme-toggle").click();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light", "Theme toggle did not switch back to light");

  await page.locator("#language-select").selectOption("en");
  assert.match(await page.locator("#hero-title").innerText(), /Designed before it is written/i, "English translation did not update");
  assert.equal(await page.locator(".status-table tbody td").first().getAttribute("data-label"), "Product", "Responsive table labels did not translate to English");
  assert.match(await page.locator("#mnemosine-title").innerText(), /before writing a single line/i, "Mnemosine section did not translate to English");
  assert.match(await page.locator("#product-grid .stage-pill").first().innerText(), /V1 complete/i, "Product stages did not translate to English");
  await page.locator("#language-select").selectOption("es");
  assert.match(await page.locator("#hero-title").innerText(), /Diseñado antes de escribirse/i, "Spanish translation did not restore");
  assert.equal(await page.locator(".status-table tbody td").first().getAttribute("data-label"), "Producto", "Responsive table labels did not restore to Spanish");

  // Portfolio data: counts, stage rule and status table come from the same product list.
  const portfolio = await page.evaluate(() => ({
    released: [...document.querySelectorAll("#product-grid .stage-release")].length,
    statusRows: document.querySelectorAll("#status-rows tr").length,
    statProducts: document.querySelector('[data-stat="products"]').textContent.trim(),
    statReleased: document.querySelector('[data-stat="released"]').textContent.trim(),
    stages: [...new Set([...document.querySelectorAll("#product-grid .stage-pill")].map(pill => pill.textContent.trim()))].sort(),
    footerProducts: document.querySelectorAll("#footer-products [data-open-product]").length,
    megaProducts: document.querySelectorAll("#mega-product-links [data-open-product]").length,
    requestOptions: document.querySelectorAll("#request-product option").length
  }));
  assert.equal(portfolio.released, EXPECTED_RELEASED, "Only products with a closed V1 may show the V1 stage");
  assert.deepEqual(portfolio.stages, ["En desarrollo", "V1 cerrada"], "Products must be either 'V1 cerrada' or 'En desarrollo'");
  assert.equal(portfolio.statusRows, EXPECTED_PRODUCTS, "Status table must list every product");
  assert.equal(portfolio.statProducts, String(EXPECTED_PRODUCTS), "Product counter is stale");
  assert.equal(portfolio.statReleased, String(EXPECTED_RELEASED), "V1 counter is stale");
  assert.ok(portfolio.footerProducts >= 4, "Footer product links were not rendered");
  assert.equal(portfolio.megaProducts, 8, "Mega menu should list Mnemosine and the seven diagram products");
  assert.ok(portfolio.requestOptions >= EXPECTED_PRODUCTS + 2, "Contact form should list services and every product");

  await page.locator('[data-filter="business"]').click();
  assert.equal(await page.locator("#product-grid .product-card").count(), EXPECTED_BUSINESS, "Business filter should show the management products");
  await page.locator('[data-filter="all"]').click();
  assert.equal(await page.locator("#product-grid .product-card").count(), EXPECTED_PRODUCTS, "All filter should restore the catalog");

  // Only already-public source code is linked, and only from the products that have it.
  const codeLinks = await page.locator("#product-grid .product-code-link").evaluateAll(links => links.map(link => link.href));
  assert.deepEqual(codeLinks, PUBLIC_SOURCE_LINKS, "Unexpected source-code links in the catalog");

  // Production destinations must be visible from the catalog and open safely in a new tab.
  const productionLinks = await page.locator("#product-grid .product-live-link").evaluateAll(links => links.map(link => ({
    href: link.href,
    target: link.target,
    rel: link.rel.split(/\\s+/)
  })));
  assert.deepEqual(productionLinks.map(link => link.href).sort(), Object.values(PRODUCTION_APP_LINKS).sort(),
    "Hefesto, Mercurio and TYR must expose their production URLs in the catalog");
  assert.ok(productionLinks.every(link => link.target === "_blank" && link.rel.includes("noopener") && link.rel.includes("noreferrer")),
    "Production app links must open in a safe new tab");

  // Mnemosine story tabs switch screenshot, caption and copy independently of the Hefesto story.
  await clickCentered(page.locator("#mnemosine-tab-database"));
  const mnemosineStory = await page.evaluate(() => ({
    src: document.querySelector('#mnemosine-screen [data-story-image]').getAttribute("src"),
    caption: document.querySelector('#mnemosine-screen [data-story-caption]').textContent.trim(),
    number: document.querySelector('#mnemosine-screen [data-story-number]').textContent.trim(),
    selected: document.querySelector("#mnemosine-tab-database").getAttribute("aria-selected"),
    labelledBy: document.querySelector("#mnemosine-screen").getAttribute("aria-labelledby"),
    hefestoSrc: document.querySelector('#hefesto-screen [data-story-image]').getAttribute("src")
  }));
  assert.match(mnemosineStory.src, /mnemosine-database\.webp$/, "Mnemosine tab did not swap the screenshot");
  assert.equal(mnemosineStory.caption, "Diagrama de base de datos", "Mnemosine caption did not update");
  assert.equal(mnemosineStory.number, "03", "Mnemosine step number did not update");
  assert.equal(mnemosineStory.selected, "true", "Mnemosine tab selection state did not update");
  assert.equal(mnemosineStory.labelledBy, "mnemosine-tab-database", "Mnemosine panel label did not follow the active tab");
  assert.match(mnemosineStory.hefestoSrc, /hefesto-overview\.webp$/, "Hefesto story must keep its own state");
  const mnemosineImageLoaded = await page.locator('#mnemosine-screen [data-story-image]').evaluate(image => image.complete || new Promise(resolve => image.addEventListener("load", resolve, { once: true })).then(() => true));
  assert.ok(mnemosineImageLoaded, "Mnemosine screenshot failed to load");

  // Founder profile is linked from the founder card, contact block and footer.
  const founderLinks = await page.locator('a[href="' + FOUNDER_PROFILE + '"]').count();
  assert.ok(founderLinks >= 3, "Founder profile should be linked from about, contact and footer");

  // Product dialog opens from the catalog and never exposes private source details.
  await clickCentered(page.locator('#product-grid [data-open-product="helios"]'));
  assert.equal(await page.locator("#product-dialog").evaluate(element => element.open), true, "Catalog did not open product detail");
  assert.match(await page.locator("#product-dialog-content").innerText(), /Helios/, "Wrong product detail opened");
  assert.doesNotMatch(await page.locator("#product-dialog-content").innerText(), /github|repositorio|repository/i, "Internal source details must not appear in the public product modal");
  await page.locator('#product-dialog [data-open-credentials]').click();
  assert.equal(await page.locator("#credentials-dialog").evaluate(element => element.open), true, "Credential request dialog did not open from product detail");
  assert.equal(await page.locator("#credentials-product option").count(), EXPECTED_PRODUCTS + 1, "Credential form should include general inquiry plus all products");
  assert.equal(await page.locator("#credentials-product").inputValue(), "Helios", "Credential form should preselect the product");
  await page.locator(".credentials-close").click();

  // Mobile navigation opens and closes after choosing a destination.
  await page.locator(".mobile-menu-toggle").click();
  assert.equal(await page.locator("#mobile-nav").evaluate(element => element.classList.contains("is-open")), true, "Mobile navigation did not open");
  await page.locator('#mobile-nav a[href="#mnemosine"]').click();
  assert.equal(await page.locator("#mobile-nav").evaluate(element => element.classList.contains("is-open")), false, "Mobile navigation should close after selecting a section");

  // Tablet menu behavior.
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto("http://127.0.0.1:" + port + "/", { waitUntil: "load" });
  await page.locator(".mobile-menu-toggle").click();
  assert.equal(await page.locator("#mobile-nav").evaluate(element => element.classList.contains("is-open")), true, "Tablet navigation did not open at 1024px");
  await page.locator('#mobile-nav a[href="#contacto"]').waitFor({ state: "visible", timeout: 1500 });
  await page.locator('#mobile-nav a[href="#contacto"]').click();
  assert.equal(await page.locator("#mobile-nav").evaluate(element => element.classList.contains("is-open")), false, "Tablet navigation did not close after selecting a section");

  const publicSurface = await page.evaluate(allowed => ({
    githubLinks: [...document.querySelectorAll('a[href*="github.com"]')].map(link => link.href).filter(href => !allowed.includes(href)).length,
    sourceMentions: /github|repositori|repository/i.test(document.body.innerText)
  }), PUBLIC_SOURCE_LINKS);
  assert.equal(publicSurface.githubLinks, 0, "Public pages must not link to internal repositories");
  assert.equal(publicSurface.sourceMentions, false, "Public pages must not mention internal repository sources");

  // Mega-menu product links must open the matching product modal on desktop.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("http://127.0.0.1:" + port + "/", { waitUntil: "load" });
  await page.locator(".nav-trigger").first().click();
  assert.equal(await page.locator(".nav-item.is-open").count(), 1, "Product mega-menu did not open");
  await page.locator('.mega-menu [data-open-product="hefesto"]').click();
  assert.equal(await page.locator("#product-dialog").evaluate(element => element.open), true, "Mega-menu product link did not open detail");
  assert.equal(await page.locator(".nav-item.is-open").count(), 0, "Mega-menu should close after choosing a product");
  assert.match(await page.locator("#product-dialog-content").innerText(), /Hefesto/, "Mega-menu opened the wrong product");
  assert.match(await page.locator("#product-dialog-content").innerText(), /V1 cerrada/, "Hefesto must show its closed V1");
  const hefestoProductionLink = page.locator("#product-dialog-content a[href=\"" + PRODUCTION_APP_LINKS.hefesto + "\"]");
  assert.equal(await hefestoProductionLink.count(), 1, "Hefesto product detail must link to El Veci in production");
  assert.equal(await hefestoProductionLink.getAttribute("target"), "_blank", "Hefesto production link must open in a new tab");
  assert.doesNotMatch(await page.locator("#product-dialog-content").innerText(), /github|repositorio|repository/i, "Product detail exposed internal source data");
  await page.locator(".dialog-close").click();

  // Visual system smoke tests: transitions, ambient animations and pointer polish.
  const visualStyles = await page.evaluate(() => {
    const productCard = document.querySelector("#product-grid .product-card");
    return {
      headlineAnimation: getComputedStyle(document.querySelector(".gradient-text")).animationName,
      networkAnimation: getComputedStyle(document.querySelector(".network-lines path")).animationName,
      cardTransition: getComputedStyle(productCard).transitionProperty,
      heroKeyframe: getComputedStyle(document.querySelector(".hero-copy h1")).animationName
    };
  });
  assert.match(visualStyles.headlineAnimation, /gradient-flow/, "Animated gradient headline is missing");
  assert.match(visualStyles.networkAnimation, /dash-flow/, "Animated network lines are missing");
  assert.match(visualStyles.cardTransition, /transform/, "Product card transform transition is missing");
  assert.match(visualStyles.heroKeyframe, /hero-copy-enter/, "Hero entrance animation is missing");

  const firstCard = page.locator("#product-grid .product-card").first();
  await firstCard.hover({ position: { x: 22, y: 30 } });
  const pointerState = await firstCard.evaluate(element => ({
    active: element.classList.contains("is-pointer-active"),
    tiltX: element.style.getPropertyValue("--tilt-x")
  }));
  assert.equal(pointerState.active, true, "Pointer lighting interaction did not activate");
  assert.notEqual(pointerState.tiltX, "0deg", "Pointer tilt did not respond to cursor position");
  await page.mouse.move(4, 4);
  await page.waitForTimeout(80);
  assert.equal(await firstCard.evaluate(element => element.style.getPropertyValue("--tilt-x")), "0deg", "Pointer tilt did not reset on leave");

  await page.emulateMedia({ reducedMotion: "reduce" });
  const reducedMotionDuration = await page.locator(".gradient-text").evaluate(element => getComputedStyle(element).animationDuration);
  assert.ok(parseFloat(reducedMotionDuration) <= 0.001, "Reduced-motion preference did not suppress animation");
  await page.emulateMedia({ reducedMotion: "no-preference" });

  assert.deepEqual(pageErrors, [], "Browser reported runtime errors");
  console.log("Interactive smoke tests passed: theme, language, portfolio data, filters, Mnemosine story, founder links, product dialog, credentials, mobile nav and mega-menu.");
} catch (error) {
  failures.push(error);
} finally {
  if (browser) await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}

if (failures.length) {
  for (const failure of failures) console.error(failure);
  process.exitCode = 1;
} else {
  console.log("EcuApp responsive browser validation passed.");
}
