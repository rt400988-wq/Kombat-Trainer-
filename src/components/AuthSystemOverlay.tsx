import React, { useState } from "react";
import { Mail, Key, Shield, User, Loader2, LogIn, LogOut, CheckCircle2, Phone, AlertCircle, Sparkles, X, Fingerprint, Lock } from "lucide-react";

interface AuthSystemOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  authLoading: boolean;
  authEmail: string;
  setAuthEmail: (v: string) => void;
  authPassword: string;
  setAuthPassword: (v: string) => void;
  authPhone: string;
  setAuthPhone: (v: string) => void;
  verificationCode: string;
  setVerificationCode: (v: string) => void;
  authMessage: { text: string; type: string };
  setAuthMessage: (m: { text: string; type: string }) => void;
  isSignUpMode: boolean;
  setIsSignUpMode: (b: boolean) => void;
  otpSent: boolean;
  setOtpSent: (b: boolean) => void;
  
  // Handlers
  handleEmailAuth: (e: React.FormEvent) => Promise<void>;
  handleGoogleSignIn: () => Promise<void>;
  handlePhoneSendOtp: () => Promise<void>;
  handlePhoneVerifyOtp: () => Promise<void>;
  handleSignOut: () => Promise<void>;
}

export default function AuthSystemOverlay({
  isOpen,
  onClose,
  user,
  authLoading,
  authEmail,
  setAuthEmail,
  authPassword,
  setAuthPassword,
  authPhone,
  setAuthPhone,
  verificationCode,
  setVerificationCode,
  authMessage,
  setAuthMessage,
  isSignUpMode,
  setIsSignUpMode,
  otpSent,
  setOtpSent,
  handleEmailAuth,
  handleGoogleSignIn,
  handlePhoneSendOtp,
  handlePhoneVerifyOtp,
  handleSignOut
}: AuthSystemOverlayProps) {
  const [authMethod, setAuthMethod] = useState<"email" | "phone">("email");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-zinc-950/70 backdrop-blur-md z-50 flex items-center justify-center p-4 transition-all">
      <div 
        className="bg-white border border-zinc-200/80 rounded-[2.5rem] p-6 sm:p-8 max-w-md w-full shadow-[0_24px_80px_rgba(10,5,30,0.18)] relative overflow-hidden flex flex-col select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle decorative glowing corner circles */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#8B5CF6]/10 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#FF007A]/10 rounded-full blur-2xl pointer-events-none -ml-10 -mb-10" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-5 top-5 p-2 bg-zinc-50 hover:bg-zinc-100 rounded-full transition-colors cursor-pointer text-zinc-500 hover:text-zinc-800"
          title="Close System"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Branding */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex p-3.5 bg-gradient-to-tr from-[#8B5CF6] to-[#FF007A] rounded-2xl text-white shadow-md mb-2">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-black tracking-tight text-zinc-950 uppercase">
            {user ? "Kombat Identity Connected" : "Access Kombat Gateway"}
          </h2>
          <p className="text-xs text-zinc-500 leading-normal max-w-[280px] mx-auto">
            Syncing secures your **50+ Earning Bounties**, **Battle XP Tracker**, and **🟡 Dojo wallet** history.
          </p>
        </div>

        {user ? (
          /* Logged In Status Screen */
          <div className="space-y-5">
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-center space-y-3">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest">Active Athlete</p>
                <p className="text-sm font-black text-zinc-800 break-all">
                  {user.displayName || user.email || user.phoneNumber || "Registered Fighter"}
                </p>
                <div className="inline-flex gap-1.5 items-center bg-emerald-100/60 text-emerald-800 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
                  Cloud Synced
                </div>
              </div>
              <p className="text-[9px] text-zinc-450 font-mono leading-relaxed max-w-[260px] mx-auto">
                Authentication holds your progress intact across multiple machines. Live workouts automatically record stats directly to your persistent card.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={handleSignOut}
                className="w-full bg-zinc-900 hover:bg-black text-white font-black text-xs py-3 px-4 rounded-xl tracking-wider uppercase shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out of Training Gateway</span>
              </button>

              <button
                onClick={onClose}
                className="w-full bg-zinc-105 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-extrabold text-xs py-2 px-4 rounded-xl uppercase tracking-wide transition-colors cursor-pointer text-center"
              >
                Return to Arena
              </button>
            </div>
          </div>
        ) : (
          /* Authentication Screen Form (Tabs & Fields) */
          <div className="space-y-4">
            {/* Method selection tabs */}
            <div className="flex p-1 bg-zinc-100 rounded-xl">
              <button
                onClick={() => {
                  setAuthMethod("email");
                  setAuthMessage({ text: "", type: "" });
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  authMethod === "email" ? "bg-white text-zinc-900 shadow-xs" : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  Email Gateway
                </span>
              </button>
              <button
                onClick={() => {
                  setAuthMethod("phone");
                  setAuthMessage({ text: "", type: "" });
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  authMethod === "phone" ? "bg-white text-zinc-900 shadow-xs" : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  SMS Gateway
                </span>
              </button>
            </div>

            {/* ERROR / SUCCESS FEEDBACK */}
            {authMessage.text && (
              <div className={`p-3.5 rounded-2xl border text-xs flex items-start gap-2.5 ${
                authMessage.type === "success" 
                  ? "bg-emerald-50 border-emerald-250 text-emerald-800" 
                  : "bg-rose-50 border-rose-250 text-rose-800"
              }`}>
                {authMessage.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                )}
                <div>
                  <p className="font-extrabold uppercase text-[10px] tracking-wide">
                    {authMessage.type === "success" ? "Operation Accomplished" : "Authentication Guard Triggered"}
                  </p>
                  <p className="text-[10.5px] font-medium leading-relaxed">{authMessage.text}</p>
                </div>
              </div>
            )}

            {authMethod === "email" ? (
              /* EMAIL & PASSWORD AUTHENTICATION WITH SIGNIN / SIGNUP TRANSITIONS */
              <form onSubmit={handleEmailAuth} className="space-y-3">
                <div className="space-y-2">
                  <div>
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest pl-1">Email Address</label>
                    <div className="relative mt-1">
                      <Mail className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                      <input
                        type="email"
                        placeholder="athlete@kombat.com"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        className="w-full bg-zinc-50 hover:bg-zinc-100/50 focus:bg-white border border-zinc-200/90 rounded-2xl py-2.5 px-3.5 pl-10 text-xs font-medium outline-hidden focus:ring-1 focus:ring-[#8B5CF6]/50 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center pl-1">
                      <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Pin Access Password</label>
                    </div>
                    <div className="relative mt-1">
                      <Key className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        className="w-full bg-zinc-50 hover:bg-zinc-100/50 focus:bg-white border border-zinc-200/90 rounded-2xl py-2.5 px-3.5 pl-10 text-xs font-medium outline-hidden focus:ring-1 focus:ring-[#8B5CF6]/50 transition-colors"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full bg-gradient-to-r from-[#8B5CF6] to-[#7c4ee3] text-white font-black py-3 px-4 rounded-xl text-xs uppercase tracking-wider shadow-sm hover:shadow active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {authLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>BREEZING GATEWAY ACCESS...</span>
                      </>
                    ) : isSignUpMode ? (
                      <>
                        <Sparkles className="w-4 h-4 fill-white" />
                        <span>REGISTER CHANNELS & SAVE PROGRESS</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>AUTHORIZE COMBAT IDENTITY</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="text-center pt-1.5 border-t border-zinc-100 mt-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignUpMode(!isSignUpMode);
                      setAuthMessage({ text: "", type: "" });
                    }}
                    className="text-[10.5px] font-bold text-[#8B5CF6] hover:text-[#7c4ee3] hover:underline"
                  >
                    {isSignUpMode 
                      ? "Have an account already? Access older combat credentials" 
                      : "First time here? Spin up a cloud-saved secure workspace!"}
                  </button>
                </div>
              </form>
            ) : (
              /* DYNAMIC SMS OTP AUTHENTICATION GATE */
              <div className="space-y-3">
                <div className="space-y-2">
                  <div>
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest pl-1">Mobile Carrier Phone Number</label>
                    <div className="relative mt-1">
                      <Phone className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                      <input
                        type="tel"
                        placeholder="+1 555-019-2834"
                        value={authPhone}
                        onChange={(e) => setAuthPhone(e.target.value)}
                        className="w-full bg-zinc-50 hover:bg-zinc-100/50 focus:bg-white border border-zinc-200/90 rounded-2xl py-2.5 px-3.5 pl-10 text-xs font-medium outline-hidden focus:ring-1 focus:ring-emerald-450 transition-colors"
                      />
                    </div>
                  </div>

                  {otpSent && (
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest pl-1">SMS Verification Code</label>
                      <div className="relative mt-1">
                        <Fingerprint className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                        <input
                          type="text"
                          placeholder="6-digit verification code"
                          value={verificationCode}
                          onChange={(e) => setVerificationCode(e.target.value)}
                          className="w-full bg-zinc-50 hover:bg-zinc-100/50 focus:bg-white border border-zinc-200/90 rounded-2xl py-2.5 px-3.5 pl-10 text-xs font-medium outline-hidden focus:ring-1 focus:ring-indigo-400 transition-colors"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  {!otpSent ? (
                    <button
                      type="button"
                      onClick={handlePhoneSendOtp}
                      disabled={authLoading}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                      <span>TRANSMIT PASSIVE CODE SMS</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePhoneVerifyOtp}
                      disabled={authLoading}
                      className="w-full bg-[#8B5CF6] hover:bg-[#7c4ee3] text-white font-black py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {authLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
                      <span>VERIFY RECEIVED PHONE SMS CODE</span>
                    </button>
                  )}
                </div>

                <div id="recaptcha-holder" className="mt-1 flex justify-center scale-90" />
              </div>
            )}

            {/* SECURE THIRD-PARTY SSO GATEWAY (GOOGLE) */}
            <div className="border-t border-zinc-150 pt-3 mt-3">
              <p className="text-[7.5px] text-center text-zinc-400 font-extrabold uppercase tracking-widest mb-2">SECURE SINGLE SIGN-ON</p>
              <button
                onClick={handleGoogleSignIn}
                disabled={authLoading}
                className="w-full bg-zinc-50 hover:bg-zinc-100 text-zinc-700 border border-zinc-200/90 font-extrabold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wide transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-rose-500 fill-rose-50" />
                <span>Synchronize with Google Credentials</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
