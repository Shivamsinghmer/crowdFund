import React from 'react';

const Navbar = ({ account, connectWallet, disconnectWallet }) => {
    return (
        <nav className="navbar container">
            <a href="#" className="logo">CrowdFund<span style={{ color: '#3b82f6' }}>.</span></a>

            <div>
                {account ? (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <div className="btn btn-outline" style={{ cursor: 'default' }}>
                            {account.slice(0, 6)}...{account.slice(-4)}
                        </div>
                        <button
                            onClick={disconnectWallet}
                            className="btn btn-outline"
                            style={{ borderColor: '#ef4444', color: '#ef4444' }}
                        >
                            Disconnect
                        </button>
                    </div>
                ) : (
                    <button onClick={connectWallet} className="btn btn-primary">
                        Connect Wallet
                    </button>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
