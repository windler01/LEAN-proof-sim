/* ============================================================================
 * Lean 4 Interactive Simulator — Synchronized Mathematical Visualizers
 * Pure SVG / DOM visual companions for all 4 proofs (zero external libraries).
 * ============================================================================ */

window.LEAN_VISUALS = (function () {
  // Persistent interactive widget state across step transitions
  const widgetState = {
    gaussK: 4, // k value for dot-triangle visualization (k + 1 = 5)
    cantorGrid: [
      [0, 1, 1, 0, 1, 0],
      [1, 1, 0, 1, 0, 1],
      [0, 0, 1, 1, 0, 0],
      [1, 0, 1, 0, 1, 1],
      [0, 1, 0, 0, 0, 1],
      [1, 1, 0, 1, 1, 0]
    ],
    cantorK: 2 // chosen row index k where hSurj claims f k = d
  };

  function randomizeCantor() {
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        widgetState.cantorGrid[r][c] = Math.random() < 0.5 ? 0 : 1;
      }
    }
  }

  /* --------------------------------------------------------------------------
   * 1. TRANSITIVITY NUMBER LINE ((a > b ∧ b > c) → a > c)
   * -------------------------------------------------------------------------- */
  function renderTransitivity(container, stage) {
    const showPoints = stage >= 1;
    const hasBundledH = stage === 2;
    const showUnpackedHyps = stage >= 3;
    const showTarget = stage >= 2;
    const unfoldTarget = stage >= 4;
    const usedH2 = stage >= 5;
    const solved = stage >= 6;

    const targetLabel = unfoldTarget ? 'Goal: c < a' : 'Goal: a > c';
    const remainingLabel = usedH2 && !solved ? 'Remaining goal: b < a' : hasBundledH ? 'Bundled h : a > b ∧ b > c' : targetLabel;

    container.innerHTML = `
      <div class="viz-card">
        <div class="viz-header">
          <span class="viz-title">Number Line Intuition</span>
          <span class="viz-badge ${solved ? 'badge-success' : 'badge-info'}">
            ${solved ? 'Chain Verified ✓' : stage === 0 ? 'Waiting for intro' : remainingLabel}
          </span>
        </div>
        <svg viewBox="0 0 420 175" class="viz-svg" aria-label="Number line showing c < b < a">
          <defs>
            <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-blue)" />
            </marker>
            <marker id="arrow-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-purple)" />
            </marker>
            <marker id="arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-green)" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-amber)" />
            </marker>
          </defs>

          <!-- Main real number line (extends in both directions) -->
          <line x1="28" y1="115" x2="392" y2="115" stroke="var(--border-strong)" stroke-width="2.5" stroke-linecap="round" />
          <polygon points="28,110 16,115 28,120" fill="var(--border-strong)" />
          <polygon points="392,110 404,115 392,120" fill="var(--border-strong)" />
          <text x="394" y="136" fill="var(--text-muted)" font-size="11" font-family="var(--font-mono)" text-anchor="end">ℝ →</text>

          <!-- Target arc (c -> a) above -->
          ${showTarget ? `
            <path d="M 88 104 Q 210 14 332 104"
              fill="none"
              stroke="${solved ? 'var(--accent-green)' : 'var(--accent-amber)'}"
              stroke-width="${solved ? 3 : 2.2}"
              stroke-dasharray="${solved ? 'none' : '6 5'}"
              marker-end="url(#${solved ? 'arrow-green' : 'arrow-amber'})" />
            <rect x="148" y="26" width="124" height="22" rx="11"
              fill="var(--bg-elevated)"
              stroke="${solved ? 'var(--accent-green)' : 'var(--accent-amber)'}" stroke-width="1.4" />
            <text x="210" y="41" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)"
              fill="${solved ? 'var(--accent-green)' : 'var(--accent-amber)'}" font-weight="600">
              ${solved ? '✓ c < a (a > c)' : unfoldTarget ? '⊢ c < a' : '⊢ a > c'}
            </text>
          ` : ''}

          <!-- Bundled ∧ hypothesis box before rcases unpacking -->
          ${hasBundledH ? `
            <rect x="92" y="65" width="236" height="28" rx="8"
              fill="var(--bg-purple-soft)" stroke="var(--accent-purple)" stroke-width="1.6" stroke-dasharray="4 3" />
            <text x="210" y="83" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)"
              fill="var(--accent-purple)" font-weight="700">
              📦 h : (a &gt; b  ∧  b &gt; c)  — unpack!
            </text>
          ` : ''}

          <!-- Hypothesis h2: c < b -->
          ${showUnpackedHyps ? `
            <path d="M 92 107 Q 150 64 202 107"
              fill="none"
              stroke="${usedH2 ? 'var(--accent-green)' : 'var(--accent-blue)'}"
              stroke-width="${usedH2 ? 3 : 2.4}"
              marker-end="url(#${usedH2 ? 'arrow-green' : 'arrow-blue'})" />
            <text x="148" y="80" text-anchor="middle" font-size="11" font-family="var(--font-mono)"
              fill="${usedH2 ? 'var(--accent-green)' : 'var(--accent-blue)'}" font-weight="600">
              h₂: c &lt; b ${usedH2 ? '✓' : ''}
            </text>
          ` : ''}

          <!-- Hypothesis h1: b < a -->
          ${showUnpackedHyps ? `
            <path d="M 218 107 Q 274 64 328 107"
              fill="none"
              stroke="${solved ? 'var(--accent-green)' : usedH2 ? 'var(--accent-amber)' : 'var(--accent-purple)'}"
              stroke-width="${usedH2 ? 3 : 2.4}"
              stroke-dasharray="${usedH2 && !solved ? '5 3' : 'none'}"
              marker-end="url(#${solved ? 'arrow-green' : usedH2 ? 'arrow-amber' : 'arrow-purple'})" />
            <text x="274" y="80" text-anchor="middle" font-size="11" font-family="var(--font-mono)"
              fill="${solved ? 'var(--accent-green)' : usedH2 ? 'var(--accent-amber)' : 'var(--accent-purple)'}" font-weight="600">
              ${usedH2 && !solved ? '⊢ b < a (h₁!)' : solved ? 'h₁: b < a ✓' : 'h₁: b < a'}
            </text>
          ` : ''}

          <!-- Points c, b, a -->
          ${[
            { label: 'c', x: 86, sub: 'smallest' },
            { label: 'b', x: 210, sub: 'middle' },
            { label: 'a', x: 334, sub: 'largest' }
          ].map(pt => `
            <g opacity="${showPoints ? 1 : 0.35}">
              <circle cx="${pt.x}" cy="115" r="8"
                fill="${solved ? 'var(--accent-green)' : showPoints ? 'var(--accent-blue)' : 'var(--bg-elevated)'}"
                stroke="var(--bg-surface)" stroke-width="2.5" />
              <text x="${pt.x}" y="142" text-anchor="middle" font-size="14" font-family="var(--font-mono)"
                font-weight="700" fill="var(--text-primary)">${pt.label}</text>
              <text x="${pt.x}" y="158" text-anchor="middle" font-size="10"
                fill="var(--text-muted)">${showTarget ? pt.sub : ': ℝ'}</text>
            </g>
          `).join('')}
        </svg>
        <p class="viz-caption">
          ${stage === 0 ? 'Once we `intro a b c`, Lean fixes three arbitrary points on the real line ℝ.' :
            stage === 1 ? 'Variables `a, b, c : ℝ` exist, but we don\'t know their order yet.' :
            stage === 2 ? 'Hypothesis `h` holds BOTH `a > b` and `b > c` packed inside one `∧` bundle—next we unpack it!' :
            stage === 3 ? '`rcases h with ⟨h₁, h₂⟩` unpacks the bundle into two usable ordered hops `c < b` and `b < a`.' :
            stage === 4 ? 'Unfolding `a > c` to `c < a` aligns the goal direction with `lt_trans`.' :
            stage === 5 ? 'Backward reasoning! `apply lt_trans h₂` already bridges `c → b`, leaving only `b → a`.' :
            'Both hops snap together (`h₂` then `h₁`): Lean\'s kernel certifies `a > c`!'}
        </p>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * 2. GAUSS'S SUM DOT-TRIANGLE & RECTANGLE (2 * sumTo n = n * (n + 1))
   * -------------------------------------------------------------------------- */
  function renderGauss(container, stage, rerender) {
    const k = widgetState.gaussK;
    const cols = stage >= 3 ? k + 2 : k + 1;
    const rows = stage >= 3 ? k + 1 : k;
    const cell = 24;
    const padX = 28;
    const padY = 24;
    const svgW = Math.max(260, cols * cell + padX * 2);
    const svgH = rows * cell + padY * 2 + 24;

    let dotsSvg = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = padX + c * cell + cell / 2;
        const cy = padY + r * cell + cell / 2;
        let fill = 'var(--accent-blue)';
        let opacity = 1;
        let stroke = 'none';

        if (stage < 3) {
          // Showing k x (k+1) rectangle: two triangles of size sumTo k
          const inFirstTri = c <= r;
          fill = inFirstTri ? 'var(--accent-blue)' : 'var(--accent-cyan)';
        } else {
          // Inductive step: (k+1) x (k+2) rectangle built from k x (k+1) + 2*(k+1)
          const isInnerRect = r < k && c < k + 1;
          if (isInnerRect) {
            if (stage >= 5) {
              // After rw [ih], inner k x (k+1) block is unified via ih!
              fill = 'var(--accent-green)';
              opacity = 0.85;
            } else {
              fill = c <= r ? 'var(--accent-blue)' : 'var(--accent-cyan)';
            }
          } else {
            // The newly added 2 * (k + 1) border dots!
            fill = stage === 6 ? 'var(--accent-green)' : 'var(--accent-amber)';
            stroke = stage === 4 ? 'var(--text-primary)' : 'none';
          }
        }

        dotsSvg += `<circle cx="${cx}" cy="${cy}" r="7.2" fill="${fill}" opacity="${opacity}" stroke="${stroke}" stroke-width="1.6" />`;
      }
    }

    // Highlight bounding box for inner k x (k+1) rectangle during inductive step
    let innerBox = '';
    if (stage >= 3) {
      innerBox = `
        <rect x="${padX + 1}" y="${padY + 1}"
          width="${(k + 1) * cell - 2}" height="${k * cell - 2}"
          rx="8" fill="none"
          stroke="${stage >= 5 ? 'var(--accent-green)' : 'var(--accent-blue)'}"
          stroke-width="1.8" stroke-dasharray="5 4" />
      `;
    }

    const totalDots = rows * cols;
    const baseDone = stage >= 2;

    container.innerHTML = `
      <div class="viz-card">
        <div class="viz-header">
          <span class="viz-title">Geometric Intuition: Double Triangle</span>
          <span class="viz-badge ${stage === 6 ? 'badge-success' : 'badge-info'}">
            ${stage < 3 ? `k = ${k} → ${rows}×${cols} = ${totalDots}` : `k+1 = ${k + 1} → ${rows}×${cols} = ${totalDots}`}
          </span>
        </div>

        <div class="viz-subgoals-strip">
          <div class="subgoal-chip ${stage === 1 ? 'active' : baseDone ? 'done' : ''}">
            ${baseDone ? '✓' : '○'} Base Case (n = 0): 0 = 0
          </div>
          <div class="subgoal-chip ${stage >= 2 && stage < 6 ? 'active' : stage === 6 ? 'done' : ''}">
            ${stage === 6 ? '✓' : '○'} Step (k → k + 1)
          </div>
        </div>

        <svg viewBox="0 0 ${svgW} ${svgH}" class="viz-svg viz-svg-centered">
          ${innerBox}
          ${dotsSvg}
          <text x="${svgW / 2}" y="${svgH - 6}" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)" fill="var(--text-secondary)">
            ${stage < 3
              ? `2 · sumTo(${k}) = ${k} · (${k} + 1) = ${k * (k + 1)}`
              : stage < 5
              ? `2 · sumTo(${k}) + 2·(${k + 1}) dots`
              : stage === 5
              ? `ih replaces dashed box → ${k}·${k + 1} + 2·${k + 1}`
              : `✓ (${k + 1}) × (${k + 2}) = ${(k + 1) * (k + 2)}`}
          </text>
        </svg>

        <div class="viz-controls">
          <label for="gauss-slider">Test size <code>k = ${k}</code>:</label>
          <input id="gauss-slider" type="range" min="1" max="6" value="${k}" />
        </div>

        <p class="viz-caption">
          ${stage === 0 ? 'Two identical dot-triangles of size `sumTo n` interlock to form an `n × (n+1)` rectangle.' :
            stage === 1 ? '`induction n` splits the proof into two subgoals: the empty 0×1 base case, and growing `k` to `k+1`.' :
            stage === 2 ? 'Base case `n = 0` is verified by computation (`rfl`)! Only the inductive step remains.' :
            stage === 3 ? 'Unfolding `sumTo (k+1)` peels off the amber L-shaped border of `2·(k+1)` dots from the inner `k×(k+1)` block.' :
            stage === 4 ? '`Nat.mul_add` distributes the factor of `2` so the inner dashed block is explicitly `2 * sumTo k`.' :
            stage === 5 ? '`rw [ih]` swaps the entire dashed block for `k * (k + 1)` — no recursion left!' :
            '`ring` verifies `k(k+1) + 2(k+1) = (k+1)(k+2)`. Both induction subgoals are closed!'}
        </p>
      </div>
    `;

    const slider = container.querySelector('#gauss-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        widgetState.gaussK = parseInt(e.target.value, 10);
        rerender();
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 3. √2 IRRATIONALITY — PARITY & CONTRADICTION CASCADE
   * -------------------------------------------------------------------------- */
  function renderSqrt2(container, stage) {
    const nodes = [
      {
        minStage: 1,
        label: 'Assume reduced fraction',
        math: 'gcd(p, q) = 1  ∧  p² = 2q²',
        tag: 'rintro'
      },
      {
        minStage: 2,
        label: 'p² is even ⇒ p is even',
        math: stage >= 4 ? '2 ∣ p  ⇒  p = 2k' : stage >= 3 ? '2 ∣ p²  ⇒  2 ∣ p' : '2 ∣ p²',
        tag: stage >= 4 ? 'rcases' : 'even_of_sq_even'
      },
      {
        minStage: 5,
        label: 'Substitute p = 2k & cancel 2',
        math: stage >= 6 ? 'q² = 2k²' : '2q² = 4k²',
        tag: stage >= 6 ? 'cancel 2' : 'ring'
      },
      {
        minStage: 7,
        label: 'q² is even ⇒ q is even',
        math: '2 ∣ q²  ⇒  2 ∣ q',
        tag: 'even_of_sq_even'
      },
      {
        minStage: 8,
        label: 'Common factor divides GCD',
        math: stage >= 9 ? '2 ∣ 1  (!)' : '2 ∣ gcd(p, q)',
        tag: stage >= 9 ? 'rw [hcop]' : 'Nat.dvd_gcd'
      },
      {
        minStage: 10,
        label: 'Contradiction → Q.E.D.',
        math: 'False  (∴ √2 ∉ ℚ)',
        tag: 'omega',
        isBoom: true
      }
    ];

    container.innerHTML = `
      <div class="viz-card">
        <div class="viz-header">
          <span class="viz-title">Divisibility Trap Diagram</span>
          <span class="viz-badge ${stage === 10 ? 'badge-success' : stage >= 9 ? 'badge-danger' : 'badge-info'}">
            ${stage === 10 ? 'Contradiction Proved ✓' : stage >= 9 ? '2 ∣ 1 Impossible!' : `Step ${stage} / 10`}
          </span>
        </div>

        <div class="cascade-list">
          ${nodes.map((n, idx) => {
            const active = stage >= n.minStage;
            const current = active && (idx === nodes.length - 1 || stage < nodes[idx + 1].minStage);
            const cls = [
              'cascade-node',
              active ? 'reached' : 'pending',
              current ? 'current' : '',
              n.isBoom && active ? 'boom' : '',
              idx === 4 && stage === 9 ? 'danger' : ''
            ].join(' ');
            return `
              <div class="${cls}">
                <div class="cascade-step-num">${active ? (n.isBoom ? '💥' : '✓') : idx + 1}</div>
                <div class="cascade-body">
                  <div class="cascade-top">
                    <span class="cascade-label">${n.label}</span>
                    <code class="cascade-tag">${n.tag}</code>
                  </div>
                  <div class="cascade-math">${n.math}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <p class="viz-caption">
          Notice the symmetry: proving <code>2 ∣ p</code> forces <code>2 ∣ q</code> via the exact same lemma, springing the trap against <code>gcd(p, q) = 1</code>!
        </p>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
   * 4. CANTOR DIAGONAL MATRIX (Part A) + CARDINALITY DECOMPOSITION (Part B)
   * -------------------------------------------------------------------------- */
  function renderCantor(container, stage, rerender) {
    // Part A: stages 0..4 (Cantor's Diagonal Matrix)
    if (stage <= 4) {
      const grid = widgetState.cantorGrid;
      const k = widgetState.cantorK;
      const showDiag = stage >= 2;
      const showRowK = stage >= 3;
      const showClash = stage >= 4;
      const dBits = grid.map((row, idx) => (row[idx] === 0 ? 1 : 0));

      container.innerHTML = `
        <div class="viz-card">
          <div class="viz-header">
            <span class="viz-title">Part A: Interactive Cantor Matrix</span>
            <span class="viz-badge ${showClash ? 'badge-danger' : 'badge-info'}">
              ${showClash ? `Clash at (${k}, ${k}): ${grid[k][k]} ≠ ${dBits[k]}` : 'Click any bit to edit f!'}
            </span>
          </div>

          <div class="cantor-table-wrap">
            <table class="cantor-table">
              <thead>
                <tr>
                  <th>row</th>
                  ${[0, 1, 2, 3, 4, 5].map(c => `<th>j=${c}</th>`).join('')}
                  <th>⋯</th>
                </tr>
              </thead>
              <tbody>
                ${grid.map((row, r) => `
                  <tr class="${showRowK && r === k ? 'row-k' : ''}">
                    <td class="row-label ${showRowK && r === k ? 'row-k-label' : ''}">
                      f ${r}${showRowK && r === k ? ' (=k)' : ''}
                    </td>
                    ${row.map((bit, c) => {
                      const isDiag = r === c;
                      const isClash = showClash && r === k && c === k;
                      const cls = [
                        'bit-cell',
                        isDiag && showDiag ? 'diag-cell' : '',
                        isClash ? 'clash-cell' : ''
                      ].join(' ');
                      return `<td><button type="button" class="${cls}" data-r="${r}" data-c="${c}" title="Click to toggle bit f(${r})(${c})">${bit}</button></td>`;
                    }).join('')}
                    <td class="ellipsis-cell">⋯</td>
                  </tr>
                `).join('')}
                ${showDiag ? `
                  <tr class="d-row">
                    <td class="row-label d-label">d = !diag</td>
                    ${dBits.map((bit, c) => `
                      <td>
                        <span class="d-bit ${showClash && c === k ? 'clash-cell' : ''}">${bit}</span>
                      </td>
                    `).join('')}
                    <td class="ellipsis-cell">⋯</td>
                  </tr>
                ` : ''}
              </tbody>
            </table>
          </div>

          <div class="viz-controls viz-controls-row">
            <button type="button" class="btn-mini" id="cantor-random">🎲 Randomize f</button>
            ${showRowK ? `
              <label class="inline-select">
                Claimed row <code>k</code>:
                <select id="cantor-k-select">
                  ${[0, 1, 2, 3, 4, 5].map(i => `<option value="${i}" ${i === k ? 'selected' : ''}>k = ${i}</option>`).join('')}
                </select>
              </label>
            ` : ''}
          </div>

          <p class="viz-caption">
            ${stage === 0 ? 'Each row `f n` is an infinite binary sequence. Can any list `f` contain ALL of them?' :
              stage === 1 ? 'Suppose `hSurj` claims every sequence is somewhere in this table.' :
              stage === 2 ? 'The diagonal rebel `d` flips every amber diagonal cell! Try clicking any diagonal bit above—`d` stays one step ahead.' :
              stage === 3 ? `Suppose \`hSurj\` says \`d\` hides at row \`k = ${k}\`. Try changing \`k\` above—it won't save \`f\`!` :
              `Zooming into cell (${k}, ${k}): row \`f ${k}\` has \`${grid[k][k]}\`, while \`d ${k} = !(f ${k} ${k}) = ${dBits[k]}\` 💥 Impossible!`}
          </p>
        </div>
      `;

      container.querySelectorAll('.bit-cell').forEach((btn) => {
        btn.addEventListener('click', () => {
          const r = parseInt(btn.dataset.r, 10);
          const c = parseInt(btn.dataset.c, 10);
          widgetState.cantorGrid[r][c] = widgetState.cantorGrid[r][c] === 0 ? 1 : 0;
          rerender();
        });
      });
      const randBtn = container.querySelector('#cantor-random');
      if (randBtn) {
        randBtn.addEventListener('click', () => {
          randomizeCantor();
          rerender();
        });
      }
      const kSelect = container.querySelector('#cantor-k-select');
      if (kSelect) {
        kSelect.addEventListener('change', (e) => {
          widgetState.cantorK = parseInt(e.target.value, 10);
          rerender();
        });
      }
      return;
    }

    // Part B: stages 5..9 (Cardinality Set Decomposition ℝ = ℚ ∪ Irr)
    const assumedIrr = stage >= 6;
    const zipped = stage >= 7;
    const forcedR = stage >= 8;
    const proved = stage >= 9;

    container.innerHTML = `
      <div class="viz-card">
        <div class="viz-header">
          <span class="viz-title">Part B: Cardinality Balance</span>
          <span class="viz-badge ${proved ? 'badge-success' : forcedR ? 'badge-danger' : 'badge-info'}">
            ${proved ? '|ℚ| < |ℝ \\ ℚ| Proved ✓' : forcedR ? 'Contradicts ¬Countable ℝ!' : 'ℝ = ℚ ∪ Irr'}
          </span>
        </div>

        <div class="card-diagram">
          <div class="set-row">
            <div class="set-box set-q">
              <div class="set-name">ℚ (Rationals)</div>
              <div class="set-size">Countable (ℵ₀)</div>
              <div class="set-examples">0, 1/2, -3/4, 22/7…</div>
            </div>
            <div class="set-op">⊕</div>
            <div class="set-box set-irr ${assumedIrr && !proved ? 'set-assumed' : ''} ${proved ? 'set-uncount' : ''}">
              <div class="set-name">ℝ \ ℚ (Irrationals)</div>
              <div class="set-size">
                ${proved ? 'Uncountable (2^ℵ₀)!' : assumedIrr ? 'Assumed Countable?' : 'Size unknown'}
              </div>
              <div class="set-examples">√2, π, e, φ…</div>
            </div>
          </div>

          ${zipped ? `
            <div class="zip-banner ${forcedR && !proved ? 'zip-clash' : ''}">
              <span class="zip-label">Zipping both lists:</span>
              <code>q₀, r₀, q₁, r₁, q₂, r₂, …</code>
              <span class="zip-arrow">⟹</span>
              <strong>Countable (ℚ ⊕ Irr)</strong>
            </div>
          ` : ''}

          <div class="reals-box ${forcedR && !proved ? 'reals-clash' : proved ? 'reals-ok' : ''}">
            <div class="reals-top">
              <span><strong>ℝ (All Real Numbers)</strong></span>
              <span class="pill-small">Part A ✓: ¬ Countable ℝ</span>
            </div>
            <div class="reals-status">
              ${proved
                ? 'Therefore Irr CANNOT be countable! Since ℚ is countable and Irr is uncountable, there are strictly more irrationals than rationals: <strong>|ℚ| = ℵ₀ &lt; |ℝ \\ ℚ|</strong>.'
                : forcedR
                ? '💥 Surjection ℚ ⊕ Irr ↠ ℝ forces <code>Countable ℝ</code> — colliding directly with <code>hR : ¬ Countable ℝ</code>!'
                : 'Every real number is either rational or irrational: ℝ = ℚ ∪ (ℝ \\ ℚ).'}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function render(container, visual, rerender) {
    if (!visual) return;
    switch (visual.type) {
      case 'transitivity':
        renderTransitivity(container, visual.stage);
        break;
      case 'gauss':
        renderGauss(container, visual.stage, rerender);
        break;
      case 'sqrt2':
        renderSqrt2(container, visual.stage);
        break;
      case 'cantor':
        renderCantor(container, visual.stage, rerender);
        break;
    }
  }

  return { render };
})();
