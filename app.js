/* ============================================================================
 * Lean 4 Proof Simulator — Interactive Workbench Controller
 * Manages Guided Walkthrough, Prove-It-Yourself Mode, Live Infoview,
 * Single-Pass Syntax Highlighter, Hover Tooltips, Syntax Decoder & Glossary.
 * ============================================================================ */

(function () {
  const PROOFS = window.LEAN_PROOFS || [];
  const SYNTAX_DICT = window.LEAN_SYNTAX_DICT || window.LEAN_GLOSSARY || [];
  const VISUALS = window.LEAN_VISUALS;

  const SYNTAX_BY_KEY = {};
  SYNTAX_DICT.forEach((entry) => {
    SYNTAX_BY_KEY[entry.key] = entry;
  });

  const state = {
    proofIdx: 0,
    stepIdx: 0,
    mode: 'guided', // 'guided' | 'practice'
    solvedProofs: new Set(),
    showHint: false,
    showComments: true,
    decoderScope: 'step', // 'step' | 'all'
    diagnostic: null,
    wrongChoiceIdx: null,
    theme: 'dark'
  };

  // DOM References
  const el = {
    proofTabs: document.getElementById('proof-tabs'),
    modeGuided: document.getElementById('mode-guided'),
    modePractice: document.getElementById('mode-practice'),
    openGlossary: document.getElementById('open-glossary'),
    closeGlossary: document.getElementById('close-glossary'),
    glossaryModal: document.getElementById('glossary-modal'),
    glossaryGrid: document.getElementById('glossary-grid'),
    toggleTheme: document.getElementById('toggle-theme'),

    bannerDifficulty: document.getElementById('banner-difficulty'),
    bannerTitle: document.getElementById('banner-title'),
    bannerSubtitle: document.getElementById('banner-subtitle'),
    bannerOverview: document.getElementById('banner-overview'),
    bannerConcepts: document.getElementById('banner-concepts'),

    editorFilename: document.getElementById('editor-filename'),
    editorHint: document.getElementById('editor-hint'),
    toggleComments: document.getElementById('toggle-comments'),
    editorContent: document.getElementById('editor-content'),

    practicePanel: document.getElementById('practice-panel'),
    practiceHintBtn: document.getElementById('practice-hint-btn'),
    practiceHintBox: document.getElementById('practice-hint-box'),
    tacticChoices: document.getElementById('tactic-choices'),
    tacticForm: document.getElementById('tactic-form'),
    tacticInput: document.getElementById('tactic-input'),
    leanDiagnostic: document.getElementById('lean-diagnostic'),

    goalCounter: document.getElementById('goal-counter'),
    infoviewContent: document.getElementById('infoview-content'),
    decoderSub: document.getElementById('decoder-sub'),
    decoderScopeStep: document.getElementById('decoder-scope-step'),
    decoderScopeAll: document.getElementById('decoder-scope-all'),
    decoderList: document.getElementById('decoder-list'),

    stepConceptBadge: document.getElementById('step-concept-badge'),
    stepTitle: document.getElementById('step-title'),
    stepExplanation: document.getElementById('step-explanation'),
    stepKernel: document.getElementById('step-kernel'),
    visualContainer: document.getElementById('visual-container'),

    btnReset: document.getElementById('btn-reset'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    btnNextProof: document.getElementById('btn-next-proof'),
    progressFill: document.getElementById('progress-fill'),
    progressLabel: document.getElementById('progress-label'),

    tooltip: document.getElementById('symbol-tooltip'),
    ttSym: document.getElementById('tt-sym'),
    ttName: document.getElementById('tt-name'),
    ttCat: document.getElementById('tt-cat'),
    ttDetail: document.getElementById('tt-detail'),
    ttExample: document.getElementById('tt-example')
  };

  /* --------------------------------------------------------------------------
   * Helpers: Escaping, Micro-Markdown, Safe Single-Pass Lean 4 Tokenizer
   * -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRichText(text) {
    let html = escapeHtml(text || '');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    return html;
  }

  const KEYWORD_SYM_KEY = {
    theorem: 'theorem',
    lemma: 'lemma',
    def: 'def',
    by: 'by',
    with: 'with',
    fun: 'fun',
    let: 'let',
    at: 'at'
  };
  const KEYWORDS = new Set([...Object.keys(KEYWORD_SYM_KEY), 'in', 'match', 'end']);
  const TACTIC_MAP = {
    intro: 'intro',
    intros: 'intro',
    rintro: 'rintro',
    change: 'change',
    apply: 'apply',
    exact: 'exact',
    induction: 'induction',
    rfl: 'rfl',
    ring: 'ring',
    omega: 'omega',
    decide: 'decide',
    simp: 'simp',
    only: 'only',
    rw: 'rw',
    dsimp: 'dsimp',
    have: 'have',
    rcases: 'rcases',
    cases: 'cases',
    contradiction: 'contradiction'
  };
  const TYPE_SYM_KEY = {
    Nat: 'Nat',
    Bool: 'Bool',
    False: 'False',
    Countable: 'Countable',
    Irrational: 'Irrational',
    Function: 'Function',
    Surjective: 'Surjective'
  };
  const TYPE_WORDS = new Set([...Object.keys(TYPE_SYM_KEY), 'True', 'Prop']);
  const OP_SYM_KEY = {
    ':=': 'coloneq',
    '=>': 'fatarrow',
    '<;>': 'seqcomb',
    '//': 'subtype',
    ':': 'colon',
    ',': 'comma',
    '|': 'pipe',
    '∀': 'forall',
    '∃': 'exists',
    '→': 'arrow',
    '←': 'leftarrow',
    '¬': 'not',
    '∧': 'and',
    '∣': 'dvd',
    '⊕': 'sumtype',
    '⟨': 'angles',
    '⟩': 'angles',
    '⊢': 'turnstile',
    'ℕ': 'Nat',
    'ℚ': 'Rat',
    'ℝ': 'Real'
  };

  function wrapToken(text, cls, symKey) {
    const safe = escapeHtml(text);
    if (symKey && SYNTAX_BY_KEY[symKey]) {
      return `<span class="${cls} sym-interactive" data-sym-key="${symKey}">${safe}</span>`;
    }
    return `<span class="${cls}">${safe}</span>`;
  }

  // Single-pass tokenizer so HTML tag attributes can never be rewritten by later patterns
  const LEAN_TOKEN_RE = /--[^\n]*|:=|=>|<;>|\/\/|[ℕℚℝ∀∃→←¬∧∨∣⊕⟨⟩⊢:,|]|[A-Za-z_][A-Za-z0-9_₀₁₂₃₄₅₆₇₈₉']*/g;

  function highlightLean(line) {
    if (!line) return '';
    let out = '';
    let lastIdx = 0;
    LEAN_TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = LEAN_TOKEN_RE.exec(line)) !== null) {
      if (m.index > lastIdx) {
        out += escapeHtml(line.slice(lastIdx, m.index));
      }
      const tok = m[0];
      if (tok.startsWith('--')) {
        out += wrapToken(tok, 'tok-comment', 'comment');
      } else if (tok === 'sorry') {
        out += `<span class="tok-sorry">sorry</span>`;
      } else if (OP_SYM_KEY[tok]) {
        const cls = tok === 'ℕ' || tok === 'ℚ' || tok === 'ℝ' ? 'tok-type' : 'tok-sym';
        out += wrapToken(tok, cls, OP_SYM_KEY[tok]);
      } else if (KEYWORDS.has(tok)) {
        out += wrapToken(tok, 'tok-kw', KEYWORD_SYM_KEY[tok] || null);
      } else if (TACTIC_MAP[tok]) {
        out += wrapToken(tok, 'tok-tactic', TACTIC_MAP[tok]);
      } else if (TYPE_WORDS.has(tok)) {
        out += wrapToken(tok, 'tok-type', TYPE_SYM_KEY[tok] || null);
      } else {
        out += escapeHtml(tok);
      }
      lastIdx = m.index + tok.length;
    }
    if (lastIdx < line.length) {
      out += escapeHtml(line.slice(lastIdx));
    }
    return out;
  }

  // Detect every syntax symbol visible in the current proof step & Infoview
  function detectSymbolsInStep(proof, step) {
    const found = new Set();
    const goals = step.goals || [];

    // Collect visible text from declaration, active step code, and Infoview goals
    const parts = [proof.declaration || ''];
    if (proof.partBDeclaration && (step.part === 'B' || (goals[0] && goals[0].label && goals[0].label.includes('Part B')))) {
      parts.push(proof.partBDeclaration);
    }
    if (step.code) parts.push(step.code);
    if (proof.preamble && proof.id === 'gauss-sum') {
      parts.push(proof.preamble.join('\n'));
    }

    goals.forEach((g) => {
      found.add('turnstile');
      if (g.context && g.context.length > 0) found.add('colon');
      (g.context || []).forEach((c) => parts.push(`${c.name} : ${c.type}`));
      parts.push(g.target || '');
    });

    const blob = parts.join('\n');

    // Ordered detection so the most fundamental punctuation appears first
    const checks = [
      ['turnstile', /⊢/],
      ['colon', /(^|[^:]):([^=]|$)/],
      ['coloneq', /:=/],
      ['comma', /,/],
      ['arrow', /→/],
      ['forall', /∀/],
      ['Nat', /ℕ|\bNat\b/],
      ['Rat', /ℚ/],
      ['Real', /ℝ/],
      ['Bool', /\bBool\b/],
      ['False', /\bFalse\b/],
      ['exists', /∃/],
      ['not', /¬/],
      ['and', /∧/],
      ['dvd', /∣/],
      ['angles', /[⟨⟩]/],
      ['fatarrow', /=>/],
      ['pipe', /\|/],
      ['leftarrow', /←/],
      ['sumtype', /⊕/],
      ['subtype', /\/\//],
      ['seqcomb', /<;>/]
    ];

    checks.forEach(([key, re]) => {
      if (re.test(blob)) found.add(key);
    });

    // Mention space-separated function calls whenever one appears
    if (/\b(lt_trans|Nat\.lt_trans|sumTo|even_of_sq_even|Nat\.dvd_gcd|congrFun|instCountableSum|hR hR_count|f k k|f n n)\b/.test(blob)) {
      found.add('juxtaposition');
    }

    // Include active tactic(s) and key keywords from current step if any
    if (step.code) {
      Object.keys(TACTIC_MAP).forEach((t) => {
        if (new RegExp(`\\b${t}\\b`).test(step.code)) {
          found.add(TACTIC_MAP[t]);
        }
      });
      ['let', 'fun', 'at', 'with'].forEach((kw) => {
        if (new RegExp(`\\b${kw}\\b`).test(step.code)) {
          found.add(KEYWORD_SYM_KEY[kw]);
        }
      });
    } else {
      // On Step 0, explain `by` alongside `:=`
      if (/\bby\b/.test(blob)) found.add('by');
    }

    // Also include Countable / Irrational / Surjective when present
    ['Countable', 'Irrational', 'Surjective'].forEach((tw) => {
      if (new RegExp(`\\b${tw}\\b`).test(blob)) found.add(tw);
    });

    return Array.from(found)
      .map((k) => SYNTAX_BY_KEY[k])
      .filter(Boolean);
  }

  // Deterministic shuffle so tactic options aren't always in the same order
  function deterministicOrder(items, seedStr) {
    let hash = 0;
    for (let i = 0; i < seedStr.length; i++) {
      hash = (hash * 31 + seedStr.charCodeAt(i)) >>> 0;
    }
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      hash = (hash * 1664525 + 1013904223) >>> 0;
      const j = hash % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function normalizeTactic(str) {
    return String(str || '')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/</g, '⟨')
      .replace(/>/g, '⟩');
  }

  /* --------------------------------------------------------------------------
   * Navigation & State Transitions
   * -------------------------------------------------------------------------- */
  function currentProof() {
    return PROOFS[state.proofIdx];
  }

  function currentStep() {
    return currentProof().steps[state.stepIdx];
  }

  function selectProof(idx) {
    state.proofIdx = idx;
    state.stepIdx = 0;
    state.showHint = false;
    state.diagnostic = null;
    state.wrongChoiceIdx = null;
    hideTooltip();
    renderAll();
  }

  function setStep(idx) {
    const proof = currentProof();
    const clamped = Math.max(0, Math.min(proof.steps.length - 1, idx));
    state.stepIdx = clamped;
    state.showHint = false;
    state.diagnostic = null;
    state.wrongChoiceIdx = null;
    hideTooltip();
    if (proof.steps[clamped].goals.length === 0) {
      state.solvedProofs.add(proof.id);
    }
    renderAll();
  }

  function setMode(mode) {
    if (state.mode === mode) return;
    state.mode = mode;
    state.showHint = false;
    state.diagnostic = null;
    state.wrongChoiceIdx = null;
    if (mode === 'practice' && state.stepIdx === currentProof().steps.length - 1) {
      state.stepIdx = 0;
    }
    renderAll();
  }

  /* --------------------------------------------------------------------------
   * Floating Symbol Tooltip
   * -------------------------------------------------------------------------- */
  function showTooltip(symKey, clientX, clientY) {
    const entry = SYNTAX_BY_KEY[symKey];
    if (!entry || !el.tooltip) return;

    el.ttSym.textContent = entry.symbol;
    el.ttName.textContent = entry.name;
    el.ttCat.textContent = entry.category;
    el.ttDetail.innerHTML = formatRichText(entry.detail || entry.short);
    el.ttExample.textContent = `Example: ${entry.example || ''}`;

    el.tooltip.classList.remove('hidden');
    positionTooltip(clientX, clientY);
  }

  function positionTooltip(clientX, clientY) {
    if (!el.tooltip || el.tooltip.classList.contains('hidden')) return;
    const pad = 14;
    const w = el.tooltip.offsetWidth || 320;
    const h = el.tooltip.offsetHeight || 150;
    const vw = window.innerWidth || 1200;
    const vh = window.innerHeight || 800;

    let left = clientX + 14;
    let top = clientY + 16;
    if (left + w + pad > vw) left = Math.max(pad, clientX - w - 14);
    if (top + h + pad > vh) top = Math.max(pad, clientY - h - 14);

    el.tooltip.style.left = `${left}px`;
    el.tooltip.style.top = `${top}px`;
  }

  function hideTooltip() {
    if (el.tooltip) el.tooltip.classList.add('hidden');
  }

  /* --------------------------------------------------------------------------
   * Renderers
   * -------------------------------------------------------------------------- */
  function renderTabs() {
    el.proofTabs.innerHTML = PROOFS.map((p, idx) => {
      const isActive = idx === state.proofIdx;
      const isSolved = state.solvedProofs.has(p.id);
      return `
        <button type="button" class="proof-tab ${isActive ? 'active' : ''}" data-idx="${idx}">
          <span>${escapeHtml(p.shortTitle)}</span>
          ${isSolved ? '<span class="tab-check" title="Proof completed">✓</span>' : ''}
        </button>
      `;
    }).join('');

    el.proofTabs.querySelectorAll('.proof-tab').forEach((btn) => {
      btn.addEventListener('click', () => selectProof(parseInt(btn.dataset.idx, 10)));
    });

    el.modeGuided.classList.toggle('active', state.mode === 'guided');
    el.modePractice.classList.toggle('active', state.mode === 'practice');
  }

  function renderBanner() {
    const proof = currentProof();
    el.bannerDifficulty.textContent = proof.difficulty;
    el.bannerTitle.textContent = proof.title;
    el.bannerSubtitle.textContent = proof.subtitle;
    el.bannerOverview.innerHTML = formatRichText(proof.overview);
    el.bannerConcepts.innerHTML = proof.concepts
      .map((c) => `<span class="concept-tag">${escapeHtml(c)}</span>`)
      .join('');
  }

  function renderEditor() {
    const proof = currentProof();
    const isPractice = state.mode === 'practice';
    const isFinished = state.stepIdx === proof.steps.length - 1;

    el.editorFilename.textContent = `${proof.id.replace(/-/g, '_')}.lean`;
    el.editorHint.textContent = isPractice
      ? isFinished
        ? 'Proof complete! Zero sorry left ✓'
        : 'Solve the `sorry` hole below'
      : 'Click any line · hover any symbol';

    el.toggleComments.classList.toggle('active', state.showComments);
    el.toggleComments.textContent = state.showComments ? '💬 Comments: ON' : '💬 Comments: OFF';

    let lineNo = 1;
    const rows = [];

    // Toggleable Beginner Syntax Agenda Comments
    if (state.showComments && proof.syntaxComments && proof.syntaxComments.length) {
      proof.syntaxComments.forEach((line) => {
        rows.push(`
          <div class="code-line is-syntax-comment">
            <span class="line-num">${lineNo++}</span>
            <span class="line-gutter"></span>
            <span class="line-code">${highlightLean(line)}</span>
          </div>
        `);
      });
    }

    // Preamble comments / helper definitions
    (proof.preamble || []).forEach((line) => {
      rows.push(`
        <div class="code-line">
          <span class="line-num">${lineNo++}</span>
          <span class="line-gutter"></span>
          <span class="line-code">${highlightLean(line)}</span>
        </div>
      `);
    });

    // Theorem declaration (step 0)
    const declActive = state.stepIdx === 0;
    const declDone = state.stepIdx > 0;
    rows.push(`
      <div class="code-line clickable ${declActive ? 'is-active' : declDone ? 'is-done' : ''}" data-step="0">
        <span class="line-num">${lineNo++}</span>
        <span class="line-gutter ${declActive ? 'gutter-cur' : 'gutter-ok'}">${declActive ? '▶' : '✓'}</span>
        <span class="line-code">${highlightLean(proof.declaration)}</span>
      </div>
    `);

    let insertedPartB = false;

    // Steps 1..N
    for (let i = 1; i < proof.steps.length; i++) {
      const step = proof.steps[i];

      if (isPractice && i > state.stepIdx) {
        if (step.part === 'B' && !insertedPartB && proof.partBDeclaration) {
          insertedPartB = true;
          rows.push(`<div class="code-line part-divider">Part A Verified ✓ — Now proving Part B: More Irrationals than Rationals</div>`);
          rows.push(`
            <div class="code-line is-active">
              <span class="line-num">${lineNo++}</span>
              <span class="line-gutter gutter-cur">▶</span>
              <span class="line-code">${highlightLean(proof.partBDeclaration)}</span>
            </div>
          `);
        }
        break;
      }

      if (step.part === 'B' && !insertedPartB && proof.partBDeclaration) {
        insertedPartB = true;
        rows.push(`<div class="code-line part-divider">Part B — Combining Countable ℚ + Uncountable ℝ ⇒ Uncountable Irrationals</div>`);
        rows.push(`
          <div class="code-line ${state.stepIdx >= i ? 'is-done' : 'is-future'}">
            <span class="line-num">${lineNo++}</span>
            <span class="line-gutter ${state.stepIdx >= i ? 'gutter-ok' : ''}">${state.stepIdx >= i ? '✓' : ''}</span>
            <span class="line-code">${highlightLean(proof.partBDeclaration)}</span>
          </div>
        `);
      }

      const isActive = i === state.stepIdx;
      const isDone = i < state.stepIdx;
      const isFuture = i > state.stepIdx;

      const rowCls = [
        'code-line',
        !isPractice || i <= state.stepIdx ? 'clickable' : '',
        isActive ? 'is-active' : isDone ? 'is-done' : isFuture ? 'is-future' : ''
      ].join(' ');

      const gutterChar = isActive ? '▶' : isDone ? '✓' : '';
      const gutterCls = isActive ? 'gutter-cur' : isDone ? 'gutter-ok' : '';

      rows.push(`
        <div class="${rowCls}" data-step="${i}">
          <span class="line-num">${lineNo++}</span>
          <span class="line-gutter ${gutterCls}">${gutterChar}</span>
          <span class="line-code">${highlightLean(step.code)}</span>
        </div>
      `);
    }

    if (isPractice && !isFinished) {
      rows.push(`
        <div class="code-line is-sorry">
          <span class="line-num">${lineNo++}</span>
          <span class="line-gutter gutter-sorry">?</span>
          <span class="line-code">  <span class="tok-sorry">sorry</span> <span class="tok-comment">-- pick or type the next tactic below</span></span>
        </div>
      `);
    }

    el.editorContent.innerHTML = rows.join('');

    el.editorContent.querySelectorAll('.code-line.clickable').forEach((row) => {
      row.addEventListener('click', () => {
        const targetStep = parseInt(row.dataset.step, 10);
        if (!Number.isNaN(targetStep)) {
          setStep(targetStep);
        }
      });
    });

    renderPracticePanel();
  }

  function renderPracticePanel() {
    const proof = currentProof();
    const isPractice = state.mode === 'practice';
    const nextIdx = state.stepIdx + 1;
    const hasNext = nextIdx < proof.steps.length;

    if (!isPractice || !hasNext) {
      el.practicePanel.classList.add('hidden');
      return;
    }

    el.practicePanel.classList.remove('hidden');
    const nextStep = proof.steps[nextIdx];

    el.practiceHintBtn.textContent = state.showHint ? 'Hide Hint' : 'Show Hint';
    if (state.showHint && nextStep.hint) {
      el.practiceHintBox.classList.remove('hidden');
      el.practiceHintBox.innerHTML = `<strong>Hint:</strong> ${formatRichText(nextStep.hint)}`;
    } else {
      el.practiceHintBox.classList.add('hidden');
    }

    const options = [
      { code: nextStep.code, isCorrect: true, error: null },
      ...(nextStep.distractors || []).map((d) => ({
        code: d.code,
        isCorrect: false,
        error: d.error
      }))
    ];
    const ordered = deterministicOrder(options, `${proof.id}:${nextIdx}`);

    el.tacticChoices.innerHTML = ordered
      .map((opt, idx) => {
        const wrongCls = state.wrongChoiceIdx === idx ? 'wrong-flash' : '';
        return `
          <button type="button" class="tactic-choice-btn ${wrongCls}" data-choice-idx="${idx}">
            ${highlightLean(opt.code.trim())}
          </button>
        `;
      })
      .join('');

    el.tacticChoices.querySelectorAll('.tactic-choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cIdx = parseInt(btn.dataset.choiceIdx, 10);
        const picked = ordered[cIdx];
        if (picked.isCorrect) {
          el.tacticInput.value = '';
          setStep(nextIdx);
        } else {
          state.wrongChoiceIdx = cIdx;
          state.diagnostic = picked.error;
          renderPracticePanel();
        }
      });
    });

    if (state.diagnostic) {
      el.leanDiagnostic.classList.remove('hidden');
      el.leanDiagnostic.innerHTML = `
        <div class="diag-head">✖ Lean 4 Kernel Diagnostic</div>
        <div>${escapeHtml(state.diagnostic)}</div>
      `;
    } else {
      el.leanDiagnostic.classList.add('hidden');
    }
  }

  function renderInfoview() {
    const step = currentStep();
    const goals = step.goals || [];

    if (goals.length === 0) {
      el.goalCounter.textContent = '0 goals ✓';
      el.goalCounter.className = 'goal-counter solved';
      el.infoviewContent.innerHTML = `
        <div class="goals-accomplished">
          <div class="ga-icon">🎉</div>
          <h3>Goals accomplished!</h3>
          <p>Zero open subgoals remain. Lean's trusted kernel has verified every logical step of this proof with zero <code>sorry</code> placeholders.</p>
        </div>
      `;
      renderSyntaxDecoder();
      return;
    }

    el.goalCounter.textContent = goals.length === 1 ? '1 goal' : `${goals.length} goals`;
    el.goalCounter.className = `goal-counter ${goals.length > 1 ? 'multi' : ''}`;

    const cardsHtml = goals
      .map((goal, idx) => {
        const ctxHtml =
          goal.context.length === 0
            ? '<div class="context-empty">(no variables or hypotheses in local context yet — use <code>intro</code> to move assumptions here)</div>'
            : `<div class="context-list">
                ${goal.context
                  .map((item) => {
                    const statusCls = item.status && item.status !== 'normal' ? `status-${item.status}` : '';
                    const badgeLabel =
                      item.status === 'new'
                        ? '<span class="ctx-badge badge-new">+ added</span>'
                        : item.status === 'changed'
                        ? '<span class="ctx-badge badge-changed">~ updated</span>'
                        : item.status === 'used'
                        ? '<span class="ctx-badge badge-used">used</span>'
                        : '';
                    return `
                      <div class="ctx-row ${statusCls}">
                        <span class="ctx-expr">
                          <span class="ctx-name kind-${item.kind}">${escapeHtml(item.name)}</span>
                          <span class="ctx-colon sym-interactive" data-sym-key="colon">:</span>
                          <span class="ctx-type">${highlightLean(item.type)}</span>
                        </span>
                        ${badgeLabel}
                      </div>
                    `;
                  })
                  .join('')}
              </div>`;

        return `
          <div class="goal-card ${idx === 0 ? 'primary-goal' : 'secondary-goal'}">
            ${goal.label ? `<div class="goal-case-label"><span>${escapeHtml(goal.label)}</span><span>${idx === 0 ? 'Active Goal' : 'Queued Subgoal'}</span></div>` : ''}
            ${ctxHtml}
            <hr class="goal-divider" />
            <div class="goal-target-row ${goal.targetChanged ? 'target-changed' : ''}">
              <span class="turnstile sym-interactive" data-sym-key="turnstile">⊢</span>
              <span class="target-expr">${highlightLean(goal.target)}</span>
            </div>
            ${goal.english ? `<div class="goal-english"><span class="goal-english-label">Reads as:</span>${formatRichText(goal.english)}</div>` : ''}
          </div>
        `;
      })
      .join('');

    el.infoviewContent.innerHTML = `
      ${cardsHtml}
      <div class="infoview-legend">
        <span><strong style="color:var(--accent-cyan)">cyan</strong> = data/variables (e.g. <code>n : ℕ</code>)</span>
        <span><strong style="color:var(--accent-purple)">purple</strong> = hypotheses/proofs (e.g. <code>h₁ : a &gt; b</code>)</span>
        <span><strong style="color:var(--accent-amber)">⊢</strong> = what remains to prove</span>
      </div>
    `;

    renderSyntaxDecoder();
  }

  function renderSyntaxDecoder() {
    const proof = currentProof();
    const step = currentStep();
    const isAll = state.decoderScope === 'all';

    el.decoderScopeStep.classList.toggle('active', !isAll);
    el.decoderScopeAll.classList.toggle('active', isAll);

    const items = isAll ? SYNTAX_DICT : detectSymbolsInStep(proof, step);
    el.decoderSub.textContent = isAll
      ? `All ${items.length} symbols & tactics`
      : `${items.length} symbols in view right now — hover any symbol above too!`;

    el.decoderList.innerHTML = items
      .map(
        (item) => `
        <div class="decoder-row">
          <div class="decoder-sym-chip">${escapeHtml(item.symbol)}</div>
          <div class="decoder-text">
            <div class="decoder-text-name">${escapeHtml(item.name)}</div>
            <div class="decoder-text-short">${formatRichText(item.short)}</div>
            ${item.example ? `<div class="decoder-text-example">${escapeHtml(item.example)}</div>` : ''}
          </div>
        </div>
      `
      )
      .join('');
  }

  function renderIntuitionAndVisual() {
    const step = currentStep();
    el.stepConceptBadge.textContent = step.concept || 'Lean 4';
    el.stepTitle.textContent = step.title;
    el.stepExplanation.innerHTML = formatRichText(step.explanation);
    el.stepKernel.innerHTML = formatRichText(step.kernelCheck);

    if (VISUALS && step.visual) {
      const renderVisual = () => VISUALS.render(el.visualContainer, step.visual, renderVisual);
      renderVisual();
    }
  }

  function renderStepper() {
    const proof = currentProof();
    const total = proof.steps.length - 1;
    const pct = total > 0 ? Math.round((state.stepIdx / total) * 100) : 100;

    el.progressFill.style.width = `${pct}%`;
    el.progressLabel.textContent = `Step ${state.stepIdx} / ${total}`;

    el.btnPrev.disabled = state.stepIdx <= 0;
    el.btnNext.disabled = state.stepIdx >= total || state.mode === 'practice';
    el.btnNext.title =
      state.mode === 'practice'
        ? 'Pick or type the next tactic in the editor pane (or switch to Guided mode)'
        : 'Next step (Right arrow)';

    const hasNextProof = state.proofIdx < PROOFS.length - 1;
    if (state.stepIdx === total && hasNextProof) {
      el.btnNextProof.classList.remove('hidden');
      el.btnNextProof.textContent = `Next: ${PROOFS[state.proofIdx + 1].shortTitle} →`;
    } else {
      el.btnNextProof.classList.add('hidden');
    }
  }

  function renderGlossary() {
    const categories = ['Punctuation & Syntax', 'Keywords', 'Number Sets & Types', 'Logic & Math', 'Tactics'];
    el.glossaryGrid.innerHTML = categories
      .map((cat) => {
        const items = SYNTAX_DICT.filter((g) => g.category === cat);
        if (!items.length) return '';
        return `
          <div class="glossary-section">
            <h3 class="glossary-section-title">${escapeHtml(cat)}</h3>
            <div class="glossary-section-grid">
              ${items
                .map(
                  (g) => `
                  <div class="glossary-item">
                    <div class="glossary-top">
                      <span class="glossary-sym">${escapeHtml(g.symbol)}</span>
                    </div>
                    <div class="glossary-name">${escapeHtml(g.name)}</div>
                    <p class="glossary-desc">${formatRichText(g.detail || g.short)}</p>
                    ${g.example ? `<div class="glossary-ex">${escapeHtml(g.example)}</div>` : ''}
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderAll() {
    renderTabs();
    renderBanner();
    renderEditor();
    renderInfoview();
    renderIntuitionAndVisual();
    renderStepper();
  }

  /* --------------------------------------------------------------------------
   * Event Listeners
   * -------------------------------------------------------------------------- */
  el.modeGuided.addEventListener('click', () => setMode('guided'));
  el.modePractice.addEventListener('click', () => setMode('practice'));

  el.toggleComments.addEventListener('click', () => {
    state.showComments = !state.showComments;
    renderEditor();
  });

  el.decoderScopeStep.addEventListener('click', () => {
    state.decoderScope = 'step';
    renderSyntaxDecoder();
  });
  el.decoderScopeAll.addEventListener('click', () => {
    state.decoderScope = 'all';
    renderSyntaxDecoder();
  });

  el.btnReset.addEventListener('click', () => setStep(0));
  el.btnPrev.addEventListener('click', () => setStep(state.stepIdx - 1));
  el.btnNext.addEventListener('click', () => {
    if (state.mode === 'guided') setStep(state.stepIdx + 1);
  });
  el.btnNextProof.addEventListener('click', () => {
    if (state.proofIdx < PROOFS.length - 1) selectProof(state.proofIdx + 1);
  });

  el.practiceHintBtn.addEventListener('click', () => {
    state.showHint = !state.showHint;
    renderPracticePanel();
  });

  el.tacticForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const proof = currentProof();
    const nextIdx = state.stepIdx + 1;
    if (nextIdx >= proof.steps.length) return;

    const raw = el.tacticInput.value;
    const norm = normalizeTactic(raw);
    if (!norm) return;

    const nextStep = proof.steps[nextIdx];
    const accepted = [
      normalizeTactic(nextStep.code),
      ...(nextStep.accepts || []).map(normalizeTactic)
    ];

    if (accepted.includes(norm)) {
      el.tacticInput.value = '';
      setStep(nextIdx);
      return;
    }

    const matchedDistractor = (nextStep.distractors || []).find(
      (d) => normalizeTactic(d.code) === norm
    );

    state.wrongChoiceIdx = null;
    state.diagnostic = matchedDistractor
      ? matchedDistractor.error
      : `tactic '${raw.trim()}' did not advance the current goal.\nTip: Click one of the tactic options above or click "Show Hint" to see the exact Lean 4 tactic expected here.`;
    renderPracticePanel();
  });

  // Theme toggle
  el.toggleTheme.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    el.toggleTheme.textContent = state.theme === 'dark' ? '☀' : '☾';
  });

  // Glossary modal
  el.openGlossary.addEventListener('click', () => el.glossaryModal.classList.remove('hidden'));
  el.closeGlossary.addEventListener('click', () => el.glossaryModal.classList.add('hidden'));
  el.glossaryModal.addEventListener('click', (e) => {
    if (e.target === el.glossaryModal) el.glossaryModal.classList.add('hidden');
  });

  // Delegated hover/move tooltips for any `.sym-interactive` token
  document.addEventListener('mouseover', (e) => {
    const target = e.target && e.target.closest ? e.target.closest('.sym-interactive') : null;
    if (target && target.dataset && target.dataset.symKey) {
      showTooltip(target.dataset.symKey, e.clientX || 200, e.clientY || 200);
    }
  });
  document.addEventListener('mousemove', (e) => {
    if (el.tooltip && !el.tooltip.classList.contains('hidden')) {
      positionTooltip(e.clientX || 200, e.clientY || 200);
    }
  });
  document.addEventListener('mouseout', (e) => {
    const target = e.target && e.target.closest ? e.target.closest('.sym-interactive') : null;
    if (target) hideTooltip();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      el.glossaryModal.classList.add('hidden');
      hideTooltip();
      return;
    }
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setStep(state.stepIdx - 1);
    } else if (e.key === 'ArrowRight' && state.mode === 'guided') {
      e.preventDefault();
      setStep(state.stepIdx + 1);
    }
  });

  // Initialize
  renderGlossary();
  renderAll();
})();
