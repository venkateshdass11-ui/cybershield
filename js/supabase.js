/* ==========================================================================
   CyberShield Supabase Client & School/Roster Auth Helpers
   ========================================================================== */

(function () {
  const SUPABASE_URL = 'https://bgzvgfncmcmknqsetlxd.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnenZnZm5jbWNta25xc2V0bHhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMDc0MTgsImV4cCI6MjExMTc4MzQxOH0.FnugM8vRd1MxJrkA9_lb8St8PWhFpuVo-GcJyJ-X-Mo';

  const sb = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

  const LOCAL_SCHOOLS_KEY = 'cybershield_schools_v1';

  function getLocalSchools() {
    try {
      const raw = localStorage.getItem(LOCAL_SCHOOLS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      {
        id: 'sch-demo',
        name: 'Demo Public School',
        domain: 'school.edu.in',
        admin_email: 'admin@school.edu.in',
        status: 'approved',
        created_at: new Date().toISOString()
      }
    ];
  }

  function saveLocalSchools(list) {
    try {
      localStorage.setItem(LOCAL_SCHOOLS_KEY, JSON.stringify(list));
    } catch {}
  }

  window.CyberSupabase = {
    client: sb,

    async registerSchool({ name, domain, adminEmail, adminPassword }) {
      const cleanDomain = domain.trim().toLowerCase().replace(/^@/, '');
      const record = {
        name: name.trim(),
        domain: cleanDomain,
        admin_email: adminEmail.trim().toLowerCase(),
        admin_password: adminPassword,
        status: 'pending'
      };

      if (sb) {
        try {
          const { data, error } = await sb.from('schools').insert([record]).select().single();
          if (!error && data) return { ok: true, school: data, source: 'supabase' };
        } catch {}
      }

      const list = getLocalSchools();
      const localRec = { id: 'sch-' + Date.now(), ...record, created_at: new Date().toISOString() };
      list.unshift(localRec);
      saveLocalSchools(list);
      return { ok: true, school: localRec, source: 'local' };
    },

    async listSchools() {
      if (sb) {
        try {
          const { data, error } = await sb.from('schools').select('*').order('created_at', { ascending: false });
          if (!error && data) return data;
        } catch {}
      }
      return getLocalSchools();
    },

    async updateSchoolStatus(id, status) {
      if (sb) {
        try {
          const { error } = await sb.from('schools').update({ status }).eq('id', id);
          if (!error) return true;
        } catch {}
      }
      const list = getLocalSchools();
      const target = list.find(s => s.id === id);
      if (target) {
        target.status = status;
        saveLocalSchools(list);
      }
      return true;
    },

    async listStudents() {
      if (sb) {
        try {
          const { data, error } = await sb.from('students').select('*').order('created_at', { ascending: false });
          if (!error && data && data.length > 0) {
            return data.map(r => ({
              id: r.id,
              name: r.name,
              classGrade: r.class_grade,
              section: r.section || '',
              rollNo: r.roll_no || '',
              mobile: r.mobile || '',
              status: r.status || 'approved'
            }));
          }
        } catch {}
      }
      return window.CyberStore ? window.CyberStore.getState().students : [];
    },

    async saveStudentToSupabase(stu) {
      if (!sb) return null;
      const row = {
        card_id: `${stu.classGrade}${stu.section}-${stu.rollNo}`.toUpperCase(),
        name: stu.name,
        class_grade: String(stu.classGrade),
        section: stu.section,
        roll_no: String(stu.rollNo),
        mobile: stu.mobile || '',
        password: stu.password || 'test123',
        status: 'pending_enquiry'
      };
      try {
        if (stu.id && !String(stu.id).startsWith('stu-')) {
          const { data, error } = await sb.from('students').update(row).eq('id', stu.id).select().single();
          if (!error && data) return data;
        } else {
          const { data, error } = await sb.from('students').insert([row]).select().single();
          if (!error && data) return data;
        }
      } catch {}
      return null;
    },

    async updateStudentStatusInSupabase(id, status) {
      if (!sb || String(id).startsWith('stu-')) return false;
      try {
        const { error } = await sb.from('students').update({ status }).eq('id', id);
        return !error;
      } catch {}
      return false;
    },

    async updateStudentScoreInSupabase(studentName, score) {
      if (!sb || !studentName) return false;
      try {
        const { error } = await sb.from('students').update({ score }).eq('name', studentName);
        return !error;
      } catch {}
      return false;
    },

    async updateStudentPasswordInSupabase(cardId, newPassword) {
      if (!sb || !cardId) return false;
      try {
        const { error } = await sb.from('students').update({ password: newPassword }).eq('card_id', cardId.toUpperCase());
        return !error;
      } catch {}
      return false;
    },

    async syncLocalToSupabase() {
      if (!sb) return { ok: false, error: 'Supabase client not loaded.' };
      const localStudents = window.CyberStore ? window.CyberStore.getState().students : [];
      const rows = localStudents.map(s => ({
        card_id: `${s.classGrade}${s.section}-${s.rollNo}`.toUpperCase(),
        name: s.name,
        class_grade: String(s.classGrade),
        section: s.section,
        roll_no: String(s.rollNo),
        mobile: s.mobile || '',
        status: s.status || 'approved'
      }));
      const { data, error } = await sb.from('students').insert(rows).select();
      if (error) return { ok: false, error: error.message };
      return { ok: true, count: data.length };
    },

    async saveHelpRequestToSupabase(rep) {
      if (!sb) return null;
      try {
        const { data, error } = await sb.from('help_requests').insert([{
          public_report_id: rep.id,
          level: rep.level,
          category: rep.category,
          description: rep.description,
          occurred_at: rep.when,
          platform: rep.platform,
          mode: rep.mode,
          student_name: rep.studentName,
          severity: rep.severity,
          status: rep.status,
          access_key: rep.accessKeyHash
        }]).select().single();
        if (!error && data) return data;
      } catch {}
      return null;
    },

    async verifyLogin(identifier, password) {
      const id = identifier.trim();
      if (!id || !password) return { ok: false, error: 'Please enter your ID/Email and password.' };

      const isEmail = id.includes('@');

      if (isEmail) {
        const emailLower = id.toLowerCase();
        // Check private platform admin
        if (emailLower === 'admin@cybershield.internal' && password === 'CyberAdmin#2026') {
          return { ok: true, role: 'admin', name: 'Platform Admin', school: 'CyberShield' };
        }

        // Check Supabase teachers table first
        if (sb) {
          try {
            const { data } = await sb
              .from('teachers')
              .select('*, schools(status, name)')
              .eq('email', emailLower)
              .maybeSingle();
            if (data) {
              if (data.schools && data.schools.status !== 'approved') {
                return { ok: false, error: 'Your school registration is still pending admin approval.' };
              }
              return { ok: true, role: 'teacher', name: data.name || emailLower.split('@')[0], school: data.schools?.name || 'School' };
            }
          } catch {}
        }

        // Check approved school domain or admin_email in Supabase
        const domain = emailLower.split('@')[1];
        const schools = await this.listSchools();
        const approvedSchool = schools.find(s => (s.domain === domain || s.admin_email === emailLower) && s.status === 'approved');
        if (approvedSchool) {
          if (approvedSchool.admin_password && approvedSchool.admin_password !== password) {
            return { ok: false, error: 'Incorrect password for this school.' };
          }
          return { ok: true, role: 'teacher', name: emailLower.split('@')[0], school: approvedSchool.name };
        }
        const pendingOrRejected = schools.find(s => s.domain === domain || s.admin_email === emailLower);
        if (!pendingOrRejected) {
          return { ok: false, error: 'This school domain is not registered yet. Please register your school first.' };
        }
        return { ok: false, error: 'Your school registration is pending Admin approval. You can access the Teacher Dashboard once approved.' };
      } else {
        // Student login via School Identity Card / Roll No
        const cardId = id.toUpperCase();
        if (sb) {
          try {
            const { data } = await sb
              .from('students')
              .select('*, schools(status, name)')
              .eq('card_id', cardId)
              .maybeSingle();
            if (data) {
              if (data.status && data.status !== 'approved') {
                return { ok: false, error: 'Your student record is still pending Admin enquiry approval. Please check back soon.' };
              }
              if (data.password && data.password !== password) {
                return { ok: false, error: 'Incorrect password for this School ID Card. Please check with your teacher.' };
              }
              return { ok: true, role: 'student', name: data.name, classGrade: `Class ${data.class_grade}${data.section || ''}`, cardId, needsPasswordSetup: data.password === 'test123' };
            }
          } catch {}
        }

        // Fallback: check local student roster
        const localStudents = window.CyberStore ? window.CyberStore.getState().students : [];
        const found = localStudents.find(s =>
          (`${s.classGrade}${s.section}-${s.rollNo}`).toUpperCase() === cardId ||
          (s.rollNo && s.rollNo.toUpperCase() === cardId)
        );
        if (found) {
          if (found.status && found.status !== 'approved') {
            return { ok: false, error: 'Your student record is still pending Admin enquiry approval. Please check back soon.' };
          }
          if (found.password && found.password !== password) {
            return { ok: false, error: 'Incorrect password for this School ID Card. Please check with your teacher.' };
          }
          return { ok: true, role: 'student', name: found.name, classGrade: `Class ${found.classGrade}${found.section}` };
        }
        return { ok: false, error: 'We could not find that School ID Card or Roll Number in your school\'s approved roster. Please check with your teacher.' };
      }
    }
  };
})();
