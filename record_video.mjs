import { chromium } from "playwright";
import fs from "fs";
import path from "path";

async function recordCinematicVideo() {
  console.log("🎬 Starting Playwright to record Auspicious Wedding invitation video...");

  const videoDir = path.resolve("./videos");
  if (!fs.existsSync(videoDir)) {
    fs.mkdirSync(videoDir, { recursive: true });
  }

  // Launch Chromium in headless mode
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  // EXACT same dimensions for viewport and recordVideo size guarantees 0% blank screen / black bars!
  const width = 540;
  const height = 1170;

  const context = await browser.newContext({
    viewport: { width, height },
    recordVideo: {
      dir: videoDir,
      size: { width, height }, // Exactly matches viewport width/height
    },
  });

  const page = await context.newPage();

  console.log("🌐 Navigating to http://localhost:3000...");
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

  // Hide the Next.js dev tool 'N' badge logo and any overlays in bottom left corner
  console.log("🧹 Removing Next.js dev badge and UI overlays...");
  await page.addStyleTag({
    content: `
      nextjs-portal, nextjs-dev-tools-button, [data-nextjs-toast], #__next-build-watcher, [class*="nextjs"] {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
    `,
  });

  console.log("✨ Recording Loading Screen (Lotus bloom, Om, Sudarshan Chakra)...");
  await page.waitForTimeout(4200);

  console.log("🌟 Recording Hero Section (Auspicious Wedding & Couple Names)...");
  await page.waitForTimeout(3000);

  console.log("📜 Starting cinematic 60 FPS smooth scroll through all sections...");
  await page.evaluate(async () => {
    // Also remove the Next.js portal DOM element directly if present
    const portal = document.querySelector("nextjs-portal");
    if (portal) portal.remove();

    return new Promise((resolve) => {
      let totalScroll = 0;
      const stepDistance = 4; // 4px per frame (~240px per second)
      const interval = setInterval(() => {
        window.scrollBy(0, stepDistance);
        totalScroll += stepDistance;
        
        // Check if reached bottom of page
        if (
          window.innerHeight + window.scrollY >= document.body.scrollHeight - 10 ||
          totalScroll > 6000
        ) {
          clearInterval(interval);
          resolve();
        }
      }, 16); // ~60fps
    });
  });

  console.log("🙏 Reached Footer! Pausing on Thank You & Sacred Light...");
  await page.waitForTimeout(3500);

  console.log("✅ Closing browser context to finalize video file...");
  await page.close();
  await context.close();
  await browser.close();

  // Find the recorded webm file
  const files = fs.readdirSync(videoDir).filter((f) => f.endsWith(".webm"));
  if (files.length === 0) {
    console.error("❌ No video file was generated!");
    return;
  }

  const latestWebm = files
    .map((f) => ({ name: f, time: fs.statSync(path.join(videoDir, f)).mtime.getTime() }))
    .sort((a, b) => b.time - a.time)[0].name;

  const inputPath = path.join(videoDir, latestWebm);
  const outputPath = path.resolve("./Abhishek_weds_Manisha_Invitation_Video.webm");

  // Copy to project root with clean title
  fs.copyFileSync(inputPath, outputPath);

  console.log(`\n🎉 SUCCESS! High-Definition Vertical Wedding Invitation Video created at:\n➡️  ${outputPath}\n`);
  console.log("💡 Tip: You can play this .webm file directly in Chrome/Edge/VLC or share it on messaging apps!");
}

recordCinematicVideo().catch((err) => {
  console.error("❌ Error recording video:", err);
});
