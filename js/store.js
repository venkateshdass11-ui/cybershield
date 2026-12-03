/* ==========================================================================
   CyberShield State Store & Safety Score Engine
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'cybershield_state_v1';

  const defaultState = {
    user: null, // { id, role: 'student'|'teacher'|'admin', name, classGrade }
    topicHistory: {
      passwords: [70, 85],
      scams: [50, 75],
      privacy: [80],
      bullying: [65],
      identity: [60]
    },
    completedScenarios: [],
    challengeStreak: 2,
    challengeAnswered: [],
    baselineScore: null,
    postTestScore: null,
    reports: JSON.parse(JSON.stringify(window.CYBERSHIELD_DATA.seedReports)),
    customScenarios: [],
    customChallenges: [],
    retentionDays: 365,
    students: [
      { id: 'stu-1', name: 'Aarav Sharma', classGrade: '9', section: 'B', rollNo: '14', mobile: '9876543210', status: 'approved' },
      { id: 'stu-2', name: 'Meera Krishnan', classGrade: '8', section: 'A', rollNo: '07', mobile: '9876501234', status: 'approved' },
      { id: 'stu-3', name: 'Rohan Mehta', classGrade: '10', section: 'C', rollNo: '22', mobile: '9812345678', status: 'approved' }
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(defaultState)), parsed);
    } catch {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  // Appendix: Weighted average of last 10 results (newer weighted higher)
  function calcTopicScore(topicId) {
    const arr = (state.topicHistory[topicId] || []).slice(-10);
    if (arr.length === 0) return 0;
    let weightedSum = 0;
    let weightTotal = 0;
    arr.forEach((val, idx) => {
      const w = idx + 1; // 1, 2, ..., N
      weightedSum += val * w;
      weightTotal += w;
    });
    return Math.round(weightedSum / weightTotal);
  }

  function getOverallScore() {
    const topics = window.CYBERSHIELD_DATA.topics;
    const sum = topics.reduce((acc, t) => acc + calcTopicScore(t.id), 0);
    return Math.round(sum / topics.length);
  }

  function getScoreLevel(score) {
    if (score >= 80) return 'Cyber-smart';
    if (score >= 50) return 'Getting there';
    return 'Needs practice';
  }

  function recordTopicResult(topicId, points) {
    if (!state.topicHistory[topicId]) state.topicHistory[topicId] = [];
    state.topicHistory[topicId].push(points);
    if (state.topicHistory[topicId].length > 20) {
      state.topicHistory[topicId] = state.topicHistory[topicId].slice(-20);
    }
    saveState();
    if (state.user && state.user.role === 'student' && window.CyberSupabase && window.CyberSupabase.updateStudentScoreInSupabase) {
      window.CyberSupabase.updateStudentScoreInSupabase(state.user.name, getOverallScore());
    }
  }

  function generateReportId() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `CS-2026-${num}`;
  }

  function generateAccessKey() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let key = 'KEY-';
    for (let i = 0; i < 6; i++) {
      key += chars[Math.floor(Math.random() * chars.length)];
    }
    return key;
  }

  window.CyberStore = {
    getState: () => state,
    login: (role, name, classGrade = 'Class 9B') => {
      state.user = { id: 'u-' + role, role, name, classGrade };
      saveState();
    },
    logout: () => {
      state.user = null;
      saveState();
    },
    calcTopicScore,
    getOverallScore,
    getScoreLevel,
    recordTopicResult,
    markScenarioComplete: (scenarioId) => {
      if (!state.completedScenarios.includes(scenarioId)) {
        state.completedScenarios.push(scenarioId);
        saveState();
      }
    },
    recordChallenge: (itemId, isCorrect) => {
      if (!state.challengeAnswered.includes(itemId)) {
        state.challengeAnswered.push(itemId);
      }
      if (isCorrect) state.challengeStreak += 1;
      else state.challengeStreak = 0;
      saveState();
    },
    setQuizScore: (type, score) => {
      if (type === 'baseline') state.baselineScore = score;
      else state.postTestScore = score;
      saveState();
    },
    getAllScenarios: () => [
      ...window.CYBERSHIELD_DATA.scenarios,
      ...state.customScenarios
    ],
    getAllChallenges: () => [
      ...window.CYBERSHIELD_DATA.challenges,
      ...state.customChallenges
    ],
    addCustomScenario: (scenario) => {
      state.customScenarios.push(scenario);
      saveState();
    },
    addCustomChallenge: (item) => {
      state.customChallenges.push(item);
      saveState();
    },
    setRetentionDays: (days) => {
      state.retentionDays = Number(days);
      saveState();
    },
    importStudentsCSV: (csvText) => {
      const lines = csvText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      let added = 0;
      lines.forEach((line, idx) => {
        if (idx === 0 && line.toLowerCase().includes('name')) return;
        const parts = line.split(',').map(p => p.trim());
        if (parts.length >= 4) {
          state.students.push({
            id: 'stu-' + Date.now() + '-' + idx,
            name: parts[0],
            classGrade: parts[1],
            section: parts[2],
            rollNo: parts[3],
            mobile: parts[4] || '',
            status: 'pending_enquiry'
          });
          added += 1;
        }
      });
      saveState();
      return added;
    },
    saveStudentForEnquiry: ({ id, name, classGrade, section, rollNo, mobile, password }) => {
      if (id) {
        const target = state.students.find(s => s.id === id);
        if (target) {
          target.name = name;
          target.classGrade = classGrade;
          target.section = section;
          target.rollNo = rollNo;
          target.mobile = mobile;
          if (password) target.password = password;
          target.status = 'pending_enquiry';
          saveState();
          return target;
        }
      }
      const created = {
        id: 'stu-' + Date.now(),
        name,
        classGrade,
        section,
        rollNo,
        mobile,
        password: password || 'test123',
        status: 'pending_enquiry'
      };
      state.students.unshift(created);
      saveState();
      return created;
    },
    setStudentStatus: (id, status) => {
      const target = state.students.find(s => s.id === id);
      if (target) {
        target.status = status;
        saveState();
      }
    },
    submitHelpRequest: ({ level, category, description, when, platform, mode, evidence }) => {
      const id = generateReportId();
      const accessKey = generateAccessKey();
      const isAnon = mode === 'anonymous';
      const report = {
        id,
        level,
        category: category || (level === 'ask' ? 'General question' : 'Urgent safety alert'),
        description,
        when: when || 'Just now',
        platform: platform || 'Not specified',
        mode: mode || 'confidential',
        studentName: isAnon ? 'Anonymous' : (state.user ? `${state.user.name} (${state.user.classGrade})` : 'Student'),
        severity: level === 'urgent' ? 'high' : (level === 'report' ? 'medium' : 'low'),
        status: 'Submitted',
        accessKeyHash: accessKey,
        evidence: evidence || [],
        internalNotes: [],
        messages: [],
        history: [{ status: 'Submitted', by: 'System', at: 'Just now' }]
      };
      state.reports.unshift(report);
      saveState();
      if (window.CyberSupabase && window.CyberSupabase.saveHelpRequestToSupabase) {
        window.CyberSupabase.saveHelpRequestToSupabase(report);
      }
      return { id, accessKey, report };
    },
    findReport: (id, key) => {
      const r = state.reports.find(rep => rep.id.toUpperCase() === id.trim().toUpperCase());
      if (!r) return null;
      if (r.mode === 'anonymous' && r.accessKeyHash.toUpperCase() !== key.trim().toUpperCase()) {
        return null;
      }
      return r;
    },
    addReportMessage: (reportId, sender, body) => {
      const r = state.reports.find(rep => rep.id === reportId);
      if (!r) return;
      r.messages.push({ sender, body, createdAt: 'Just now' });
      saveState();
    },
    updateReportStaff: (reportId, { status, severity, internalNote }) => {
      const r = state.reports.find(rep => rep.id === reportId);
      if (!r) return;
      const staffName = state.user ? state.user.name : 'Safeguarding Staff';
      if (status && status !== r.status) {
        r.status = status;
        r.history.push({ status, by: staffName, at: 'Just now' });
      }
      if (severity) r.severity = severity;
      if (internalNote && internalNote.trim()) {
        r.internalNotes.push(`${staffName}: ${internalNote.trim()}`);
      }
      saveState();
    }
  };
})();
