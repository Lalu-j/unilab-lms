// Unilab LMS - Dynamic Navigation Component

export function render(container, state, app) {
  const currentView = state.currentView;
  const role = state.role;

  // Compile navigation links dynamically based on user role
  let navItems = [
    { label: "მთავარი", hash: "#home", active: currentView === "home" },
    { label: "კურსები", hash: "#courses", active: currentView === "courses" },
    { label: "პროექტები", hash: "#projects", active: currentView === "projects" },
    { label: "კონტაქტი", hash: "#contact", active: currentView === "contact" }
  ];

  if (role === 'student') {
    // Add student LMS links
    navItems = [
      { label: "მთავარი", hash: "#home", active: currentView === "home" },
      { label: "კურსები", hash: "#courses", active: currentView === "courses" },
      { label: "პროექტები", hash: "#projects", active: currentView === "projects" },
      { label: "სტუდენტის სივრცე", hash: "#student-dashboard", active: currentView === "student-dashboard", lms: true }
    ];
  } else if (role === 'lecturer') {
    // Add lecturer LMS links
    navItems = [
      { label: "მთავარი", hash: "#home", active: currentView === "home" },
      { label: "კურსები", hash: "#courses", active: currentView === "courses" },
      { label: "ლექტორის სივრცე", hash: "#lecturer-dashboard", active: currentView === "lecturer-dashboard", lms: true }
    ];
  }

  // Draw Navbar skeleton
  container.innerHTML = `
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <a href="#home" class="flex items-center gap-3 group">
          <div class="w-10 h-10 rounded bg-gradient-to-tr from-cyber-cyan to-cyber-purple p-[1.5px] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105">
            <div class="w-full h-full bg-[#0b0f19] rounded flex items-center justify-center">
              <span class="text-sm font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyber-cyan to-cyber-purple">UL</span>
            </div>
          </div>
          <div class="flex flex-col">
            <span class="font-bold text-white text-base tracking-wider leading-none">UNILAB</span>
            <span class="text-[10px] text-slate-400 mt-0.5">ილიას სახელმწიფო უნივერსიტეტი</span>
          </div>
        </a>

        <!-- Desktop Navigation Items -->
        <nav class="hidden md:flex items-center gap-6">
          ${navItems.map(item => {
            let activeClass = item.active 
              ? "text-cyber-cyan font-semibold border-b border-cyber-cyan/50 pb-1" 
              : "text-slate-300 hover:text-white";
            
            if (item.lms) {
              if (role === 'student') {
                activeClass = item.active
                  ? "text-cyber-purple font-semibold bg-cyber-purple/10 px-3 py-1.5 rounded-lg border border-cyber-purple/30"
                  : "text-slate-300 hover:text-cyber-purple bg-slate-900/40 px-3 py-1.5 rounded-lg hover:bg-cyber-purple/5 border border-slate-800";
              } else if (role === 'lecturer') {
                activeClass = item.active
                  ? "text-cyber-green font-semibold bg-cyber-green/10 px-3 py-1.5 rounded-lg border border-cyber-green/30"
                  : "text-slate-300 hover:text-cyber-green bg-slate-900/40 px-3 py-1.5 rounded-lg hover:bg-cyber-green/5 border border-slate-800";
              }
            }

            return `
              <a href="${item.hash}" class="text-sm transition-all duration-200 ${activeClass}">
                ${item.label}
              </a>
            `;
          }).join('')}
        </nav>

        <!-- Right Side Controls & CTA -->
        <div class="hidden md:flex items-center gap-4">
          ${role === 'guest' ? `
            <button id="lms-login-btn" class="relative group overflow-hidden px-5 py-2 rounded-lg text-xs font-bold text-white transition-all duration-300 hover:scale-[1.02]">
              <!-- Border Gradient -->
              <span class="absolute inset-0 bg-gradient-to-r from-cyber-cyan to-cyber-purple p-[1px] rounded-lg">
                <span class="block w-full h-full bg-[#0b0f19] rounded-[7px] group-hover:bg-transparent transition-colors duration-300"></span>
              </span>
              <span class="relative z-10 flex items-center gap-2">
                <i class="fas fa-sign-in-alt text-cyber-cyan group-hover:text-white transition-colors duration-200"></i>
                LMS-ში შესვლა
              </span>
            </button>
          ` : `
            <button id="lms-logout-btn" class="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all duration-200">
              <i class="fas fa-sign-out-alt"></i> გამოსვლა
            </button>
          `}
        </div>

        <!-- Mobile Menu Toggle Button -->
        <button id="mobile-menu-toggle" class="md:hidden w-10 h-10 flex items-center justify-center text-slate-300 hover:text-white focus:outline-none">
          <i class="fas fa-bars text-xl"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Drawer Overlay Menu -->
    <div id="mobile-drawer" class="hidden md:hidden w-full bg-[#0d1222] border-t border-slate-800/80 px-4 py-4 flex flex-col gap-3">
      ${navItems.map(item => {
        let activeClass = item.active 
          ? "bg-slate-800 text-cyber-cyan font-bold border-l-2 border-cyber-cyan pl-3" 
          : "text-slate-300 pl-3";
        
        if (item.lms) {
          if (role === 'student') {
            activeClass = item.active
              ? "bg-cyber-purple/10 text-cyber-purple font-bold border-l-2 border-cyber-purple pl-3 py-2 rounded-r"
              : "text-slate-300 hover:text-cyber-purple pl-3 py-2";
          } else if (role === 'lecturer') {
            activeClass = item.active
              ? "bg-cyber-green/10 text-cyber-green font-bold border-l-2 border-cyber-green pl-3 py-2 rounded-r"
              : "text-slate-300 hover:text-cyber-green pl-3 py-2";
          }
        }

        return `
          <a href="${item.hash}" class="py-2.5 text-sm transition-all duration-150 flex items-center justify-between rounded ${activeClass}">
            <span>${item.label}</span>
            ${item.lms ? `<span class="text-[9px] px-1.5 py-0.5 rounded font-mono uppercase bg-slate-900/80 tracking-widest text-slate-500 border border-slate-800">LMS</span>` : ''}
          </a>
        `;
      }).join('')}
      
      <div class="h-[1px] bg-slate-800 my-2"></div>
      
      ${role === 'guest' ? `
        <button id="mobile-lms-login-btn" class="w-full py-3 rounded-lg text-sm font-bold text-white bg-gradient-to-r from-cyber-cyan to-cyber-purple shadow-glow-cyan text-center flex items-center justify-center gap-2">
          <i class="fas fa-sign-in-alt"></i> LMS-ში შესვლა
        </button>
      ` : `
        <button id="mobile-lms-logout-btn" class="w-full py-3 rounded-lg text-sm font-semibold bg-slate-900 border border-slate-800 text-slate-400 hover:text-white text-center flex items-center justify-center gap-2">
          <i class="fas fa-sign-out-alt"></i> გამოსვლა (სტუმრის რეჟიმი)
        </button>
      `}
    </div>
  `;

  // Attach Event Listeners
  // 1. Mobile burger toggle
  const burgerBtn = container.querySelector('#mobile-menu-toggle');
  const drawer = container.querySelector('#mobile-drawer');
  if (burgerBtn && drawer) {
    burgerBtn.addEventListener('click', () => {
      const isHidden = drawer.classList.toggle('hidden');
      burgerBtn.innerHTML = isHidden 
        ? '<i class="fas fa-bars text-xl"></i>' 
        : '<i class="fas fa-times text-xl"></i>';
    });
  }

  // Helper: Open Role Switcher with alert
  const openSwitcherSimulator = () => {
    app.showToast("როლების ასარჩევად გამოიყენეთ მარჯვენა ქვედა პანელი!", "info");
    const roleSwitcher = document.getElementById('role-switcher');
    if (roleSwitcher) {
      roleSwitcher.classList.remove('hidden');
      roleSwitcher.scrollIntoView({ behavior: 'smooth', block: 'end' });
      // Add brief scaling flash
      roleSwitcher.classList.add('scale-105');
      setTimeout(() => roleSwitcher.classList.remove('scale-105'), 400);
    }
  };

  // 2. LMS Login trigger
  const loginBtn = container.querySelector('#lms-login-btn');
  const mobileLoginBtn = container.querySelector('#mobile-lms-login-btn');
  [loginBtn, mobileLoginBtn].forEach(btn => {
    if (btn) btn.addEventListener('click', openSwitcherSimulator);
  });

  // 3. LMS Logout trigger
  const logoutBtn = container.querySelector('#lms-logout-btn');
  const mobileLogoutBtn = container.querySelector('#mobile-lms-logout-btn');
  [logoutBtn, mobileLogoutBtn].forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        app.switchRole('guest');
        window.location.hash = '#home';
      });
    }
  });
}
