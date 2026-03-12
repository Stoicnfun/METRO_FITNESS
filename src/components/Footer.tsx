import { Instagram, Facebook, Youtube, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div>
            <a href="#home" className="font-display text-2xl text-foreground">
              METRO<span className="text-primary">FITNESS</span>
            </a>
            <p className="text-muted-foreground text-sm mt-2">
              Premium fitness centre in Narhe, Pune since 2018.
            </p>
          </div>

          <div className="flex justify-center gap-4">
            {[Instagram, Facebook, Youtube, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition"
                aria-label="Social media"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          <p className="text-muted-foreground text-sm text-right">
            © {new Date().getFullYear()} Metro Fitness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
