import React, { useState } from 'react';
import { ethers } from 'ethers';

const CampaignDetails = ({
    contractData,
    account,
    donate,
    withdraw,
    isOwner,
    loading
}) => {
    const [amount, setAmount] = useState('');

    const handleDonate = async (e) => {
        e.preventDefault();
        if (!amount) return;
        await donate(amount);
        setAmount('');
    };

    const calculateProgress = () => {
        if (!contractData.goalAmount || contractData.goalAmount === '0') return 0;
        const progress = (Number(contractData.totalFunded) / Number(contractData.goalAmount)) * 100;
        return Math.min(progress, 100);
    };

    const formatEth = (val) => {
        return val ? ethers.formatEther(val) : '0';
    };

    const formatDate = (timestamp) => {
        if (!timestamp) return '-';
        return new Date(Number(timestamp) * 1000).toLocaleDateString();
    };

    return (
        <div className="container">
            <div className="grid">
                {/* Main Campaign Card */}
                <div className="card">
                    <h2>Campaign Status</h2>

                    <div className="progress-container">
                        <div
                            className="progress-bar"
                            style={{ width: `${calculateProgress()}%` }}
                        ></div>
                    </div>

                    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                        <div className="stat-card">
                            <div className="stat-value">{formatEth(contractData.totalFunded)} ETH</div>
                            <div className="stat-label">Raised</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value">{formatEth(contractData.goalAmount)} ETH</div>
                            <div className="stat-label">Goal</div>
                        </div>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <p className="text-secondary">
                            <strong>End Date:</strong> {formatDate(contractData.endTime)}
                        </p>
                        <p className="text-secondary">
                            <strong>Status:</strong> {contractData.isStarted ?
                                <span style={{ color: '#10b981' }}>Active</span> :
                                <span style={{ color: '#ef4444' }}>Ended</span>
                            }
                        </p>
                        <p className="text-secondary" style={{ fontSize: '0.875rem', wordBreak: 'break-all' }}>
                            <strong>Contract:</strong> {contractData.address}
                        </p>
                    </div>

                    {contractData.isStarted && (
                        <form onSubmit={handleDonate}>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Support this Project</h3>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <input
                                    type="number"
                                    step="0.001"
                                    className="input-field"
                                    placeholder="Amount in ETH"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    style={{ marginBottom: 0 }}
                                />
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={loading || !account}
                                >
                                    {loading ? 'Processing...' : 'Donate'}
                                </button>
                            </div>
                            {!account && <p className="text-secondary" style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>Connect wallet to donate</p>}
                        </form>
                    )}
                </div>

                {/* Owner Actions Card */}
                {isOwner && (
                    <div className="card">
                        <h2>Owner Actions</h2>
                        <p className="text-secondary" style={{ marginBottom: '1.5rem' }}>
                            Manage your campaign funds.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <button
                                onClick={() => withdraw(false)}
                                className="btn btn-outline"
                                disabled={loading}
                            >
                                Withdraw All Funds
                            </button>

                            {/* Add partial withdraw logic if needed, for now just all */}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CampaignDetails;
