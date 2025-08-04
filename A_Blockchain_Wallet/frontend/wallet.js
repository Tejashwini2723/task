
async function connectWallet() {
    if (window.ethereum) {
        try {
            const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
            document.getElementById("wallet-address").textContent = accounts[0];
        } catch (error) {
            console.error(error);
        }
    } else {
        alert("MetaMask not detected!");
    }
}
