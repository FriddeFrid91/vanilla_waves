document.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("splash");
  const app    = document.querySelector(".app");
  const img    = splash?.querySelector("img");

  app.hidden = false; // gör appen synlig i DOM

  const reveal = () => {
    app.classList.add("is-visible");   // börja fadas in
    splash.classList.add("fade-out");  // börja fadas ut
    setTimeout(() => splash.remove(), 1000 + 50); // städa efter fadens 1s
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  };

  // Starta crossfade strax innan splash-zoom är klar (överlappar snyggt)
  let started = false;
  const startCrossfade = () => {
    if (started) return;
    started = true;
    reveal();
  };

  if (img) {
    // överlappa: trigga crossfade efter ~1.2s av 1.8s zoom
    setTimeout(startCrossfade, 1200);
    // safety: om animationend missas
    img.addEventListener("animationend", startCrossfade, { once: true });
    setTimeout(startCrossfade, 2000);
  } else {
    startCrossfade();
  }
});


const splash = document.getElementById('splash');

// 1️⃣ Lås scroll direkt när sidan laddas
document.documentElement.classList.add('no-scroll');
document.body.classList.add('no-scroll');

// 2️⃣ Starta fade-out efter t.ex. 1.8 sekunder
setTimeout(() => {
  splash.classList.add('fade-out');
}, 1800);

// 3️⃣ När transitionen är klar, ta bort splash + lås upp scroll
splash.addEventListener('transitionend', (e) => {
  if (e.propertyName === 'opacity') {
    document.documentElement.classList.remove('no-scroll');
    document.body.classList.remove('no-scroll');
    splash.remove(); // valfritt, men snyggt att ta bort helt
  }
});

window.addEventListener('load', () => {
  const overlay = document.querySelector('.overlay-text');
  if (overlay) {
    setTimeout(() => {
      overlay.classList.add('visible');
    }, 800); // millisekunder – lägg till liten fördröjning om du vill
  }
});


  // Fyll omslagsbilder från Spotify oEmbed
  (async () => {
    const cards = document.querySelectorAll('.album-card[data-spotify]');
    for (const card of cards) {
      const url = card.dataset.spotify;
      try {
        const res = await fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(url));
        if (!res.ok) throw new Error('oEmbed error');
        const data = await res.json();
        const img = card.querySelector('img');
        img.src = data.thumbnail_url;  // Spotify returnerar 300x300 (ofta större)
        img.loading = 'lazy';
        img.decoding = 'async';
        // fade in när bilden laddats
        img.addEventListener('load', () => { img.style.opacity = 1; }, { once: true });
      } catch (e) {
        // Fallback: behåll grå bakgrund om oEmbed inte nårs
        console.warn('Kunde inte hämta omslag:', url, e);
      }
    }
  })();







