
/*
|--------------------------------------------------------------------------
| CHIBU MEDIA — RESPONSIVE STICKY HEADER
| Compact Desktop Navigation
| Mobile WhatsApp Number Left | WhatsApp + Social Icons Right
| YouTube Included | Blurred Mobile Menu Backdrop
| Tailwind CSS Only — No Custom CSS File
|--------------------------------------------------------------------------
*/


/* ============================================================
   1. TAILWIND THEME
   ============================================================ */

window.tailwind = window.tailwind || {};

window.tailwind.config = {
  theme: {
    extend: {
      colors: {
        chibu: {
          red: '#E31B35',
          deep: '#751020',
          dark: '#101114',
          ink: '#191A1F',
          paper: '#F7F6F4',
          muted: '#777780'
        }
      },

      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        display: ['Playfair Display', 'serif']
      },

      boxShadow: {
        soft: '0 18px 55px rgba(16, 17, 20, .10)',
        red: '0 16px 35px rgba(227, 27, 53, .22)'
      }
    }
  }
};


/* ============================================================
   2. BUSINESS CONFIGURATION
   ============================================================ */

const CHIBU_CONFIG = {
  location: 'Dar es Salaam, Tanzania',

  phoneDisplay: '+255 719 847 951',

  phoneLink: '+255719847951',

  contactEmail: 'info@chibumedia.com',

  slogan: 'Bold stories. Powerful visuals. Lasting impressions.',

  tagline: 'CREATIVE STUDIO IN TANZANIA',

  social: {
    instagram: 'https://www.instagram.com/yourhandle/',
    facebook: 'https://www.facebook.com/yourpage/',
    tiktok: 'https://www.tiktok.com/@yourhandle',
    youtube: 'https://www.youtube.com/@yourchannel'
  }
};

const CONTACT_EMAIL = CHIBU_CONFIG.contactEmail;


/* ============================================================
   3. INLINE SVG ICONS
   ============================================================ */

