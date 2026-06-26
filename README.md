# Strivora 🌌

Strivora is a premium, high-performance web experience featuring a minimalist, butter-smooth scroll-driven canvas animation engine. The experience preloads 211 cinematic frames and dynamically draws them on a responsive canvas as the user scrolls, creating a premium storytelling presentation.

## 🚀 Key Features

- **Interactive Canvas Engine**: A high-performance canvas renderer using LERP (Linear Interpolation) for butter-smooth scroll animations.
- **Silent Image Preloader**: Fades in the experience only after all 211 image frames are fully loaded.
- **Dynamic Particles**: Real-time rendering of responsive visual particles (e.g., cocoa and chocolate glows) for immersive product showcases.
- **Form Validation & Interactivity**: Built-in early access form handling, FAQ accordions, and sticky sticky headers.
- **Zero-Dependency Core**: Developed in vanilla HTML5, CSS3, and JavaScript for maximum performance and compatibility.

## 💻 Local Development

Strivora includes a custom local development server. To run it locally:

### Windows (Quick Start)
Double-click `run_server.bat` in the project root. This will launch a local server and host the files on port `8000`.

### PowerShell
Run the server script directly:
```powershell
./server.ps1
```
Then visit [http://localhost:8000](http://localhost:8000) in your web browser.

---

## ☁️ Vercel Deployment

This project is configured and ready for production deployment on **Vercel** with zero adjustments required.

### 1. Direct Import (Recommended)
1. Push this repository to your GitHub account.
2. Log in to the [Vercel Dashboard](https://vercel.com).
3. Click **Add New** > **Project**.
4. Import the `strivora` repository.
5. Vercel will automatically detect the static project. Click **Deploy**.

### 2. Vercel CLI
If you have Vercel CLI installed, you can deploy directly from your command line:
```bash
npm install -g vercel
vercel
```
