// Unilab LMS - Student Dashboard (სტუდენტის სივრცე) Component

export function render(container, state, app) {
  const students = state.students;
  const courses = state.courses;
  const student = students.find(s => s.id === state.activeStudentId);

  if (!student) {
    container.innerHTML = `<div class="py-16 text-center text-red-500">სტუდენტის მონაცემები ვერ მოიძებნა</div>`;
    return;
  }

  // Local state for active course view inside student panel
  if (!window.activeStudentCourseId) {
    // Select first enrolled course
    window.activeStudentCourseId = student.registeredCourses[0] || 'dev-web';
  }

  const activeCourseId = window.activeStudentCourseId;
  const activeCourseObj = courses.find(c => c.id === activeCourseId);
  const activeProgress = student.courseProgress[activeCourseId] || { progress: 0, completedLessons: 0, totalLessons: 8, gradeAverage: 0 };

  // Filter homeworks for current course
  const courseHomeworks = student.homeworks.filter(hw => hw.courseId === activeCourseId);

  // Main render logic
  const drawDashboard = () => {
    container.innerHTML = `
      <!-- Header banner -->
      <section class="py-8 border-b border-slate-900 bg-slate-950/20">
        <div class="max-w-6xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="text-cyber-purple text-xs font-semibold uppercase tracking-wider mb-1">
              <span class="w-2 h-2 rounded-full bg-cyber-purple shadow-[0_0_8px_#b026ff] inline-block mr-1"></span>
              სტუდენტის კაბინეტი
            </div>
            <h1 class="text-2xl md:text-3xl font-extrabold text-white">${student.name}</h1>
            <p class="text-xs text-slate-400 font-mono mt-1">${student.email}</p>
          </div>

          <!-- Course Selector Dropdown -->
          <div class="flex items-center gap-3">
            <span class="text-xs text-slate-400">მიმდინარე კურსი:</span>
            <div class="relative">
              <select id="student-course-select" class="pl-4 pr-10 py-2 text-xs rounded-xl cyber-input appearance-none bg-[#13192b]">
                ${student.registeredCourses.map(rcId => {
                  const courseObj = courses.find(c => c.id === rcId);
                  return `<option value="${rcId}" ${rcId === activeCourseId ? 'selected' : ''}>${courseObj ? courseObj.title : rcId}</option>`;
                }).join('')}
              </select>
              <span class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-500">
                <i class="fas fa-chevron-down text-[10px]"></i>
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Columns Grid -->
      <section class="max-w-6xl mx-auto px-4 py-12 relative z-10 flex-grow">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- LEFT COLUMN: Progress & Homework Upload (8 cols) -->
          <div class="lg:col-span-8 flex flex-col gap-8">
            
            <!-- Progress Tracker Panel -->
            <div class="cyber-card p-6 rounded-2xl border border-cyber-purple/20">
              <h3 class="text-base font-bold text-white mb-6 flex items-center gap-2">
                <i class="fas fa-chart-line text-cyber-purple"></i> სწავლის პროგრესი
              </h3>

              <div class="flex flex-col gap-4">
                <!-- Progress Bar -->
                <div>
                  <div class="flex justify-between text-xs mb-2">
                    <span class="text-slate-400 font-semibold">დასრულებული პროგრამა</span>
                    <span class="text-cyber-purple font-bold font-mono">${activeProgress.progress}%</span>
                  </div>
                  <div class="w-full h-3 rounded-full bg-slate-900 overflow-hidden border border-slate-800 p-[1.5px]">
                    <div class="h-full rounded-full bg-gradient-to-r from-cyber-purple to-pink-500 shadow-glow-purple transition-all duration-1000" style="width: ${activeProgress.progress}%"></div>
                  </div>
                </div>

                <!-- Stats Counters Grid -->
                <div class="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-800/80 text-center">
                  <div>
                    <span class="text-[10px] text-slate-500 block uppercase tracking-wider mb-1">საშუალო ქულა</span>
                    <span class="text-base font-extrabold text-white font-mono">${activeProgress.gradeAverage > 0 ? activeProgress.gradeAverage.toFixed(1) : '—'}</span>
                  </div>
                  <div>
                    <span class="text-[10px] text-slate-500 block uppercase tracking-wider mb-1">ლექციები</span>
                    <span class="text-base font-semibold text-slate-200 font-mono">${activeProgress.completedLessons} / ${activeProgress.totalLessons}</span>
                  </div>
                  <div>
                    <span class="text-[10px] text-slate-500 block uppercase tracking-wider mb-1">სტატუსი</span>
                    <span class="text-[10px] px-2 py-1 rounded bg-cyber-purple/10 border border-cyber-purple/20 text-cyber-purple font-semibold">აქტიური</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Homework Upload section -->
            <div class="cyber-card p-6 rounded-2xl border border-slate-800">
              <h3 class="text-base font-bold text-white mb-4 flex items-center gap-2">
                <i class="fas fa-file-upload text-cyber-cyan"></i> დავალების ჩაბარება
              </h3>
              
              <!-- Simulated Upload Dropzone -->
              <div id="hw-dropzone" class="border-2 border-dashed border-slate-800 hover:border-cyber-cyan/40 bg-slate-950/20 rounded-xl p-8 text-center cursor-pointer transition-all duration-200 flex flex-col items-center">
                <i class="fas fa-cloud-upload-alt text-4xl text-slate-600 mb-3" id="upload-icon"></i>
                <h4 class="text-xs font-semibold text-slate-300 mb-1" id="upload-main-txt">დააწკაპუნეთ ან ჩააგდეთ ფაილი ასატვირთად</h4>
                <p class="text-[10px] text-slate-500" id="upload-sub-txt">მხარდაჭერილია ZIP, RAR, PDF (მაქს: 25MB)</p>
                <input id="hw-file-input" type="file" class="hidden">
              </div>

              <!-- Uploading progress panel (hidden initially) -->
              <div id="upload-progress-panel" class="hidden bg-slate-900 border border-slate-800 rounded-xl p-4 mt-4 flex flex-col gap-2">
                <div class="flex items-center justify-between text-xs">
                  <span class="text-slate-300 flex items-center gap-2"><i class="fas fa-spinner animate-spin text-cyber-cyan"></i> იტვირთება: <span id="upload-file-name" class="font-semibold truncate max-w-[150px]"></span></span>
                  <span class="font-mono text-cyber-cyan font-bold" id="upload-percent">0%</span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-slate-950 overflow-hidden">
                  <div id="upload-bar" class="h-full bg-cyber-cyan shadow-glow-cyan transition-all duration-100" style="width: 0%"></div>
                </div>
              </div>

              <!-- Homework list items -->
              <div class="mt-8">
                <h4 class="text-xs font-bold text-slate-400 mb-4 border-b border-slate-800 pb-2">ატვირთული დავალებები</h4>
                <div class="flex flex-col gap-3">
                  ${courseHomeworks.length === 0 ? `
                    <p class="text-xs text-slate-500 py-4 text-center">ამ კურსზე დავალებები ჯერ არ აგიტვირთავთ</p>
                  ` : courseHomeworks.map(hw => {
                    let statusBadge = "";
                    let hwBorder = "border-slate-800 bg-slate-900/20";
                    
                    if (hw.status === "შეფასებულია") {
                      statusBadge = `<span class="text-[9px] font-bold px-2 py-1 rounded bg-cyber-green/10 border border-cyber-green/20 text-cyber-green">შეფასებული: ${hw.grade}/10</span>`;
                      hwBorder = "border-cyber-green/10 hover:border-cyber-green/20";
                    } else if (hw.status === "გასასწორებელი") {
                      statusBadge = `<span class="text-[9px] font-bold px-2 py-1 rounded bg-red-500/10 border border-red-500/20 text-red-500">გასასწორებელი</span>`;
                      hwBorder = "border-red-500/10 hover:border-red-500/20";
                    } else {
                      statusBadge = `<span class="text-[9px] font-bold px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-500">გაგზავნილი</span>`;
                    }

                    return `
                      <div class="cyber-card p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${hwBorder}">
                        <div class="flex items-center gap-3">
                          <div class="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 text-xs">
                            <i class="far fa-file-archive"></i>
                          </div>
                          <div>
                            <h5 class="text-xs font-bold text-slate-200">${hw.title}</h5>
                            <div class="flex items-center gap-3 text-[10px] text-slate-500 mt-1">
                              <span><i class="far fa-calendar-alt text-slate-600 mr-0.5"></i> ${hw.date}</span>
                              <span class="truncate max-w-[100px]"><i class="fas fa-paperclip text-slate-600 mr-0.5"></i> ${hw.file}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div class="flex items-center justify-between md:justify-end gap-3">
                          ${statusBadge}
                          ${hw.feedback ? `
                            <button data-hw-feed-id="${hw.id}" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors duration-150 text-[10px]">
                              კომენტარი <i class="far fa-comment-dots text-[9px] ml-0.5"></i>
                            </button>
                          ` : ''}
                        </div>
                      </div>
                    `;
                  }).reverse().join('')}
                </div>
              </div>
            </div>

          </div>

          <!-- RIGHT COLUMN: Certificates & Syllabus info (4 cols) -->
          <div class="lg:col-span-4 flex flex-col gap-8">
            
            <!-- Certificates Viewer -->
            <div class="cyber-card p-6 rounded-2xl border border-slate-800">
              <h3 class="text-base font-bold text-white mb-6 flex items-center gap-2">
                <i class="fas fa-award text-cyber-green"></i> სერტიფიკატები
              </h3>

              <div class="flex flex-col gap-4">
                ${student.certificates.length === 0 ? `
                  <div class="text-center py-6 text-slate-500 border border-dashed border-slate-800 rounded-xl">
                    <i class="fas fa-ribbon text-3xl mb-2 text-slate-800"></i>
                    <p class="text-[10px]">სერტიფიკატები ჯერ არ გაქვთ მიღებული</p>
                  </div>
                ` : student.certificates.map(cert => `
                  <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyber-green/30 transition-all duration-300 flex items-center justify-between gap-4 group">
                    <div class="flex items-center gap-3">
                      <div class="w-8 h-8 rounded-lg bg-cyber-green/10 flex items-center justify-center text-cyber-green text-sm flex-shrink-0">
                        <i class="fas fa-medal"></i>
                      </div>
                      <div>
                        <h4 class="text-xs font-bold text-slate-200 line-clamp-1">${cert.title}</h4>
                        <span class="text-[9px] text-slate-500 block mt-0.5">${cert.date}</span>
                      </div>
                    </div>
                    
                    <button data-cert-id="${cert.id}" class="w-8 h-8 rounded bg-slate-800 hover:bg-cyber-green/10 border border-slate-700 hover:border-cyber-green/20 text-slate-400 hover:text-cyber-green transition-all duration-200 flex items-center justify-center group-hover:scale-105">
                      <i class="fas fa-eye text-xs"></i>
                    </button>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Syllabus checklist -->
            <div class="cyber-card p-6 rounded-2xl border border-slate-800 bg-[#13192b]/30">
              <h3 class="text-sm font-bold text-white mb-4"><i class="fas fa-list-ul text-cyber-cyan/80 mr-1.5"></i> კურსის გეგმა</h3>
              <div class="flex flex-col gap-3 text-xs text-slate-400">
                ${activeCourseObj ? activeCourseObj.syllabus.map((syl, i) => {
                  const isDone = i < activeProgress.completedLessons;
                  const icon = isDone ? 'fa-check-circle text-cyber-green' : 'fa-circle text-slate-800';
                  const opacity = isDone ? 'text-slate-300' : 'text-slate-500';

                  return `
                    <div class="flex items-start gap-2.5 py-1">
                      <i class="fas ${icon} text-sm mt-0.5"></i>
                      <span class="${opacity} leading-relaxed">${syl}</span>
                    </div>
                  `;
                }).join('') : '<p class="text-xs">კურსის სილაბუსი ვერ ჩაიტვირთა</p>'}
              </div>
            </div>

          </div>

        </div>
      </section>

      <!-- Dynamic Verifiable Georgian Certificate Modal Overlay (Loaded when click view) -->
      <div id="cert-details-modal" class="fixed inset-0 z-50 hidden flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"></div>
      
      <!-- Homework Feedback Modal Overlay (Loaded when click Comment) -->
      <div id="hw-feedback-modal" class="fixed inset-0 z-50 hidden flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"></div>
    `;

    // Dropdown course selector click
    const select = container.querySelector('#student-course-select');
    if (select) {
      select.addEventListener('change', (e) => {
        window.activeStudentCourseId = e.target.value;
        app.route(); // reload view
      });
    }

    // Homework Upload Simulation logic
    const dropzone = container.querySelector('#hw-dropzone');
    const fileInput = container.querySelector('#hw-file-input');
    const uploadProgress = container.querySelector('#upload-progress-panel');
    const uploadBar = container.querySelector('#upload-bar');
    const uploadPercent = container.querySelector('#upload-percent');
    const uploadFileName = container.querySelector('#upload-file-name');

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => {
        fileInput.click();
      });

      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          simulateUpload(file.name);
        }
      });
    }

    const simulateUpload = (fileName) => {
      // 1. Show upload progress, reset bar
      uploadProgress.classList.remove('hidden');
      uploadFileName.textContent = fileName;
      uploadPercent.textContent = "0%";
      uploadBar.style.width = "0%";

      let percent = 0;
      const interval = setInterval(() => {
        percent += Math.floor(Math.random() * 15) + 5;
        if (percent >= 100) {
          percent = 100;
          clearInterval(interval);
          
          // Complete Simulation after 200ms
          setTimeout(() => {
            // Save homework to global state
            const currentStudents = [...state.students];
            const activeMe = currentStudents.find(s => s.id === state.activeStudentId);
            if (activeMe) {
              const newHw = {
                id: `hw-${Date.now()}`,
                title: `${activeCourseObj ? activeCourseObj.syllabus[activeProgress.completedLessons] || "დამატებითი პრაქტიკული დავალება" : "ახალი დავალება"}`,
                courseId: activeCourseId,
                file: fileName,
                date: getCurrentDateString(),
                status: "გაგზავნილი",
                grade: null,
                feedback: null
              };
              
              activeMe.homeworks.push(newHw);
              app.updateStudents(currentStudents);
            }

            uploadProgress.classList.add('hidden');
            app.showToast("დავალება წარმატებით აიტვირთა და გაიგზავნა მენტორთან!", "success");
          }, 300);
        }

        uploadPercent.textContent = `${percent}%`;
        uploadBar.style.width = `${percent}%`;
      }, 150);
    };

    function getCurrentDateString() {
      const d = new Date();
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      return `${day}.${month}.${year}`;
    }

    // Modal view certificate logic
    const certModal = container.querySelector('#cert-details-modal');

    const openCertModal = (certId) => {
      const cert = student.certificates.find(c => c.id === certId);
      if (!cert) return;

      certModal.innerHTML = `
        <div class="relative w-full max-w-3xl bg-slate-900 border-4 border-double border-cyber-green rounded-3xl shadow-2xl p-8 md:p-12 text-center transform scale-95 opacity-0 transition-all duration-300 overflow-hidden">
          
          <!-- Cyber Grid Pattern Decorator in Certificate -->
          <div class="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

          <!-- Close Button -->
          <button id="cert-close-btn" class="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors duration-200 z-10">
            <i class="fas fa-times text-xl"></i>
          </button>

          <!-- Certificate Frame styling -->
          <div class="border border-cyber-green/20 p-6 md:p-10 rounded-2xl relative z-10">
            <div class="w-16 h-16 rounded-full bg-cyber-green/5 flex items-center justify-center text-cyber-green text-3xl mx-auto mb-6">
              <i class="fas fa-certificate animate-pulse"></i>
            </div>
            
            <p class="text-cyber-green text-xs font-bold uppercase tracking-widest mb-4">კიბერ-ლაბორატორია „უნილაბი“</p>
            <h2 class="text-3xl md:text-5xl font-extrabold text-white mb-6 font-serif">ს ერ ტ ი ფ ი კ ა ტ ი</h2>
            
            <p class="text-xs text-slate-400 mb-8 leading-relaxed">
              ეძლევა ილიას სახელმწიფო უნივერსიტეტის კიბერ-ლაბორატორიის მსმენელს:
            </p>

            <h3 class="text-2xl md:text-3xl font-bold text-white mb-2 underline decoration-cyber-green/40 underline-offset-8">${student.name}</h3>
            <p class="text-xs text-slate-500 mb-10">რომელმაც წარმატებით დაასრულა სასწავლო კურსი:</p>

            <h4 class="text-lg md:text-xl font-bold text-cyber-cyan mb-8">${cert.title}</h4>

            <!-- Stamp and Signatures Row -->
            <div class="grid grid-cols-2 gap-8 items-end max-w-lg mx-auto pt-6 border-t border-slate-800/80">
              <div class="text-left">
                <p class="text-[9px] text-slate-500">მენტორი</p>
                <div class="h-8 flex items-center text-xs font-serif italic text-slate-300">G. Nozadze</div>
                <div class="h-[1px] bg-slate-800 w-full mb-1"></div>
                <p class="text-[9px] text-slate-400 font-semibold">${activeCourseObj ? activeCourseObj.tutor : 'გიორგი ნოზაძე'}</p>
              </div>

              <div class="text-right flex flex-col items-end">
                <span class="text-[9px] text-slate-500">უნილაბის ხელმძღვანელი</span>
                <div class="h-8 flex items-center text-xs font-serif italic text-slate-300">S. Lominashvili</div>
                <div class="h-[1px] bg-slate-800 w-full mb-1"></div>
                <p class="text-[9px] text-slate-400 font-semibold">სანდრო ლომინაშვილი</p>
              </div>
            </div>

            <!-- Verification Metadata -->
            <div class="mt-12 flex flex-col md:flex-row items-center justify-between text-[9px] text-slate-500 gap-2 border-t border-slate-800/40 pt-4">
              <span>თარიღი: ${cert.date}</span>
              <span class="font-mono">კოდი: ${cert.code}</span>
              <span class="text-cyber-green font-semibold"><i class="fas fa-check-circle mr-0.5"></i> ვერიფიცირებული</span>
            </div>
          </div>
        </div>
      `;

      certModal.classList.remove('hidden');
      setTimeout(() => {
        const body = certModal.querySelector('div');
        body.classList.remove('scale-95', 'opacity-0');
      }, 50);

      // Close cert modal click
      const closeBtn = certModal.querySelector('#cert-close-btn');
      closeBtn.addEventListener('click', closeCert);
      
      certModal.addEventListener('click', (e) => {
        if (e.target === certModal) closeCert();
      });
    };

    const closeCert = () => {
      const body = certModal.querySelector('div');
      body.classList.add('scale-95', 'opacity-0');
      setTimeout(() => {
        certModal.classList.add('hidden');
      }, 300);
    };

    // Feedback Comments Modal Logic
    const feedbackModal = container.querySelector('#hw-feedback-modal');

    const openFeedbackModal = (hwId) => {
      const hw = student.homeworks.find(h => h.id === hwId);
      if (!hw) return;

      feedbackModal.innerHTML = `
        <div class="relative w-full max-w-md bg-[#13192b] border border-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 transform scale-95 opacity-0 transition-all duration-300">
          <!-- Close Button -->
          <button id="feed-close-btn" class="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors duration-200">
            <i class="fas fa-times text-xl"></i>
          </button>

          <div class="flex items-center gap-3 border-b border-slate-800/80 pb-4 mb-4">
            <div class="w-10 h-10 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center text-cyber-cyan text-sm">
              <i class="far fa-comments"></i>
            </div>
            <div>
              <p class="text-[10px] text-slate-500">მენტორის კომენტარი დავალებაზე</p>
              <h4 class="text-sm font-bold text-white">${hw.title}</h4>
            </div>
          </div>

          <div class="bg-slate-950/40 p-4 rounded-xl border border-slate-800 text-xs mb-6 flex flex-col gap-2">
            <div class="flex justify-between border-b border-slate-800/40 pb-1.5 mb-1.5 font-mono">
              <span class="text-slate-500">ქულა:</span>
              <span class="text-cyber-green font-bold text-sm">${hw.grade} / 10</span>
            </div>
            <p class="text-slate-300 leading-relaxed font-light">${hw.feedback || 'კომენტარი არ არის დატოვებული'}</p>
          </div>

          <button id="feed-close-ok-btn" class="w-full py-2.5 rounded-lg text-xs font-bold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 transition-all duration-200">
            გავიგე
          </button>
        </div>
      `;

      feedbackModal.classList.remove('hidden');
      setTimeout(() => {
        const body = feedbackModal.querySelector('div');
        body.classList.remove('scale-95', 'opacity-0');
      }, 50);

      // Close click events
      const closeBtn = feedbackModal.querySelector('#feed-close-btn');
      const closeOkBtn = feedbackModal.querySelector('#feed-close-ok-btn');
      
      const closeFeed = () => {
        const body = feedbackModal.querySelector('div');
        body.classList.add('scale-95', 'opacity-0');
        setTimeout(() => feedbackModal.classList.add('hidden'), 300);
      };

      [closeBtn, closeOkBtn].forEach(btn => btn.addEventListener('click', closeFeed));
      feedbackModal.addEventListener('click', (e) => {
        if (e.target === feedbackModal) closeFeed();
      });
    };

    // Attach dynamic click event triggers for certificates and comments
    container.addEventListener('click', (e) => {
      const viewCertBtn = e.target.closest('[data-cert-id]');
      if (viewCertBtn) {
        const certId = viewCertBtn.getAttribute('data-cert-id');
        openCertModal(certId);
        return;
      }

      const viewFeedBtn = e.target.closest('[data-hw-feed-id]');
      if (viewFeedBtn) {
        const hwId = viewFeedBtn.getAttribute('data-hw-feed-id');
        openFeedbackModal(hwId);
      }
    });
  };

  // Draw dashboard
  drawDashboard();
}
