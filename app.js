// Unilab LMS - Core Application Controller, State, and Router
import { initialStudents, coursesData, portfolioProjects, platformStats } from './data.js';

class App {
  constructor() {
    this.state = {
      role: 'guest', // guest | student | lecturer
      currentView: 'home',
      students: this.loadState('students', initialStudents),
      enrolledCourses: this.loadState('enrolledCourses', ['dev-web']), // Default student has this
      activeStudentId: 'student-1', // Nico Kalandadze
      activeLecturerId: 'tutor-1',
      courses: coursesData,
      projects: portfolioProjects,
      stats: platformStats,
    };

    this.views = {};
    this.init();
  }

  // Load state from local storage or fallback
  loadState(key, fallback) {
    const saved = localStorage.getItem(`unilab_${key}`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error loading state from localStorage", e);
      }
    }
    return fallback;
  }

  // Save state to local storage
  saveState(key, value) {
    localStorage.setItem(`unilab_${key}`, JSON.stringify(value));
  }

  // Global state updaters
  updateStudents(updatedStudents) {
    this.state.students = updatedStudents;
    this.saveState('students', updatedStudents);
    this.route(); // re-render current view
  }

  init() {
    // 1. Setup Role Switcher Dialog Click Event
    const roleBadge = document.getElementById('role-badge');
    const roleSwitcher = document.getElementById('role-switcher');

    roleBadge.addEventListener('click', (e) => {
      e.stopPropagation();
      roleSwitcher.classList.toggle('hidden');
    });

    document.addEventListener('click', () => {
      roleSwitcher.classList.add('hidden');
    });

    roleSwitcher.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    // 2. Setup Role Switching Click Events
    const buttons = roleSwitcher.querySelectorAll('button[data-role]');
    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const newRole = button.getAttribute('data-role');
        this.switchRole(newRole);
        roleSwitcher.classList.add('hidden');
      });
    });

    // 3. Listen to Routing Changes
    window.addEventListener('hashchange', () => this.route());
    
    // Initial Route
    this.route();
  }

  switchRole(role) {
    this.state.role = role;
    
    // Update active UI classes in Simulator panel
    const roleSwitcher = document.getElementById('role-switcher');
    const buttons = roleSwitcher.querySelectorAll('button[data-role]');
    buttons.forEach(btn => {
      const btnRole = btn.getAttribute('data-role');
      const check = btn.querySelector('.check-icon');
      if (btnRole === role) {
        btn.className = "w-full text-left py-2 px-3 rounded-lg text-sm transition-all duration-200 flex items-center justify-between hover:bg-slate-800 bg-slate-800 text-white font-medium border border-cyber-cyan/30";
        check.className = "fas fa-check text-cyber-cyan opacity-100 check-icon";
      } else {
        btn.className = "w-full text-left py-2 px-3 rounded-lg text-sm transition-all duration-200 flex items-center justify-between hover:bg-slate-800 text-slate-300";
        check.className = "fas fa-check text-cyber-cyan opacity-0 check-icon";
      }
    });

    // Update floating badge text and colors based on role
    const badge = document.getElementById('role-badge');
    const badgeText = document.getElementById('current-role-txt');
    const dot = badge.querySelector('span');

    if (role === 'guest') {
      badgeText.textContent = 'სტუმარი';
      badge.className = "px-3 py-1.5 rounded-full text-xs font-semibold shadow-md bg-slate-900 border border-cyber-cyan text-cyber-cyan cursor-pointer transition-all duration-300 hover:scale-105 flex items-center gap-2";
      dot.className = "w-2 h-2 rounded-full bg-cyber-cyan shadow-[0_0_8px_#00f0ff] animate-pulse";
      this.showToast("როლი შეიცვალა: სტუმარი", "info");
      
      // If currently on an LMS page, redirect to home
      if (window.location.hash === '#student-dashboard' || window.location.hash === '#lecturer-dashboard') {
        window.location.hash = '#home';
      }
    } else if (role === 'student') {
      badgeText.textContent = 'სტუდენტი';
      badge.className = "px-3 py-1.5 rounded-full text-xs font-semibold shadow-md bg-slate-900 border border-cyber-purple text-cyber-purple cursor-pointer transition-all duration-300 hover:scale-105 flex items-center gap-2";
      dot.className = "w-2 h-2 rounded-full bg-cyber-purple shadow-[0_0_8px_#b026ff] animate-pulse";
      this.showToast("როლი შეიცვალა: სტუდენტი (ლმს ჩართულია)", "success");
      
      // Redirect to Student dashboard
      window.location.hash = '#student-dashboard';
    } else if (role === 'lecturer') {
      badgeText.textContent = 'ლექტორი';
      badge.className = "px-3 py-1.5 rounded-full text-xs font-semibold shadow-md bg-slate-900 border border-cyber-green text-cyber-green cursor-pointer transition-all duration-300 hover:scale-105 flex items-center gap-2";
      dot.className = "w-2 h-2 rounded-full bg-cyber-green shadow-[0_0_8px_#00ff87] animate-pulse";
      this.showToast("როლი შეიცვალა: ლექტორი (მართვა ჩართულია)", "success");
      
      // Redirect to Lecturer dashboard
      window.location.hash = '#lecturer-dashboard';
    }

    // Re-render components
    this.route();
  }

  // Live Toast Notifications
  showToast(message, type = 'success') {
    const container = document.getElementById('alert-container');
    const toast = document.createElement('div');
    toast.className = "pointer-events-auto p-4 rounded-xl cyber-card border shadow-2xl flex items-start gap-3 transition-all duration-500 transform translate-x-12 opacity-0";
    
    let icon = "fa-check-circle text-cyber-green";
    if (type === 'error') {
      icon = "fa-exclamation-circle text-red-500";
      toast.style.borderColor = "rgba(239, 68, 68, 0.4)";
    } else if (type === 'info') {
      icon = "fa-info-circle text-cyber-cyan";
      toast.style.borderColor = "rgba(0, 240, 255, 0.4)";
    } else {
      toast.style.borderColor = "rgba(0, 255, 135, 0.4)";
    }

    toast.innerHTML = `
      <i class="fas ${icon} text-lg mt-0.5"></i>
      <div class="flex-grow">
        <p class="text-sm font-semibold text-white">${message}</p>
      </div>
      <button class="text-slate-400 hover:text-white transition-colors duration-150">
        <i class="fas fa-times"></i>
      </button>
    `;

    container.appendChild(toast);

    // Trigger sliding animation
    setTimeout(() => {
      toast.classList.remove('translate-x-12', 'opacity-0');
    }, 10);

    // Click to close
    const closeBtn = toast.querySelector('button');
    closeBtn.addEventListener('click', () => {
      toast.classList.add('translate-x-12', 'opacity-0');
      setTimeout(() => toast.remove(), 500);
    });

    // Auto-remove after 4 seconds
    setTimeout(() => {
      if (toast.parentNode) {
        toast.classList.add('translate-x-12', 'opacity-0');
        setTimeout(() => toast.remove(), 500);
      }
    }, 4000);
  }

  // Routing Logic
  async route() {
    const hash = window.location.hash || '#home';
    const viewName = hash.substring(1);
    
    // Access Controls
    if (viewName === 'student-dashboard' && this.state.role !== 'student') {
      this.showToast("წვდომა შეზღუდულია: გთხოვთ გააქტიუროთ სტუდენტის როლი!", "error");
      window.location.hash = '#home';
      return;
    }
    
    if (viewName === 'lecturer-dashboard' && this.state.role !== 'lecturer') {
      this.showToast("წვდომა შეზღუდულია: გთხოვთ გააქტიუროთ ლექტორის როლი!", "error");
      window.location.hash = '#home';
      return;
    }

    this.state.currentView = viewName;
    
    // Dynamic View Loader
    try {
      // Lazy-load view components to save memory and structure clean separation
      let viewModule;
      if (viewName === 'home') {
        viewModule = await import('./components/HomeView.js');
      } else if (viewName === 'courses') {
        viewModule = await import('./components/CoursesView.js');
      } else if (viewName === 'projects') {
        viewModule = await import('./components/ProjectsView.js');
      } else if (viewName === 'contact') {
        viewModule = await import('./components/ContactView.js');
      } else if (viewName === 'student-dashboard') {
        viewModule = await import('./components/StudentDashboard.js');
      } else if (viewName === 'lecturer-dashboard') {
        viewModule = await import('./components/LecturerDashboard.js');
      } else {
        window.location.hash = '#home';
        return;
      }

      // 1. Re-render Navbar
      const navbarModule = await import('./components/Navbar.js');
      const navbarContainer = document.getElementById('navbar-container');
      navbarModule.render(navbarContainer, this.state, this);

      // 2. Re-render View
      const appContainer = document.getElementById('app-container');
      
      // Clear container and append content
      appContainer.innerHTML = '';
      
      // Animate view transition using native browser features
      const viewElement = document.createElement('div');
      viewElement.className = "transition-all duration-300 opacity-0 transform translate-y-2 w-full";
      appContainer.appendChild(viewElement);

      // Render view content inside animated wrapper
      viewModule.render(viewElement, this.state, this);

      // Fade-in animation frame
      requestAnimationFrame(() => {
        viewElement.classList.remove('opacity-0', 'translate-y-2');
      });

      // Scroll to top
      window.scrollTo(0, 0);

    } catch (err) {
      console.error("View routing error:", err);
      this.showToast("გვერდის ჩატვირთვა ვერ მოხერხდა", "error");
    }
  }
}

// Instantiate Global App
window.unilabApp = new App();
export default window.unilabApp;
