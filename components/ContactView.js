// Unilab LMS - Contact & Course Registration (კონტაქტი) View Component

export function render(container, state, app) {
  const courses = state.courses;

  container.innerHTML = `
    <!-- Top Header -->
    <section class="py-12 border-b border-slate-900 bg-slate-950/20">
      <div class="max-w-6xl mx-auto px-4">
        <div class="text-cyber-cyan text-xs font-semibold uppercase tracking-wider mb-2"><i class="fas fa-paper-plane mr-1"></i> კომუნიკაცია</div>
        <h1 class="text-3xl md:text-4xl font-extrabold text-white">რეგისტრაცია & კონტაქტი</h1>
        <p class="text-xs text-slate-500 mt-2 max-w-xl leading-relaxed">
          გაქვთ კითხვები კურსებთან დაკავშირებით, თუ გსურთ ინოვაციურ კიბერ-ლაბორატორიაში გაწევრიანება? შეავსეთ ფორმა და ჩვენი ადმინისტრაცია უმოკლეს დროში დაგიკავშირდებათ.
        </p>
      </div>
    </section>

    <!-- Main Form Layout -->
    <section class="max-w-6xl mx-auto px-4 py-12 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <!-- Info Column -->
        <div class="lg:col-span-5 flex flex-col justify-between gap-8">
          <div class="flex flex-col gap-6">
            <h2 class="text-xl md:text-2xl font-extrabold text-white">საკონტაქტო ინფორმაცია</h2>
            
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-lg bg-cyber-cyan/15 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan flex-shrink-0">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <p class="text-xs text-slate-500">მისამართი</p>
                <p class="text-sm font-medium text-slate-200 mt-0.5">ქ. თბილისი, ჩოლოყაშვილის გამზ. 3/5, ილიას სახელმწიფო უნივერსიტეტი, E კორპუსი</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-lg bg-cyber-purple/15 border border-cyber-purple/30 flex items-center justify-center text-cyber-purple flex-shrink-0">
                <i class="fas fa-envelope"></i>
              </div>
              <div>
                <p class="text-xs text-slate-500">ელ-ფოსტა</p>
                <p class="text-sm font-medium text-slate-200 mt-0.5">unilab@iliauni.edu.ge</p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-lg bg-cyber-green/15 border border-cyber-green/30 flex items-center justify-center text-cyber-green flex-shrink-0">
                <i class="fas fa-phone-alt"></i>
              </div>
              <div>
                <p class="text-xs text-slate-500">ტელეფონი</p>
                <p class="text-sm font-medium text-slate-200 mt-0.5">+995 322 22 00 00 (შიდა: 405)</p>
              </div>
            </div>
          </div>

          <!-- Laboratory Banner Grid Decoration -->
          <div class="cyber-card p-6 rounded-2xl border border-slate-800 bg-[#13192b]/40 relative overflow-hidden hidden lg:block">
            <div class="absolute -right-10 -bottom-10 text-9xl text-slate-800/10">
              <i class="fas fa-terminal"></i>
            </div>
            <h3 class="text-sm font-bold text-white mb-2">სწრაფი წვდომა ლაბორატორიასთან</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              რეგისტრაციის შემდგომ თქვენ მოგეცემათ უნიკალური შესაძლებლობა ჩაერთოთ შიდა პროექტებში და გაიაროთ სრული პრაქტიკა.
            </p>
          </div>
        </div>

        <!-- Form Column -->
        <div class="lg:col-span-7">
          <div class="cyber-card p-8 rounded-2xl border border-slate-800 bg-[#13192b]/80">
            <h2 class="text-xl font-bold text-white mb-6 flex items-center gap-2"><i class="fas fa-edit text-cyber-cyan"></i> სარეგისტრაციო ფორმა</h2>
            
            <form id="contact-registration-form" class="flex flex-col gap-6" novalidate>
              <!-- Name & Surname Input -->
              <div class="flex flex-col gap-1.5">
                <label for="contact-name" class="text-xs font-semibold text-slate-300">სახელი და გვარი <span class="text-red-500">*</span></label>
                <div class="relative">
                  <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <i class="fas fa-user text-xs"></i>
                  </span>
                  <input id="contact-name" type="text" placeholder="მაგ: გიორგი ბაქრაძე" class="w-full pl-9 pr-4 py-3 text-xs rounded-xl cyber-input">
                </div>
                <p id="error-name" class="text-[10px] text-red-500 mt-1 hidden"></p>
              </div>

              <!-- Phone Input -->
              <div class="flex flex-col gap-1.5">
                <label for="contact-phone" class="text-xs font-semibold text-slate-300">ტელეფონის ნომერი <span class="text-red-500">*</span></label>
                <div class="relative">
                  <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <i class="fas fa-phone-alt text-xs"></i>
                  </span>
                  <input id="contact-phone" type="text" placeholder="მაგ: 599 12 34 56 ან +995..." class="w-full pl-9 pr-4 py-3 text-xs rounded-xl cyber-input">
                </div>
                <p id="error-phone" class="text-[10px] text-red-500 mt-1 hidden"></p>
              </div>

              <!-- Email Input -->
              <div class="flex flex-col gap-1.5">
                <label for="contact-email" class="text-xs font-semibold text-slate-300">ელ-ფოსტა <span class="text-red-500">*</span></label>
                <div class="relative">
                  <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <i class="fas fa-envelope text-xs"></i>
                  </span>
                  <input id="contact-email" type="email" placeholder="მაგ: g.bakradze@example.com" class="w-full pl-9 pr-4 py-3 text-xs rounded-xl cyber-input">
                </div>
                <p id="error-email" class="text-[10px] text-red-500 mt-1 hidden"></p>
              </div>

              <!-- Course Selection -->
              <div class="flex flex-col gap-1.5">
                <label for="contact-course-select" class="text-xs font-semibold text-slate-300">სასურველი კურსი <span class="text-red-500">*</span></label>
                <div class="relative">
                  <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <i class="fas fa-graduation-cap text-xs"></i>
                  </span>
                  <select id="contact-course-select" class="w-full pl-9 pr-4 py-3 text-xs rounded-xl cyber-input appearance-none bg-[#0f172a]/60">
                    <option value="" disabled selected>აირჩიეთ სასწავლო პროგრამა...</option>
                    ${courses.map(course => `
                      <option value="${course.id}">${course.title} (ფასი: ${course.price} ₾)</option>
                    `).join('')}
                  </select>
                  <span class="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-500">
                    <i class="fas fa-chevron-down text-xs"></i>
                  </span>
                </div>
                <p id="error-course" class="text-[10px] text-red-500 mt-1 hidden"></p>
              </div>

              <!-- Message Textarea (Optional) -->
              <div class="flex flex-col gap-1.5">
                <label for="contact-msg" class="text-xs font-semibold text-slate-300">დამატებითი კითხვები / კომენტარი (არასავალდებულო)</label>
                <textarea id="contact-msg" rows="3" placeholder="მოგვწერეთ ნებისმიერი კითხვა..." class="w-full p-4 text-xs rounded-xl cyber-input resize-none"></br></textarea>
              </div>

              <!-- Submit Button -->
              <button type="submit" class="w-full py-3.5 mt-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyber-cyan to-cyber-purple shadow-glow-cyan/20 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2">
                <i class="fas fa-paper-plane"></i> რეგისტრაციის გაგზავნა
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Success Modal Popup -->
    <div id="success-modal" class="fixed inset-0 z-50 hidden flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div class="relative w-full max-w-md bg-[#13192b] border border-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 text-center transform scale-95 opacity-0 transition-all duration-300">
        <div class="w-16 h-16 rounded-full bg-cyber-green/10 border border-cyber-green/30 text-cyber-green text-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-green/10 animate-bounce">
          <i class="fas fa-check"></i>
        </div>
        
        <h2 class="text-xl md:text-2xl font-extrabold text-white mb-2">რეგისტრაცია წარმატებულია!</h2>
        <p class="text-xs text-slate-400 leading-relaxed mb-6">
          თქვენი მონაცემები წარმატებით შემოწმდა და გადაიგზავნა ლაბორატორიის ბაზაში.
        </p>

        <!-- Ticket Card Summarized -->
        <div class="bg-slate-900/60 border border-slate-800/80 p-4 rounded-xl text-left text-xs mb-6 flex flex-col gap-2 font-mono">
          <div class="flex justify-between border-b border-slate-800/60 pb-1.5">
            <span class="text-slate-500">სტუდენტი:</span>
            <span class="text-slate-200 font-semibold" id="ticket-name"></span>
          </div>
          <div class="flex justify-between border-b border-slate-800/60 pb-1.5">
            <span class="text-slate-500">ტელეფონი:</span>
            <span class="text-slate-200 font-semibold" id="ticket-phone"></span>
          </div>
          <div class="flex justify-between border-b border-slate-800/60 pb-1.5">
            <span class="text-slate-500">კურსი:</span>
            <span class="text-cyber-cyan font-semibold truncate max-w-[200px]" id="ticket-course"></span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">თარიღი:</span>
            <span class="text-slate-200 font-semibold">${getCurrentDateString()}</span>
          </div>
        </div>

        <!-- Simulator Hook Option -->
        <div class="bg-cyber-purple/10 border border-cyber-purple/20 p-4 rounded-xl mb-6 text-left">
          <h4 class="text-xs font-bold text-cyber-purple flex items-center gap-1.5 mb-1">
            <i class="fas fa-magic"></i> LMS სიმულატორის ოფცია:
          </h4>
          <p class="text-[10px] text-slate-400 leading-normal">
            გსურთ, რომ სისტემამ ავტომატურად ჩაგრიცხოთ ამ კურსზე და გადაგიყვანოთ **სტუდენტის კაბინეტში** (LMS-ში) ამ დავალების შესამოწმებლად?
          </p>
        </div>

        <div class="flex flex-col gap-2">
          <button id="success-enroll-btn" class="w-full py-3 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-cyber-purple to-pink-600 shadow-glow-purple flex items-center justify-center gap-1.5">
            <i class="fas fa-user-graduate"></i> კი, გადამიყვანე LMS-ში
          </button>
          <button id="success-close-btn" class="w-full py-3 rounded-lg text-xs font-bold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-all duration-200">
            მხოლოდ დახურვა
          </button>
        </div>
      </div>
    </div>
  `;

  // Dynamic Date Formatter Helper
  function getCurrentDateString() {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}.${month}.${year}`;
  }

  // Attach Validation Elements
  const form = container.querySelector('#contact-registration-form');
  const modal = container.querySelector('#success-modal');

  const fields = {
    name: {
      input: container.querySelector('#contact-name'),
      err: container.querySelector('#error-name'),
      validate: (val) => {
        if (!val.trim()) return "სახელისა და გვარის შევსება სავალდებულოა";
        // Check if there are at least two words
        const words = val.trim().split(/\s+/);
        if (words.length < 2) return "გთხოვთ შეიყვანოთ სრული სახელი და გვარი (მინიმუმ 2 სიტყვა)";
        // Check if only Georgian characters are used (plus space)
        const geoRegex = /^[ა-ჰ\s]+$/;
        if (!geoRegex.test(val)) return "გთხოვთ გამოიყენოთ მხოლოდ ქართული ასოები";
        return null; // OK
      }
    },
    phone: {
      input: container.querySelector('#contact-phone'),
      err: container.querySelector('#error-phone'),
      validate: (val) => {
        if (!val.trim()) return "ტელეფონის ნომრის შევსება სავალდებულოა";
        // Remove spaces, dashes or parens
        const cleanPhone = val.replace(/[\s\-\(\)]/g, '');
        // Validate Georgian formats:
        // Must be +9955XXXXXXXX (12 chars) or 5XXXXXXXX (9 chars)
        const geoPhoneRegex = /^(?:\+995)?5\d{8}$/;
        if (!geoPhoneRegex.test(cleanPhone)) {
          return "არასწორი ფორმატი. გამოიყენეთ 9-ნიშნა ნომერი (მაგ: 599123456) ან +995...";
        }
        return null; // OK
      }
    },
    email: {
      input: container.querySelector('#contact-email'),
      err: container.querySelector('#error-email'),
      validate: (val) => {
        if (!val.trim()) return "ელ-ფოსტის შევსება სავალდებულოა";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(val)) return "გთხოვთ შეიყვანოთ სწორი ელ-ფოსტის მისამართი";
        return null; // OK
      }
    },
    course: {
      input: container.querySelector('#contact-course-select'),
      err: container.querySelector('#error-course'),
      validate: (val) => {
        if (!val) return "გთხოვთ აირჩიოთ სასურველი კურსი სიიდან";
        return null; // OK
      }
    }
  };

  // Setup real-time change validation
  Object.keys(fields).forEach(key => {
    const f = fields[key];
    f.input.addEventListener('change', () => {
      const errorMsg = f.validate(f.input.value);
      if (errorMsg) {
        f.input.className = "w-full pl-9 pr-4 py-3 text-xs rounded-xl border border-red-500/50 bg-red-500/5 text-white focus:outline-none focus:border-red-500 focus:shadow-[0_0_10px_rgba(239,68,68,0.3)]";
        f.err.textContent = errorMsg;
        f.err.classList.remove('hidden');
      } else {
        f.input.className = "w-full pl-9 pr-4 py-3 text-xs rounded-xl border border-cyber-green/50 bg-cyber-green/5 text-white focus:outline-none focus:border-cyber-green focus:shadow-[0_0_10px_rgba(0,255,135,0.3)]";
        f.err.classList.add('hidden');
      }
    });
  });

  // Submit Handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let hasErrors = false;
    let selectedCourseId = '';

    // Validate all fields
    Object.keys(fields).forEach(key => {
      const f = fields[key];
      const errorMsg = f.validate(f.input.value);
      if (errorMsg) {
        f.input.className = "w-full pl-9 pr-4 py-3 text-xs rounded-xl border border-red-500/50 bg-red-500/5 text-white focus:outline-none focus:border-red-500 focus:shadow-[0_0_10px_rgba(239,68,68,0.3)]";
        f.err.textContent = errorMsg;
        f.err.classList.remove('hidden');
        hasErrors = true;
      } else {
        f.input.className = "w-full pl-9 pr-4 py-3 text-xs rounded-xl border border-cyber-green/50 bg-cyber-green/5 text-white focus:outline-none focus:border-cyber-green focus:shadow-[0_0_10px_rgba(0,255,135,0.3)]";
        f.err.classList.add('hidden');
        if (key === 'course') selectedCourseId = f.input.value;
      }
    });

    if (hasErrors) {
      app.showToast("ფორმა შეიცავს შეცდომებს. გთხოვთ შეასწოროთ წითლად მონიშნული ველები", "error");
      return;
    }

    // Success! Prepare Ticket Card
    const nameVal = fields.name.input.value;
    const phoneVal = fields.phone.input.value;
    const selectedCourseObj = courses.find(c => c.id === selectedCourseId);

    container.querySelector('#ticket-name').textContent = nameVal;
    container.querySelector('#ticket-phone').textContent = phoneVal;
    container.querySelector('#ticket-course').textContent = selectedCourseObj ? selectedCourseObj.title : 'უცნობი კურსი';

    // Show Modal
    modal.classList.remove('hidden');
    setTimeout(() => {
      const body = modal.querySelector('div');
      body.classList.remove('scale-95', 'opacity-0');
    }, 50);

    // Modal Action Buttons
    const closeBtn = modal.querySelector('#success-close-btn');
    closeBtn.addEventListener('click', closeModal);

    const enrollBtn = modal.querySelector('#success-enroll-btn');
    enrollBtn.addEventListener('click', () => {
      // 1. Add course to enrolled list
      if (!state.enrolledCourses.includes(selectedCourseId)) {
        state.enrolledCourses.push(selectedCourseId);
        app.saveState('enrolledCourses', state.enrolledCourses);
      }

      // 2. Add student name to activeStudent (update name in state.students array)
      const currentStudents = [...state.students];
      const me = currentStudents.find(s => s.id === state.activeStudentId);
      if (me) {
        me.name = nameVal;
        me.email = `${nameVal.toLowerCase().replace(/\s+/g, '.')}@iliauni.edu.ge`;
        
        // If course progress is not initialized, set it up
        if (!me.courseProgress[selectedCourseId]) {
          me.courseProgress[selectedCourseId] = {
            progress: 12,
            completedLessons: 1,
            totalLessons: 8,
            gradeAverage: 0
          };
        }
        
        // Add new homework item or syllabus tracker
        app.updateStudents(currentStudents);
      }

      // Close modal, switch role, redirect to student dashboard
      closeModal();
      setTimeout(() => {
        app.switchRole('student');
      }, 350);
    });
  });

  function closeModal() {
    const body = modal.querySelector('div');
    body.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
      // Reset form
      form.reset();
      Object.keys(fields).forEach(key => {
        const f = fields[key];
        f.input.className = "w-full pl-9 pr-4 py-3 text-xs rounded-xl cyber-input";
        f.err.classList.add('hidden');
      });
    }, 300);
  }
}
