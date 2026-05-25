import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl tracking-[0.2em] font-light text-primary uppercase block mb-6">
              6 CLUB
            </Link>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
              An exclusive members-only club for modern lifestyle, connection, and experiences. A private digital community platform where like-minded individuals connect in a refined environment.
            </p>
          </div>
          <div>
            <h4 className="text-foreground tracking-widest uppercase text-sm mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#benefits" className="hover:text-primary transition-colors">Membership</a></li>
              <li><a href="#experience" className="hover:text-primary transition-colors">The Experience</a></li>
              <li><a href="#insights" className="hover:text-primary transition-colors">Insights</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-foreground tracking-widest uppercase text-sm mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <p className="text-xs text-muted-foreground/60 max-w-3xl leading-relaxed">
            Disclaimer: This platform is designed for community engagement, lifestyle interaction, and informational purposes only. We do not support or promote gambling, betting, or any real-money activities.
          </p>
          <p className="text-xs text-muted-foreground/40 whitespace-nowrap">
            &copy; {new Date().getFullYear()} 6 Club. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
