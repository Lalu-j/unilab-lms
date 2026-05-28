// Unilab LMS - Home (მთავარი) View Component

export function render(container, state, app) {
  const courses = state.courses;
  const stats = state.stats;

  container.innerHTML = `
    <!-- 1. Hero Section -->
    <section class="relative min-h-[80vh] flex items-center justify-center py-20 px-4 overflow-hidden border-b border-slate-900/60">
      <!-- Glow particles -->
      <div class="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-cyber-cyan opacity-[0.05] blur-[80px] animate-float"></div>
      <div class="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-cyber-purple opacity-[0.05] blur-[80px] animate-float" style="animation-delay: 3s"></div>

      <div class="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-cyber-cyan/30 text-cyber-cyan text-xs font-semibold uppercase tracking-wider mb-6 shadow-glow-cyan/10">
          <i class="fas fa-microscope text-cyber-cyan"></i>
          კიბერ-ლაბორატორია „უნილაბი“
        </div>
        
        <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-3xl">
          შექმენი შენი <span class="bg-clip-text text-transparent bg-gradient-to-r from-cyber-cyan to-cyber-purple glow-cyan">ციფრული მომავალი</span> ილიაუნისთან ერთად
        </h1>
        
        <p class="text-base md:text-lg text-slate-400 max-w-2xl mb-10 leading-relaxed font-light">
          პრაქტიკული ცოდნა, თანამედროვე ტექნოლოგიები, ინოვაციური პროექტები და ინდუსტრიის წამყვანი ლექტორები. გაიარეთ კურსები, განახორციელეთ პროექტები და გახდით IT სფეროს პროფესიონალი.
        </p>
        
        <div class="flex flex-col sm:flex-row items-center gap-4">
          <a href="#courses" class="w-full sm:w-auto px-8 py-3.5 rounded-lg font-bold text-sm bg-gradient-to-r from-cyber-cyan to-cyber-purple text-white shadow-glow-cyan hover:scale-[1.03] transition-all duration-300 flex items-center justify-center gap-2">
            <i class="fas fa-graduation-cap"></i> კურსების ნახვა
          </a>
          <a href="#contact" class="w-full sm:w-auto px-8 py-3.5 rounded-lg font-bold text-sm bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white hover:bg-slate-800/50 hover:scale-[1.03] transition-all duration-300 flex items-center justify-center gap-2">
            <i class="fas fa-paper-plane text-cyber-cyan"></i> რეგისტრაცია
          </a>
        </div>
      </div>

      <!-- Cyber Decorative Grid Lines -->
      <div class="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent"></div>
    </section>

    <!-- 2. Active Stats Section -->
    <section class="max-w-6xl mx-auto px-4 py-16 relative z-10">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <!-- Stat Item 1 -->
        <div class="cyber-card p-6 rounded-2xl text-center relative overflow-hidden group">
          <div class="absolute -right-4 -bottom-4 text-slate-800/10 text-7xl font-bold group-hover:scale-110 transition-transform duration-300">
            <i class="fas fa-users"></i>
          </div>
          <p class="text-cyber-cyan text-xs font-semibold tracking-widest uppercase mb-1">სტუდენტები</p>
          <h3 class="text-3xl md:text-4xl font-extrabold text-white mt-2">${stats.studentsCount}+</h3>
          <p class="text-xs text-slate-400 mt-2">აქტიური მსმენელი</p>
        </div>

        <!-- Stat Item 2 -->
        <div class="cyber-card p-6 rounded-2xl text-center relative overflow-hidden group" style="border-color: rgba(176, 38, 255, 0.15)">
          <div class="absolute -right-4 -bottom-4 text-slate-800/10 text-7xl font-bold group-hover:scale-110 transition-transform duration-300">
            <i class="fas fa-laptop-code"></i>
          </div>
          <p class="text-cyber-purple text-xs font-semibold tracking-widest uppercase mb-1">კურსები</p>
          <h3 class="text-3xl md:text-4xl font-extrabold text-white mt-2">${stats.coursesCount}</h3>
          <p class="text-xs text-slate-400 mt-2">ტექნოლოგიური მიმართულება</p>
        </div>

        <!-- Stat Item 3 -->
        <div class="cyber-card p-6 rounded-2xl text-center relative overflow-hidden group" style="border-color: rgba(0, 255, 135, 0.15)">
          <div class="absolute -right-4 -bottom-4 text-slate-800/10 text-7xl font-bold group-hover:scale-110 transition-transform duration-300">
            <i class="fas fa-briefcase"></i>
          </div>
          <p class="text-cyber-green text-xs font-semibold tracking-widest uppercase mb-1">დასაქმებული</p>
          <h3 class="text-3xl md:text-4xl font-extrabold text-white mt-2">${stats.employedAlumni}+</h3>
          <p class="text-xs text-slate-400 mt-2">კურსდამთავრებული</p>
        </div>

        <!-- Stat Item 4 -->
        <div class="cyber-card p-6 rounded-2xl text-center relative overflow-hidden group">
          <div class="absolute -right-4 -bottom-4 text-slate-800/10 text-7xl font-bold group-hover:scale-110 transition-transform duration-300">
            <i class="fas fa-smile"></i>
          </div>
          <p class="text-cyber-cyan text-xs font-semibold tracking-widest uppercase mb-1">კმაყოფილება</p>
          <h3 class="text-3xl md:text-4xl font-extrabold text-white mt-2">${stats.satisfactionRate}%</h3>
          <p class="text-xs text-slate-400 mt-2">მსმენელთა შეფასება</p>
        </div>
      </div>
    </section>

    <!-- 3. Active Courses Slider -->
    <section class="py-16 relative overflow-hidden bg-slate-950/40">
      <div class="max-w-6xl mx-auto px-4">
        
        <div class="flex items-end justify-between mb-10">
          <div>
            <div class="text-cyber-purple text-xs font-semibold uppercase tracking-wider mb-2"><i class="fas fa-star mr-1"></i> პოპულარული კურსები</div>
            <h2 class="text-2xl md:text-4xl font-extrabold text-white">აქტიური სასწავლო პროგრამები</h2>
          </div>
          
          <!-- Slider Navigation buttons -->
          <div class="flex items-center gap-3">
            <button id="slider-prev-btn" class="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyber-cyan hover:border-cyber-cyan/50 hover:scale-105 transition-all duration-200 flex items-center justify-center">
              <i class="fas fa-chevron-left text-sm"></i>
            </button>
            <button id="slider-next-btn" class="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyber-cyan hover:border-cyber-cyan/50 hover:scale-105 transition-all duration-200 flex items-center justify-center">
              <i class="fas fa-chevron-right text-sm"></i>
            </button>
          </div>
        </div>

        <!-- Slider Container -->
        <div id="course-slider" class="course-slider-container flex items-stretch gap-6 overflow-x-auto py-4 scroll-smooth px-1">
          ${courses.map(course => {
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
              <div class="flex-shrink-0 w-80 md:w-96 cyber-card p-5 rounded-2xl flex flex-col justify-between border ${cardTheme}">
                <div>
                  <!-- Image & Tag -->
                  <div class="relative w-full h-44 rounded-xl overflow-hidden mb-4 border border-slate-800">
                    <img src="${course.image}" alt="${course.title}" class="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105">
                    <span class="absolute top-3 left-3 text-[10px] font-bold px-2 py-1.5 rounded-md border backdrop-blur-md uppercase tracking-wider ${badgeTheme}">
                      ${course.categoryGeo}
                    </span>
                  </div>
                  
                  <!-- Metadata -->
                  <div class="flex items-center justify-between text-[11px] text-slate-400 mb-2.5">
                    <span><i class="fas fa-history text-cyber-cyan/70 mr-1"></i> ${course.duration}</span>
                    <span><i class="fas fa-layer-group text-cyber-purple/70 mr-1"></i> ${course.level}</span>
                  </div>
                  
                  <h3 class="text-lg font-bold text-white mb-2 line-clamp-1 hover:text-cyber-cyan cursor-pointer transition-colors duration-200" data-course-link="${course.id}">${course.title}</h3>
                  <p class="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">${course.description}</p>
                </div>

                <div class="border-t border-slate-800/80 pt-4 flex items-center justify-between mt-auto">
                  <div class="flex flex-col">
                    <span class="text-[10px] text-slate-500">ფასი</span>
                    <span class="text-base font-extrabold text-white">${course.price} ₾</span>
                  </div>
                  <button data-course-id="${course.id}" class="px-4 py-2 rounded-lg text-xs font-bold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyber-cyan hover:border-cyber-cyan/35 hover:scale-[1.02] transition-all duration-200 flex items-center gap-1.5">
                    დეტალურად <i class="fas fa-arrow-right text-[10px]"></i>
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    <!-- 4. Lab Features Section -->
    <section class="max-w-6xl mx-auto px-4 py-20 relative z-10">
      <div class="text-center mb-16">
        <div class="text-cyber-cyan text-xs font-semibold uppercase tracking-wider mb-2">რატომ „უნილაბი“?</div>
        <h2 class="text-3xl font-extrabold text-white">კიბერ-ლაბორატორიის უპირატესობები</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Advantage 1 -->
        <div class="cyber-card p-8 rounded-2xl relative overflow-hidden group">
          <div class="w-12 h-12 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center mb-6 text-cyber-cyan text-xl group-hover:scale-105 transition-transform duration-300">
            <i class="fas fa-handshake"></i>
          </div>
          <h3 class="text-lg font-bold text-white mb-3">რეალური სტაჟირება</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            ჩვენს სტუდენტებს საშუალება აქვთ გაიარონ სტაჟირება ილიაუნის კიბერ-ლაბორატორიაში, სადაც მუშაობენ რეალურ კომერციულ და სოციალურ ციფრულ პროდუქტებზე.
          </p>
        </div>

        <!-- Advantage 2 -->
        <div class="cyber-card p-8 rounded-2xl relative overflow-hidden group" style="border-color: rgba(176, 38, 255, 0.15)">
          <div class="w-12 h-12 rounded-lg bg-cyber-purple/10 border border-cyber-purple/20 flex items-center justify-center mb-6 text-cyber-purple text-xl group-hover:scale-105 transition-transform duration-300">
            <i class="fas fa-cubes"></i>
          </div>
          <h3 class="text-lg font-bold text-white mb-3">დიზაინ-სისტემები და კოდი</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            სწავლების პროცესში ვიყენებთ ინდუსტრიაში მიღებულ საუკეთესო პრაქტიკებს, ვმუშაობთ Figma-ს კომპონენტებით, Git-ის ფილიალებით და სუფთა კოდის წერის სტანდარტებით.
          </p>
        </div>

        <!-- Advantage 3 -->
        <div class="cyber-card p-8 rounded-2xl relative overflow-hidden group" style="border-color: rgba(0, 255, 135, 0.15)">
          <div class="w-12 h-12 rounded-lg bg-cyber-green/10 border border-cyber-green/20 flex items-center justify-center mb-6 text-cyber-green text-xl group-hover:scale-105 transition-transform duration-300">
            <i class="fas fa-network-wired"></i>
          </div>
          <h3 class="text-lg font-bold text-white mb-3">დიდი საზოგადოება</h3>
          <p class="text-sm text-slate-400 leading-relaxed">
            უნილაბი არ არის მხოლოდ სასწავლო ცენტრი. ეს არის IT ეკოსისტემა, სადაც კავშირებს ამყარებენ სტუდენტები, დამწყები დეველოპერები და წამყვანი კომპანიები.
          </p>
        </div>
      </div>
    </section>

    <!-- Detailed Modal Structure (Created dynamically when clicking 'Details') -->
    <div id="course-details-modal" class="fixed inset-0 z-50 hidden flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"></div>
  `;

  // Attach slider navigation listeners
  const slider = container.querySelector('#course-slider');
  const prevBtn = container.querySelector('#slider-prev-btn');
  const nextBtn = container.querySelector('#slider-next-btn');

  if (slider && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      slider.scrollBy({ left: -350, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      slider.scrollBy({ left: 350, behavior: 'smooth' });
    });
  }

  // Course Details Modal Logic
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

  // Attach dynamic details button listeners
  container.addEventListener('click', (e) => {
    // Check if clicked button is Details or Course Title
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
