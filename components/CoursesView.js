// Unilab LMS - Courses (კურსები) View Component

export function render(container, state, app) {
  const courses = state.courses;
  
  // Local state for active filters
  let activeCategory = 'all'; // all | dev | uiux | cybersecurity
  let searchQuery = '';

  const renderGrid = () => {
    const gridContainer = container.querySelector('#courses-grid');
    if (!gridContainer) return;

    // Filter courses based on local filters
    const filteredCourses = courses.filter(course => {
      const matchesCategory = activeCategory === 'all' || course.category === activeCategory;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            course.tutor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            course.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (filteredCourses.length === 0) {
      gridContainer.innerHTML = `
        <div class="col-span-full py-16 text-center text-slate-400">
          <i class="fas fa-search text-5xl mb-4 text-slate-700"></i>
          <p class="text-base font-semibold">კურსები მოცემული ფილტრით ვერ მოიძებნა</p>
          <p class="text-xs text-slate-500 mt-1">შეცვალეთ საძიებო სიტყვა ან კატეგორია</p>
        </div>
      `;
      return;
    }

    gridContainer.innerHTML = filteredCourses.map(course => {
      const cardTheme = course.category === 'dev' 
        ? 'border-cyber-cyan/15 hover:border-cyber-cyan/40 shadow-glow-cyan/5 hover:shadow-glow-cyan/10' 
        : course.category === 'uiux'
        ? 'border-cyber-purple/15 hover:border-cyber-purple/40 shadow-glow-purple/5 hover:shadow-glow-purple/10'
        : 'border-cyber-green/15 hover:border-cyber-green/40 shadow-glow-green/5 hover:shadow-glow-green/10';

      const badgeTheme = course.category === 'dev'
        ? 'bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/20'
        : course.category === 'uiux'
        ? 'bg-cyber-purple/10 text-cyber-purple border-cyber-purple/20'
        : 'bg-cyber-green/10 text-cyber-green border-cyber-green/20';

      return `
        <div class="cyber-card p-5 rounded-2xl flex flex-col justify-between border ${cardTheme} transition-all duration-300 transform scale-100 hover:scale-[1.01]">
          <div>
            <!-- Course Image & Tag -->
            <div class="relative w-full h-48 rounded-xl overflow-hidden mb-4 border border-slate-800">
              <img src="${course.image}" alt="${course.title}" class="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105">
              <span class="absolute top-3 left-3 text-[10px] font-bold px-2 py-1.5 rounded-md border backdrop-blur-md uppercase tracking-wider ${badgeTheme}">
                ${course.categoryGeo}
              </span>
            </div>

            <!-- Tutor Card -->
            <div class="flex items-center gap-2 mb-3">
              <div class="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[10px] text-cyber-cyan">
                <i class="fas fa-user-tie"></i>
              </div>
              <span class="text-xs font-medium text-slate-300">${course.tutor}</span>
            </div>

            <!-- Title & Description -->
            <h3 class="text-lg font-bold text-white mb-2 line-clamp-1 hover:text-cyber-cyan cursor-pointer transition-colors duration-200" data-course-link="${course.id}">
              ${course.title}
            </h3>
            
            <p class="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
              ${course.description}
            </p>

            <!-- Metadata Row -->
            <div class="grid grid-cols-3 gap-2 py-3 border-y border-slate-800/60 mb-5 text-[10px] text-slate-400">
              <div class="text-center border-r border-slate-800/80">
                <p class="text-[9px] text-slate-500 mb-0.5">დრო</p>
                <p class="font-semibold text-slate-200"><i class="far fa-clock text-cyber-cyan/80 mr-0.5"></i> ${course.duration}</p>
              </div>
              <div class="text-center border-r border-slate-800/80">
                <p class="text-[9px] text-slate-500 mb-0.5">სირთულე</p>
                <p class="font-semibold text-slate-200">${course.level}</p>
              </div>
              <div class="text-center">
                <p class="text-[9px] text-slate-500 mb-0.5">სტუდენტი</p>
                <p class="font-semibold text-slate-200"><i class="fas fa-users text-cyber-purple/80 mr-0.5"></i> ${course.studentsCount}</p>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between mt-auto">
            <div class="flex flex-col">
              <span class="text-[9px] text-slate-500">ფასი</span>
              <span class="text-base font-extrabold text-white">${course.price} ₾</span>
            </div>
            <button data-course-id="${course.id}" class="px-4 py-2.5 rounded-lg text-xs font-bold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyber-cyan hover:border-cyber-cyan/35 hover:scale-[1.02] transition-all duration-200 flex items-center gap-1.5">
              დაწვრილებით <i class="fas fa-arrow-right text-[9px]"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');
  };

  container.innerHTML = `
    <!-- Top Banner -->
    <section class="py-12 border-b border-slate-900 bg-slate-950/20">
      <div class="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div class="text-cyber-cyan text-xs font-semibold uppercase tracking-wider mb-2"><i class="fas fa-graduation-cap mr-1"></i> სასწავლო მიმართულებები</div>
          <h1 class="text-3xl md:text-4xl font-extrabold text-white">პროფესიული კურსები</h1>
          <p class="text-xs text-slate-500 mt-2 max-w-lg leading-relaxed">
            აირჩიეთ სასურველი მიმართულება, შეისწავლეთ პრაქტიკული კოდი და დიზაინი, შექმენით რეალური პროექტები ჩვენს მენტორებთან ერთად.
          </p>
        </div>

        <!-- Real-Time Search Bar -->
        <div class="relative w-full md:w-80">
          <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <i class="fas fa-search text-xs"></i>
          </span>
          <input id="courses-search" type="text" placeholder="ძებნა (კურსი, მენტორი...)" class="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl cyber-input" value="${searchQuery}">
        </div>
      </div>
    </section>

    <!-- Filters and Grid Grid Section -->
    <section class="max-w-6xl mx-auto px-4 py-12 relative z-10 flex-grow">
      <!-- Filters Navigation Tabs -->
      <div class="flex items-center gap-2 flex-wrap mb-10 border-b border-slate-900 pb-4">
        <button data-cat="all" class="px-4 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 bg-cyber-cyan/15 text-cyber-cyan border-cyber-cyan/30">
          ყველა კურსი
        </button>
        <button data-cat="dev" class="px-4 py-2 rounded-lg text-xs font-semibold border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all duration-200">
          დეველოპმენტი
        </button>
        <button data-cat="uiux" class="px-4 py-2 rounded-lg text-xs font-semibold border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all duration-200">
          UI/UX დიზაინი
        </button>
        <button data-cat="cybersecurity" class="px-4 py-2 rounded-lg text-xs font-semibold border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all duration-200">
          კიბერუსაფრთხოება
        </button>
      </div>

      <!-- Courses Grid Container -->
      <div id="courses-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"></div>
    </section>

    <!-- Modal Container for Details -->
    <div id="course-details-modal" class="fixed inset-0 z-50 hidden flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"></div>
  `;

  // Mount grid initially
  renderGrid();

  // Search Input Event
  const searchInput = container.querySelector('#courses-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderGrid();
    });
  }

  // Filter Tabs click
  const filterButtons = container.querySelectorAll('button[data-cat]');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // 1. Reset sibling classes
      filterButtons.forEach(b => {
        b.className = "px-4 py-2 rounded-lg text-xs font-semibold border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all duration-200";
      });

      // 2. Set active button class based on category
      activeCategory = btn.getAttribute('data-cat');
      if (activeCategory === 'all') {
        btn.className = "px-4 py-2 rounded-lg text-xs font-semibold border bg-cyber-cyan/15 text-cyber-cyan border-cyber-cyan/30";
      } else if (activeCategory === 'dev') {
        btn.className = "px-4 py-2 rounded-lg text-xs font-semibold border bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/20";
      } else if (activeCategory === 'uiux') {
        btn.className = "px-4 py-2 rounded-lg text-xs font-semibold border bg-cyber-purple/10 text-cyber-purple border-cyber-purple/20";
      } else if (activeCategory === 'cybersecurity') {
        btn.className = "px-4 py-2 rounded-lg text-xs font-semibold border bg-cyber-green/10 text-cyber-green border-cyber-green/20";
      }

      // 3. Render grid
      renderGrid();
    });
  });

  // Details Modal Logic
  const modal = container.querySelector('#course-details-modal');

  const openCourseModal = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    modal.innerHTML = `
      <div class="relative w-full max-w-2xl bg-[#13192b] border border-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto transform scale-95 opacity-0 transition-all duration-300">
        <!-- Close Button -->
        <button id="modal-close-btn" class="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors duration-200">
          <i class="fas fa-times text-xl"></i>
        </button>

        <span class="text-[10px] font-bold px-2 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/20 text-cyber-cyan uppercase tracking-wider">
          ${course.categoryGeo}
        </span>
        
        <h2 class="text-2xl md:text-3xl font-extrabold text-white mt-4 mb-3">${course.title}</h2>
        
        <!-- Tutor Card -->
        <div class="flex items-center gap-3 bg-slate-900/60 border border-slate-800/80 p-3 rounded-xl mb-6">
          <div class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-cyber-cyan">
            <i class="fas fa-user-tie"></i>
          </div>
          <div>
            <p class="text-[10px] text-slate-500">მენტორი</p>
            <p class="text-sm font-semibold text-white">${course.tutor}</p>
          </div>
        </div>

        <div class="mb-6">
          <h4 class="text-sm font-bold text-slate-300 mb-2">კურსის აღწერა</h4>
          <p class="text-sm text-slate-400 leading-relaxed">${course.description}</p>
        </div>

        <div class="mb-8">
          <h4 class="text-sm font-bold text-slate-300 mb-3"><i class="fas fa-list-ol text-cyber-cyan/80 mr-1.5"></i> კურსის სილაბუსი</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-400 leading-normal">
            ${course.syllabus.map((syl, i) => `
              <div class="flex items-start gap-2 py-1 bg-slate-900/20 px-2.5 rounded border border-slate-800/40">
                <span class="text-cyber-cyan font-semibold">${i + 1}.</span>
                <span>${syl}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-center justify-between border-t border-slate-800/80 pt-6 gap-4">
          <div class="flex items-center gap-6">
            <div class="flex flex-col">
              <span class="text-[10px] text-slate-500">ხანგრძლივობა</span>
              <span class="text-sm font-semibold text-slate-200"><i class="fas fa-calendar-alt text-cyber-purple/80 mr-1"></i> ${course.duration}</span>
            </div>
            <div class="flex flex-col">
              <span class="text-[10px] text-slate-500">ფასი</span>
              <span class="text-lg font-extrabold text-cyber-cyan">${course.price} ₾</span>
            </div>
          </div>

          <div class="flex items-center gap-3 w-full sm:w-auto">
            <button id="modal-register-btn" class="flex-grow sm:flex-grow-0 px-6 py-3 rounded-lg text-sm font-bold bg-gradient-to-r from-cyber-cyan to-cyber-purple text-white shadow-glow-cyan hover:scale-[1.02] transition-all duration-200">
              რეგისტრაცია
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    
    // Scale up animation
    setTimeout(() => {
      const body = modal.querySelector('div');
      body.classList.remove('scale-95', 'opacity-0');
    }, 50);

    // Modal Events
    const closeBtn = modal.querySelector('#modal-close-btn');
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    const regBtn = modal.querySelector('#modal-register-btn');
    regBtn.addEventListener('click', () => {
      closeModal();
      window.location.hash = '#contact';
      // Give UI a tiny time to switch view then pre-select or notify
      setTimeout(() => {
        const select = document.getElementById('contact-course-select');
        if (select) {
          select.value = courseId;
          // Trigger change event to clear invalid highlights
          select.dispatchEvent(new Event('change'));
        }
      }, 100);
    });
  }

  function closeModal() {
    const body = modal.querySelector('div');
    body.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 300);
  }

  // Attach dynamic details listeners for card clicks inside the container
  container.addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-course-id]');
    if (detailBtn) {
      const courseId = detailBtn.getAttribute('data-course-id');
      openCourseModal(courseId);
      return;
    }

    const titleBtn = e.target.closest('[data-course-link]');
    if (titleBtn) {
      const courseId = titleBtn.getAttribute('data-course-link');
      openCourseModal(courseId);
    }
  });
}
