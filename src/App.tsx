import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Info, LogOut, Plus, Send, Ticket } from 'lucide-react';
import { AddDiamondModal } from './components/AddDiamondModal';
import { FreeFireDiamondIcon, SpecialDealArtwork } from './components/FreeFireDiamond';
import { GameBanner } from './components/GameBanner';
import { Header } from './components/Header';
import { PaymentIcon } from './components/PaymentIcons';
import { CompletedTransaction, SuccessView } from './components/SuccessView';

interface DiamondPack {
  id: string;
  amount: number;
  price: string;
  isCustom?: boolean;
}

interface SpecialDeal {
  id: string;
  title: string;
  variant: 'weekly' | 'monthly' | 'weekly_lite';
  diamondsIncluded: number;
  price: string;
  details: string;
}

interface PaymentMethod {
  id: string;
  name: string;
}

const DEFAULT_DIAMOND_PACKS: DiamondPack[] = [
  { id: 'd-25', amount: 25, price: 'S$0.50' },
  { id: 'd-100', amount: 100, price: 'S$1.49' },
  { id: 'd-310', amount: 310, price: 'S$4.49' },
  { id: 'd-520', amount: 520, price: 'S$7.49' },
  { id: 'd-1060', amount: 1060, price: 'S$14.90' },
  { id: 'd-2180', amount: 2180, price: 'S$29.90' },
  { id: 'd-5600', amount: 5600, price: 'S$74.90' },
  { id: 'd-11500', amount: 11500, price: 'S$148.90' },
];

const SPECIAL_DEALS: SpecialDeal[] = [
  {
    id: 'deal-weekly',
    title: 'Weekly Membership',
    variant: 'weekly',
    diamondsIncluded: 450,
    price: 'S$2.98',
    details: 'Instant 100 diamonds + 50 daily diamonds for 7 days (450 total).',
  },
  {
    id: 'deal-monthly',
    title: 'Monthly Membership',
    variant: 'monthly',
    diamondsIncluded: 2600,
    price: 'S$14.98',
    details: 'Instant 500 diamonds + 70 daily diamonds for 30 days (2,600 total).',
  },
  {
    id: 'deal-weekly-lite',
    title: 'Weekly Lite',
    variant: 'weekly_lite',
    diamondsIncluded: 100,
    price: 'S$0.98',
    details: 'Lightweight 7-day diamond pass delivering 100 total diamonds.',
  },
];

const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'shopeepay', name: 'ShopeePay' },
  { id: 'garena_shells', name: 'Garena Shells' },
  { id: 'paypal', name: 'Paypal' },
  { id: 'visa_mc', name: 'Visa / Mastercard' },
  { id: 'razer_gold', name: 'Razer Gold Wallet' },
];

const SAVED_PLAYER_PRESETS = [
  { id: '1849203841', name: 'FF_ShadowX' },
  { id: '2948105732', name: 'BooyahPro_SG' },
  { id: '1029384756', name: 'BlazeStriker' },
];

function formatPriceFromDiamonds(amount: number): string {
  const estimated = Math.max(0.25, amount * 0.0135);
  return `S$${estimated.toFixed(2)}`;
}

