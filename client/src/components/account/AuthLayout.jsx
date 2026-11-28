import React from 'react';

/** Two-column auth layout: brand image on wide screens, form card everywhere. */
const AuthLayout = ({ title, subtitle, children, footer }) => (
  <div className="auth-page">
    <div className="auth-visual" aria-hidden="true">
      <img src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?q=80&w=1200&auto=format&fit=crop" alt="" loading="lazy" />
      <div className="auth-visual-text">
        <img src="/logo.png" alt="" width="72" height="72" />
        <p>Freshly baked cakes and celebration treats, made for your moments.</p>
      </div>
    </div>
    <div className="auth-panel">
      <div className="auth-card">
        <h1 className="h1">{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
        {children}
        {footer && <div className="auth-footer">{footer}</div>}
      </div>
    </div>
  </div>
);

export default AuthLayout;
