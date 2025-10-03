import React, { useState } from 'react';
import { TonConnectUIProvider, TonConnectButton, useTonWallet, useTonAddress } from '@tonconnect/ui-react';
import { ShieldCheck } from 'lucide-react';

const USDT_PRICE_USD = 0.12; // Pay $0.12 USDT on TON
const RECEIVER = 'UQCcr64IprZNtklVpLQzt-W1r8jpiiaQVy4kvDPAKCVIs66N';

const Gateway: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <TonConnectUIProvider manifestUrl="https://ton-connect.github.io/demo-dapp-with-react-ui/tonconnect-manifest.json">
      {children}
    </TonConnectUIProvider>
  );
};

const EarlyClaimInner: React.FC = () => {
  const wallet = useTonWallet();
  const userAddress = useTonAddress();
  const [isSending, setIsSending] = useState(false);

  const canPay = Boolean(wallet);

  const handlePay = async () => {
    if (!wallet) return;
    try {
      setIsSending(true);
      // Placeholder TON transfer. Replace with Jetton (USDT) transfer on mainnet when ready.
      const amountNanoTon = 0.01 * 1e9; // tiny amount for demo
      // @ts-ignore
      await window.tonConnectUI.sendTransaction({
        validUntil: Math.floor(Date.now() / 1000) + 300,
        messages: [
          {
            address: RECEIVER,
            amount: amountNanoTon.toString(),
            payload: undefined,
          },
        ],
      });
      alert('Payment sent. We will process your early claim shortly.');
    } catch (e) {
      console.error(e);
      alert('Payment failed or cancelled.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2"><ShieldCheck className="text-emerald-300" /> Early Claim</h3>
        <TonConnectButton className="!bg-slate-900 !text-white" />
      </div>
      <p className="text-sm text-slate-300">Unlock instant claim by paying <span className="text-yellow-300 font-semibold">${USDT_PRICE_USD.toFixed(2)} USDT</span> to our secure address.</p>
      <div className="mt-4 text-xs text-slate-400">Receiver: <span className="text-slate-200 break-all">{RECEIVER}</span></div>
      <div className="mt-5">
        <button
          disabled={!canPay || isSending}
          onClick={handlePay}
          className="px-4 py-2 rounded-lg bg-emerald-400 text-slate-900 font-semibold hover:bg-emerald-300 disabled:opacity-50"
        >
          {isSending ? 'Processing...' : 'Pay and Claim Early'}
        </button>
      </div>
    </div>
  );
};

const TonEarlyClaim: React.FC = () => {
  return (
    <Gateway>
      <EarlyClaimInner />
    </Gateway>
  );
};

export default TonEarlyClaim;