export default function App() {
  const [screenPhase, setScreenPhase] = useState<'main' | 'loading' | 'success'>('main');
  const loadingTimerRef = useRef<number | null>(null);

  // Player & Login state
  const [playerIdInput, setPlayerIdInput] = useState('');
  const [loggedInPlayer, setLoggedInPlayer] = useState<{ id: string; name: string } | null>(null);
  const [showIdDropdown, setShowIdDropdown] = useState(false);
  const [showIdInfo, setShowIdInfo] = useState(false);
  const [loginError, setLoginError] = useState('');
  const playerInputRef = useRef<HTMLInputElement | null>(null);

  // Top-Up state
  const [amountTab, setAmountTab] = useState<'purchase' | 'redeem'>('purchase');
  const [diamondPacks, setDiamondPacks] = useState<DiamondPack[]>(DEFAULT_DIAMOND_PACKS);
  const [selectedTopUp, setSelectedTopUp] = useState<{
    kind: 'diamond' | 'deal';
    id: string;
    label: string;
    diamonds: number;
    price: string;
  }>({
    kind: 'diamond',
    id: 'd-100',
    label: '100 Diamonds',
    diamonds: 100,
    price: 'S$1.49',
  });
  const [activeDealInfoId, setActiveDealInfoId] = useState<string | null>(null);

  // Redeem code state
  const [redeemCode, setRedeemCode] = useState('');
  const [redeemNotice, setRedeemNotice] = useState('');

  // Payment state
  const [selectedPaymentId, setSelectedPaymentId] = useState<string>('shopeepay');

  // Wallet & Add Diamond modal
  const [diamondBalance, setDiamondBalance] = useState<number>(0);
  const [isAddDiamondOpen, setIsAddDiamondOpen] = useState(false);

  // Footer info toast/sheet
  const [footerInfo, setFooterInfo] = useState<string | null>(null);

  // Completed transaction for Loading -> Success view
  const [lastTransaction, setLastTransaction] = useState<CompletedTransaction | null>(null);

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current !== null) {
        window.clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  const resolvePlayerName = (id: string) => {
    const preset = SAVED_PLAYER_PRESETS.find((p) => p.id === id);
    if (preset) return preset.name;
    return `Player_${id.slice(-4).padStart(4, '0')}`;
  };

  const handleLogin = (overrideId?: string, overrideName?: string) => {
    const cleanId = (overrideId ?? playerIdInput).trim();
    if (!cleanId) {
      setLoginError('Please enter your Player ID first.');
      playerInputRef.current?.focus();
      return;
    }
    if (!/^\d{5,15}$/.test(cleanId)) {
      setLoginError('Player ID must be 5–15 digits.');
      playerInputRef.current?.focus();
      return;
    }
    setLoginError('');
    setPlayerIdInput(cleanId);
    setLoggedInPlayer({
      id: cleanId,
      name: overrideName ?? resolvePlayerName(cleanId),
    });
    setShowIdDropdown(false);
  };

  const handleSocialLogin = (provider: string) => {
    const preset = SAVED_PLAYER_PRESETS[0];
    setLoginError('');
    setPlayerIdInput(preset.id);
    setLoggedInPlayer({
      id: preset.id,
      name: `${preset.name} (${provider})`,
    });
    setShowIdDropdown(false);
  };

  const handleAddCustomDiamondPack = (amount: number) => {
    const existing = diamondPacks.find((p) => p.amount === amount);
    if (existing) {
      setSelectedTopUp({
        kind: 'diamond',
        id: existing.id,
        label: `${existing.amount.toLocaleString()} Diamonds`,
        diamonds: existing.amount,
        price: existing.price,
      });
      setAmountTab('purchase');
      return;
    }

    const newPack: DiamondPack = {
      id: `d-custom-${amount}-${Date.now()}`,
      amount,
      price: formatPriceFromDiamonds(amount),
      isCustom: true,
    };

    setDiamondPacks((prev) => [...prev, newPack]);
    setSelectedTopUp({
      kind: 'diamond',
      id: newPack.id,
      label: `${amount.toLocaleString()} Diamonds`,
      diamonds: amount,
      price: newPack.price,
    });
    setAmountTab('purchase');
  };

  const handleSend = () => {
    // Allow sending either when logged in OR if user entered a valid Player ID in the field
    let activePlayer = loggedInPlayer;
    if (!activePlayer) {
      const cleanId = playerIdInput.trim();
      if (!cleanId) {
        setLoginError('Please enter your Player ID before sending.');
        playerInputRef.current?.focus();
        playerInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      if (!/^\d{5,15}$/.test(cleanId)) {
        setLoginError('Player ID must be 5–15 digits.');
        playerInputRef.current?.focus();
        playerInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      activePlayer = { id: cleanId, name: resolvePlayerName(cleanId) };
      setLoggedInPlayer(activePlayer);
      setLoginError('');
    }

    const payment = PAYMENT_METHODS.find((m) => m.id === selectedPaymentId) ?? PAYMENT_METHODS[0];
    const orderNum = Math.floor(10000000 + Math.random() * 90000000);

    const tx: CompletedTransaction = {
      orderId: `FF-${orderNum}`,
      playerId: activePlayer.id,
      playerName: activePlayer.name,
      itemLabel: selectedTopUp.label,
      diamondsAdded: selectedTopUp.diamonds,
      paymentMethodName: payment.name,
      priceLabel: selectedTopUp.price,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setLastTransaction(tx);
    setScreenPhase('loading');

    if (loadingTimerRef.current !== null) {
      window.clearTimeout(loadingTimerRef.current);
    }

    loadingTimerRef.current = window.setTimeout(() => {
      setDiamondBalance((prev) => prev + tx.diamondsAdded);
      setScreenPhase('success');
      loadingTimerRef.current = null;
    }, 1050);
  };

  // Click Done -> back to main screen immediately without loading
  const handleDone = () => {
    if (loadingTimerRef.current !== null) {
      window.clearTimeout(loadingTimerRef.current);
      loadingTimerRef.current = null;
    }
    setScreenPhase('main');
  };

  const handleRedeemSubmit = () => {
    const clean = redeemCode.trim().toUpperCase();
    if (clean.length < 6) {
      setRedeemNotice('Please enter a valid 6+ character voucher code.');
      return;
    }
    setRedeemNotice('');
    const activePlayer = loggedInPlayer ?? {
      id: playerIdInput.trim() || SAVED_PLAYER_PRESETS[0].id,
      name: playerIdInput.trim()
        ? resolvePlayerName(playerIdInput.trim())
        : SAVED_PLAYER_PRESETS[0].name,
    };
    if (!loggedInPlayer) {
      setLoggedInPlayer(activePlayer);
      setPlayerIdInput(activePlayer.id);
    }

    const tx: CompletedTransaction = {
      orderId: `VOUCHER-${clean.slice(0, 6)}`,
      playerId: activePlayer.id,
      playerName: activePlayer.name,
      itemLabel: `Voucher (${clean})`,
      diamondsAdded: 310,
      paymentMethodName: 'Garena Voucher',
      priceLabel: 'Redeemed',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setLastTransaction(tx);
    setRedeemCode('');
    setScreenPhase('loading');
    loadingTimerRef.current = window.setTimeout(() => {
      setDiamondBalance((prev) => prev + tx.diamondsAdded);
      setScreenPhase('success');
      loadingTimerRef.current = null;
    }, 1050);
  };

  const selectedPayment =
    PAYMENT_METHODS.find((m) => m.id === selectedPaymentId) ?? PAYMENT_METHODS[0];

  return (
    <div className="min-h-screen bg-white text-[#1E2430] flex flex-col">
      <Header
        diamondBalance={diamondBalance}
        isLoggedIn={Boolean(loggedInPlayer)}
        playerName={loggedInPlayer?.name}
        onOpenAddDiamond={() => setIsAddDiamondOpen(true)}
        onProfileClick={() => {
          if (screenPhase !== 'main') {
            handleDone();
          }
          playerInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          playerInputRef.current?.focus();
        }}
      />

      {screenPhase !== 'main' && lastTransaction ? (
        <main className="flex-1">
          <SuccessView
            phase={screenPhase}
            transaction={lastTransaction}
            onDone={handleDone}
          />
        </main>
      ) : (
        <main className="flex-1 bg-white pb-24 lg:pb-12">
          <div className="max-w-5xl mx-auto px-4 pt-3 sm:pt-5">
            {/* Game Hero Banner */}
            <GameBanner />

            <div className="mt-5 lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
              {/* Left Primary Column: Steps 1, 2, 3 */}
              <div className="lg:col-span-8 space-y-6">
                {/* STEP 1: Login */}
                <section aria-labelledby="step-1-heading">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-5 h-5 rounded bg-[#D81B24] text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                      1
                    </span>
                    <h2
                      id="step-1-heading"
                      className="font-display font-bold text-base sm:text-lg text-[#1E2430]"
                    >
                      Login
                    </h2>
                  </div>

                  <div className="bg-[#F5F6F8] rounded-xl p-3.5 sm:p-4 border border-gray-200/70">
                    {loggedInPlayer ? (
                      <div className="flex items-center justify-between gap-3 bg-white rounded-lg border border-gray-200 px-3.5 py-2.5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#1E2430] truncate">
                              {loggedInPlayer.name}
                            </span>
                            <span className="text-xs font-medium text-emerald-700">
                              Verified
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5 tabular-nums">
                            Player ID: {loggedInPlayer.id} · Singapore Server
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setLoggedInPlayer(null);
                            setPlayerIdInput('');
                          }}
                          className="h-9 px-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-700 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Switch</span>
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-1.5 mb-2 relative">
                          <label
                            htmlFor="player-id-input"
                            className="text-xs font-semibold text-[#1E2430]"
                          >
                            Player ID
                          </label>
                          <button
                            type="button"
                            onClick={() => setShowIdInfo((v) => !v)}
                            aria-label="How to find Player ID"
                            className="text-gray-400 hover:text-gray-600 cursor-pointer"
                          >
                            <Info className="w-3.5 h-3.5" />
                          </button>
                          {showIdInfo && (
                            <div className="absolute left-0 top-6 z-20 w-64 rounded-lg bg-[#1E2430] text-white text-xs p-2.5 shadow-lg">
                              Open Free Fire, tap your profile avatar in the top-left corner, and copy your numeric UID.
                            </div>
                          )}
                        </div>

                        <div className="relative flex items-stretch">
                          <div className="relative flex-1">
                            <input
                              ref={playerInputRef}
                              id="player-id-input"
                              type="text"
                              inputMode="numeric"
                              value={playerIdInput}
                              onChange={(e) => {
                                setPlayerIdInput(e.target.value);
                                if (loginError) setLoginError('');
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleLogin();
                              }}
                              placeholder="Please enter player ID here"
                              className="w-full h-11 pl-3.5 pr-9 bg-white border border-gray-200 rounded-l-lg text-sm text-[#1E2430] placeholder:text-gray-400 focus:outline-none focus:border-[#D81B24] tabular-nums"
                            />
                            <button
                              type="button"
                              onClick={() => setShowIdDropdown((v) => !v)}
                              aria-label="Show saved Player IDs"
                              className="absolute right-0 top-0 h-11 w-9 flex items-center justify-center text-gray-500 hover:text-gray-800 cursor-pointer"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </button>

                            {showIdDropdown && (
                              <div className="absolute left-0 right-0 top-12 z-20 bg-white border border-gray-200 rounded-lg shadow-lg py-1">
                                <div className="px-3 py-1 text-[11px] font-semibold text-gray-400">
                                  Recent Player IDs
                                </div>
                                {SAVED_PLAYER_PRESETS.map((preset) => (
                                  <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => handleLogin(preset.id, preset.name)}
                                    className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center justify-between text-xs cursor-pointer"
                                  >
                                    <span className="font-semibold text-[#1E2430] tabular-nums">
                                      {preset.id}
                                    </span>
                                    <span className="text-gray-500">{preset.name}</span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleLogin()}
                            className="h-11 px-5 bg-[#D81B24] hover:bg-[#B9151D] text-white font-semibold text-sm rounded-r-lg transition-colors shrink-0 cursor-pointer"
                          >
                            Login
                          </button>
                        </div>

                        {loginError && (
                          <p className="mt-1.5 text-xs font-medium text-[#D81B24]">
                            {loginError}
                          </p>
                        )}
                      </>
                    )}

                    {/* Social Login Row */}
                    <div className="mt-3.5 pt-2.5 border-t border-gray-200/70 text-center">
                      <p className="text-xs text-gray-500 mb-2.5">
                        Or login with your game account
                      </p>
                      <div className="flex items-center justify-center gap-3">
                        {/* Facebook */}
                        <button
                          type="button"
                          onClick={() => handleSocialLogin('Facebook')}
                          aria-label="Login with Facebook"
                          className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
                        >
                          <span className="font-bold text-base leading-none">f</span>
                        </button>
                        {/* Google */}
                        <button
                          type="button"
                          onClick={() => handleSocialLogin('Google')}
                          aria-label="Login with Google"
                          className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer shadow-xs"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fill="#EA4335"
                              d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.3 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
                            />
                          </svg>
                        </button>
                        {/* X */}
                        <button
                          type="button"
                          onClick={() => handleSocialLogin('X')}
                          aria-label="Login with X"
                          className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
                        >
                          <span className="font-bold text-xs leading-none">𝕏</span>
                        </button>
                        {/* VK */}
                        <button
                          type="button"
                          onClick={() => handleSocialLogin('VK')}
                          aria-label="Login with VK"
                          className="w-9 h-9 rounded-full bg-[#0077FF] text-white flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
                        >
                          <span className="font-bold text-[11px] leading-none">VK</span>
                        </button>
                        {/* Apple */}
                        <button
                          type="button"
                          onClick={() => handleSocialLogin('Apple')}
                          aria-label="Login with Apple"
                          className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
                        >
                          <svg width="14" height="16" viewBox="0 0 14 17" fill="currentColor" aria-hidden="true">
                            <path d="M11.6 9.1c0-1.9 1.6-2.8 1.6-2.9-.9-1.3-2.3-1.5-2.8-1.5-1.2-.1-2.3.7-2.9.7-.6 0-1.5-.7-2.5-.7-1.3 0-2.5.7-3.1 1.9-1.4 2.3-.3 5.8 1 7.7.6.9 1.4 2 2.4 1.9 1 0 1.3-.6 2.5-.6s1.5.6 2.5.6c1 0 1.7-.9 2.3-1.9.7-1.1 1-2.1 1-2.2 0-.1-2-.8-2-3zm-2-5.7c.5-.6.9-1.5.8-2.4-.8 0-1.7.5-2.2 1.1-.5.6-.9 1.5-.8 2.3.9.1 1.7-.4 2.2-1z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* STEP 2: Top-up Amount */}
                <section aria-labelledby="step-2-heading">
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded bg-[#D81B24] text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                        2
                      </span>
                      <h2
                        id="step-2-heading"
                        className="font-display font-bold text-base sm:text-lg text-[#1E2430]"
                      >
                        Top-up Amount
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsAddDiamondOpen(true)}
                      className="h-8 px-3 rounded-lg bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-bold text-sky-900 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      <FreeFireDiamondIcon size={15} />
                      <span>Add Diamond</span>
                    </button>
                  </div>

                  {/* Purchase / Redeem Tabs */}
                  <div className="flex items-center gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setAmountTab('purchase')}
                      className={`h-9 px-4 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        amountTab === 'purchase'
                          ? 'border border-[#D81B24] bg-red-50/70 text-[#D81B24]'
                          : 'bg-[#F5F6F8] border border-transparent text-gray-600 hover:bg-gray-200/70'
                      }`}
                    >
                      Purchase
                    </button>
                    <button
                      type="button"
                      onClick={() => setAmountTab('redeem')}
                      className={`h-9 px-4 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        amountTab === 'redeem'
                          ? 'border border-[#D81B24] bg-red-50/70 text-[#D81B24]'
                          : 'bg-[#F5F6F8] border border-transparent text-gray-600 hover:bg-gray-200/70'
                      }`}
                    >
                      Redeem
                    </button>
                  </div>

                  {amountTab === 'purchase' ? (
                    <>
                      {/* 3-Column Diamond Amount Grid matching reference */}
                      <div className="grid grid-cols-3 gap-2.5">
                        {diamondPacks.map((pack) => {
                          const isSelected =
                            selectedTopUp.kind === 'diamond' && selectedTopUp.id === pack.id;
                          return (
                            <button
                              key={pack.id}
                              type="button"
                              onClick={() =>
                                setSelectedTopUp({
                                  kind: 'diamond',
                                  id: pack.id,
                                  label: `${pack.amount.toLocaleString()} Diamonds`,
                                  diamonds: pack.amount,
                                  price: pack.price,
                                })
                              }
                              className={`relative h-12 sm:h-13 rounded-lg px-2.5 flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#FFF5F5] border-2 border-[#D81B24] shadow-xs'
                                  : 'bg-[#F5F6F8] border border-gray-200/60 hover:border-gray-300'
                              }`}
                            >
                              <FreeFireDiamondIcon size={20} />
                              <span className="font-display font-bold text-sm sm:text-base text-[#1E2430] tabular-nums truncate">
                                {pack.amount.toLocaleString()}
                              </span>
                              {isSelected && (
                                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#D81B24] text-white flex items-center justify-center shadow-xs">
                                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                                </span>
                              )}
                            </button>
                          );
                        })}

                        {/* Add Diamond Card inside the grid */}
                        <button
                          type="button"
                          onClick={() => setIsAddDiamondOpen(true)}
                          className="h-12 sm:h-13 rounded-lg px-2.5 border border-dashed border-sky-400 bg-sky-50/70 hover:bg-sky-100/80 flex items-center justify-center gap-1.5 text-sky-900 transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4 text-[#D81B24] shrink-0" strokeWidth={2.5} />
                          <span className="font-semibold text-xs sm:text-sm whitespace-nowrap">
                            Add Diamond
                          </span>
                        </button>
                      </div>

                      {/* Special Deals Sub-section */}
                      <div className="mt-5">
                        <h3 className="font-display font-semibold text-sm text-[#1E2430] mb-2.5">
                          Special Deals
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                          {SPECIAL_DEALS.map((deal) => {
                            const isSelected =
                              selectedTopUp.kind === 'deal' && selectedTopUp.id === deal.id;
                            const isInfoOpen = activeDealInfoId === deal.id;
                            return (
                              <div
                                key={deal.id}
                                className={`relative rounded-xl p-1.5 transition-all ${
                                  isSelected
                                    ? 'bg-[#FFF5F5] border-2 border-[#D81B24]'
                                    : 'bg-[#F5F6F8] border border-gray-200/70 hover:border-gray-300'
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedTopUp({
                                      kind: 'deal',
                                      id: deal.id,
                                      label: deal.title,
                                      diamonds: deal.diamondsIncluded,
                                      price: deal.price,
                                    })
                                  }
                                  className="w-full text-left cursor-pointer"
                                >
                                  <SpecialDealArtwork variant={deal.variant} />
                                  <div className="mt-2 px-1 pb-1 flex items-center justify-center gap-1">
                                    <span className="text-xs font-semibold text-[#1E2430] truncate">
                                      {deal.title}
                                    </span>
                                  </div>
                                </button>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveDealInfoId(isInfoOpen ? null : deal.id);
                                  }}
                                  aria-label={`Details for ${deal.title}`}
                                  className="absolute bottom-2.5 right-2 text-gray-400 hover:text-gray-700 cursor-pointer"
                                >
                                  <Info className="w-3.5 h-3.5" />
                                </button>

                                {isSelected && (
                                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#D81B24] text-white flex items-center justify-center shadow-xs pointer-events-none">
                                    <Check className="w-3 h-3" strokeWidth={3} />
                                  </span>
                                )}

                                {isInfoOpen && (
                                  <div className="mt-1.5 p-2 rounded-lg bg-[#1E2430] text-white text-[11px] leading-snug">
                                    {deal.details}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Redeem Voucher Tab */
                    <div className="bg-[#F5F6F8] rounded-xl p-4 border border-gray-200/70">
                      <label
                        htmlFor="voucher-code-input"
                        className="block text-xs font-semibold text-[#1E2430] mb-2"
                      >
                        Garena Prepaid / Gift Voucher Code
                      </label>
                      <div className="flex items-stretch gap-2">
                        <div className="relative flex-1">
                          <Ticket className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            id="voucher-code-input"
                            type="text"
                            value={redeemCode}
                            onChange={(e) => {
                              setRedeemCode(e.target.value);
                              if (redeemNotice) setRedeemNotice('');
                            }}
                            placeholder="Enter 16-digit card code"
                            className="w-full h-11 pl-9 pr-3 bg-white border border-gray-200 rounded-lg text-sm uppercase tracking-wide focus:outline-none focus:border-[#D81B24]"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleRedeemSubmit}
                          className="h-11 px-4 rounded-lg bg-[#D81B24] hover:bg-[#B9151D] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
                        >
                          Redeem
                        </button>
                      </div>
                      {redeemNotice && (
                        <p className="mt-1.5 text-xs font-medium text-[#D81B24]">
                          {redeemNotice}
                        </p>
                      )}
                    </div>
                  )}
                </section>

                {/* STEP 3: Payment Method */}
                <section aria-labelledby="step-3-heading">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-5 h-5 rounded bg-[#D81B24] text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                      3
                    </span>
                    <h2
                      id="step-3-heading"
                      className="font-display font-bold text-base sm:text-lg text-[#1E2430]"
                    >
                      Payment Method
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {PAYMENT_METHODS.map((method) => {
                      const isSelected = selectedPaymentId === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setSelectedPaymentId(method.id)}
                          className={`relative min-h-[56px] rounded-xl px-3 py-2.5 flex items-center gap-2.5 text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#FFF5F5] border-2 border-[#D81B24] shadow-xs'
                              : 'bg-[#F5F6F8] border border-gray-200/70 hover:border-gray-300'
                          }`}
                        >
                          <PaymentIcon id={method.id} />
                          <span className="text-xs sm:text-sm font-semibold text-[#1E2430] leading-tight">
                            {method.name}
                          </span>
                          {isSelected && (
                            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#D81B24] text-white flex items-center justify-center shadow-xs">
                              <Check className="w-2.5 h-2.5" strokeWidth={3} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>

              {/* Right Desktop Summary & Send Column */}
              <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-20">
                <div className="bg-[#F5F6F8] rounded-2xl border border-gray-200/80 p-5 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                    <h3 className="font-display font-bold text-base text-[#1E2430]">
                      Order Summary
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsAddDiamondOpen(true)}
                      className="text-xs font-semibold text-[#D81B24] hover:underline cursor-pointer"
                    >
                      + Add Diamond
                    </button>
                  </div>

                  <div className="bg-white rounded-xl p-3.5 border border-gray-200/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FreeFireDiamondIcon size={30} />
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-[#1E2430] truncate">
                          {selectedTopUp.label}
                        </div>
                        <div className="text-xs text-gray-500 tabular-nums">
                          +{selectedTopUp.diamonds.toLocaleString()} Diamonds
                        </div>
                      </div>
                    </div>
                    <span className="font-display font-bold text-sm text-[#D81B24] tabular-nums shrink-0">
                      {selectedTopUp.price}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Player ID</span>
                      <span className="font-semibold text-[#1E2430] tabular-nums">
                        {loggedInPlayer?.id || playerIdInput.trim() || 'Not entered'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500">Payment</span>
                      <span className="font-semibold text-[#1E2430]">
                        {selectedPayment.name}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSend}
                    className="w-full h-12 rounded-xl bg-[#D81B24] hover:bg-[#B9151D] active:scale-[0.99] text-white font-display font-bold text-base flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send</span>
                  </button>
                </div>
              </aside>
            </div>

            {/* Footer matching reference */}
            <footer className="mt-8 pt-4 pb-6 border-t border-gray-100 text-center space-y-2">
              <p className="text-[11px] text-gray-400">
                © Garena Online. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-gray-500">
                <button
                  type="button"
                  onClick={() => setFooterInfo('FAQ: Select your Player ID, choose a Free Fire diamond pack, pick a payment method, and tap Send.')}
                  className="hover:text-gray-800 cursor-pointer"
                >
                  FAQ
                </button>
                <button
                  type="button"
                  onClick={() => setFooterInfo('Help Center: Need assistance? Verify your 5–15 digit Free Fire Player ID before sending.')}
                  className="hover:text-gray-800 cursor-pointer"
                >
                  Help Center
                </button>
                <button
                  type="button"
                  onClick={() => setFooterInfo('Terms and Conditions: Digital diamond top-ups are delivered directly to the specified Player ID.')}
                  className="hover:text-gray-800 cursor-pointer"
                >
                  Terms and Conditions
                </button>
                <button
                  type="button"
                  onClick={() => setFooterInfo('Privacy Policy: Player IDs are used solely to route your Free Fire diamond top-up.')}
                  className="hover:text-gray-800 cursor-pointer"
                >
                  Privacy Policy
                </button>
              </div>
              {footerInfo && (
                <p className="max-w-md mx-auto text-xs text-gray-600 bg-[#F5F6F8] rounded-lg px-3 py-2 border border-gray-200/70">
                  {footerInfo}
                </p>
              )}
            </footer>
          </div>

          {/* Mobile Sticky Send Action Bar (compact, <15% viewport height) */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-gray-200 px-4 py-2.5">
            <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <FreeFireDiamondIcon size={24} />
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-[#1E2430] truncate tabular-nums">
                    {selectedTopUp.label}
                  </div>
                  <div className="text-[11px] text-gray-500 truncate">
                    {selectedPayment.name} · {selectedTopUp.price}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSend}
                className="h-11 px-6 rounded-xl bg-[#D81B24] hover:bg-[#B9151D] active:scale-[0.98] text-white font-display font-bold text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Send</span>
              </button>
            </div>
          </div>
        </main>
      )}

      <AddDiamondModal
        isOpen={isAddDiamondOpen}
        onClose={() => setIsAddDiamondOpen(false)}
        onAddPack={handleAddCustomDiamondPack}
      />
    </div>
  );
}
