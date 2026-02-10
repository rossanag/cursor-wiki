(() => {
  const path = location.pathname;
  const isTarget =
    path.includes("Donald_Trump") ||
    path.includes("Javier_Milei");
  
  if (!isTarget) return;

  const cursorUrl = chrome.runtime.getURL("middlefingerhand.cur");

  const applyCustomCursor = () => {
    const infobox = document.querySelector(
      "table.infobox.biography.vcard"
    );
    
    if (!infobox) return false;

    // Método 1: CSS inyectado (más potente)
    if (!document.getElementById('custom-cursor-style')) {
      const style = document.createElement('style');
      style.id = 'custom-cursor-style';
      style.textContent = `
        table.infobox.biography.vcard,
        table.infobox.biography.vcard *,
        table.infobox.biography.vcard a,
        table.infobox.biography.vcard img {
          cursor: url(${cursorUrl}), pointer !important;
        }
      `;
      document.head.appendChild(style);
    }

    // Método 2: Inline styles (backup)
    const cursorStyle = `url(${cursorUrl}), pointer`;
    infobox.style.setProperty('cursor', cursorStyle, 'important');
    
    infobox.querySelectorAll("*").forEach(element => {
      element.style.setProperty('cursor', cursorStyle, 'important');
    });
    
    
    return true;
  };

  // Ejecutar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyCustomCursor);
  } else {
    applyCustomCursor();
  }

  // Observer para cambios dinámicos
  const observer = new MutationObserver(() => {
    applyCustomCursor();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
})();