const CHIBU_ICONS = {

  location: `
    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      class="block h-4 w-4 shrink-0"
      aria-hidden="true">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
      <circle cx="12" cy="10" r="2.5"/>
    </svg>
  `,


  /*
   * FLAT WHATSAPP BRAND ICON
   * Solid SVG, no nested icon or decorative background.
   * Kept separate from the social media icon collection.
   */

  whatsapp: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      class="block h-[18px] w-[18px] shrink-0"
      aria-hidden="true">

      <path d="
        M20.52 3.48A11.91 11.91 0 0 0 12.05 0
        C5.46 0 .1 5.36.1 11.95c0 2.1.55 4.15 1.6 5.96L.5 23.5l6-1.6a11.8 11.8 0 0 0 5.55 1.39h.01c6.59 0 11.95-5.36 11.95-11.95a11.8 11.8 0 0 0-3.49-8.36ZM12.06 21.8h-.01a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-3.72.98.99-3.63-.24-.37a9.85 9.85 0 0 1-1.51-5.25c0-5.45 4.43-9.88 9.88-9.88 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z
      "/>
    </svg>
  `,


  email: `
    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      class="block h-4 w-4 shrink-0"
      aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2"/>
      <path d="m3 7 9 6 9-6"/>
    </svg>
  `,


  instagram: `
    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      class="block h-[17px] w-[17px] shrink-0"
      aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>
    </svg>
  `,


  facebook: `
    <svg viewBox="0 0 24 24"
      fill="currentColor"
      class="block h-[17px] w-[17px] shrink-0"
      aria-hidden="true">
      <path d="M13.5 21v-8h2.8l.4-3h-3.2V8.1
      c0-.9.3-1.5 1.6-1.5h1.7V3.9
      c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V10H7v3h2.8v8h3.7Z"/>
    </svg>
  `,


  tiktok: `
    <svg viewBox="0 0 24 24"
      fill="currentColor"
      class="block h-[17px] w-[17px] shrink-0"
      aria-hidden="true">
      <path d="M19.6 8.2a6.3 6.3 0 0 1-3.7-1.2v8.1
      a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v3.1
      a2.5 2.5 0 1 0 1.3 2.2V2h3
      a6.2 6.2 0 0 0 3.7 5.1v1.1Z"/>
    </svg>
  `,


  youtube: `
    <svg viewBox="0 0 24 24"
      fill="currentColor"
      class="block h-[18px] w-[18px] shrink-0"
      aria-hidden="true">
      <path d="
        M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z
      "/>
    </svg>
  `,


  arrow: `
    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="block h-4 w-4 shrink-0"
      aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10"/>
    </svg>
  `,


  menu: `
    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      class="block h-5 w-5"
      aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16"/>
    </svg>
  `,


  close: `
    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      class="block h-5 w-5"
      aria-hidden="true">
      <path d="m18 6-12 12M6 6l12 12"/>
    </svg>
  `
};


/* ============================================================
   4. NAVIGATION CONFIGURATION
   ============================================================ */

const CHIBU_NAV_LINKS = [
  { label: 'Home', href: 'index.html' },
  { label: 'About', href: 'about.html' },
  { label: 'Our Services', href: 'services.html' },
  { label: 'Packages', href: 'packages.html' },
  { label: 'Portfolio', href: 'portfolio.html' }
];


/* ============================================================
   5. CURRENT PAGE DETECTION
   ============================================================ */

function getChibuCurrentPage() {

  const pathname = window.location.pathname;
  const currentFile = pathname.split('/').filter(Boolean).pop();

  return currentFile || 'index.html';
}


function isChibuActivePage(href) {
  return getChibuCurrentPage() === href;
}


/* ============================================================
   6. COMPACT NAVIGATION LINK STYLING
   No excessive horizontal padding or oversized gaps.
   ============================================================ */

function getChibuLinkClasses(href) {

  const active = isChibuActivePage(href);

  return `
    group relative inline-flex shrink-0
    items-center whitespace-nowrap
    py-2 px-0
    text-[12px] leading-tight
    transition-colors duration-200
    2xl:text-[13px]

    ${active
      ? 'font-bold text-chibu-red'
      : 'font-medium text-chibu-dark hover:font-semibold hover:text-chibu-red'
    }

    after:absolute after:bottom-0 after:left-0
    after:h-[2px] after:w-full
    after:origin-left after:bg-chibu-red
    after:transition-transform after:duration-300

    ${active
      ? 'after:scale-x-100'
      : 'after:scale-x-0 hover:after:scale-x-100'
    }
  `;
}


/* ============================================================
   7. SOCIAL MEDIA LINKS
   IMPORTANT: WHATSAPP IS NOT A SOCIAL MEDIA ICON HERE.
   ============================================================ */

function renderChibuSocialLinks(mobile = false) {

  const iconSize = mobile ? 'h-6 w-6' : 'h-7 w-7';
  const iconGap = mobile ? 'gap-1' : 'gap-1.5';

  return `
    <div class="flex shrink-0 items-center justify-center ${iconGap} text-white">

      <a
        href="${CHIBU_CONFIG.social.instagram}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        class="inline-flex ${iconSize} shrink-0 items-center justify-center transition hover:-translate-y-0.5 hover:text-red-200">
        ${CHIBU_ICONS.instagram}
      </a>


      <a
        href="${CHIBU_CONFIG.social.facebook}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        class="inline-flex ${iconSize} shrink-0 items-center justify-center transition hover:-translate-y-0.5 hover:text-red-200">
        ${CHIBU_ICONS.facebook}
      </a>


      <a
        href="${CHIBU_CONFIG.social.tiktok}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok"
        class="inline-flex ${iconSize} shrink-0 items-center justify-center transition hover:-translate-y-0.5 hover:text-red-200">
        ${CHIBU_ICONS.tiktok}
      </a>


      <a
        href="${CHIBU_CONFIG.social.youtube}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        class="inline-flex ${iconSize} shrink-0 items-center justify-center transition hover:-translate-y-0.5 hover:text-red-200">
        ${CHIBU_ICONS.youtube}
      </a>

    </div>
  `;
}


/* ============================================================
   8. MOBILE TOP BAR
   WhatsApp number and icon on the left.
   Social media icons on the right, matching the desktop.
   ============================================================ */

function renderChibuMobileTopBar(whatsappURL) {

  return `
    <div class="grid w-full min-w-0 grid-cols-2 items-center gap-0 lg:hidden">


      <!-- WHATSAPP NUMBER -->

      <a
        href="${whatsappURL}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ${CHIBU_CONFIG.phoneDisplay}"
        class="flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap text-[9px] font-semibold tracking-normal text-white transition hover:text-red-200 sm:text-[11px]">

        ${CHIBU_ICONS.whatsapp}
        ${CHIBU_CONFIG.phoneDisplay}

      </a>


      <!-- EMAIL ADDRESS -->

      <a
        href="mailto:${CHIBU_CONFIG.contactEmail}"
        aria-label="Email ${CHIBU_CONFIG.contactEmail}"
        class="flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap text-[9px] font-semibold text-white transition hover:text-red-200 sm:text-[11px]">

        ${CHIBU_ICONS.email}
        <span>${CHIBU_CONFIG.contactEmail}</span>

      </a>

    </div>
  `;
}


/* ============================================================
   9. RENDER HEADER
   ============================================================ */

function renderChibuHeader() {

  const mount = document.getElementById('site-header-mount');

  if (!mount) {
    console.error('Chibu Media: Header mount point is missing.');
    return;
  }

  const whatsappNumber = CHIBU_CONFIG.phoneLink.replace(/\D/g, '');
  const whatsappURL = `https://wa.me/${whatsappNumber}`;


  /* ----------------------------------------------------------
     DESKTOP NAVIGATION LINKS
     ---------------------------------------------------------- */

  const desktopLinks = CHIBU_NAV_LINKS.map(link => {

    const active = isChibuActivePage(link.href);

    return `
      <a
        data-nav-link
        href="${link.href}"
        class="${getChibuLinkClasses(link.href)}"
        ${active ? 'aria-current="page"' : ''}>
        ${link.label}
      </a>
    `;

  }).join('');


  /* ----------------------------------------------------------
     MOBILE NAVIGATION LINKS
     All links share the exact same width.
     ---------------------------------------------------------- */

  const mobileLinks = CHIBU_NAV_LINKS.map(link => {

    const active = isChibuActivePage(link.href);

    return `
      <a
        data-mobile-nav-link
        href="${link.href}"
        class="relative box-border flex w-full items-center justify-between border-b border-black/5 py-3.5 px-0 text-[13px] leading-tight transition-colors duration-200 ${active ? 'font-bold text-chibu-red' : 'font-medium text-chibu-dark hover:font-semibold hover:text-chibu-red' }"
        ${active ? 'aria-current="page"' : ''}>

        <span>${link.label}</span>

        ${active
        ? '<span class="h-1.5 w-1.5 shrink-0 rounded-full bg-chibu-red"></span>'
        : ''
      }

      </a>
    `;

  }).join('');


  /* ----------------------------------------------------------
     HEADER MARKUP
     ---------------------------------------------------------- */

  mount.innerHTML = `

    <header
      id="site-header"
      class="fixed inset-x-0 top-0 z-[100] w-full bg-white shadow-sm transition-shadow duration-300">


      <!-- ==================================================
           TOP INFORMATION BAR
           ================================================== -->

      <div class="relative w-full bg-chibu-deep text-white">

        <div class="relative mx-auto flex w-full max-w-[1920px] items-center justify-between px-4 py-2 sm:px-5 sm:py-2.5 lg:gap-5 lg:px-6 2xl:px-10">


          <!-- DESKTOP: LOCATION, WHATSAPP, EMAIL -->

          <div class="hidden shrink-0 items-center gap-4 whitespace-nowrap lg:flex xl:gap-5">


            <!-- LOCATION -->

            <span class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] font-medium text-white xl:text-[11px]">
              ${CHIBU_ICONS.location}
              <span>${CHIBU_CONFIG.location}</span>
            </span>


            <!-- WHATSAPP CONTACT
                 NOT PART OF THE SOCIAL ICON GROUP -->

            <a
              href="${whatsappURL}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Chibu Media on WhatsApp"
              class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] font-medium text-white transition hover:text-red-200 xl:text-[11px]">

              ${CHIBU_ICONS.whatsapp}

              <span>${CHIBU_CONFIG.phoneDisplay}</span>

            </a>


            <!-- EMAIL -->

            <a
              href="mailto:${CHIBU_CONFIG.contactEmail}"
              class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] font-medium text-white transition hover:text-red-200 xl:text-[11px]">

              ${CHIBU_ICONS.email}

              <span>${CHIBU_CONFIG.contactEmail}</span>

            </a>

          </div>


          <!-- DESKTOP SLOGAN
               SHOW ONLY ON VERY LARGE SCREENS -->

          <p class="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-center text-[10px] font-medium tracking-[0.06em] text-white/95 2xl:block">
            ${CHIBU_CONFIG.slogan}
          </p>


          <!-- DESKTOP: LEGAL LINKS + SOCIAL MEDIA -->

          <div class="ml-auto hidden shrink-0 items-center justify-end gap-4 whitespace-nowrap lg:flex">


            <!-- DESKTOP LEGAL LINKS -->

            <div class="hidden items-center gap-3 whitespace-nowrap text-[10px] font-medium text-white xl:flex">

              <a
                href="faqs.html"
                class="transition hover:text-red-200">
                FAQs
              </a>

              <a
                href="privacy.html"
                class="transition hover:text-red-200">
                Privacy
              </a>

              <a
                href="terms.html"
                class="transition hover:text-red-200">
                Terms
              </a>

            </div>


            <!-- DESKTOP SOCIAL ICONS ONLY -->

            ${renderChibuSocialLinks()}

          </div>


          <!-- MOBILE TOP BAR -->

          ${renderChibuMobileTopBar(whatsappURL)}

        </div>

      </div>


      <!-- ==================================================
           MAIN NAVIGATION
           ================================================== -->

      <div class="relative w-full border-b border-black/5 bg-white">

        <div class="mx-auto flex w-full max-w-[1920px] items-center justify-between gap-3 px-3 py-3 sm:px-5 lg:gap-4 lg:px-6 lg:py-3 2xl:gap-6 2xl:px-10">


          <!-- LOGO -->

          <a
            href="index.html"
            aria-label="Chibu Media Home"
            class="flex min-w-0 shrink-0 flex-col justify-center no-underline">

            <span class="whitespace-nowrap text-[21px] font-extrabold leading-none tracking-[-0.055em] text-chibu-dark sm:text-[24px] lg:text-[26px]">
              CHIBU <span class="text-chibu-red">MEDIA</span>
            </span>

            <span class="mt-1.5 whitespace-nowrap text-[8px] font-semibold tracking-[0.13em] text-chibu-muted sm:text-[9px]">
              ${CHIBU_CONFIG.tagline}
            </span>

          </a>


          <!-- DESKTOP NAVIGATION
               COMPACT GAPS AND NO EXCESSIVE LINK PADDING -->

          <nav
            class="hidden min-w-0 flex-1 items-center justify-center gap-3 lg:flex xl:gap-4 2xl:gap-5"
            aria-label="Main navigation">

            ${desktopLinks}

          </nav>


          <!-- DESKTOP GET IN TOUCH -->

          <a
            href="get-intouch.html"
            class="hidden shrink-0 items-center justify-center gap-1.5 rounded-md bg-chibu-red px-3.5 py-2.5 text-[11px] font-semibold text-white shadow-red transition duration-300 hover:-translate-y-0.5 hover:bg-red-700 lg:inline-flex xl:px-4">

            Get in Touch
            ${CHIBU_ICONS.arrow}

          </a>


          <!-- MOBILE MENU BUTTON -->

          <button
            id="mobile-menu-button"
            type="button"
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-black/10 bg-white text-chibu-dark transition hover:border-chibu-red hover:text-chibu-red lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-menu">

            ${CHIBU_ICONS.menu}

          </button>

        </div>


        <!-- ==================================================
             MOBILE DROPDOWN
             ================================================== -->

        <div
          id="mobile-menu"
          class="absolute left-0 top-full z-[2] w-[260px] max-w-[calc(100%-16px)] border-t border-black/5 bg-white px-4 pb-4 pt-2 shadow-xl opacity-0 lg:hidden"
          style="transform: translateX(-100%); transition: transform 300ms ease-out, opacity 300ms ease-out;"
          hidden>

          <nav
            class="flex w-full flex-col items-stretch"
            aria-label="Mobile navigation">


            <!-- MAIN MOBILE LINKS -->

            ${mobileLinks}


            <!-- GET IN TOUCH
                 SAME WIDTH AND LEFT/RIGHT EDGES AS NAV LINKS -->

            <a
              href="get-intouch.html"
              class="box-border mt-4 inline-flex w-full shrink-0 self-stretch items-center justify-center gap-2 rounded-md bg-chibu-red px-4 py-3.5 text-[13px] font-semibold text-white shadow-red transition duration-300 hover:bg-red-700">

              Get in Touch
              ${CHIBU_ICONS.arrow}

            </a>

          </nav>

        </div>

      </div>

    </header>


    <!-- ======================================================
         BLURRED BACKDROP
         Covers page content but stays behind the header/menu.
         ====================================================== -->

    <div
      id="mobile-menu-backdrop"
      class="fixed inset-0 z-[90] bg-black/30 opacity-0 backdrop-blur-sm pointer-events-none transition-opacity duration-300 lg:hidden"
      aria-hidden="true">
    </div>

  `;


  initializeChibuHeaderInteractions();
}


