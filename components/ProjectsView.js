// Unilab LMS - Student Portfolio (პროექტები) View Component

export function render(container, state, app) {
  const projects = state.projects;

  // Local state for tracking liked projects in current session
  if (!window.likedProjectsState) {
    window.likedProjectsState = {};
  }

  container.innerHTML = `
    <!-- Top Header -->
    <section class="py-12 border-b border-slate-900 bg-slate-950/20">
      <div class="max-w-6xl mx-auto px-4">
        <div class="text-cyber-purple text-xs font-semibold uppercase tracking-wider mb-2"><i class="fas fa-cubes mr-1"></i> სტუდენტური პორტფოლიო</div>
        <h1 class="text-3xl md:text-4xl font-extrabold text-white">სტუდენტების პროექტები</h1>
        <p class="text-xs text-slate-500 mt-2 max-w-xl leading-relaxed">
          გაეცანით ჩვენი მსმენელების მიერ შექმნილ ციფრულ პროდუქტებს. პროექტებზე სტუდენტები მუშაობდნენ ჯგუფურად, მენტორების ხელმძღვანელობით, ილიაუნის კიბერ-ლაბორატორიაში.
        </p>
      </div>
    </section>

    <!-- Projects Grid -->
    <section class="max-w-6xl mx-auto px-4 py-12 relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        ${projects.map(project => {
          const isLiked = window.likedProjectsState[project.id];
          const heartClass = isLiked ? 'fas fa-heart text-red-500 scale-110' : 'far fa-heart text-slate-400 hover:text-red-500';
          const heartGlow = isLiked ? 'shadow-glow-purple/20 border-red-500/20' : 'border-slate-800';

          return `
            <div class="cyber-card p-6 rounded-2xl border border-slate-800 flex flex-col justify-between group transition-all duration-300">
              <div>
                <!-- Project Image -->
                <div class="relative w-full h-56 rounded-xl overflow-hidden mb-5 border border-slate-800/80">
                  <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]">
                  <span class="absolute top-3 left-3 text-[9px] font-bold px-2 py-1 rounded bg-slate-950/80 border border-slate-800/80 text-cyber-cyan uppercase tracking-wider">
                    ${project.category}
                  </span>
                </div>

                <!-- Info Header -->
                <h3 class="text-xl font-bold text-white mb-3 hover:text-cyber-cyan transition-colors duration-150 cursor-pointer">
                  ${project.title}
                </h3>
                
                <p class="text-xs text-slate-400 leading-relaxed mb-6">
                  ${project.description}
                </p>
              </div>

              <!-- Metadata List -->
              <div>
                <div class="grid grid-cols-2 gap-3 py-3 border-t border-slate-800/80 mb-5 text-[11px] text-slate-400">
                  <div>
                    <span class="text-slate-500 block text-[9px] uppercase tracking-wider mb-0.5">ავტორები</span>
                    <span class="font-medium text-slate-200"><i class="fas fa-users text-cyber-purple/80 mr-1"></i> ${project.team}</span>
                  </div>
                  <div>
                    <span class="text-slate-500 block text-[9px] uppercase tracking-wider mb-0.5">ხელმძღვანელი</span>
                    <span class="font-medium text-slate-200"><i class="fas fa-user-tie text-cyber-cyan/80 mr-1"></i> ${project.tutor}</span>
                  </div>
                </div>

                <!-- Interactive Footer -->
                <div class="flex items-center justify-between border-t border-slate-800/40 pt-4">
                  <!-- Likes Counter -->
                  <button data-like-id="${project.id}" class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border text-xs font-semibold transition-all duration-300 ${heartGlow}">
                    <i class="${heartClass} transition-transform duration-200"></i>
                    <span class="text-slate-300 font-mono" id="likes-count-${project.id}">${project.likes}</span>
                  </button>

                  <a href="${project.link}" class="px-4 py-2 rounded-lg text-xs font-bold bg-[#13192b] border border-slate-800 hover:border-cyber-cyan/30 text-cyber-cyan hover:bg-slate-800 transition-all duration-200 flex items-center gap-1.5">
                    ნახვა <i class="fas fa-external-link-alt text-[9px]"></i>
                  </a>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;

  // Attach interactive like listener
  container.addEventListener('click', (e) => {
    const likeBtn = e.target.closest('[data-like-id]');
    if (!likeBtn) return;

    const projId = likeBtn.getAttribute('data-like-id');
    const project = projects.find(p => p.id === projId);
    if (!project) return;

    const likesTxt = container.querySelector(`#likes-count-${projId}`);
    const icon = likeBtn.querySelector('i');

    if (window.likedProjectsState[projId]) {
      // Unlike
      window.likedProjectsState[projId] = false;
      project.likes -= 1;
      likesTxt.textContent = project.likes;
      
      icon.className = "far fa-heart text-slate-400 hover:text-red-500 transition-transform duration-200";
      likeBtn.className = "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold transition-all duration-300";
      app.showToast("პროექტი ამოიშალა მოწონებულებიდან", "info");
    } else {
      // Like
      window.likedProjectsState[projId] = true;
      project.likes += 1;
      likesTxt.textContent = project.likes;
      
      icon.className = "fas fa-heart text-red-500 scale-125 transition-transform duration-200";
      likeBtn.className = "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-red-500/20 shadow-glow-purple/20 text-xs font-semibold transition-all duration-300";
      app.showToast("პროექტი მოწონებულია! მადლობა შეფასებისთვის", "success");
      
      // Animate heartbeat effect
      setTimeout(() => {
        icon.classList.remove('scale-125');
        icon.classList.add('scale-110');
      }, 200);
    }
  });
}
