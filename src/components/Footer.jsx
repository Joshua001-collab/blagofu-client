import { Instagram, Facebook, Music2, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const Footer = () => {
  const [socials, setSocials] = useState({});

  useEffect(() => {
    axios.get(`${API_URL}/api/settings`).then(res => {
      setSocials(res.data.socialLinks || {});
    }).catch(() => {});
  }, []);

  return (
    <footer className="border-t border-white/10 bg-brand-dark/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold">Blago<span className="text-brand-gold">fu.k</span></h3>
            <p className="text-white/50 text-sm mt-1">Nigerian Fashion Excellence</p>
          </div>

          <div className="flex items-center gap-4">
            {socials.instagram && (
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer" 
                 className="p-2 glass hover:bg-brand-gold/20 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            )}
            {socials.facebook && (
              <a href={socials.facebook} target="_blank" rel="noopener noreferrer"
                 className="p-2 glass hover:bg-brand-gold/20 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            )}
            {socials.tiktok && (
              <a href={socials.tiktok} target="_blank" rel="noopener noreferrer"
                 className="p-2 glass hover:bg-brand-gold/20 transition-all">
                <Music2 className="w-5 h-5" />
              </a>
            )}
          </div>

          <p className="text-white/40 text-sm flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500" /> in Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
