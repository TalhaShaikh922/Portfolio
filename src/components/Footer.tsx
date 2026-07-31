import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative py-10 px-4"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-6">

          {/* Name */}
          <p className="text-base font-semibold text-white/80">Talha Shaikh</p>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {[
              { href: "https://github.com/TalhaShaikh922", icon: <Github className="w-4 h-4" />, label: "GitHub" },
              { href: "https://www.linkedin.com/in/shaikh-mohd-talha-2b634b28a", icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
              { href: "mailto:23ai53@aiktc.ac.in", icon: <Mail className="w-4 h-4" />, label: "Email" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg text-white/40 hover:text-white/80 transition-all duration-200"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs" style={{ color: '#8E8E8E' }}>
            © {year} Talha Shaikh · Built with React & TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
};
