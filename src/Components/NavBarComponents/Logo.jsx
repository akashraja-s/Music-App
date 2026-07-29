import React, { useEffect } from 'react';

const injectStyles = () => {
  if (document.getElementById('logo-styles')) return;
  const style = document.createElement('style');
  style.id = 'logo-styles';
  style.textContent = `
    .logo-root {
      display: inline-flex;
      align-items: center;
      cursor: pointer;
      user-select: none;
    }

    .logo-mark {
      position: relative;
      width: 30px;
      height: 30px;
      flex-shrink: 0;
    }

    .logo-ring {
      position: absolute;
      inset: 0;
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.08);
      background: rgba(255,255,255,0.04);
      transition: border-color 0.3s ease, background 0.3s ease;
      overflow: hidden;
    }

    .logo-root:hover .logo-ring {
      border-color: rgba(255,255,255,0.18);
      background: rgba(255,255,255,0.08);
    }

    .logo-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      opacity: 0.9;
      transition: opacity 0.3s ease, transform 0.4s ease;
    }

    .logo-root:hover .logo-img {
      opacity: 1;
      transform: scale(1.06);
    }

    .logo-corner {
      position: absolute;
      width: 6px;
      height: 6px;
      border-color: rgba(255,255,255,0.3);
      border-style: solid;
      transition: border-color 0.3s ease;
    }
    .logo-corner-tl { top: -1px; left: -1px; border-width: 1.5px 0 0 1.5px; border-radius: 2px 0 0 0; }
    .logo-corner-br { bottom: -1px; right: -1px; border-width: 0 1.5px 1.5px 0; border-radius: 0 0 2px 0; }

    .logo-root:hover .logo-corner { border-color: rgba(255,255,255,0.7); }

  `;
  document.head.appendChild(style);
};

const Logo = () => {
  useEffect(() => { injectStyles(); }, []);

  return (
    <div className="logo-root" role="img" aria-label="Dead Bull">
      <div className="logo-mark">
        <div className="logo-ring">
          <img
            src="https://www.sodiwseries.com/photos/team/2/4/5/7/0/bdc4d2b26b94fb04ab210ead7380168f.jpg"
            alt="Dead Bull"
            className="logo-img"
            draggable="false"
          />
        </div>
        <div className="logo-corner logo-corner-tl" />
        <div className="logo-corner logo-corner-br" />
      </div>
    </div>
  );
};

export default Logo;