/* ============================================================
   10. MOBILE MENU VISIBILITY
   ============================================================ */

function setChibuHeaderHidden(element, shouldHide) {

  if (!element) return;

  element.hidden = shouldHide;
}


/* ============================================================
   11. HEADER INTERACTIONS
   ============================================================ */

function initializeChibuHeaderInteractions() {

  const mobileButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileBackdrop = document.getElementById('mobile-menu-backdrop');
  const siteHeader = document.getElementById('site-header');

  if (!mobileButton || !mobileMenu || !mobileBackdrop) {
    console.error('Chibu Media: Mobile menu elements were not found.');
    return;
  }

  function updateFixedHeaderOffset() {
    if (!siteHeader) return;
    window.requestAnimationFrame(() => {
      document.body.style.paddingTop = `${siteHeader.offsetHeight}px`;
    });
  }

  updateFixedHeaderOffset();
  window.addEventListener('resize', updateFixedHeaderOffset);


  /* ----------------------------------------------------------
     OPEN OR CLOSE MOBILE MENU
     ---------------------------------------------------------- */

  let closeMobileMenuTimer = null;

  function toggleMobileMenu(forceOpen = null) {

    const currentlyOpen =
      mobileButton.getAttribute('aria-expanded') === 'true';

    const shouldOpen =
      forceOpen === null ? !currentlyOpen : forceOpen;


    /* SLIDE THE MENU IN FROM RIGHT AND OUT TO RIGHT */

    if (closeMobileMenuTimer) {
      clearTimeout(closeMobileMenuTimer);
      closeMobileMenuTimer = null;
    }

    if (shouldOpen) {
      setChibuHeaderHidden(mobileMenu, false);
      mobileMenu.style.transform = 'translateX(0)';
      mobileMenu.classList.remove('opacity-0');
      mobileMenu.classList.add('opacity-100');
    } else {
      mobileMenu.style.transform = 'translateX(-100%)';
      mobileMenu.classList.remove('opacity-100');
      mobileMenu.classList.add('opacity-0');
      closeMobileMenuTimer = window.setTimeout(() => {
        setChibuHeaderHidden(mobileMenu, true);
      }, 300);
    }


    /* UPDATE MENU BUTTON */

    mobileButton.setAttribute(
      'aria-expanded',
      String(shouldOpen)
    );

    mobileButton.setAttribute(
      'aria-label',
      shouldOpen
        ? 'Close navigation menu'
        : 'Open navigation menu'
    );

    mobileButton.innerHTML = shouldOpen
      ? CHIBU_ICONS.close
      : CHIBU_ICONS.menu;


    /* BLUR AND DARKEN PAGE CONTENT */

    mobileBackdrop.classList.toggle(
      'opacity-100',
      shouldOpen
    );

    mobileBackdrop.classList.toggle(
      'opacity-0',
      !shouldOpen
    );

    mobileBackdrop.classList.toggle(
      'pointer-events-auto',
      shouldOpen
    );

    mobileBackdrop.classList.toggle(
      'pointer-events-none',
      !shouldOpen
    );

    mobileBackdrop.setAttribute(
      'aria-hidden',
      String(!shouldOpen)
    );

  }


  /* ----------------------------------------------------------
     MENU BUTTON CLICK
     ---------------------------------------------------------- */

  mobileButton.addEventListener('click', event => {

    event.preventDefault();
    event.stopPropagation();

    toggleMobileMenu();

  });


  /* ----------------------------------------------------------
     KEEP CLICKS INSIDE MENU
     ---------------------------------------------------------- */

  mobileMenu.addEventListener('click', event => {
    event.stopPropagation();
  });


  /* ----------------------------------------------------------
     CLOSE AFTER SELECTING A MENU LINK
     ---------------------------------------------------------- */

  mobileMenu.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {
      toggleMobileMenu(false);
    });

  });


  /* ----------------------------------------------------------
     CLICK BLURRED BACKGROUND TO CLOSE MENU
     ---------------------------------------------------------- */

  mobileBackdrop.addEventListener('click', () => {
    toggleMobileMenu(false);
  });


  /* ----------------------------------------------------------
     CLOSE WITH ESCAPE
     ---------------------------------------------------------- */

  document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {
      toggleMobileMenu(false);
    }

  });


  /* ----------------------------------------------------------
     CLOSE WHEN RESIZING TO DESKTOP
     ---------------------------------------------------------- */

  window.addEventListener('resize', () => {

    if (window.innerWidth >= 1024) {
      toggleMobileMenu(false);
    }

  });


  /* ----------------------------------------------------------
     STICKY HEADER SHADOW
     ---------------------------------------------------------- */

  function updateHeaderShadow() {

    if (!siteHeader) return;

    siteHeader.classList.toggle(
      'shadow-md',
      window.scrollY > 10
    );

    siteHeader.classList.toggle(
      'shadow-sm',
      window.scrollY <= 10
    );

  }

  updateHeaderShadow();

  window.addEventListener('scroll', updateHeaderShadow, {
    passive: true
  });

}


