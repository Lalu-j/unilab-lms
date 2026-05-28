// Unilab LMS - Lecturer Dashboard (ლექტორის სივრცე) Component

export function render(container, state, app) {
  const students = state.students;
  const courses = state.courses;

  // Local state for selected course in lecturer panel
  if (!window.activeLecturerCourseId) {
    window.activeLecturerCourseId = 'dev-web'; // default full-stack course
  }

  const activeCourseId = window.activeLecturerCourseId;
  const activeCourseObj = courses.find(c => c.id === activeCourseId);

  // Filter students enrolled in active course
  const courseStudents = students.filter(s => s.registeredCourses.includes(activeCourseId));

  // Find all pending homework submissions for this course across all students
  const pendingSubmissions = [];
  courseStudents.forEach(stud => {
    stud.homeworks.forEach(hw => {
      if (hw.courseId === activeCourseId) {
        pendingSubmissions.push({
          studentId: stud.id,
          studentName: stud.name,
          ...hw
        });
      }
    });
  });

  // Local state for materials uploaded during session
  if (!window.uploadedMaterials) {
    window.uploadedMaterials = {
      'dev-web': [
        { title: "Git-ის კონსპექტი დამწყებთათვის", type: "სლაიდი", link: "https://github.com/unilab", date: "16.04.2026" },
        { title: "Flexbox & Grid Cheat Sheet", type: "ბმული", link: "https://css-tricks.com", date: "02.05.2026" }
      ],
      'uiux-basics': [
        { title: "Design Thinking - კვლევის მეთოდები", type: "წიგნი", link: "https://figma.com", date: "20.04.2026" }
      ],
      'cyber-basics': [
        { title: "Linux Command Line Basics", type: "კოდი", link: "https://linux.org", date: "12.04.2026" }
      ]
    };
  }

  const materialsList = window.uploadedMaterials[activeCourseId] || [];

  const drawDashboard = () => {
    container.innerHTML = `
      <!-- Header Banner -->
      <section class="py-8 border-b border-slate-900 bg-slate-950/20">
        <div class="max-w-6xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="text-cyber-green text-xs font-semibold uppercase tracking-wider mb-1">
              <span class="w-2 h-2 rounded-full bg-cyber-green shadow-[0_0_8px_#00ff87] inline-block mr-1"></span>
              ლექტორის პორტალი
            </div>
            <h1 class="text-2xl md:text-3xl font-extrabold text-white">გიორგი ნოზაძე</h1>
            <p class="text-xs text-slate-400 font-mono mt-1">უფროსი მენტორი | g.nozadze@iliauni.edu.ge</p>
          </div>

          <!-- Course Selector -->
          <div class="flex items-center gap-3">
            <span class="text-xs text-slate-400">საკურსო ოთახი:</span>
            <div class="relative">
              <select id="lecturer-course-select" class="pl-4 pr-10 py-2 text-xs rounded-xl cyber-input appearance-none bg-[#13192b]">
                ${courses.map(c => `
                  <option value="${c.id}" ${c.id === activeCourseId ? 'selected' : ''}>${c.title}</option>
                `).join('')}
              </select>
              <span class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-500">
                <i class="fas fa-chevron-down text-[10px]"></i>
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Main Portal Grid -->
      <section class="max-w-6xl mx-auto px-4 py-12 relative z-10 flex-grow">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- LEFT COLUMN: Roster & Grading Panel (8 cols) -->
          <div class="lg:col-span-8 flex flex-col gap-8">
            
            <!-- Student Roster Table -->
            <div class="cyber-card p-6 rounded-2xl border border-slate-800">
              <h3 class="text-base font-bold text-white mb-6 flex items-center gap-2">
                <i class="fas fa-users-cog text-cyber-cyan"></i> სტუდენტების ჟურნალი
              </h3>

              <div class="overflow-x-auto w-full">
                <table class="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr class="border-b border-slate-800 text-slate-500 font-semibold">
                      <th class="pb-3 text-left">სტუდენტი</th>
                      <th class="pb-3 text-center">პროგრესი</th>
                      <th class="pb-3 text-center">საშ. ქულა</th>
                      <th class="pb-3 text-center">დავალებები</th>
                      <th class="pb-3 text-right">მართვა</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${courseStudents.length === 0 ? `
                      <tr>
                        <td colspan="5" class="text-center py-8 text-slate-500">ამ კურსზე სტუდენტები ჯერ არ არიან რეგისტრირებული</td>
                      </tr>
                    ` : courseStudents.map(stud => {
                      const prog = stud.courseProgress[activeCourseId] || { progress: 0, gradeAverage: 0 };
                      const hwDone = stud.homeworks.filter(h => h.courseId === activeCourseId && h.status === 'შეფასებულია').length;
                      const hwTotal = stud.homeworks.filter(h => h.courseId === activeCourseId).length;

                      return `
                        <tr class="border-b border-slate-900/60 hover:bg-slate-900/25 transition-colors duration-150">
                          <td class="py-4">
                            <div class="flex items-center gap-2.5">
                              <div class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-cyber-cyan font-bold">
                                ${stud.name.substring(0, 1)}
                              </div>
                              <div>
                                <p class="font-bold text-slate-200">${stud.name}</p>
                                <p class="text-[9px] text-slate-500 font-mono truncate max-w-[130px] md:max-w-none">${stud.email}</p>
                              </div>
                            </div>
                          </td>
                          <td class="py-4 text-center">
                            <div class="inline-flex items-center gap-2">
                              <div class="w-16 h-1.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800 p-[0.5px]">
                                <div class="h-full rounded-full bg-cyber-cyan" style="width: ${prog.progress}%"></div>
                              </div>
                              <span class="font-bold font-mono text-slate-300 text-[10px]">${prog.progress}%</span>
                            </div>
                          </td>
                          <td class="py-4 text-center font-bold font-mono text-white">
                            ${prog.gradeAverage > 0 ? prog.gradeAverage.toFixed(1) : '—'}
                          </td>
                          <td class="py-4 text-center font-mono text-slate-400">
                            ${hwDone} / ${hwTotal}
                          </td>
                          <td class="py-4 text-right">
                            <button data-student-detail-id="${stud.id}" class="px-2.5 py-1.5 rounded bg-slate-900 border border-slate-800 hover:border-cyber-cyan/30 text-cyber-cyan hover:bg-slate-800 transition-all duration-200 text-[10px]">
                              ნახვა
                            </button>
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Grading Panel Box (Submitted Homeworks) -->
            <div class="cyber-card p-6 rounded-2xl border border-cyber-green/20">
              <h3 class="text-base font-bold text-white mb-6 flex items-center gap-2">
                <i class="fas fa-clipboard-check text-cyber-green"></i> დავალებების შეფასება
              </h3>

              <div class="flex flex-col gap-3">
                ${pendingSubmissions.length === 0 ? `
                  <p class="text-xs text-slate-500 py-6 text-center">შესაფასებელი დავალებები ამ ეტაპზე არ არის</p>
                ` : pendingSubmissions.map(sub => {
                  const isGraded = sub.status === 'შეფასებულია';
                  const cardBorder = isGraded ? 'border-slate-900 bg-slate-900/10' : 'border-cyber-green/10 bg-cyber-green/5 shadow-glow-green/2';
                  
                  return `
                    <div class="cyber-card p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${cardBorder}">
                      <div>
                        <div class="flex items-center gap-2 mb-1.5">
                          <span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 font-mono">${sub.date}</span>
                          <span class="text-xs font-semibold text-slate-300">${sub.studentName}</span>
                        </div>
                        <h4 class="text-xs font-bold text-white">${sub.title}</h4>
                        <p class="text-[9px] text-slate-500 font-mono mt-1"><i class="fas fa-paperclip mr-1 text-[8px]"></i> ${sub.file}</p>
                      </div>

                      <div class="flex items-center justify-between md:justify-end gap-3">
                        ${isGraded 
                          ? `<span class="text-[10px] font-bold text-cyber-green bg-cyber-green/10 border border-cyber-green/20 px-2.5 py-1 rounded">შეფასებულია: ${sub.grade}/10</span>`
                          : `<span class="text-[10px] font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded">მოლოდინი</span>`
                        }
                        <button data-grade-hw-id="${sub.id}" data-grade-stud-id="${sub.studentId}" class="px-3 py-1.5 rounded text-[10px] font-bold bg-gradient-to-r from-cyber-green to-emerald-600 text-white shadow-glow-green/10 hover:scale-102 transition-all duration-200">
                          ${isGraded ? 'რედაქტირება' : 'შეფასება'}
                        </button>
                      </div>
                    </div>
                  `;
                }).reverse().join('')}
              </div>
            </div>

          </div>

          <!-- RIGHT COLUMN: Material Uploader & Materials List (4 cols) -->
          <div class="lg:col-span-4 flex flex-col gap-8">
            
            <!-- Materials Uploader form -->
            <div class="cyber-card p-6 rounded-2xl border border-slate-800">
              <h3 class="text-sm font-bold text-white mb-4"><i class="fas fa-cloud-upload-alt text-cyber-cyan mr-1.5"></i> მასალის ატვირთვა</h3>
              
              <form id="material-upload-form" class="flex flex-col gap-4">
                <div class="flex flex-col gap-1">
                  <label for="mat-title" class="text-[10px] font-semibold text-slate-400">სათაური <span class="text-red-500">*</span></label>
                  <input id="mat-title" type="text" placeholder="მაგ: React Hooks სლაიდები" class="w-full px-3 py-2 text-[11px] rounded-lg cyber-input" required>
                </div>

                <div class="grid grid-cols-2 gap-3">
                  <div class="flex flex-col gap-1">
                    <label for="mat-type" class="text-[10px] font-semibold text-slate-400">ტიპი <span class="text-red-500">*</span></label>
                    <select id="mat-type" class="w-full px-3 py-2 text-[11px] rounded-lg cyber-input bg-[#0f172a]/60" required>
                      <option value="სლაიდი">სლაიდი</option>
                      <option value="ბმული">ბმული</option>
                      <option value="წიგნი">წიგნი</option>
                      <option value="კოდი">კოდი</option>
                    </select>
                  </div>

                  <div class="flex flex-col gap-1">
                    <label for="mat-date" class="text-[10px] font-semibold text-slate-400">თარიღი <span class="text-red-500">*</span></label>
                    <input id="mat-date" type="text" value="${getCurrentDateString()}" class="w-full px-3 py-2 text-[11px] rounded-lg cyber-input" required>
                  </div>
                </div>

                <div class="flex flex-col gap-1">
                  <label for="mat-link" class="text-[10px] font-semibold text-slate-400">ბმული (Github / Drive) <span class="text-red-500">*</span></label>
                  <input id="mat-link" type="url" placeholder="https://example.com" class="w-full px-3 py-2 text-[11px] rounded-lg cyber-input" required>
                </div>

                <button type="submit" class="w-full py-2.5 rounded-lg text-xs font-bold text-white bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyber-cyan hover:border-cyber-cyan/30 transition-all duration-200">
                  მასალის დამატება
                </button>
              </form>
            </div>

            <!-- Uploaded Materials List -->
            <div class="cyber-card p-6 rounded-2xl border border-slate-800 bg-[#13192b]/30">
              <h3 class="text-sm font-bold text-white mb-4"><i class="fas fa-folder-open text-slate-400 mr-1.5"></i> კურსის მასალები</h3>
              <div class="flex flex-col gap-3">
                ${materialsList.length === 0 ? `
                  <p class="text-xs text-slate-500 py-4 text-center">მასალები ჯერ არ აგიტვირთავთ</p>
                ` : materialsList.map(mat => {
                  let badge = "bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/20";
                  if (mat.type === 'ბმული') badge = "bg-cyber-purple/10 text-cyber-purple border-cyber-purple/20";
                  if (mat.type === 'წიგნი') badge = "bg-cyber-green/10 text-cyber-green border-cyber-green/20";
                  if (mat.type === 'კოდი') badge = "bg-amber-500/10 text-amber-500 border-amber-500/20";

                  return `
                    <div class="p-3 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <h4 class="font-bold text-slate-200 line-clamp-1">${mat.title}</h4>
                        <div class="flex items-center gap-2 mt-1">
                          <span class="text-[9px] px-1.5 py-0.5 rounded border ${badge}">${mat.type}</span>
                          <span class="text-[9px] text-slate-500">${mat.date}</span>
                        </div>
                      </div>
                      <a href="${mat.link}" target="_blank" class="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center">
                        <i class="fas fa-external-link-alt text-[9px]"></i>
                      </a>
                    </div>
                  `;
                }).reverse().join('')}
              </div>
            </div>

          </div>

        </div>
      </section>

      <!-- Student Detail Full Roster Modal -->
      <div id="student-detail-modal" class="fixed inset-0 z-50 hidden flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"></div>

      <!-- Grading Assignment Modal Panel -->
      <div id="grading-assignment-modal" class="fixed inset-0 z-50 hidden flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"></div>
    `;

    // Course Selector event
    const select = container.querySelector('#lecturer-course-select');
    if (select) {
      select.addEventListener('change', (e) => {
        window.activeLecturerCourseId = e.target.value;
        app.route();
      });
    }

    // Materials Uploader Form Submit
    const matForm = container.querySelector('#material-upload-form');
    if (matForm) {
      matForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const titleVal = container.querySelector('#mat-title').value;
        const typeVal = container.querySelector('#mat-type').value;
        const dateVal = container.querySelector('#mat-date').value;
        const linkVal = container.querySelector('#mat-link').value;

        // PUSH to local material tracker
        if (!window.uploadedMaterials[activeCourseId]) {
          window.uploadedMaterials[activeCourseId] = [];
        }

        window.uploadedMaterials[activeCourseId].push({
          title: titleVal,
          type: typeVal,
          date: dateVal,
          link: linkVal
        });

        app.showToast("ახალი სასწავლო მასალა წარმატებით დაემატა სილაბუსში!", "success");
        app.route(); // reload view
      });
    }

    // Modal Student Detail Full Table list
    const rosterModal = container.querySelector('#student-detail-modal');

    const openRosterModal = (studId) => {
      const stud = courseStudents.find(s => s.id === studId);
      if (!stud) return;

      const prog = stud.courseProgress[activeCourseId] || { progress: 0, gradeAverage: 0 };
      const studHomeworks = stud.homeworks.filter(h => h.courseId === activeCourseId);

      rosterModal.innerHTML = `
        <div class="relative w-full max-w-xl bg-[#13192b] border border-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto transform scale-95 opacity-0 transition-all duration-300">
          <!-- Close Button -->
          <button id="roster-close-btn" class="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors duration-200">
            <i class="fas fa-times text-xl"></i>
          </button>

          <h3 class="text-lg font-bold text-white mb-1">${stud.name}</h3>
          <p class="text-xs text-slate-400 font-mono mb-4 border-b border-slate-800 pb-3">${stud.email}</p>

          <!-- Core stats grid -->
          <div class="grid grid-cols-3 gap-4 mb-6 text-center text-xs">
            <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-850">
              <span class="text-[9px] text-slate-500 block uppercase mb-1">საშუალო ქულა</span>
              <span class="text-base font-extrabold text-white font-mono">${prog.gradeAverage > 0 ? prog.gradeAverage.toFixed(1) : '—'}</span>
            </div>
            <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-850">
              <span class="text-[9px] text-slate-500 block uppercase mb-1">პროგრესი</span>
              <span class="text-base font-extrabold text-cyber-cyan font-mono">${prog.progress}%</span>
            </div>
            <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-850">
              <span class="text-[9px] text-slate-500 block uppercase mb-1">კურსი</span>
              <span class="text-[10px] px-1.5 py-0.5 rounded bg-cyber-purple/10 border border-cyber-purple/20 text-cyber-purple font-semibold mt-1 inline-block truncate max-w-[80px]">${activeCourseObj ? activeCourseObj.title : 'IT'}</span>
            </div>
          </div>

          <h4 class="text-xs font-bold text-slate-300 mb-3"><i class="fas fa-folder-open mr-1 text-slate-500"></i> სტუდენტის დავალებები</h4>
          <div class="flex flex-col gap-2 max-h-60 overflow-y-auto">
            ${studHomeworks.length === 0 ? `
              <p class="text-xs text-slate-500 py-4 text-center">დავალებები არ არის ატვირთული</p>
            ` : studHomeworks.map(hw => {
              const graded = hw.status === 'შეფასებულია';
              const badge = graded 
                ? `<span class="text-[9px] font-bold text-cyber-green bg-cyber-green/10 border border-cyber-green/20 px-2 py-0.5 rounded">შეფასდა: ${hw.grade}</span>`
                : `<span class="text-[9px] font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">მოლოდინი</span>`;

              return `
                <div class="p-3 rounded-lg bg-slate-900/40 border border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <h5 class="font-bold text-slate-200">${hw.title}</h5>
                    <p class="text-[9px] text-slate-500 font-mono mt-0.5">${hw.date} | ${hw.file}</p>
                  </div>
                  <div class="flex items-center gap-2">
                    ${badge}
                    ${!graded ? `<button data-roster-grade-hw-id="${hw.id}" data-roster-grade-stud-id="${stud.id}" class="px-2 py-1 bg-cyber-green hover:bg-emerald-600 rounded text-[9px] font-bold text-white transition-all duration-150">შეფასება</button>` : ''}
                  </div>
                </div>
              `;
            }).reverse().join('')}
          </div>
        </div>
      `;

      rosterModal.classList.remove('hidden');
      setTimeout(() => {
        const body = rosterModal.querySelector('div');
        body.classList.remove('scale-95', 'opacity-0');
      }, 50);

      // Close events
      const closeBtn = rosterModal.querySelector('#roster-close-btn');
      const closeRoster = () => {
        const body = rosterModal.querySelector('div');
        body.classList.add('scale-95', 'opacity-0');
        setTimeout(() => rosterModal.classList.add('hidden'), 300);
      };

      closeBtn.addEventListener('click', closeRoster);
      rosterModal.addEventListener('click', (e) => {
        if (e.target === rosterModal) closeRoster();
      });

      // Quick roster grade click
      rosterModal.addEventListener('click', (e) => {
        const targetBtn = e.target.closest('[data-roster-grade-hw-id]');
        if (targetBtn) {
          const hwId = targetBtn.getAttribute('data-roster-grade-hw-id');
          const studId = targetBtn.getAttribute('data-roster-grade-stud-id');
          closeRoster();
          setTimeout(() => openGradingModal(hwId, studId), 350);
        }
      });
    };

    // Modal Grading Panel (assigning grades 1-10)
    const gradingModal = container.querySelector('#grading-assignment-modal');

    const openGradingModal = (hwId, studId) => {
      const stud = courseStudents.find(s => s.id === studId);
      if (!stud) return;

      const hw = stud.homeworks.find(h => h.id === hwId);
      if (!hw) return;

      const activeGrade = hw.grade || 10;
      const scores = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

      gradingModal.innerHTML = `
        <div class="relative w-full max-w-md bg-[#13192b] border border-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 transform scale-95 opacity-0 transition-all duration-300">
          <!-- Close Button -->
          <button id="grade-close-btn" class="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors duration-200">
            <i class="fas fa-times text-xl"></i>
          </button>

          <div class="flex items-center gap-3 border-b border-slate-800/80 pb-4 mb-5">
            <div class="w-10 h-10 rounded-full bg-cyber-green/10 border border-cyber-green/20 flex items-center justify-center text-cyber-green text-sm">
              <i class="fas fa-graduation-cap"></i>
            </div>
            <div>
              <p class="text-[10px] text-slate-500">დავალების შეფასება & ანალიზი</p>
              <h4 class="text-sm font-bold text-white">${stud.name}</h4>
            </div>
          </div>

          <!-- File details card -->
          <div class="bg-slate-900/60 border border-slate-800/60 p-4 rounded-xl text-xs mb-6 flex flex-col gap-2 font-mono">
            <div class="flex justify-between">
              <span class="text-slate-500">დავალება:</span>
              <span class="text-slate-200 font-bold truncate max-w-[170px]">${hw.title}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">ფაილი:</span>
              <span class="text-cyber-cyan truncate max-w-[170px]"><i class="fas fa-paperclip mr-0.5 text-[10px]"></i> ${hw.file}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-500">თარიღი:</span>
              <span class="text-slate-200">${hw.date}</span>
            </div>
          </div>

          <form id="grading-submit-form" class="flex flex-col gap-5">
            <!-- 1-10 Scale click grid -->
            <div class="flex flex-col gap-1.5">
              <label class="text-[11px] font-bold text-slate-300">შეფასების ქულა (1 - 10) <span class="text-red-500">*</span></label>
              <div class="grid grid-cols-5 gap-2" id="score-btn-container">
                ${scores.map(s => {
                  const activeClass = s === activeGrade 
                    ? 'bg-cyber-green text-[#0b0f19] font-bold shadow-glow-green border-cyber-green' 
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700';
                  
                  return `
                    <button type="button" data-score="${s}" class="py-2 rounded-lg border text-xs transition-all duration-150 ${activeClass}">
                      ${s}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Feedback comment -->
            <div class="flex flex-col gap-1.5">
              <label for="grade-feedback" class="text-[11px] font-bold text-slate-300">მენტორის კომენტარი / განხილვა <span class="text-red-500">*</span></label>
              <textarea id="grade-feedback" rows="3" placeholder="შეიყვანეთ დეტალური შეფასება (მაგ: საუკეთესო ნამუშევარია...)" class="w-full p-3 text-xs rounded-xl cyber-input resize-none" required>${hw.feedback || ''}</textarea>
            </div>

            <button type="submit" class="w-full py-3.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyber-green to-emerald-600 shadow-glow-green/10 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-1.5">
              <i class="fas fa-check-circle"></i> შეფასების დადასტურება
            </button>
          </form>
        </div>
      `;

      gradingModal.classList.remove('hidden');
      setTimeout(() => {
        const body = gradingModal.querySelector('div');
        body.classList.remove('scale-95', 'opacity-0');
      }, 50);

      // Score picker logic
      let selectedScore = activeGrade;
      const scoreContainer = gradingModal.querySelector('#score-btn-container');
      const scoreButtons = scoreContainer.querySelectorAll('button[data-score]');
      
      scoreButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          scoreButtons.forEach(b => {
            b.className = "py-2 rounded-lg border text-xs transition-all duration-150 bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700";
          });
          selectedScore = Number(btn.getAttribute('data-score'));
          btn.className = "py-2 rounded-lg border text-xs transition-all duration-150 bg-cyber-green text-[#0b0f19] font-bold shadow-glow-green border-cyber-green";
        });
      });

      // Close event
      const closeBtn = gradingModal.querySelector('#grade-close-btn');
      const closeGrade = () => {
        const body = gradingModal.querySelector('div');
        body.classList.add('scale-95', 'opacity-0');
        setTimeout(() => gradingModal.classList.add('hidden'), 300);
      };

      closeBtn.addEventListener('click', closeGrade);
      gradingModal.addEventListener('click', (e) => {
        if (e.target === gradingModal) closeGrade();
      });

      // Submit grade
      const submitForm = gradingModal.querySelector('#grading-submit-form');
      submitForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const feedbackVal = gradingModal.querySelector('#grade-feedback').value;

        // 1. Update homework details in student object
        const updatedStudents = [...students];
        const activeStud = updatedStudents.find(s => s.id === studId);
        if (activeStud) {
          const activeHw = activeStud.homeworks.find(h => h.id === hwId);
          if (activeHw) {
            activeHw.status = "შეფასებულია";
            activeHw.grade = selectedScore;
            activeHw.feedback = feedbackVal;
          }

          // 2. Recalculate Course Progress & average GPA
          const courseHws = activeStud.homeworks.filter(h => h.courseId === activeCourseId);
          const gradedHws = courseHws.filter(h => h.status === 'შეფასებულია');
          
          let totalGrade = 0;
          gradedHws.forEach(h => totalGrade += h.grade);
          
          const gpa = gradedHws.length > 0 ? totalGrade / gradedHws.length : 0;
          const completedLessons = gradedHws.length;
          const totalLessons = 8;
          const progressPercent = Math.min(Math.floor((completedLessons / totalLessons) * 100), 100);

          // Update progress record
          activeStud.courseProgress[activeCourseId] = {
            progress: progressPercent,
            completedLessons: completedLessons,
            totalLessons: totalLessons,
            gradeAverage: gpa
          };

          // If course is fully completed (progress is 100) and no certificate exists, award one dynamically!
          if (progressPercent === 100) {
            const hasCert = activeStud.certificates.some(c => c.title === activeCourseObj.title);
            if (!hasCert) {
              const codeString = `UL-${activeCourseObj.id.toUpperCase()}-${Date.now().toString().substring(7)}`;
              activeStud.certificates.push({
                id: `cert-${Date.now()}`,
                title: activeCourseObj.title,
                date: getCurrentDateString(),
                code: codeString
              });
              app.showToast(`გილოცავთ! სტუდენტმა წარმატებით დაასრულა კურსი. გაიცა სერტიფიკატი კოდით: ${codeString}`, "success");
            }
          }

          app.updateStudents(updatedStudents);
        }

        closeGrade();
        app.showToast("დავალება წარმატებით შეფასდა და ქულები შევიდა ჟურნალში!", "success");
      });
    };

    // Attach click events to buttons
    container.addEventListener('click', (e) => {
      // Manage student roster detail click
      const rDetailBtn = e.target.closest('[data-student-detail-id]');
      if (rDetailBtn) {
        const studId = rDetailBtn.getAttribute('data-student-detail-id');
        openRosterModal(studId);
        return;
      }

      // Grade homework click
      const gradeBtn = e.target.closest('[data-grade-hw-id]');
      if (gradeBtn) {
        const hwId = gradeBtn.getAttribute('data-grade-hw-id');
        const studId = gradeBtn.getAttribute('data-grade-stud-id');
        openGradingModal(hwId, studId);
      }
    });

  };

  function getCurrentDateString() {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}.${month}.${year}`;
  }

  // Draw portal
  drawDashboard();
}
