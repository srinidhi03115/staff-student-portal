document.addEventListener("DOMContentLoaded", () => {
  console.log("Portal Loaded!");

  const studentId = localStorage.getItem('student_id');
  const logoutLink = document.getElementById('logoutLink');
  
  // Show/hide logout link based on login state
  if(logoutLink){
    if(studentId){
      logoutLink.style.display='inline';
      logoutLink.addEventListener('click',e=>{
        e.preventDefault();
        localStorage.removeItem('student_id');
        alert('Logged out successfully');
        window.location.href='index.html';
      });
    }
  }
  
  // dark mode toggle with persistence
  const modeToggle = document.getElementById('modeToggle');
  const isDark = localStorage.getItem('darkMode')==='true';
  if(isDark) document.body.classList.add('dark');
  
  if(modeToggle){
    modeToggle.textContent = isDark ? '☀️' : '🌙';
    modeToggle.addEventListener('click',e=>{
      e.preventDefault();
      document.body.classList.toggle('dark');
      const now = document.body.classList.contains('dark');
      localStorage.setItem('darkMode',now);
      modeToggle.textContent = now ? '☀️' : '🌙';
    });
  }

  // login page logic
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      
      // Validate inputs
      if (!name || !email || !password) {
        alert('⚠️ Please fill in all fields');
        return;
      }
      
      try {
        const res = await fetch('http://127.0.0.1:5000/register', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({name, email, password})
        });
        
        const data = await res.json();
        
        if (res.ok) {
          alert('✅ Account created successfully! Redirecting to dashboard...');
          localStorage.setItem('student_id', data.student_id);
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 1000);
        } else {
          alert('❌ ' + (data.error || 'Registration failed'));
        }
      } catch (error) {
        console.error('Registration error:', error);
        alert('❌ Connection error. Make sure backend server is running on http://127.0.0.1:5000');
      }
    });
  }
  
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      
      // Validate inputs
      if (!email || !password) {
        alert('⚠️ Please enter email and password');
        return;
      }
      
      try {
        const res = await fetch("http://127.0.0.1:5000/login", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({email, password})
        });
        
        const data = await res.json();
        
        if (res.ok && data.student_id) {
          alert('✅ Login successful! Redirecting...');
          localStorage.setItem('student_id', data.student_id);
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 1000);
        } else {
          alert('❌ ' + (data.error || data.message || 'Login failed'));
        }
      } catch (error) {
        console.error('Login error:', error);
        alert('❌ Connection error. Make sure backend server is running on http://127.0.0.1:5000');
      }
    });
  }

  // feedback page setup
  const feedbackForm = document.getElementById("feedbackForm");
  if (feedbackForm) {
    const staffSelect = document.getElementById('staff_id');
    if (studentId) document.getElementById('student_id').value = studentId;
    // fetch staff list
    fetch('http://127.0.0.1:5000/staff')
      .then(r => r.json())
      .then(list => {
        list.forEach(s => {
          const o = document.createElement('option');
          o.value = s.id;
          o.textContent = s.name;
          staffSelect.appendChild(o);
        });
      });

    feedbackForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const student_id = document.getElementById("student_id").value;
      const staff_id = document.getElementById("staff_id").value;
      const comment = document.getElementById("comment").value;
      const res = await fetch("http://127.0.0.1:5000/feedback", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({student_id, staff_id, comment})
      });
      const data = await res.json();
      alert(data.message);
    });
  }

  // dashboard page content
  const enrollmentInfo = document.getElementById('enrollmentInfo');
  if (enrollmentInfo) {
    if (!studentId) {
      enrollmentInfo.innerHTML = '<p>Please log in to see your dashboard.</p>';
    } else {
      fetch(`http://127.0.0.1:5000/enrollments?student_id=${studentId}`)
        .then(r=>r.json())
        .then(async ens => {
          if (ens.length === 0) {
            enrollmentInfo.innerHTML = '<div class="no-enrollments"><p style="font-size: 1.1rem; margin-bottom: 1rem;">📖 No enrolled subjects yet</p><p>Select subjects from the <a href="subjects.html" style="color: #667eea; font-weight: 600;">Subjects</a> page to get started</p></div>';
            // Update stat boxes to 0
            document.getElementById('totalSubjects').textContent = '0';
            document.getElementById('totalCredits').textContent = '0';
            document.getElementById('totalStaff').textContent = '0';
            return;
          }
          // fetch mapping for subjects and staff
          const subs = await fetch('http://127.0.0.1:5000/subjects').then(r=>r.json());
          const staffs = await fetch('http://127.0.0.1:5000/staff').then(r=>r.json());
          const subMap = Object.fromEntries(subs.map(s=>[s.id,s]));
          const staffMap = Object.fromEntries(staffs.map(s=>[s.id,s]));
          let totalCredits = 0;
          let uniqueStaffs = new Set();
          let html = '';
          ens.forEach(e=>{
            const sub = subMap[e.subject_id];
            const st = staffMap[e.staff_id];
            if(sub) totalCredits += sub.credits;
            if(st) uniqueStaffs.add(st.id);
            if(sub && st) {
              html += `
                <div class="enrollment-card">
                  <div class="enrollment-header">
                    <div>
                      <div class="subject-name">📚 ${sub.name}</div>
                      <div class="staff-department">${sub.department}</div>
                    </div>
                  </div>
                  <div class="enrollment-details">
                    <div class="detail-item">
                      <div class="detail-label">Instructor</div>
                      <div class="detail-value">${st.name}</div>
                    </div>
                    <div class="detail-item">
                      <div class="detail-label">Credits</div>
                      <div class="detail-value">${sub.credits}</div>
                    </div>
                    <div class="detail-item">
                      <div class="detail-label">Status</div>
                      <div class="detail-value">✅ Enrolled</div>
                    </div>
                  </div>
                </div>
              `;
            }
          });
          enrollmentInfo.innerHTML = html;
          
          // Update stat boxes
          document.getElementById('totalSubjects').textContent = ens.length;
          document.getElementById('totalCredits').textContent = totalCredits;
          document.getElementById('totalStaff').textContent = uniqueStaffs.size;
          
          // Update student name if available
          fetch(`http://127.0.0.1:5000/profile?student_id=${studentId}`)
            .then(r=>r.json())
            .then(student => {
              document.getElementById('studentName').textContent = student.name;
            });
        });
    }
  }

  // subjects page dynamic rendering
  const subjectList = document.getElementById('subjectList');
  if (subjectList) {
    Promise.all([
      fetch('http://127.0.0.1:5000/subjects').then(r=>r.json()),
      fetch('http://127.0.0.1:5000/staff').then(r=>r.json())
    ]).then(async ([subs, staffs]) => {
      const staffMap = Object.fromEntries(staffs.map(s=>[s.id,s]));
      // group by department
      const grouped = {};
      subs.forEach(s=>{
        (grouped[s.department]||(grouped[s.department]=[])).push(s);
      });
      let html='';
      for(const dept in grouped){
        html += `<div class="department-section">
          <div class="department-header">
            <h3>🏢 ${dept}</h3>
            <span class="subject-count">${grouped[dept].length} subjects</span>
          </div>
          <div class="subject-grid">
        `;
        grouped[dept].forEach(s=>{
          const options = s.staffs.map(id=>`<option value="${id}">${staffMap[id]?staffMap[id].name:'N/A'}</option>`).join('');
          html += `
            <div class="subject-card">
              <div class="subject-name">${s.name}</div>
              <div class="subject-details">
                <div class="detail-box">
                  <div class="detail-label">Credits</div>
                  <div class="detail-value">${s.credits}</div>
                </div>
                <div class="detail-box">
                  <div class="detail-label">Department</div>
                  <div class="detail-value">${dept.substring(0, 10)}</div>
                </div>
              </div>
              <div class="staff-selector">
                <label for="staff_select_${s.id}">Select Instructor</label>
                <select id="staff_select_${s.id}">${options}</select>
              </div>
          `;
          if(studentId){
            html += `<button class="enroll-button" onclick="enrollSubject(${s.id})">Enroll Now</button>`;
          } else {
            html += `<button class="enroll-button" style="background: #ccc;" disabled>Login to Enroll</button>`;
          }
          html += '</div>';
        });
        html += `</div></div>`;
      }
      subjectList.innerHTML = html;
    });
  }

  // staff profiles page
  const staffList = document.getElementById('staffList');
  if (staffList) {
    // add search input
    const searchBox = document.createElement('input');
    searchBox.className = 'search-box';
    searchBox.placeholder = '🔍 Search staff by name or department...';
    staffList.parentNode.insertBefore(searchBox, staffList);
    let cached=[];
    function renderStaff(list){
      // also fetch subjects for names
      fetch('http://127.0.0.1:5000/subjects')
        .then(r=>r.json())
        .then(subs=>{
          const subMap = Object.fromEntries(subs.map(s=>[s.id,s.name]));
          if(list.length === 0){
            staffList.innerHTML = '<div class="no-results"><p>No staff members found matching your search</p></div>';
            return;
          }
          let html='<div class="staff-grid">';
          list.forEach(s=>{
            html += `
              <div class="staff-card">
                <div class="staff-name">👨‍🏫 ${s.name}</div>
                <div class="staff-info-section">
                  <span class="info-label">Education</span>
                  <div class="info-value">${s.education}</div>
                </div>
                <div class="staff-info-section">
                  <span class="info-label">Experience</span>
                  <div class="info-value">${s.experience} years</div>
                </div>
            `;
            if(s.subjects && s.subjects.length){
              html += `
                <div class="subjects-taught">
                  <span class="subjects-label">Teaches</span>
              `;
              s.subjects.forEach(id=>{
                const subName = subMap[id] || 'Subject';
                html += `<span class="subject-tag">${subName}</span>`;
              });
              html += '</div>';
            } else {
              html += '<div class="subjects-taught"><span class="subjects-label">No active subjects</span></div>';
            }
            html += '</div>';
          });
          html += '</div>';
          staffList.innerHTML = html;
        });
    }
    fetch('http://127.0.0.1:5000/staff')
      .then(r=>r.json())
      .then(list=>{ cached=list; renderStaff(list); });
    searchBox.addEventListener('input',()=>{
      const term = searchBox.value.toLowerCase();
      renderStaff(cached.filter(s=>s.name.toLowerCase().includes(term)));
    });
  }

  // notes page
  const noteSubject = document.getElementById('noteSubject');
  const notesList = document.getElementById('notesList');
  const loadNotes = document.getElementById('loadNotes');
  const saveNote = document.getElementById('saveNote');
  if(noteSubject){
    fetch('http://127.0.0.1:5000/subjects')
      .then(r=>r.json())
      .then(subs=>{
        subs.forEach(s=>{
          const o=document.createElement('option');
          o.value=s.id; o.textContent=s.name;
          noteSubject.appendChild(o);
        });
      });
  }
  if(loadNotes){
    loadNotes.addEventListener('click',()=>{
      const sid = noteSubject.value;
      if(!sid) return;
      fetch(`http://127.0.0.1:5000/notes?subject_id=${sid}`)
        .then(r=>r.json())
        .then(list=>{
          notesList.innerHTML = list.map(n=>`<div class="card">${n.content}</div>`).join('');
        });
    });
  }
  if(saveNote){
    saveNote.addEventListener('click',()=>{
      const sid = noteSubject.value;
      const content = document.getElementById('noteContent').value;
      if(!sid || !content) return;
      fetch('http://127.0.0.1:5000/notes',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({subject_id:sid,content})
      }).then(r=>r.json()).then(d=>{alert(d.message);});
    });
  }

});

