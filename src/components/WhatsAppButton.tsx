import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/918147170308?text=Hi%20Metro%20Fitness!%20I'm%20interested%20in%20joining."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform animate-pulse-neon"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} className="text-foreground" />
    </a>
  );
};

export default WhatsAppButton;
