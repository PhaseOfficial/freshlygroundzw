const Footer = () => {
  return (
    <footer className="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-8 bg-white border-t border-on-surface/5 mb-20 md:mb-0">
      <div className="flex flex-col items-center md:items-start gap-4">
        <h2 className="text-on-surface font-bold text-xl font-headline italic uppercase tracking-tight">
          Freshly Ground Coffee Bar
        </h2>
        <p className="font-body text-sm text-on-surface/50 max-w-xs text-center md:text-left">
          Sam Levy Village, Borrowdale, Harare, Zimbabwe<br/>
          Open 7 days a week.
        </p>
      </div>
      
      <div className="flex gap-8">
        <a href="#" className="font-body text-sm text-on-surface/50 hover:text-on-surface transition-colors">
          Menu
        </a>
        <a href="#" className="font-body text-sm text-on-surface/50 hover:text-on-surface transition-colors">
          Contact
        </a>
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
