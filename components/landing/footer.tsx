"use client";

import { Shield, MessageCircle, Phone, HelpCircle } from "lucide-react";
import { SITE_CONFIG, FOOTER_LINKS, SUPPORT_CONCIERGE, COMPLIANCE_TEXT } from "@/lib/constants";

const conciergeIcons = {
  MessageCircle,
  Phone,
  HelpCircle,
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Support Concierge Section */}
        <div className="mb-12 pb-12 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground mb-6">Premium Support</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {Object.entries(SUPPORT_CONCIERGE).map(([key, item]) => {
              const Icon = conciergeIcons[item.icon as keyof typeof conciergeIcons];
              return (
                <div key={key} className="group relative overflow-hidden rounded-lg border border-border bg-muted/30 p-6 hover:border-accent/50 hover:bg-muted/50 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{item.label}</h4>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  {key === "chat" && (
                    <div className="absolute top-3 right-3 flex h-2 w-2 rounded-full bg-success animate-pulse" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Shield className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs mb-4">
              {SITE_CONFIG.tagline}. Modern life insurance designed for the way you live.
            </p>
            <p className="text-sm text-muted-foreground">
              Backed by {SITE_CONFIG.reinsurer}
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Compliance Text */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground leading-relaxed">
            {COMPLIANCE_TEXT}
          </p>
        </div>
      </div>
    </footer>
  );
}
