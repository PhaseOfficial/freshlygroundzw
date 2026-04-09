import { useState, useEffect } from "react";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [showIcon, setShowIcon] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (consent === null) {
      setVisible(true);
    } else {
      setShowIcon(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setVisible(false);
    setShowIcon(true);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setVisible(false);
    setShowIcon(true);
  };

  const reopenMessage = () => setVisible(true);

  return (
    <>
      {/* Floating Cookie Icon */}
      {showIcon && !visible && (
        <div
          onClick={reopenMessage}
          className="fixed bottom-24 left-6 bg-primary text-on-primary p-3 rounded-full cursor-pointer hover:-translate-y-1 z-50 transition-all active:scale-95 shadow-lg flex items-center justify-center group"
          title="Cookie Settings"
        >
          <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">cookie</span>
        </div>
      )}

      {/* Consent Box */}
      {visible && (
        <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-white text-on-surface p-8 border-b-8 border-r-8 border-surface-container w-[90%] max-w-sm z-50 animate-fadeIn shadow-2xl rounded-2xl relative overflow-hidden">
          {/* Decorative doodle in box */}
          <div className="absolute top-2 right-2 opacity-5 pointer-events-none">
            <span className="material-symbols-outlined text-6xl">cookie</span>
          </div>

          <span className="font-handwritten text-tertiary text-xl mb-2 block -rotate-2">Freshly Baked!</span>
          <p className="font-headline font-black text-lg mb-6 uppercase tracking-tight leading-tight">
            We use a few cookies to make your visit extra sweet.
          </p>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleAccept}
              className="sketch-border bg-primary text-on-primary px-6 py-3 font-headline font-bold text-sm uppercase tracking-widest transition-all active:scale-95 shadow-md"
            >
              Sounds Good
            </button>
            
            <button
              onClick={handleDecline}
              className="text-on-surface/40 hover:text-primary px-6 py-2 font-headline font-bold text-[10px] uppercase tracking-[0.2em] transition-all"
            >
              No thanks
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieConsent;