/* ============================================================
   12. INITIALIZE HEADER ONCE
   ============================================================ */

if (document.readyState === 'loading') {

  document.addEventListener(
    'DOMContentLoaded',
    renderChibuHeader,
    { once: true }
  );

} else {

  renderChibuHeader();

}



/* ================================================================
   CHIBU MEDIA — SHARED WEBSITE FOOTER
   Premium Black Footer | Five Columns | Responsive
   Tailwind CSS Only | Centralised JavaScript Rendering
   ================================================================ */

function renderChibuFooter() {

  const footerMount = document.getElementById('site-footer-mount');

  // Stop if the footer mount does not exist.
  if (!footerMount) return;

  // Prevent duplicate footer rendering.
  if (footerMount.dataset.chibuFooterRendered === 'true') return;

  footerMount.innerHTML = `

    <!-- ==========================================================
         CHIBU MEDIA — PREMIUM BLACK FOOTER
    =========================================================== -->

    <footer class="relative overflow-hidden bg-[#101114] text-white">

      <!-- Decorative Top Border -->
      <div class="h-1 w-full bg-[#E31B35]"></div>


      <!-- ========================================================
           MAIN FOOTER CONTENT
      ========================================================= -->

    <div class="mx-auto w-full px-5 pb-14 pt-14 sm:px-8 lg:px-10 lg:pb-16 lg:pt-16 2xl:px-14">

        <div class="grid grid-cols-1 gap-x-6 gap-y-12 min-[360px]:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-12 xl:gap-9">


          <!-- ====================================================
               COLUMN 01 — ABOUT US
          ===================================================== -->

          <div class="col-span-2 sm:col-span-2 lg:col-span-1 xl:col-span-3">

            <!-- Brand -->
            <a href="index.html" class="inline-flex flex-col">

              <span class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                CHIBU MEDIA<span class="text-[#E31B35]">.</span>
              </span>

              <span class="mt-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/45">
                Creative Studio in Tanzania
              </span>

            </a>


            <!-- Description -->
            <p class="mt-7 max-w-sm text-xs leading-7 text-white/55 sm:text-[13px]">
              We are a creative studio focused on bringing ideas to life
              through powerful visuals, thoughtful design and meaningful
              storytelling. We help individuals, businesses and brands
              communicate their stories with impact.
            </p>


            <!-- Brand Statement -->
            <p class="mt-6 border-l-2 border-[#E31B35] pl-4 font-display text-lg italic leading-relaxed text-white/85">
              Bold stories. Powerful visuals. Lasting impressions.
            </p>

          </div>



          <!-- ====================================================
               COLUMN 02 — QUICK LINKS
          ===================================================== -->

          <div class="xl:col-span-2">

            <h3 class="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>

            <div class="mb-6 mt-4 h-[2px] w-8 bg-[#E31B35]"></div>

            <ul class="space-y-4">

              <li>
                <a href="index.html"
                  class="group inline-flex items-center gap-2 text-xs text-white/55 transition duration-200 hover:text-white">

                  <span class="h-1 w-1 rounded-full bg-[#E31B35] opacity-0 transition group-hover:opacity-100"></span>
                  Home

                </a>
              </li>


              <li>
                <a href="about.html"
                  class="group inline-flex items-center gap-2 text-xs text-white/55 transition duration-200 hover:text-white">

                  <span class="h-1 w-1 rounded-full bg-[#E31B35] opacity-0 transition group-hover:opacity-100"></span>
                  About Us

                </a>
              </li>


              <li>
                <a href="packages.html"
                  class="group inline-flex items-center gap-2 text-xs text-white/55 transition duration-200 hover:text-white">

                  <span class="h-1 w-1 rounded-full bg-[#E31B35] opacity-0 transition group-hover:opacity-100"></span>
                  Packages

                </a>
              </li>


              <li>
                <a href="portfolio.html"
                  class="group inline-flex items-center gap-2 text-xs text-white/55 transition duration-200 hover:text-white">

                  <span class="h-1 w-1 rounded-full bg-[#E31B35] opacity-0 transition group-hover:opacity-100"></span>
                  Our Portfolio

                </a>
              </li>


              <li>
                <a href="faqs.html"
                  class="group inline-flex items-center gap-2 text-xs text-white/55 transition duration-200 hover:text-white">

                  <span class="h-1 w-1 rounded-full bg-[#E31B35] opacity-0 transition group-hover:opacity-100"></span>
                  FAQs

                </a>
              </li>


              <li>
                <a href="get-intouch.html"
                  class="group inline-flex items-center gap-2 text-xs text-white/55 transition duration-200 hover:text-white">

                  <span class="h-1 w-1 rounded-full bg-[#E31B35] opacity-0 transition group-hover:opacity-100"></span>
                  Contact Us

                </a>
              </li>

            </ul>

          </div>



          <!-- ====================================================
               COLUMN 03 — OUR SERVICES
          ===================================================== -->

          <div class="xl:col-span-2">

            <h3 class="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Our Services
            </h3>

            <div class="mb-6 mt-4 h-[2px] w-8 bg-[#E31B35]"></div>

            <ul class="space-y-4">

              <li>
                <a href="services.html"
                  class="text-xs text-white/55 transition hover:text-white">
                  Graphic Design
                </a>
              </li>

              <li>
                <a href="services.html"
                  class="text-xs text-white/55 transition hover:text-white">
                  Photography
                </a>
              </li>

              <li>
                <a href="services.html"
                  class="text-xs text-white/55 transition hover:text-white">
                  Video Production
                </a>
              </li>

              <li>
                <a href="services.html"
                  class="text-xs text-white/55 transition hover:text-white">
                  Branding & Identity
                </a>
              </li>

              <li>
                <a href="services.html"
                  class="text-xs text-white/55 transition hover:text-white">
                  Corporate Content
                </a>
              </li>

              <li>
                <a href="services.html"
                  class="text-xs text-white/55 transition hover:text-white">
                  Creative Production
                </a>
              </li>

            </ul>

          </div>



          <!-- ====================================================
               COLUMN 04 — SOCIAL MEDIA
          ===================================================== -->

          <div class="xl:col-span-2">

            <h3 class="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Follow Us
            </h3>

            <div class="mb-6 mt-4 h-[2px] w-8 bg-[#E31B35]"></div>

            <p class="mb-6 text-xs leading-7 text-white/50">
              Follow our creative journey, explore our latest work
              and stay connected with Chibu Media.
            </p>


            <div class="flex flex-wrap gap-3">


              <!-- Instagram -->
              <a href="https://www.instagram.com/yourhandle/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                class="group flex h-11 w-11 items-center justify-center border border-white/15 text-white/65 transition duration-300 hover:border-[#E31B35] hover:bg-[#E31B35] hover:text-white">

                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
                  <rect x="3" y="3" width="18" height="18" rx="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
                </svg>

              </a>


              <!-- Facebook -->
              <a href="https://www.facebook.com/yourpage/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                class="group flex h-11 w-11 items-center justify-center border border-white/15 text-white/65 transition duration-300 hover:border-[#E31B35] hover:bg-[#E31B35] hover:text-white">

                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.4-.2-2.6-.2-2.7 0-4.5 1.7-4.5 4.7v1.9H7v3.2h2.7V21h3.8z"/>
                </svg>

              </a>


              <!-- TikTok -->
              <a href="https://www.tiktok.com/@yourhandle"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                class="group flex h-11 w-11 items-center justify-center border border-white/15 text-white/65 transition duration-300 hover:border-[#E31B35] hover:bg-[#E31B35] hover:text-white">

                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.5 7.2a6.4 6.4 0 01-4.7-2V15a5.5 5.5 0 11-5.5-5.5c.4 0 .7 0 1 .1v3a2.5 2.5 0 10 1.5 2.3V2.1h3a6.3 6.3 0 004.7 4.1v3z"/>
                </svg>

              </a>

               <a href="https://www.youtube.com/@yourchannel"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  class="group flex h-11 w-11 items-center justify-center border border-white/15 text-white/65 transition duration-300 hover:border-[#E31B35] hover:bg-[#E31B35] hover:text-white">

                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>
                  </svg>

                </a>

            </div>


            <p class="mt-6 text-[10px] leading-6 text-white/40">
              Creative inspiration, fresh projects and stories worth sharing.
            </p>

          </div>



          <!-- ====================================================
               COLUMN 05 — GET IN TOUCH
          ===================================================== -->

          <div class="sm:col-span-2 lg:col-span-2 xl:col-span-3">

            <h3 class="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Get in Touch
            </h3>

            <div class="mb-6 mt-4 h-[2px] w-8 bg-[#E31B35]"></div>


            <div class="space-y-6">


              <!-- Location -->
              <div class="flex items-start gap-4">

                <div class="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 bg-white/[0.04] text-[#E31B35]">

                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0z"/>
                    <circle cx="12" cy="10" r="2.5"/>
                  </svg>

                </div>

                <div>
                  <p class="text-[9px] font-semibold uppercase tracking-[0.15em] text-white/40">
                    Our Location
                  </p>

                  <p class="mt-2 text-xs leading-6 text-white/75">
                    Dar es Salaam, Tanzania
                  </p>
                </div>

              </div>



              <!-- WhatsApp -->
              <div class="flex items-start gap-4">

                <div class="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 bg-white/[0.04] text-[#E31B35]">

                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M20.2 11.8a8.2 8.2 0 01-12.1 7.1L4 20l1.2-3.9a8.2 8.2 0 1115-4.3z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 8.7c.3-.5.6-.5.9-.5.2 0 .4 0 .5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.1.2-.2.3 0 .6.3.5 1.1 1.4 2 1.9.3.2.5.2.7-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.2.4.3.4.5 0 .3-.2 1-.7 1.4-.5.4-1.1.6-1.8.5-1-.1-2.3-.7-3.5-1.7-1.5-1.3-2.5-2.8-2.7-3.9-.2-.9.1-1.6.4-2z"/>
                  </svg>

                </div>

                <div>
                  <p class="text-[9px] font-semibold uppercase tracking-[0.15em] text-white/40">
                    WhatsApp
                  </p>

                  <a href="https://wa.me/255719847951"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="mt-2 inline-block text-xs text-white/75 transition hover:text-[#E31B35]">
                    +255 719 847 951
                  </a>
                </div>

              </div>



              <!-- Email -->
              <div class="flex items-start gap-4">

                <div class="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 bg-white/[0.04] text-[#E31B35]">

                  <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7">
                    <rect x="3" y="5" width="18" height="14" rx="2"/>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 7l9 6 9-6"/>
                  </svg>

                </div>

                <div>
                  <p class="text-[9px] font-semibold uppercase tracking-[0.15em] text-white/40">
                    Email Address
                  </p>

                  <a href="mailto:info@chibumedia.com"
                    class="mt-2 inline-block break-all text-xs text-white/75 transition hover:text-[#E31B35]">
                    info@chibumedia.com
                  </a>
                </div>

              </div>


              <!-- Contact CTA -->
              <a href="get-intouch.html"
                class="inline-flex items-center gap-3 border border-[#E31B35]/60 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-white transition hover:border-[#E31B35] hover:bg-[#E31B35]">

                Let's Talk

                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M7 7h10v10"/>
                </svg>

              </a>

            </div>

          </div>


        </div>

      </div>



      <!-- ========================================================
           BOTTOM FOOTER / COPYRIGHT / LEGAL / TECHNOLOGY CREDIT
      ========================================================= -->

      <div class="border-t border-white/10 bg-[#0B0C0E]">

        <div class="mx-auto max-w-7xl px-5 py-7 sm:px-8 lg:px-12">

          <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">


            <!-- Copyright -->
            <div class="text-center lg:text-left">

              <p class="text-[10px] leading-6 text-white/45">

                © <span data-chibu-footer-year></span>

                <span class="font-semibold text-white">
                  Chibu Media.
                </span>

                All rights reserved.

              </p>

            </div>


            <!-- Legal Links -->
            <nav aria-label="Legal navigation"
              class="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">

              <a href="privacy.html"
                class="text-[10px] text-white/45 transition hover:text-white">
                Privacy Policy
              </a>

              <span class="hidden h-3 w-px bg-white/15 sm:block"></span>

              <a href="terms.html"
                class="text-[10px] text-white/45 transition hover:text-white">
                Terms & Conditions
              </a>

              <span class="hidden h-3 w-px bg-white/15 sm:block"></span>

              <a href="faqs.html"
                class="text-[10px] text-white/45 transition hover:text-white">
                FAQs
              </a>

            </nav>


          </div>


          <!-- Powered By -->
          <div class="mt-6 border-t border-white/[0.07] pt-5">

            <p class="text-center text-[10px] leading-6 text-white/40">

              Designed & Powered by

              <span class="font-semibold tracking-wide text-white/80">
                Africana Tech & Branding Ltd.
              </span>

            </p>

          </div>

        </div>

      </div>

    </footer>

  `;


  /* =============================================================
     DYNAMIC COPYRIGHT YEAR
  ============================================================= */

  const yearElement = footerMount.querySelector(
    '[data-chibu-footer-year]'
  );

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* =============================================================
     MARK FOOTER AS RENDERED
  ============================================================= */

  footerMount.dataset.chibuFooterRendered = 'true';

}


/* ================================================================
   INITIALISE SHARED FOOTER
   Works with both deferred and dynamically loaded scripts.
   ================================================================ */

if (document.readyState === 'loading') {

  document.addEventListener(
    'DOMContentLoaded',
    renderChibuFooter,
    { once: true }
  );

} else {

  renderChibuFooter();

}
