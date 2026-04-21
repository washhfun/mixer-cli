// Realistic demo data for when users explore Washh without connecting a wallet

export const DEMO_WALLET = "0xDEM0...C1EAN";

export const DEMO_APPROVALS = [
  {
    id: "a1",
    token: "USDC",
    tokenAddress: "0xa0b8...6eb48",
    spender: "Unknown Contract",
    spenderAddress: "0x4f2e...9bA3",
    amount: "Unlimited",
    risk: "high",
    lastUsed: "Never",
    reason: "Unlimited approval to unverified contract"
  },
  {
    id: "a2",
    token: "USDT",
    tokenAddress: "0xdac1...7ec31",
    spender: "Old Uniswap V2 Router",
    spenderAddress: "0x7a25...d9e5",
    amount: "Unlimited",
    risk: "medium",
    lastUsed: "14 months ago",
    reason: "Stale approval, router no longer used"
  },
  {
    id: "a3",
    token: "WETH",
    tokenAddress: "0xc02a...bcc2",
    spender: "1inch Router",
    spenderAddress: "0x1111...1111",
    amount: "Unlimited",
    risk: "low",
    lastUsed: "3 days ago",
    reason: "Active, reputable aggregator"
  },
  {
    id: "a4",
    token: "DAI",
    tokenAddress: "0x6b17...1d0f",
    spender: "Phishing Contract",
    spenderAddress: "0xBAD5...CAFE",
    amount: "Unlimited",
    risk: "critical",
    lastUsed: "Never",
    reason: "Flagged as scam on ScamSniffer"
  },
  {
    id: "a5",
    token: "Cool NFT Collection",
    tokenAddress: "0xaAaA...aA01",
    spender: "OpenSea Seaport 1.1",
    spenderAddress: "0x0000...00ad",
    amount: "All NFTs",
    risk: "medium",
    lastUsed: "8 months ago",
    reason: "Deprecated marketplace version"
  }
];

export const DEMO_DUST = [
  { id: "d1", token: "SHIB", balance: "412,193.00", usdValue: 0.08, decimals: 18 },
  { id: "d2", token: "FLOKI", balance: "88.50", usdValue: 0.02, decimals: 18 },
  { id: "d3", token: "PEPE", balance: "18,221,500", usdValue: 0.14, decimals: 18 },
  { id: "d4", token: "MATIC", balance: "0.0024", usdValue: 0.01, decimals: 18 },
  { id: "d5", token: "LINK", balance: "0.00041", usdValue: 0.006, decimals: 18 },
  { id: "d6", token: "APE", balance: "0.012", usdValue: 0.018, decimals: 18 },
  { id: "d7", token: "UNI", balance: "0.0031", usdValue: 0.028, decimals: 18 }
];

export const DEMO_SPAM_NFTS = [
  {
    id: "n1",
    name: "$1000 USDT Airdrop.io",
    collection: "Visit site to claim",
    image: "🎁",
    risk: "phishing",
    reason: "External link in metadata, known honeypot pattern"
  },
  {
    id: "n2",
    name: "Free MEV Bot Access",
    collection: "MEV-Access.xyz",
    image: "⚠️",
    risk: "scam",
    reason: "Malicious contract, drains wallet on approval"
  },
  {
    id: "n3",
    name: "Claim ETH Reward #4421",
    collection: "eth-rewards.net",
    image: "🪙",
    risk: "phishing",
    reason: "Typical airdrop scam pattern"
  },
  {
    id: "n4",
    name: "Uniswap V4 Early Access",
    collection: "uniswap-v4-beta.com",
    image: "🦄",
    risk: "impersonation",
    reason: "Impersonates Uniswap, not official"
  },
  {
    id: "n5",
    name: "AAVE Voucher 001",
    collection: "aave-voucher.app",
    image: "👻",
    risk: "phishing",
    reason: "Fake AAVE branding"
  }
];

export const DEMO_TX_HISTORY = [
  { id: "t1", type: "swap", label: "Swapped 0.5 ETH → 1,842 USDC", protocol: "Uniswap V3", date: "Today, 09:12", gas: 0.0031, status: "confirmed" },
  { id: "t2", type: "approval", label: "Approved USDC for Uniswap V3", protocol: "Uniswap V3", date: "Today, 09:11", gas: 0.0008, status: "confirmed" },
  { id: "t3", type: "nft", label: "Bought CryptoPunk #3421", protocol: "OpenSea", date: "Yesterday, 22:40", gas: 0.012, status: "confirmed" },
  { id: "t4", type: "defi", label: "Deposited 0.8 ETH into Lido", protocol: "Lido", date: "2 days ago", gas: 0.0045, status: "confirmed" },
  { id: "t5", type: "transfer", label: "Sent 500 USDC to vitalik.eth", protocol: "ERC-20", date: "4 days ago", gas: 0.0021, status: "confirmed" },
  { id: "t6", type: "swap", label: "Swapped 1,000 USDT → 0.27 ETH", protocol: "1inch", date: "1 week ago", gas: 0.0048, status: "confirmed" },
  { id: "t7", type: "failed", label: "Failed: Insufficient gas", protocol: "Uniswap V3", date: "1 week ago", gas: 0.0012, status: "failed" },
  { id: "t8", type: "bridge", label: "Bridged 2 ETH to Arbitrum", protocol: "Arbitrum Bridge", date: "2 weeks ago", gas: 0.0089, status: "confirmed" }
];

export const DEMO_GAS_STATS = {
  totalSpent: 0.284,
  totalSpentUsd: 892.16,
  avgGasPrice: 34,
  currentGasPrice: 22,
  wastedOnFailed: 0.018,
  wastedOnFailedUsd: 56.52,
  mevLoss: 0.041,
  mevLossUsd: 128.74,
  recommendation: "Use Flashbots Protect RPC to avoid MEV extraction on swaps"
};

export const DEMO_SCAM_DB = {
  "0xbad5cafe": { verdict: "scam", name: "Known Drainer", source: "ScamSniffer", confidence: 99 },
  "0x1111111111111111111111111111111111111111": { verdict: "safe", name: "1inch Router", source: "Etherscan Verified", confidence: 100 },
  "0x7a250d5630b4cf539739df2c5dacb4c659f2488d": { verdict: "warning", name: "Uniswap V2 Router (deprecated)", source: "Etherscan", confidence: 95 },
  "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48": { verdict: "safe", name: "USDC", source: "Circle", confidence: 100 }
};

export const DEMO_WALLET_SUMMARY = {
  address: DEMO_WALLET,
  ensName: "demo.eth",
  balance: 2.4831,
  balanceUsd: 7792.14,
  riskScore: 68,
  threats: 4,
  dustCount: 7,
  spamCount: 5,
  approvalCount: 5
};
