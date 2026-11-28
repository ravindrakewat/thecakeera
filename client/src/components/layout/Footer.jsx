import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Sparkles, Truck, ShieldCheck, Gift } from 'lucide-react';
import { useCategories } from '../../hooks/useCategories';
import { useStoreSettings } from '../../hooks/useStoreSettings';
import { formatINR } from '../../utils/format';

const Footer = () => {
  const { categories } = useCategories();
  const settings = useStoreSettings();
  const year = new Date().getFullYear();

  const promises = [
    [Sparkles, 'Freshly baked', 'Baked fresh every morning, to order'],
    [ShieldCheck, 'Eggless options', 'Vegetarian & customised bakes'],
    [Truck, 'Free delivery', `On orders above ${formatINR(settings.freeShippingThreshold)}`],
    [Gift, 'Celebration ready', 'Candles, knife & greeting note'],
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <ul className="footer-promises">
          {promises.map(([Icon, title, text]) => (
            <li key={title}>
              <Icon size={22} aria-hidden="true" />
              <span>
                <strong>{title}</strong>
                <span>{text}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label="The Cake Era home">
              <img src="/logo.png" alt="" width="48" height="48" loading="lazy" />
              <span className="brand-text">
                <span className="brand-name">The Cake Era</span>
                <span className="brand-tag">A new era of celebration</span>
              </span>
            </Link>
            <p>Handcrafted cakes, pastries, cookies and celebration treats, baked fresh with love.</p>
            <ul className="footer-contact">
              {settings.supportEmail && (
                <li>
                  <Mail size={16} aria-hidden="true" />
                  <a href={`mailto:${settings.supportEmail}`}>{settings.supportEmail}</a>
                </li>
              )}
              {settings.supportPhone && (
                <li>
                  <Phone size={16} aria-hidden="true" />
                  <a href={`tel:${settings.supportPhone.replace(/\s/g, '')}`}>{settings.supportPhone}</a>
                </li>
              )}
            </ul>
          </div>

          <nav aria-label="Shop">
            <h2>Shop</h2>
            <ul>
              <li>
                <Link to="/shop">All cakes & bakes</Link>
              </li>
              {categories.slice(0, 6).map((c) => (
                <li key={c._id}>
                  <Link to={`/category/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Customer care">
            <h2>Customer care</h2>
            <ul>
              <li>
                <Link to="/profile">My account</Link>
              </li>
              <li>
                <Link to="/orders">Track orders</Link>
              </li>
              <li>
                <Link to="/wishlist">Wishlist</Link>
              </li>
              <li>
                <Link to="/cart">Cart</Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="footer-legal">© {year} The Cake Era. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
