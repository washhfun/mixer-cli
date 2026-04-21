# Washh

**An all-in-one Ethereum wallet hygiene toolkit.** Revoke risky approvals, sweep dust tokens, hide spam NFTs, audit transaction history, verify contracts before signing, and protect against MEV — all from one place.

![banner](public/banner.png)

---

## Features

- **Approval Revoker** — scan ERC-20 and NFT approvals, see risk level for each, revoke with one click
- **Dust Sweeper** — find low-value tokens cluttering your wallet, batch-swap them to ETH or burn them
- **Spam NFT Hider** — detect phishing / scam NFTs and hide or burn them safely
- **Transaction History** — categorized, human-readable log with CSV export
- **Scam Checker** — paste any contract address, get an instant verdict from multiple databases
- **Gas & MEV Dashboard** — see what you've spent, what you've wasted, and turn on Flashbots Protect

Supports **Ethereum mainnet, Arbitrum, Optimism, Polygon, and Base** via RainbowKit (MetaMask, WalletConnect, Coinbase Wallet, Rainbow, and more).

---

## Use cases

1. **New wallet? Run a security audit.** Connect the wallet, open Approvals, revoke anything risky before storing value.
2. **Old wallet spring-clean.** Sweep dust, hide spam, revoke stale approvals from protocols you no longer use.
3. **Before signing a big transaction.** Paste the contract into Scam Check to confirm it's not a drainer.
4. **Tax season.** Export your full transaction history as CSV with types, protocols, and gas costs.
5. **Recovering from a phishing attempt.** Revoke ALL approvals immediately, check what's been drained, flag the scammer contract.

---

## Demo mode

Click **LIVE MODE / DEMO MODE** in the header to toggle. In demo mode, all six modules populate with realistic sample data so you can explore the UI without connecting a wallet.

---

## Run locally

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Set up WalletConnect
# Copy .env.example to .env.local and add your WalletConnect Project ID
# Get a free one at https://cloud.walletconnect.com
cp .env.example .env.local

# 3. Run the dev server
npm run dev
```

Open http://localhost:3000.

---

## Deploy to Vercel (no terminal / no git bash needed)

### Step 1 — Create a GitHub repository

1. Go to [github.com](https://github.com) and sign in (or sign up — free).
2. Click the **+** icon in the top right → **New repository**.
3. Name it `washh` (or whatever you like).
4. Choose **Public** (required for free Vercel deployments).
5. **Do NOT** check "Add a README" — we already have one.
6. Click **Create repository**.

### Step 2 — Upload your files via the GitHub website

1. On the new empty repository page, click **uploading an existing file** (the blue link in the middle of the page).
2. Open the folder where you unzipped `washh.zip` on your computer.
3. **Important:** do NOT include the `node_modules` folder if it exists. Upload everything else:
   - The `public` folder
   - The `src` folder
   - All loose files: `package.json`, `next.config.js`, `tailwind.config.js`, `postcss.config.js`, `jsconfig.json`, `.gitignore`, `.env.example`, `README.md`
4. Drag them all into the upload box on GitHub. You can drag whole folders — GitHub preserves the structure.
5. Wait for every file to finish uploading (green checkmarks).
6. Scroll down, write "Initial commit" in the commit message box, click **Commit changes**.

### Step 3 — Deploy with Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New...** → **Project**.
3. Find your `washh` repo in the list and click **Import**.
4. On the configuration screen:
   - **Framework Preset:** Next.js (should auto-detect)
   - **Root Directory:** leave as `./`
   - **Build Command:** leave default (`next build`)
   - Expand **Environment Variables** and add:
     - **Key:** `NEXT_PUBLIC_WC_PROJECT_ID`
     - **Value:** your WalletConnect Project ID from [cloud.walletconnect.com](https://cloud.walletconnect.com)
     - (If you skip this, wallet connect still works but WalletConnect-based wallets — like mobile wallets via QR — won't. MetaMask browser extension works either way.)
5. Click **Deploy**.
6. Wait ~2 minutes. Vercel builds and gives you a live URL like `washh-abc123.vercel.app`.

### Step 4 — (Optional) Custom domain

1. In your Vercel project → **Settings** → **Domains**.
2. Add your domain, follow the DNS instructions.

### Updating the site later

Just edit a file on GitHub (pencil icon → edit → commit) or re-upload. Vercel auto-redeploys every time you push to GitHub.

---

## Tech stack

- **Next.js 14** (app router, JavaScript — no TypeScript to keep it simple)
- **Tailwind CSS** for styling
- **RainbowKit + wagmi + viem** for wallet connection
- **lucide-react** for icons
- **JetBrains Mono + Space Grotesk** for typography

---

## Important notes

- **Washh never stores your private key.** Everything signs locally through your connected wallet.
- The v1 included here uses **realistic demo data** for all modules so the UI is fully explorable. Wiring each module to live onchain data (e.g. Alchemy, Etherscan, Ankr RPCs) is a straightforward next step — each module's demo data file (`src/data/demo.js`) mirrors the shape the real APIs would return.
- Burn actions in demo mode are simulated. In production, they dispatch a real transaction to `0x000...dEaD`.

---

## License

MIT. Do what you want, just don't blame me if you burn the wrong NFT.

## Links

- Twitter/X: [x.com/washhfun](https://x.com/washhfun)
- GitHub: [github.com/washhfun](https://github.com/washhfun)
- Buy coin: [gmgn.ai](https://gmgn.ai)
