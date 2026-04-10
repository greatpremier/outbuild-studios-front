import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import QRCode from "qrcode";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  
  // QR Code Generation Endpoint
  // Mimics the requested FastAPI endpoint /api/qr/generate
  app.post("/api/qr/generate", async (req, res) => {
    try {
      const { url } = req.body;
      if (!url) {
        return res.status(400).json({ error: "URL is required" });
      }

      // Generate QR code as a data URL (PNG)
      const qrDataUrl = await QRCode.toDataURL(url, {
        errorCorrectionLevel: 'H',
        margin: 1,
        width: 300,
      });

      res.json({ dataUrl: qrDataUrl });
    } catch (error) {
      console.error("QR Generation Error:", error);
      res.status(500).json({ error: "Failed to generate QR code" });
    }
  });

  // Proxy to n8n (Placeholder for the requested /api/n8n/trigger-print)
  app.post("/api/n8n/trigger-print", async (req, res) => {
    try {
      // In a real scenario, this would forward to n8n webhook
      // const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
      // const response = await fetch(n8nWebhookUrl, { method: 'POST', body: JSON.stringify(req.body) });
      // const data = await response.json();
      
      console.log("Triggering n8n with:", req.body);
      res.json({ status: "success", message: "Workflow triggered (Simulated)" });
    } catch (error) {
      res.status(500).json({ error: "Failed to trigger n8n" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
