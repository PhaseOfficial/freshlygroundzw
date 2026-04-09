const Footer = () => {
  return (
    <footer className="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-8 bg-white border-t border-on-surface/5 mb-20 md:mb-0">
      <div className="flex flex-col items-center md:items-start gap-4">
        <h2 className="text-on-surface font-bold text-xl font-headline italic uppercase tracking-tight">
          Freshly Ground
        </h2>
        <p className="font-body text-sm text-on-surface/50 max-w-xs text-center md:text-left">
          Sam Levy Village, Borrowdale, Harare, Zimbabwe<br/>
          Open 7 days a week.
        </p>
      </div>
      
      <div className="flex flex-col items-center md:items-center gap-4">
        <div className="flex gap-8">
          <a href="#" className="font-body text-sm text-on-surface/50 hover:text-on-surface transition-colors uppercase tracking-widest font-bold">
            Menu
          </a>
          <a href="#" className="font-body text-sm text-on-surface/50 hover:text-on-surface transition-colors uppercase tracking-widest font-bold">
            Contact
          </a>
        </div>
        <div className="relative group">
          <a 
            href="https://www.redcupseries.co.zw" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-handwritten text-lg text-primary hover:text-tertiary transition-colors"
          >
            Website by Red Cup Series
          </a>
          <svg className="absolute -bottom-1 left-0 w-full h-1 opacity-30" viewBox="0 0 100 5" preserveAspectRatio="none">
            <path d="M 0 4 Q 50 1 100 4" fill="none" stroke="currentColor" strokeWidth="2" className="sketch-path" />
          </svg>
        </div>
      </div>
      
      <div className="flex gap-4">
        <span className="material-symbols-outlined text-on-surface/30 cursor-pointer hover:text-primary transition-colors">
          social_leaderboard
        </span>
        <span className="material-symbols-outlined text-on-surface/30 cursor-pointer hover:text-primary transition-colors">
          share
        </span>
      </div>
    </footer>
  );
};

export default Footer;
