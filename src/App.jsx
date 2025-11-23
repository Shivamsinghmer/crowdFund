import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import Navbar from './components/Navbar';
import CampaignDetails from './components/CampaignDetails';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from './utils/constants';

function App() {
  const [account, setAccount] = useState(null);
  const [contractData, setContractData] = useState({
    address: CONTRACT_ADDRESS,
    owner: '',
    isStarted: false,
    endTime: 0,
    totalFunded: 0,
    goalAmount: 0
  });
  const [loading, setLoading] = useState(false);

  const checkConnection = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          setAccount(accounts[0]);
        }
      } catch (error) {
        console.error("Error checking connection:", error);
      }
    }
  };

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        // Request permissions to force account selection
        await window.ethereum.request({
          method: "wallet_requestPermissions",
          params: [{ eth_accounts: {} }],
        });

        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(accounts[0]);
      } catch (error) {
        console.error("Error connecting wallet:", error);
        if (error.code !== 4001) { // 4001 is user rejected request
          alert("Failed to connect wallet.");
        }
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  const getContract = async (signerOrProvider) => {
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signerOrProvider);
  };

  const fetchData = async () => {
    if (!window.ethereum) return;

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = await getContract(provider);

      const owner = await contract.owner();
      const isStarted = await contract.isStarted();
      const endTime = await contract.endTime();
      const totalFunded = await contract.totalFundedAmount();
      const goalAmount = await contract.goalAmount();

      setContractData({
        address: CONTRACT_ADDRESS,
        owner,
        isStarted,
        endTime: endTime.toString(),
        totalFunded: totalFunded.toString(),
        goalAmount: goalAmount.toString()
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const donate = async (amount) => {
    if (!window.ethereum) return;
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = await getContract(signer);

      const tx = await contract.setFund({ value: ethers.parseEther(amount) });
      await tx.wait();

      alert("Donation successful!");
      fetchData(); // Refresh data
    } catch (error) {
      console.error("Error donating:", error);
      alert("Donation failed: " + (error.reason || error.message));
    } finally {
      setLoading(false);
    }
  };

  const withdraw = async () => {
    if (!window.ethereum) return;
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = await getContract(signer);

      const tx = await contract.withdrawlAll();
      await tx.wait();

      alert("Withdrawal successful!");
      fetchData();
    } catch (error) {
      console.error("Error withdrawing:", error);
      alert("Withdrawal failed: " + (error.reason || error.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkConnection(); // Auto check if already authorized
    fetchData();

    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        setAccount(accounts[0] || null);
      });
    }
  }, []);

  useEffect(() => {
    if (account) {
      fetchData();
    }
  }, [account]);

  const disconnectWallet = () => {
    setAccount(null);
  };

  const isOwner = account && contractData.owner && account.toLowerCase() === contractData.owner.toLowerCase();

  return (
    <div>
      <Navbar account={account} connectWallet={connectWallet} disconnectWallet={disconnectWallet} />
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1>Decentralized Crowdfunding</h1>
          <p className="text-secondary" style={{ fontSize: '1.2rem' }}>
            Support the future, transparently on the blockchain.
          </p>
        </div>

        {!account ? (
          <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>Connect Your Wallet</h2>
            <p className="text-secondary" style={{ marginBottom: '2rem' }}>
              Please connect your wallet to view campaign details and donate.
            </p>
            <button onClick={connectWallet} className="btn btn-primary">
              Connect Wallet
            </button>
          </div>
        ) : (
          <CampaignDetails
            contractData={contractData}
            account={account}
            donate={donate}
            withdraw={withdraw}
            isOwner={isOwner}
            loading={loading}
          />
        )}
      </div>
    </div>
  );
}

export default App;
