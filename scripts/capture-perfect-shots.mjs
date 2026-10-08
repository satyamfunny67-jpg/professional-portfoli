import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

async function captureWithCDP(url, outputPath, setupScript = null, waitMs = 2500) {
  const port = 9222 + Math.floor(Math.random() * 100);
  const browserProcess = spawn(EDGE_PATH, [
    `--remote-debugging-port=${port}`,
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--window-size=1440,900',
    '--user-data-dir=' + path.join(process.cwd(), '.temp_edge_profile_' + port),
    'about:blank'
  ]);

  try {
    // Wait for debugging port to be open
    let versionData = null;
    for (let i = 0; i < 30; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${port}/json/version`);
        if (res.ok) {
          versionData = await res.json();
          break;
        }
      } catch (e) {}
      await new Promise(r => setTimeout(r, 200));
    }

    if (!versionData) {
      throw new Error("Could not connect to Edge DevTools port " + port);
    }

    // Create a new target/page
    const newPageRes = await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' });
    const pageData = await newPageRes.json();
    const wsUrl = pageData.webSocketDebuggerUrl;

    const ws = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });

    let msgId = 1;
    const send = (method, params = {}) => {
      return new Promise((resolve, reject) => {
        const id = msgId++;
        const handler = (evt) => {
          const data = JSON.parse(evt.data);
          if (data.id === id) {
            ws.removeEventListener('message', handler);
            if (data.error) reject(data.error);
            else resolve(data.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id, method, params }));
      });
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    });

    // Wait for the page load and custom wait
    await new Promise(r => setTimeout(r, waitMs));

    if (setupScript) {
      await send('Runtime.evaluate', { expression: setupScript });
      await new Promise(r => setTimeout(r, 600));
    }

    const screenshotResult = await send('Page.captureScreenshot', {
      format: 'png',
      quality: 90,
      clip: { x: 0, y: 0, width: 1440, height: 900, scale: 1 }
    });

    const buffer = Buffer.from(screenshotResult.data, 'base64');
    fs.writeFileSync(outputPath, buffer);
    console.log(`Saved screenshot to ${outputPath}`);

    ws.close();
  } finally {
    browserProcess.kill();
    // cleanup temp dir
    try {
      const tempDir = path.join(process.cwd(), '.temp_edge_profile_' + port);
      fs.rmSync(tempDir, { recursive: true, force: true });
    } catch (e) {}
  }
}

async function main() {
  console.log("Capturing Aurum Dining...");
  // Aurum has an intro loader that finishes after ~2.5s, let's wait 4.5s
  await captureWithCDP(
    'https://restaurant-demo-kappa-ten.vercel.app/',
    path.join(process.cwd(), 'public/assets/aurum-dining.png'),
    null,
    5000
  );

  console.log("Capturing Kuncha Studio...");
  // Kuncha studio has a modal with class .modal and .notification-toast
  await captureWithCDP(
    'https://kuncha-studio.vercel.app/',
    path.join(process.cwd(), 'public/assets/kuncha-studio.png'),
    `
      const modal = document.querySelector('.modal');
      if (modal) modal.style.display = 'none';
      const overlay = document.querySelector('.overlay');
      if (overlay) overlay.style.display = 'none';
      const toast = document.querySelector('.notification-toast');
      if (toast) toast.style.display = 'none';
    `,
    3500
  );

  console.log("All screenshots captured successfully!");
}

main().catch(err => {
  console.error("Error:", err);
  process.exit(1);
});
