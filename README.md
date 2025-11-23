# 🪙 CrowdFund DApp

A decentralized crowdfunding platform built on **Ethereum** using **Solidity** for smart contracts and a modern **frontend (React.js / Web3.js / Ethers.js)** interface.  
Users can fund projects securely and transparently without any intermediaries.

---

## 🚀 Features

- **Start & Manage Campaigns** – Campaign owners can launch and manage fundraising goals.
- **Contribute ETH** – Users can fund campaigns directly from their wallet.
- **One-Time Funding Rule** – Each user can contribute only once per campaign.
- **Goal Tracking** – Automatically stops accepting funds when the goal is reached.
- **Secure Withdrawals** – Owner can withdraw funds partially or fully.
- **Time-Based Campaigns** – Campaigns end automatically after the set deadline.
- **Blockchain Transparency** – All transactions are visible on-chain.

---

## ⚙️ Smart Contract

Written in **Solidity (`^0.8.10`)**, deployed on an EVM-compatible blockchain (e.g., Ethereum, Polygon, or Sepolia testnet).

### Key Functions

| Function | Description |
|-----------|-------------|
| `setFund()` | Allows users to send ETH to the campaign. |
| `endFunding()` | Allows owner to manually stop funding early. |
| `checkYourFunds(address)` | Returns how much a specific address has contributed. |
| `checkAllFunds()` | Shows the total ETH collected. |
| `withdrawalSomeFunds(amount)` | Owner can withdraw a partial amount. |
| `withdrawlAll()` | Owner withdraws all raised funds. |

---

## 🧰 Tech Stack

### Smart Contract
- **Solidity** – Core logic for crowdfunding.
- **Remix IDE / Hardhat / Foundry** – For development, compilation, and deployment.

### Frontend
- **React.js / Next.js**
- **Ethers.js / Web3.js**
- **MetaMask integration**
- **Tailwind CSS** for styling

---

## 🪄 How to Run Locally

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```




# Thanks for Coming 😁
