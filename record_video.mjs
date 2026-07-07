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

  // Create context with smartphone viewport (iPhone 14 Pro aspect ratio, 2x Retina scale for crisp HD)
  const context = await browser.newContext({
    viewport: { width: 430, height: 932 },
    deviceScaleFactor: 2,
    recordVideo: {
      dir: videoDir,
      size: { width: 860, height: 1864 }, // HD 9:16 Vertical Video
    },
  });

  const page = await context.newPage();

  console.log("🌐 Navigating to http://localhost:3000...");
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

  console.log("✨ Recording Loading Screen (Lotus bloom, Om, Sudarshan Chakra)...");
  await page.waitForTimeout(4200);

  console.log("🌟 Recording Hero Section (Auspicious Wedding & Couple Names)...");
  await page.waitForTimeout(3000);

  console.log("📜 Starting cinematic 60 FPS smooth scroll through all sections...");
  await page.evaluate(async () => {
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
