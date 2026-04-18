/**
 * Biu Forum Central Logic
 * Managed by Zion Netcom Solutions Limited
 */

// --- FOOTER TEMPLATE ---
const footerHTML = `
<footer style="background: #0a1f0e; padding: 64px 40px 32px; font-family: 'Plus Jakarta Sans', sans-serif;">
  <div style="max-width: 1100px; margin: 0 auto;">

    <div style="display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; padding-bottom: 48px; border-bottom: 1px solid rgba(255,255,255,0.08);">

      <div>
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
          <div style="width: 40px; height: 40px; background: #16a34a; border-radius: 10px; display: flex; align-items: center; justify-content: center;">
            <i class="fas fa-globe-africa" style="color: white; font-size: 16px;"></i>
          </div>
          <div>
            <div style="font-weight: 800; font-size: 15px; color: white; letter-spacing: -0.3px;">Biu Forum</div>
            <div style="font-size: 9px; color: #16a34a; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;">Official Platform</div>
          </div>
        </div>
        <p style="font-size: 13px; color: rgba(255,255,255,0.45); line-height: 1.8; margin: 0 0 24px;">Empowering the indigenes of Biu Emirate through information, connectivity, and collective development across Nigeria and the diaspora.</p>
        <div style="display: flex; gap: 10px;">
          <a href="#" style="width: 36px; height: 36px; background: rgba(255,255,255,0.07); border-radius: 8px; display: flex; align-items: center; justify-content: center; text-decoration: none;">
            <i class="fab fa-facebook-f" style="color: rgba(255,255,255,0.5); font-size: 13px;"></i>
          </a>
          <a href="#" style="width: 36px; height: 36px; background: rgba(255,255,255,0.07); border-radius: 8px; display: flex; align-items: center; justify-content: center; text-decoration: none;">
            <i class="fab fa-x-twitter" style="color: rgba(255,255,255,0.5); font-size: 13px;"></i>
          </a>
          <a href="#" style="width: 36px; height: 36px; background: rgba(255,255,255,0.07); border-radius: 8px; display: flex; align-items: center; justify-content: center; text-decoration: none;">
            <i class="fab fa-whatsapp" style="color: rgba(255,255,255,0.5); font-size: 13px;"></i>
          </a>
          <a href="#" style="width: 36px; height: 36px; background: rgba(255,255,255,0.07); border-radius: 8px; display: flex; align-items: center; justify-content: center; text-decoration: none;">
            <i class="fab fa-youtube" style="color: rgba(255,255,255,0.5); font-size: 13px;"></i>
          </a>
        </div>
      </div>

      <div>
        <p style="font-size: 10px; font-weight: 700; color: #16a34a; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 20px;">Navigate</p>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <a href="index.html" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">Home</a>
          <a href="heritage.html" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">Heritage</a>
          <a href="news.html" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">News</a>
          <a href="events.html" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">Events</a>
          <a href="gallery.html" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">Gallery</a>
        </div>
      </div>

      <div>
        <p style="font-size: 10px; font-weight: 700; color: #16a34a; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 20px;">Community</p>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <a href="#" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">About Us</a>
          <a href="#" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">Leadership</a>
          <a href="#" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">Join Registry</a>
          <a href="#" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">Contact Us</a>
        </div>
      </div>

      <div>
        <p style="font-size: 10px; font-weight: 700; color: #16a34a; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 20px;">Contact</p>
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div style="display: flex; align-items: flex-start; gap: 10px;">
            <i class="fas fa-phone" style="color: #16a34a; font-size: 12px; margin-top: 2px;"></i>
            <a href="tel:+234706758933" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">+234 706 758 9333</a>
          </div>
          <div style="display: flex; align-items: flex-start; gap: 10px;">
            <i class="fas fa-envelope" style="color: #16a34a; font-size: 12px; margin-top: 2px;"></i>
            <a href="mailto:info@biuforum.com" style="font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; font-weight: 500;">info@biuforum.com</a>
          </div>
          <div style="display: flex; align-items: flex-start; gap: 10px;">
            <i class="fas fa-location-dot" style="color: #16a34a; font-size: 12px; margin-top: 2px;"></i>
            <span style="font-size: 13px; color: rgba(255,255,255,0.5); font-weight: 500;">Biu, Borno State, Nigeria</span>
          </div>
        </div>
      </div>
    </div>

    <div style="padding-top: 28px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
      <p style="font-size: 11px; color: rgba(255,255,255,0.2); margin: 0; letter-spacing: 1px; text-transform: uppercase;">© 2026 Official Biu Emirate Platform. All rights reserved.</p>
      <div style="display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 10px; color: rgba(255,255,255,0.2); text-transform: uppercase; letter-spacing: 1px;">Designed & managed by</span>
        <span style="font-size: 11px; font-weight: 800; color: white; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 2px solid #16a34a; padding-bottom: 2px;">Zion Netcom Solutions Limited</span>
      </div>
    </div>

  </div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject the Footer
    const placeholder = document.getElementById('footer-placeholder');
    if (placeholder) placeholder.innerHTML = footerHTML;

    // 2. Setup Search Listeners
    initSearch();

    // 3. Setup Modal Click-away Listener
    const modal = document.getElementById('registryModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeRegistry();
        });
    }
});

// --- UI FUNCTIONS ---

function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('translate-x-full');
}

function openRegistry() {
    const modal = document.getElementById('registryModal');
    modal.classList.replace('hidden', 'flex');
    document.body.style.overflow = 'hidden';
}

function closeRegistry() {
    const modal = document.getElementById('registryModal');
    modal.classList.replace('flex', 'hidden');
    document.body.style.overflow = 'auto';
}

function handleRegistry(e) {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    alert(`Success! ${email} has been added to the Official Biu Registry.`);
    closeRegistry();
}

// --- SEARCH LOGIC ---

function initSearch() {
    const search = document.getElementById('globalSearch');
    if (search) {
        search.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                alert(`Searching for: ${search.value}... This will connect to the news archives.`);
            }
        });
    }
}