// global helper moved outside document ready to allow button onclick
function enrollSubject(subjectId){
  const select = document.querySelector(`.staff-select-${subjectId}`);
  
  if (!select) {
    alert('⚠️ Subject selector not found');
    return;
  }
  
  const staffId = select.value;
  const student_id = localStorage.getItem('student_id');
  
  if (!student_id) { 
    alert('⚠️ Please login first'); 
    window.location.href = 'index.html';
    return; 
  }
  
  if (!staffId) {
    alert('⚠️ Please select an instructor before enrolling');
    return;
  }
  
  try {
    fetch('http://127.0.0.1:5000/enroll', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({student_id, subject_id: subjectId, staff_id: parseInt(staffId)})
    })
    .then(r => r.json())
    .then(d => {
      alert('✅ ' + (d.message || 'Enrolled successfully!'));
      setTimeout(() => {
        location.reload();
      }, 1000);
    })
    .catch(err => {
      alert('❌ Error: ' + err.message);
    });
  } catch(err) {
    alert('❌ Network error: Make sure server is running');
  }
}

// password reset form
const resetForm = document.getElementById('resetForm');
if(resetForm){
  resetForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('resetEmail').value.trim();
    const newPassword = document.getElementById('newPassword').value;
    
    // Validate inputs
    if (!email || !newPassword) {
      alert('⚠️ Please enter email and new password');
      return;
    }
    
    if (newPassword.length < 4) {
      alert('⚠️ Password must be at least 4 characters');
      return;
    }
    
    try {
      const res = await fetch('http://127.0.0.1:5000/reset-password', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email, password: newPassword})
      });
      
      const data = await res.json();
      
      if (res.ok) {
        alert('✅ ' + (data.message || 'Password reset successfully!'));
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1500);
      } else {
        alert('❌ ' + (data.error || data.message || 'Password reset failed'));
      }
    } catch (error) {
      console.error('Reset password error:', error);
      alert('❌ Connection error. Make sure backend server is running on http://127.0.0.1:5000');
    }
  });
}
