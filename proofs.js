/* ============================================================================
 * Lean 4 Interactive Simulator — Proof Data, Syntax Dictionary & Tactic States
 * Authentic Lean 4 proofs, Infoview states, plain-English goal readings,
 * exhaustive symbol-by-symbol explanations, and realistic compiler errors.
 * ============================================================================ */

window.LEAN_SYNTAX_DICT = [
  /* --- PUNCTUATION & BASIC SYNTAX --- */
  {
    key: 'turnstile',
    symbol: '⊢',
    name: 'Turnstile ("we must prove…")',
    category: 'Punctuation & Syntax',
    short: 'Separates what you ALREADY KNOW (above) from what you STILL MUST PROVE (right of ⊢).',
    detail:
      'Think of `⊢` as "therefore, prove that…". Everything listed above the horizontal line is your Local Context (given variables and already-proved facts). The formula right after `⊢` is your active Target Goal. When no `⊢` remains, your proof is 100% finished!',
    example: 'h₁ : a > b   ⊢ a > c   →   "Given h₁, prove a > c"'
  },
  {
    key: 'colon',
    symbol: ':',
    name: 'Single Colon ("has type" / "is a…")',
    category: 'Punctuation & Syntax',
    short: 'Reads as "is a" (for data) or "is a proof of" (for hypotheses).',
    detail:
      'The single colon `:` is the most important punctuation mark in Lean! For data, `a b c : ℝ` means "`a`, `b`, and `c` are real numbers." For logic, `h₁ : a > b` means "`h₁` is a proof (evidence) that `a > b`." After `theorem name : ...`, it announces the statement we are about to prove.',
    example: 'a b c : ℝ  ("real numbers")  |  h₁ : a > b  ("h₁ proves a > b")'
  },
  {
    key: 'coloneq',
    symbol: ':=',
    name: 'Colon-Equals ("is defined/proved as")',
    category: 'Punctuation & Syntax',
    short: 'Separates a theorem/variable\'s claim (left) from its actual definition or proof (right).',
    detail:
      'While `=` tests mathematical equality (like `2 + 2 = 4`), `:=` assigns a definition or proof body. In particular, `:= by` tells Lean: "Here comes a step-by-step tactic proof!"',
    example: 'theorem demo : ... := by   |   let d := fun n => !(f n n)'
  },
  {
    key: 'comma',
    symbol: ',',
    name: 'Comma ("such that" / separator)',
    category: 'Punctuation & Syntax',
    short: 'After ∀ or ∃, separates the declared variables from the claim about them; inside ⟨…⟩, separates bundled items.',
    detail:
      'Right after `∀` or `∃`, the comma `,` means "…it holds that…" or "…such that…" — it marks the end of the variable list and the start of the mathematical statement. Inside angle brackets `⟨h₁, h₂⟩` or `⟨p, q, hcop, hsq⟩`, commas separate the pieces of a bundle/tuple.',
    example: '∀ a b c : ℝ, (a > b ∧ b > c) → a > c'
  },
  {
    key: 'arrow',
    symbol: '→',
    name: 'Right Arrow ("implies" / "function to")',
    category: 'Punctuation & Syntax',
    short: 'In logic: "if … then …". In types: "a function taking … and returning …".',
    detail:
      'In `(a > b ∧ b > c) → a > c`, `→` means "implies". Bonus Lean idiom (currying): you\'ll also often see `A → B → C`, which groups RIGHT-to-left as `A → (B → C)` — equivalent to `(A ∧ B) → C`, NOT `(A → B) → C`! For data types, `ℕ → Bool` means "a function taking a natural number and returning a boolean."',
    example: '(a > b ∧ b > c) → a > c   |   sumTo : ℕ → ℕ'
  },
  {
    key: 'fatarrow',
    symbol: '=>',
    name: 'Fat Arrow ("maps to / in this case, do…")',
    category: 'Punctuation & Syntax',
    short: 'Connects an input or pattern case (left) to its output or proof steps (right).',
    detail:
      'Used in two places: (1) anonymous functions like `fun n => !(f n n)` ("the function that maps `n` to `!(f n n)`"), and (2) pattern-matching branches like `| zero => rfl` ("in the `zero` case, prove it using `rfl`"). Notice `=>` is for writing code/proofs, whereas `→` is for writing types/implications.',
    example: '| zero => rfl   |   fun n => !(f n n)'
  },
  {
    key: 'pipe',
    symbol: '|',
    name: 'Case Pipe ("branch / case")',
    category: 'Punctuation & Syntax',
    short: 'Introduces each branch in a pattern match (`def` or `induction`).',
    detail:
      'A plain keyboard pipe `|` starts a case branch (like `| 0 => 0` or `| succ k ih => ...`). Don\'t confuse it with the taller math divisibility bar `∣` (`2 ∣ p` means "2 divides p")!',
    example: '| 0 => 0   |   | n + 1 => sumTo n + (n + 1)'
  },
  {
    key: 'angles',
    symbol: '⟨ , ⟩',
    name: 'Angle Brackets (Bundle / Witness Pair)',
    category: 'Punctuation & Syntax',
    short: 'Packs or unpacks a compound proof (`∃`, `∧`, or `∣`) as a tuple of pieces.',
    detail:
      'To PROVE an existential `∃ x, P x` (or divisibility `2 ∣ p`), hand Lean `⟨witness, proof⟩`. To USE an existential or `∧` hypothesis, unpack it with `rcases h with ⟨h₁, h₂⟩` or `rintro ⟨p, q, hcop, hsq⟩`.',
    example: 'rcases h with ⟨h₁, h₂⟩   |   ⟨q * q, hsq⟩ proves 2 ∣ p * p'
  },
  {
    key: 'leftarrow',
    symbol: '←',
    name: 'Left Arrow ("rewrite backwards")',
    category: 'Punctuation & Syntax',
    short: 'Inside `rw [← h]`, replaces the RIGHT side of an equality `h : A = B` with its LEFT side.',
    detail:
      'Normally `rw [h]` replaces `A` with `B`. Putting `←` in front (`rw [← h]`) flips the direction so Lean replaces `B` with `A` instead.',
    example: 'Given hsq : p * p = 2 * (q * q), `rw [← hsq]` turns `2 * (q * q)` into `p * p`.'
  },
  {
    key: 'subtype',
    symbol: '{x : T // P}',
    name: 'Subtype Braces ("subset satisfying P")',
    category: 'Punctuation & Syntax',
    short: 'The `//` divider builds the type of all values `x : T` paired with a proof of `P x`.',
    detail:
      'In Lean, `{x : ℝ // Irrational x}` is the type of irrational numbers: each element is a pair consisting of a real number `x : ℝ` bundled with a proof that `Irrational x` holds.',
    example: '{x : ℝ // Irrational x}  =  the set of all irrational real numbers'
  },
  {
    key: 'seqcomb',
    symbol: '<;>',
    name: 'Combinator ("then apply to ALL subgoals")',
    category: 'Punctuation & Syntax',
    short: '`t₁ <;> t₂` runs tactic `t₁`, then automatically runs `t₂` on every subgoal `t₁` creates.',
    detail:
      'Saves repetition when a case split produces multiple similar branches! For example, `cases f k k <;> contradiction` splits into `true` and `false` and immediately closes both branches with `contradiction`.',
    example: 'cases f k k <;> contradiction'
  },
  {
    key: 'juxtaposition',
    symbol: 'f x y',
    name: 'Space-Separated Function Calls',
    category: 'Punctuation & Syntax',
    short: 'Lean calls functions with SPACES, not parentheses: `f x y` means `f(x, y)`.',
    detail:
      'Unlike Python or JavaScript, you write `sumTo n` instead of `sumTo(n)`, and `lt_trans h₂ h₁` instead of `lt_trans(h₂, h₁)`. Parentheses are only needed to group compound expressions like `sumTo (k + 1)` or `2 * (q * q)`.',
    example: 'f k k  means  (f(k))(k)   — the k-th bit of the k-th sequence!'
  },
  {
    key: 'comment',
    symbol: '--',
    name: 'Line Comment',
    category: 'Punctuation & Syntax',
    short: 'Human explanation ignored completely by Lean\'s proof checker.',
    detail:
      'Everything after `--` to the end of the line is purely for human readers—Lean\'s kernel ignores it when checking your proof.',
    example: '-- In Lean, `a > b` is syntactic sugar for `b < a`.'
  },

  /* --- KEYWORDS --- */
  {
    key: 'theorem',
    symbol: 'theorem',
    name: 'Theorem Declaration (`theorem`)',
    category: 'Keywords',
    short: 'Declares a named mathematical claim that Lean\'s kernel must verify.',
    detail:
      '`theorem name : Statement := by ...` introduces a mathematical proposition and checks that the proof after `:=` genuinely establishes it with zero logical gaps.',
    example: 'theorem gt_trans_demo : ∀ a b c : ℝ, (a > b ∧ b > c) → a > c := by'
  },
  {
    key: 'lemma',
    symbol: 'lemma',
    name: 'Helper Theorem (`lemma`)',
    category: 'Keywords',
    short: 'A stepping-stone theorem proved separately so larger proofs stay clean.',
    detail:
      'In Mathlib/Lean, `lemma` works just like `theorem`, signaling to human readers that it is a reusable helper result (such as `even_of_sq_even`) supporting a main theorem.',
    example: 'lemma even_of_sq_even {n : ℕ} (h : 2 ∣ n * n) : 2 ∣ n'
  },
  {
    key: 'def',
    symbol: 'def',
    name: 'Definition (`def`)',
    category: 'Keywords',
    short: 'Defines a computable function or value (like `sumTo : ℕ → ℕ`).',
    detail:
      'Unlike `theorem` (which proves a proposition), `def` creates executable data or functions that Lean can both run AND reason about inside proofs.',
    example: 'def sumTo : ℕ → ℕ | 0 => 0 | n + 1 => sumTo n + (n + 1)'
  },
  {
    key: 'by',
    symbol: 'by',
    name: 'Enter Tactic Mode (`by`)',
    category: 'Keywords',
    short: 'Switches Lean from writing a single proof expression into step-by-step tactic mode.',
    detail:
      'Right after `:= by`, each indented line is a **tactic** that transforms the open goal(s) in the Infoview until zero goals remain. You can also write tiny inline tactic blocks like `(by decide)`.',
    example: 'theorem demo : ... := by   |   (by decide)'
  },
  {
    key: 'with',
    symbol: 'with',
    name: 'Pattern / Branch Introducer (`with`)',
    category: 'Keywords',
    short: 'Names the variables or branches produced by `induction` or `rcases`.',
    detail:
      'In `rcases h with ⟨h₁, h₂⟩`, `with` specifies what names to give the unpacked pieces. In `induction n with`, `with` introduces the `| zero =>` and `| succ k ih =>` branches.',
    example: 'rcases h with ⟨h₁, h₂⟩   |   induction n with'
  },
  {
    key: 'fun',
    symbol: 'fun',
    name: 'Anonymous Function (`fun … => …`)',
    category: 'Keywords',
    short: 'Creates an inline (lambda) function without needing a separate `def`.',
    detail:
      '`fun n => !(f n n)` means "the function that takes an input `n` and outputs `!(f n n)`" (the same idea as `n => ...` in JavaScript or `lambda n: ...` in Python).',
    example: 'let d : ℕ → Bool := fun n => !(f n n)'
  },
  {
    key: 'let',
    symbol: 'let',
    name: 'Transparent Local Definition (`let`)',
    category: 'Keywords',
    short: 'Defines a local helper value whose exact formula Lean remembers so you can unfold it later.',
    detail:
      'Unlike `have` (which only remembers a fact\'s *type* and hides its proof), `let` keeps the definition transparent in the context so `dsimp [d]` can unfold `d k` back into `!(f k k)`!',
    example: 'let d : ℕ → Bool := fun n => !(f n n)'
  },
  {
    key: 'at',
    symbol: 'at',
    name: 'Target Selector (`at`)',
    category: 'Keywords',
    short: 'Applies a tactic (`rw`, `dsimp`, `simp`) inside a specific hypothesis instead of the goal `⊢`.',
    detail:
      'By default, `rw [hcop]` tries to rewrite the goal `⊢`. Adding `at hgcd` tells Lean to rewrite inside the existing hypothesis `hgcd` instead!',
    example: 'rw [hcop] at hgcd   |   dsimp [d] at hdiag'
  },

  /* --- NUMBER SETS & TYPES --- */
  {
    key: 'Nat',
    symbol: 'ℕ / Nat',
    name: 'Natural Numbers (`ℕ` / `Nat`)',
    category: 'Number Sets & Types',
    short: 'Non-negative whole numbers `{0, 1, 2, 3, …}` (note: 0 IS included!).',
    detail:
      'The blackboard-bold `ℕ` (and namespace `Nat`, e.g., `Nat.gcd`, `Nat.mul_add`) represents natural numbers built inductively from `0` (`zero`) and `+ 1` (`succ`). That\'s why `induction n` always splits a proof on `ℕ` into `zero` and `succ k`!',
    example: 'n : ℕ   |   Nat.gcd p q = 1'
  },
  {
    key: 'Rat',
    symbol: 'ℚ',
    name: 'Rational Numbers (`Rat`)',
    category: 'Number Sets & Types',
    short: 'All fractions `p / q` of integers with `q ≠ 0` (e.g., `0`, `1/2`, `-3/4`).',
    detail:
      'Blackboard-bold `ℚ` stands for "Quotients". Even though there are infinitely many fractions, they can be listed `q₀, q₁, q₂, …` in a grid, so `Countable ℚ` is true (`|ℚ| = ℵ₀`).',
    example: 'hQ : Countable ℚ   →   "The rational numbers can be listed by ℕ"'
  },
  {
    key: 'Real',
    symbol: 'ℝ',
    name: 'Real Numbers (`Real`)',
    category: 'Number Sets & Types',
    short: 'Every point on the continuous number line—all rationals PLUS all irrationals (`√2, π, e`).',
    detail:
      'Blackboard-bold `ℝ` is strictly larger than `ℕ` and `ℚ` (Cantor\'s theorem proves `¬ Countable ℝ`). Every real number is either rational or irrational.',
    example: 'a b c : ℝ   |   hR : ¬ Countable ℝ'
  },
  {
    key: 'Bool',
    symbol: 'Bool',
    name: 'Boolean (`true` / `false`)',
    category: 'Number Sets & Types',
    short: 'A computable bit (`true` or `false`), written with `!b` to flip it.',
    detail:
      'In Lean, `Bool` is a two-value data type (`true` / `false`) you can compute with (`!(f n n)`), whereas `Prop` is the universe of logical propositions (like `a > b`) that you *prove*.',
    example: 'f : ℕ → (ℕ → Bool)   →   "an infinite list of infinite bit-strings"'
  },
  {
    key: 'False',
    symbol: 'False',
    name: 'Contradiction (`False`)',
    category: 'Number Sets & Types',
    short: 'The impossible proposition—a type with ZERO valid proofs.',
    detail:
      'When your goal becomes `⊢ False`, Lean is asking you to derive a contradiction from your current assumptions (like `2 ∣ 1`, or `true = false`). Proving `False` shows your assumptions cannot all be true!',
    example: '⊢ False   →   "Show that our current hypotheses contradict each other!"'
  },
  {
    key: 'Countable',
    symbol: 'Countable',
    name: 'Countable Set/Type (`Countable`)',
    category: 'Number Sets & Types',
    short: 'Says all elements of a type can be numbered by `ℕ` (`0, 1, 2, …`) without missing any.',
    detail:
      'A type `α` is `Countable` if it is finite or can be listed in an infinite sequence indexed by `ℕ` (there is an injection `α ↪ ℕ`). Saying `¬ Countable ℝ` means `ℝ` is **uncountable** (strictly bigger than `ℕ`).',
    example: 'Countable ℚ   (true)   |   ¬ Countable ℝ   (Cantor\'s theorem)'
  },
  {
    key: 'Irrational',
    symbol: 'Irrational',
    name: 'Irrational Predicate (`Irrational x`)',
    category: 'Number Sets & Types',
    short: 'States that the real number `x : ℝ` is NOT equal to any rational number `q : ℚ`.',
    detail:
      'In Mathlib, `Irrational x` means `x ∉ Set.range ((↑) : ℚ → ℝ)` — there is no fraction `q : ℚ` equal to `x`. Examples include `√2`, `π`, and `e`.',
    example: '{x : ℝ // Irrational x}   =   the subtype of all irrational reals'
  },
  {
    key: 'Function',
    symbol: 'Function',
    name: 'Function Namespace (`Function`)',
    category: 'Number Sets & Types',
    short: 'Standard library namespace holding properties of functions, like `Function.Surjective`.',
    detail:
      'Lean groups reusable definitions about functions under the `Function` namespace (`Function.Surjective`, `Function.Injective`, `Function.Bijective`, etc.).',
    example: 'Function.Surjective f'
  },
  {
    key: 'Surjective',
    symbol: 'Surjective',
    name: 'Surjective / Onto (`Function.Surjective f`)',
    category: 'Number Sets & Types',
    short: 'Means `f` hits EVERY possible output: `∀ y, ∃ k, f k = y`.',
    detail:
      'If `f : ℕ → (ℕ → Bool)` were surjective, then for EVERY infinite bit-string `y` (including our diagonal rebel `d`!), there would have to be some row `k : ℕ` where `f k = y`.',
    example: '¬ Function.Surjective f   →   "f always misses at least one sequence!"'
  },

  /* --- LOGIC & MATH SYMBOLS --- */
  {
    key: 'forall',
    symbol: '∀',
    name: 'For All (Universal Quantifier)',
    category: 'Logic & Math',
    short: 'Upside-down A: "for every choice of…".',
    detail:
      '`∀ a b c : ℝ, P` claims `P` holds for ALL real numbers `a, b, c`, not just one example. In tactic mode, `intro a b c` peels `∀` off the goal and puts arbitrary `a b c : ℝ` into your context.',
    example: '∀ a b c : ℝ, (a > b ∧ b > c) → a > c'
  },
  {
    key: 'exists',
    symbol: '∃',
    name: 'There Exists (Existential Quantifier)',
    category: 'Logic & Math',
    short: 'Backwards E: "there is at least one…".',
    detail:
      '`∃ p q : ℕ, P` claims at least one pair `(p, q)` makes `P` true. If `∃` is in your assumptions, unpack it with `rcases` or `rintro ⟨p, q, ...⟩`.',
    example: '∃ p q : ℕ, Nat.gcd p q = 1 ∧ p * p = 2 * (q * q)'
  },
  {
    key: 'not',
    symbol: '¬',
    name: 'Logical Not (Negation)',
    category: 'Logic & Math',
    short: '"It is NOT the case that…" — literally defined in Lean as `P → False`!',
    detail:
      'Because `¬ P` is defined as `P → False`, you prove `¬ P` by assuming `P` (using `intro` or `rintro`) and deriving `False`. Conversely, if you have `hNot : ¬ P` AND `hP : P`, then applying `hNot hP` immediately produces `False`!',
    example: 'hR : ¬ Countable ℝ, hR_count : Countable ℝ  ⇒  hR hR_count : False'
  },
  {
    key: 'and',
    symbol: '∧',
    name: 'Logical And (Conjunction)',
    category: 'Logic & Math',
    short: '"Both the left statement AND the right statement are true."',
    detail:
      'A proof of `P ∧ Q` is a pair `⟨hp, hq⟩`. Unpack an `∧` hypothesis into two separate facts using `rcases h with ⟨h₁, h₂⟩` or `rintro ⟨h₁, h₂⟩`.',
    example: '(a > b ∧ b > c) → a > c   |   Nat.gcd p q = 1 ∧ p * p = 2 * (q * q)'
  },
  {
    key: 'dvd',
    symbol: '∣',
    name: 'Divides Evenly (`a ∣ b`)',
    category: 'Logic & Math',
    short: '`2 ∣ p` means "2 divides p evenly" (i.e., `∃ k, p = 2 * k`). NOT division `2 / p`!',
    detail:
      'Watch out: `2 ∣ p` is a true/false proposition saying `p` is a multiple of `2`—specifically defined as `∃ k, p = 2 * k`. That\'s why `⟨q * q, hsq⟩` proves `2 ∣ p * p`, and `rcases hp with ⟨k, hk⟩` extracts `k` with `p = 2 * k`!',
    example: '2 ∣ p   means   "p is even" (p = 2 * k for some k : ℕ)'
  },
  {
    key: 'sumtype',
    symbol: '⊕',
    name: 'Disjoint Union (`A ⊕ B`)',
    category: 'Logic & Math',
    short: '"Either an element of `A` OR an element of `B`" (tagged union).',
    detail:
      'In Lean, `ℚ ⊕ Irr` represents putting all rationals and all irrationals together into one combined collection where each item remembers whether it came from the left (`ℚ`) or right (`Irr`).',
    example: 'Countable (ℚ ⊕ {x : ℝ // Irrational x})'
  },

  /* --- INDIVIDUAL TACTICS (1-to-1 EXACT MATCHES) --- */
  {
    key: 'intro',
    symbol: 'intro',
    name: 'Introduce Hypotheses (`intro`)',
    category: 'Tactics',
    short: 'Moves `∀` variables or `→` premises from the front of the goal into your local context.',
    detail:
      'When your goal starts with `∀ x, ...` or `P → ...`, `intro` peels off that outer variable or assumption and places it above the line as a named item you can use.',
    example: 'intro a b c   |   intro h   |   intro hSurj'
  },
  {
    key: 'rintro',
    symbol: 'rintro',
    name: 'Recursive Intro & Unpack (`rintro`)',
    category: 'Tactics',
    short: 'Shortcut combining `intro` + `rcases`: introduces an assumption AND immediately unpacks `∃` / `∧`.',
    detail:
      'On `¬ ∃ p q, gcd p q = 1 ∧ p² = 2q²`, `rintro ⟨p, q, hcop, hsq⟩` assumes the existential and splits all four pieces into your local context in one single line!',
    example: 'rintro ⟨p, q, hcop, hsq⟩'
  },
  {
    key: 'change',
    symbol: 'change',
    name: 'Replace With Definitionally Equal Goal (`change`)',
    category: 'Tactics',
    short: 'Swaps the goal `⊢` for a different way of writing the EXACT same thing by definition.',
    detail:
      'In Lean, `a > c` is literally defined as `c < a`. `change c < a` asks Lean to verify that `a > c` and `c < a` are definitionally identical (no proof needed!) and display the goal as `c < a`.',
    example: 'change c < a   (rewrites `⊢ a > c` to `⊢ c < a`)'
  },
  {
    key: 'apply',
    symbol: 'apply',
    name: 'Backward Reasoning (`apply`)',
    category: 'Tactics',
    short: 'Matches a lemma\'s conclusion against your goal, leaving its remaining premises as new goals.',
    detail:
      'If a lemma says `b < a → c < a` (like `lt_trans h₂`) and your goal is `⊢ c < a`, `apply lt_trans h₂` works backward: "To prove `c < a`, it now suffices to prove `b < a`!"',
    example: 'apply lt_trans h₂'
  },
  {
    key: 'exact',
    symbol: 'exact',
    name: 'Close Goal Directly (`exact`)',
    category: 'Tactics',
    short: 'Finishes the active goal when you hand Lean a term whose type matches `⊢` verbatim.',
    detail:
      'Once a hypothesis (like `h₁ : b < a`) or function call (like `hR hR_count : False`) already has the exact type of the goal `⊢`, `exact` closes that goal completely!',
    example: 'exact h₁   |   exact hR hR_count'
  },
  {
    key: 'induction',
    symbol: 'induction',
    name: 'Structural Induction (`induction`)',
    category: 'Tactics',
    short: 'Splits a goal on `ℕ` into Base Case (`zero`) and Inductive Step (`succ k ih`).',
    detail:
      'Creates two separate open goals in the Infoview! In `case succ`, Lean automatically hands you the inductive hypothesis `ih` stating the theorem already holds for `k`.',
    example: 'induction n with | zero => ... | succ k ih => ...'
  },
  {
    key: 'rfl',
    symbol: 'rfl',
    name: 'Reflexivity (`rfl`)',
    category: 'Tactics',
    short: 'Closes an equality goal `A = B` whenever both sides compute to the exact same value.',
    detail:
      '`rfl` stands for "reflexivity of equality" (`x = x`). Lean actually evaluates computable definitions like `sumTo 0` inside the kernel, sees `0 = 0`, and closes the goal!',
    example: '| zero => rfl'
  },
  {
    key: 'simp',
    symbol: 'simp',
    name: 'Simplifier (`simp`)',
    category: 'Tactics',
    short: 'Repeatedly simplifies expressions using definitions and rewrite rules.',
    detail:
      'Used as `simp only [sumTo]` to unfold ONLY the listed definition (`sumTo (k + 1) → sumTo k + (k + 1)`) without making unexpected extra changes.',
    example: 'simp only [sumTo]'
  },
  {
    key: 'only',
    symbol: 'only',
    name: 'Restrict Simplifier (`only`)',
    category: 'Tactics',
    short: 'Modifier for `simp` telling Lean to use ONLY the exact lemmas listed in `[...]`.',
    detail:
      'Plain `simp` applies hundreds of built-in simplification lemmas automatically. Writing `simp only [sumTo]` keeps the step surgical and transparent so you see exactly one rule fire.',
    example: 'simp only [sumTo]'
  },
  {
    key: 'rw',
    symbol: 'rw',
    name: 'Rewrite Equality (`rw`)',
    category: 'Tactics',
    short: 'Given an equality `h : A = B`, replaces `A` with `B` in the goal (or in a hypothesis via `at`).',
    detail:
      'Use `rw [h]` to replace left-to-right, `rw [← h]` to replace right-to-left, and `rw [h] at h2` to rewrite inside hypothesis `h2` instead of the goal `⊢`.',
    example: 'rw [ih]   |   rw [← hsq, hk]   |   rw [hcop] at hgcd'
  },
  {
    key: 'ring',
    symbol: 'ring',
    name: 'Polynomial Algebra Solver (`ring`)',
    category: 'Tactics',
    short: 'Automatically proves polynomial identities using addition/multiplication laws.',
    detail:
      'Expands and normalizes both sides using commutativity, associativity, and distributivity—closing equations like `k * (k + 1) + 2 * (k + 1) = (k + 1) * (k + 2)` in one word!',
    example: 'ring'
  },
  {
    key: 'have',
    symbol: 'have',
    name: 'Intermediate Fact (`have`)',
    category: 'Tactics',
    short: 'Proves a new stepping-stone claim and adds it as a hypothesis in your local context.',
    detail:
      '`have hp : 2 ∣ p := ...` lets you build big proofs in readable human-sized stages without losing track of your main goal `⊢`.',
    example: 'have hp : 2 ∣ p := even_of_sq_even hp2'
  },
  {
    key: 'rcases',
    symbol: 'rcases',
    name: 'Destructure / Unpack (`rcases`)',
    category: 'Tactics',
    short: 'Splits a compound hypothesis (`∧`, `∃`, or `∣`) into its separate pieces.',
    detail:
      'Unpacks `h : A ∧ B` into `h₁ : A` and `h₂ : B`, or unpacks `hp : 2 ∣ p` (which is `∃ k, p = 2 * k`) into `k : ℕ` and `hk : p = 2 * k`!',
    example: 'rcases h with ⟨h₁, h₂⟩   |   rcases hp with ⟨k, hk⟩'
  },
  {
    key: 'decide',
    symbol: 'decide',
    name: 'Decidable Computation (`decide`)',
    category: 'Tactics',
    short: 'Proves concrete true/false facts (like `0 < 2`) by simply computing the answer!',
    detail:
      'For concrete, computable statements with no unknown variables (such as `0 < 2` or `2 + 2 = 4`), `decide` runs Lean\'s decision procedure and hands back a verified proof.',
    example: 'Nat.eq_of_mul_eq_mul_left (by decide) h1'
  },
  {
    key: 'omega',
    symbol: 'omega',
    name: 'Linear Arithmetic Solver (`omega`)',
    category: 'Tactics',
    short: 'Automatically solves linear arithmetic over `ℕ`/`ℤ` and spots impossible facts like `2 ∣ 1`.',
    detail:
      'Built into Lean 4 core! `omega` handles linear equations, inequalities, remainders, and linear divisibility contradictions—closing `⊢ False` immediately from `hgcd : 2 ∣ 1`.',
    example: 'omega   (closes `⊢ False` from `hgcd : 2 ∣ 1`)'
  },
  {
    key: 'dsimp',
    symbol: 'dsimp',
    name: 'Definitional Simplify (`dsimp`)',
    category: 'Tactics',
    short: 'Unfolds local `let` definitions and simplifies beta-reductions purely by definition.',
    detail:
      'Given `let d := fun n => !(f n n)`, running `dsimp [d] at hdiag` replaces `d k` inside `hdiag` with its exact definition `!(f k k)`.',
    example: 'dsimp [d] at hdiag'
  },
  {
    key: 'cases',
    symbol: 'cases',
    name: 'Case Split (`cases`)',
    category: 'Tactics',
    short: 'Splits the proof into one subgoal for each possible value of an expression (e.g., `true` vs `false`).',
    detail:
      'On a boolean `f k k : Bool`, `cases f k k` creates two branches: one where `f k k = false` and one where `f k k = true` (similar to `induction`, but without an inductive hypothesis).',
    example: 'cases f k k <;> contradiction'
  },
  {
    key: 'contradiction',
    symbol: 'contradiction',
    name: 'Close Direct Contradiction (`contradiction`)',
    category: 'Tactics',
    short: 'Closes any goal when your hypotheses contain an obvious impossibility like `true = false`.',
    detail:
      'Searches the local context for a false equality (e.g., `true = false` or `false = true`) or opposing hypotheses (`h : P` and `hn : ¬ P`) and immediately discharges the goal.',
    example: 'cases f k k <;> contradiction'
  }
];

// Keep backward-compatible alias used by Glossary
window.LEAN_GLOSSARY = window.LEAN_SYNTAX_DICT;

window.LEAN_PROOFS = [
  /* ==========================================================================
   * LEVEL 1: TRANSITIVITY OF > ((a > b ∧ b > c) → a > c)
   * ========================================================================== */
  {
    id: 'transitivity',
    level: 1,
    shortTitle: '1. Transitivity',
    title: 'Transitivity of Greater-Than',
    subtitle: 'If (a > b AND b > c), then a > c',
    difficulty: 'Beginner',
    concepts: ['∀ & ∧ & →', 'Colon (:)', 'Comma (,)', 'intro', 'rcases', 'apply', 'exact'],
    overview:
      'Every Lean proof is an interactive dialogue with a type-checker. Start here to learn Lean\'s core punctuation (`:`, `,`, `∧`, `→`, `:= by`, `⊢`), see how hypotheses move from the Goal into your Local Context, unpack an `∧` bundle with `rcases`, and watch backward reasoning (`apply`) close the proof.',
    preamble: [
      '-- Goal: prove that `>` is transitive on real numbers (ℝ).',
      '-- (The exact same proof works for ℕ, ℤ, ℚ, or any ordered type!)',
      '-- In Lean, `a > b` is syntactic sugar for `b < a`.'
    ],
    syntaxComments: [
      '-- SYNTAX AGENDA (hover any symbol in the code or Infoview for details!):',
      '--   `:`     means "has type" / "claims that"  (e.g., `a b c : ℝ` = real numbers)',
      '--   `∀`     means "for all";  `,` separates the variables from the claim that follows',
      '--   `∧`     means "AND";  `→` means "implies" ("if … then …")',
      '--   `:= by` means "is proved by the tactic steps indented below"'
    ],
    declaration: 'theorem gt_trans_demo : ∀ a b c : ℝ, (a > b ∧ b > c) → a > c := by',
    steps: [
      {
        code: null,
        title: 'Initial Goal State',
        concept: 'Reading the Infoview',
        explanation:
          'We just entered tactic mode (`:= by`). Nothing is in our local context yet—Lean hands us the entire theorem statement right after the turnstile `⊢` as our single open goal. Notice how `∀ a b c : ℝ,` declares three real numbers, `,` separates them from the claim, and `(a > b ∧ b > c) → a > c` reads literally as "if `a > b` AND `b > c`, then `a > c`."',
        kernelCheck:
          'Lean parsed the theorem signature and verified that `a > b ∧ b > c` and `a > c` are well-typed propositions (`Prop`).',
        goals: [
          {
            label: null,
            context: [],
            target: '∀ a b c : ℝ, (a > b ∧ b > c) → a > c',
            english: 'For every real number a, b, and c: if BOTH a > b AND b > c hold, then a > c.'
          }
        ],
        visual: { type: 'transitivity', stage: 0 }
      },
      {
        code: '  intro a b c',
        accepts: ['intro a b c', 'intros a b c'],
        title: 'Introduce Variables a, b, c',
        concept: 'Universal Quantification (∀)',
        explanation:
          'To prove a statement holds "for all real numbers `a, b, c`", we ask Lean to fix three arbitrary real numbers and move them above the line into our context. Look at the Infoview: `a b c : ℝ` now appears above `⊢`, and `∀ a b c : ℝ,` vanished from the goal!',
        kernelCheck:
          'Stripped `∀ a b c : ℝ,` from the goal (function abstraction `fun a b c => ...`) and added `a b c : ℝ` to the local context.',
        hint: 'First, peel off the `∀ a b c : ℝ,` quantifier from the front of the goal using `intro`.',
        distractors: [
          {
            code: '  exact h₁',
            error: "unknown identifier 'h₁'\n(Nothing is in your local context yet—you must `intro` variables and hypotheses first!)"
          },
          {
            code: '  rfl',
            error: "tactic 'rfl' failed: goal `∀ a b c : ℝ, ...` is not an equality `A = A`."
          },
          {
            code: '  apply lt_trans',
            error: "tactic 'apply' failed: failed to unify `?a < ?c` with `∀ a b c : ℝ, (a > b ∧ b > c) → a > c`.\nIntroduce the variables and hypothesis first."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'a b c', type: 'ℝ', kind: 'var', status: 'new' }
            ],
            target: '(a > b ∧ b > c) → a > c',
            english: 'If both a > b AND b > c hold, then a > c.'
          }
        ],
        visual: { type: 'transitivity', stage: 1 }
      },
      {
        code: '  intro h',
        accepts: ['intro h', 'intros h'],
        title: 'Assume the Combined `∧` Hypothesis',
        concept: 'Curry-Howard: Proofs as Values',
        explanation:
          'To prove `P → Q`, assume `P` is true and prove `Q`. Notice how `h : a > b ∧ b > c` uses the EXACT SAME colon `:` as `a b c : ℝ`! Right now, BOTH inequalities are bundled together inside a single hypothesis `h`.',
        kernelCheck:
          'Moved premise `a > b ∧ b > c` into the local context as typed term `h`. Only `a > c` remains to prove.',
        hint: 'Bring the premise `(a > b ∧ b > c)` into your local context as `h` using `intro h`.',
        distractors: [
          {
            code: '  intro h₁ h₂',
            error: "tactic 'intro' failed: there is only ONE implication arrow `→` here, so `intro` only introduces one bundled hypothesis `h : a > b ∧ b > c`.\n(Next step, we'll unpack `h` into `h₁` and `h₂` with `rcases`!)"
          },
          {
            code: '  change c < a',
            error: "tactic 'change' failed: `(a > b ∧ b > c) → a > c` is not definitionally equal to `c < a`.\nYou haven't introduced `h` yet."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'a b c', type: 'ℝ', kind: 'var', status: 'normal' },
              { name: 'h', type: 'a > b ∧ b > c', kind: 'hyp', status: 'new' }
            ],
            target: 'a > c',
            english: 'Given the combined fact `h` (both a > b and b > c), prove that a > c.'
          }
        ],
        visual: { type: 'transitivity', stage: 2 }
      },
      {
        code: '  rcases h with ⟨h₁, h₂⟩',
        accepts: ['rcases h with ⟨h₁, h₂⟩', 'rcases h with <h1, h2>', 'rcases h with ⟨h1, h2⟩'],
        title: 'Unpack `∧` into Separate Hypotheses `h₁` & `h₂`',
        concept: 'Destructuring `∧` (`rcases`)',
        explanation:
          '`rcases h with ⟨h₁, h₂⟩` cracks open the `∧` bundle into two independent hypotheses: `h₁ : a > b` and `h₂ : b > c`! *(Pro tip: this extra unpacking step is why seasoned Lean authors often write the curried shorthand `a > b → b > c → a > c`, which groups right-to-left as `a > b → (b > c → a > c)` and skips `rcases`!)*',
        kernelCheck:
          'Destructured conjunction `h : a > b ∧ b > c` into `h₁ : a > b` and `h₂ : b > c`.',
        hint: 'Split `h : a > b ∧ b > c` into two separate facts `h₁` and `h₂` using `rcases h with ⟨h₁, h₂⟩`.',
        distractors: [
          {
            code: '  apply lt_trans h',
            error: "type mismatch:\n  `h` has type `a > b ∧ b > c` (a bundled conjunction), whereas `lt_trans` expects a single inequality like `c < b`.\nUnpack `h` with `rcases h with ⟨h₁, h₂⟩` first!"
          },
          {
            code: '  exact h',
            error: "type mismatch:\n  `h` proves `a > b ∧ b > c`, not `a > c`."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'a b c', type: 'ℝ', kind: 'var', status: 'normal' },
              { name: 'h₁', type: 'a > b', kind: 'hyp', status: 'new' },
              { name: 'h₂', type: 'b > c', kind: 'hyp', status: 'new' }
            ],
            target: 'a > c',
            english: 'Given separate hypotheses h₁ (a > b) and h₂ (b > c), prove that a > c.'
          }
        ],
        visual: { type: 'transitivity', stage: 3 }
      },
      {
        code: '  change c < a',
        accepts: ['change c < a'],
        title: 'Unfold `a > c` as `c < a`',
        concept: 'Definitional Equality',
        explanation:
          'Lean defines `x > y` as `y < x` so library lemmas don\'t have to be duplicated for both `<` and `>`. The `change` tactic swaps the goal with a *definitionally equal* form so it\'s visually obvious how `lt_trans` matches.',
        kernelCheck:
          'Verified `a > c` ≡ `c < a` by pure definition unfolding (zero proof obligation needed).',
        hint: 'Rewrite the goal `a > c` into its underlying definition `c < a` using `change`.',
        distractors: [
          {
            code: '  exact h₁',
            error: "type mismatch:\n  h₁ has type `a > b` (i.e. `b < a`)\n  but is expected to have type `a > c` (i.e. `c < a`)."
          },
          {
            code: '  change a < c',
            error: "tactic 'change' failed: `a < c` is NOT definitionally equal to `a > c`!\nRemember `a > c` means `c < a`, not `a < c`."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'a b c', type: 'ℝ', kind: 'var', status: 'normal' },
              { name: 'h₁', type: 'a > b', kind: 'hyp', status: 'normal' },
              { name: 'h₂', type: 'b > c', kind: 'hyp', status: 'normal' }
            ],
            target: 'c < a',
            targetChanged: true,
            english: 'Prove that c is strictly less than a (definitionally identical to a > c).'
          }
        ],
        visual: { type: 'transitivity', stage: 4 }
      },
      {
        code: '  apply lt_trans h₂',
        accepts: ['apply lt_trans h₂', 'apply lt_trans h2', 'apply Nat.lt_trans h₂'],
        title: 'Backward Chain with `lt_trans`',
        concept: 'Backward Reasoning (`apply`)',
        explanation:
          'Mathlib gives us the generic lemma `lt_trans : x < y → y < z → x < z` — it works for `ℝ`, `ℚ`, `ℤ`, `ℕ`, and any ordered type! Notice there are NO parentheses around `h₂`: Lean uses spaces for function calls. Passing `h₂ : c < b` tells Lean: "To reach `c < a`, it now suffices to prove `b < a`!"',
        kernelCheck:
          'Unified `lt_trans h₂ : b < ?z → c < ?z` with goal `c < a` (setting `?z := a`), reducing the goal to the remaining premise `b < a`.',
        hint: 'Use `apply lt_trans h₂` to chain backward from `c < a` through `b` (since `h₂ : c < b`).',
        distractors: [
          {
            code: '  apply lt_trans h₁',
            error: "tactic 'apply' failed: `lt_trans h₁` proves `b < ?z`, which does NOT match the goal `c < a`!\n(Order matters: `h₂ : c < b` starts at `c`.)"
          },
          {
            code: '  exact h₂',
            error: "type mismatch:\n  h₂ has type `b > c` (i.e. `c < b`)\n  but is expected to have type `c < a`."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'a b c', type: 'ℝ', kind: 'var', status: 'normal' },
              { name: 'h₁', type: 'a > b', kind: 'hyp', status: 'normal' },
              { name: 'h₂', type: 'b > c', kind: 'hyp', status: 'used' }
            ],
            target: 'b < a',
            targetChanged: true,
            english: 'Now we only need to prove b < a (and h₁ already says a > b!).'
          }
        ],
        visual: { type: 'transitivity', stage: 5 }
      },
      {
        code: '  exact h₁',
        accepts: ['exact h₁', 'exact h1'],
        title: 'Close the Goal with `h₁`',
        concept: 'Proof Completion (`exact`)',
        explanation:
          'Our remaining goal is `b < a`, and we already hold `h₁ : a > b` (which is definitionally `b < a`). Handing `h₁` to `exact` seals the proof tree completely!',
        kernelCheck:
          'Kernel checked `h₁ : b < a` against goal `b < a`. Zero open goals remain—theorem `gt_trans_demo` is now a verified constant!',
        hint: 'Which hypothesis in our local context proves `b < a`?',
        distractors: [
          {
            code: '  exact h₂',
            error: "type mismatch:\n  h₂ has type `b > c` (`c < b`)\n  but is expected to have type `b < a`."
          },
          {
            code: '  rfl',
            error: "tactic 'rfl' failed: `b < a` is a strict inequality, not a reflexive equality."
          }
        ],
        goals: [],
        visual: { type: 'transitivity', stage: 6 }
      }
    ]
  },

  /* ==========================================================================
   * LEVEL 2: GAUSS'S SUM BY INDUCTION (2 * sumTo n = n * (n + 1))
   * ========================================================================== */
  {
    id: 'gauss-sum',
    level: 2,
    shortTitle: '2. Induction',
    title: "Gauss's Sum Formula by Induction",
    subtitle: '2 × (0 + 1 + ⋯ + n) = n × (n + 1)',
    difficulty: 'Intermediate',
    concepts: ['def & | =>', 'induction', 'Multi-Goal Branching', 'simp', 'rw', 'ring'],
    overview:
      'Lean is both a programming language and a proof assistant. Here we define a recursive function `sumTo` and prove a closed-form formula for all `n : ℕ`. Watch the Infoview split 1 goal into 2 simultaneous subgoals (`case zero` and `case succ`)!',
    preamble: [
      'def sumTo : ℕ → ℕ',
      '  | 0     => 0',
      '  | n + 1 => sumTo n + (n + 1)',
      ''
    ],
    syntaxComments: [
      '-- SYNTAX AGENDA:',
      '--   `ℕ → ℕ`      means "a function taking a natural number and returning a natural number"',
      '--   `| 0 => 0`   `|` starts a pattern-matching case; `=>` means "returns / do this"',
      '--   `(n : ℕ)`    before `:` puts `n : ℕ` straight into our context (like auto-`intro n`)'
    ],
    declaration: 'theorem gauss_sum (n : ℕ) : 2 * sumTo n = n * (n + 1) := by',
    steps: [
      {
        code: null,
        title: 'Initial Goal State',
        concept: 'Named Parameter in Signature',
        explanation:
          'Because `(n : ℕ)` was declared before the colon `:`, Lean puts `n : ℕ` into our local context automatically (saving an `intro n` step!). Notice how `sumTo n` has no parentheses—Lean calls functions using spaces.',
        kernelCheck:
          'Verified `sumTo` terminates (structural recursion on `ℕ`) and that the theorem statement is well-typed.',
        goals: [
          {
            label: null,
            context: [
              { name: 'n', type: 'ℕ', kind: 'var', status: 'new' }
            ],
            target: '2 * sumTo n = n * (n + 1)',
            english: 'Prove that twice the sum 0 + 1 + ⋯ + n equals n × (n + 1).'
          }
        ],
        visual: { type: 'gauss', stage: 0 }
      },
      {
        code: '  induction n with',
        accepts: ['induction n with', 'induction n'],
        title: 'Split by Induction on `n`',
        concept: 'Multi-Goal Branching',
        explanation:
          'Every natural number is either `0` (`zero`) or `k + 1` (`succ k`). The `induction` tactic splits our single goal into **two separate subgoals**—and gifts the second subgoal an inductive hypothesis `ih`!',
        kernelCheck:
          'Applied `Nat.rec` (the induction principle for `ℕ`), generating two subgoals: `case zero` and `case succ`.',
        hint: 'Start a proof by mathematical induction on `n` using `induction n with`.',
        distractors: [
          {
            code: '  rfl',
            error: "tactic 'rfl' failed:\n  `2 * sumTo n` cannot reduce because `n` is an unknown variable (not `0` or `k + 1`)."
          },
          {
            code: '  ring',
            error: "tactic 'ring' failed:\n  `ring` only knows polynomial algebra—it treats `sumTo n` as an opaque symbol!"
          }
        ],
        goals: [
          {
            label: 'case zero',
            context: [],
            target: '2 * sumTo 0 = 0 * (0 + 1)',
            english: 'Base case (n = 0): show that 2 × sumTo(0) equals 0 × 1.'
          },
          {
            label: 'case succ',
            context: [
              { name: 'k', type: 'ℕ', kind: 'var', status: 'new' },
              { name: 'ih', type: '2 * sumTo k = k * (k + 1)', kind: 'hyp', status: 'new' }
            ],
            target: '2 * sumTo (k + 1) = (k + 1) * (k + 1 + 1)',
            english: 'Inductive step: assuming the formula holds for k (ih), prove it for k + 1.'
          }
        ],
        visual: { type: 'gauss', stage: 1 }
      },
      {
        code: '  | zero => rfl',
        accepts: ['| zero => rfl', 'zero => rfl', 'rfl'],
        title: 'Solve Base Case (`n = 0`)',
        concept: 'Computation inside Proofs (`rfl`)',
        explanation:
          'Here `| zero =>` selects the first branch and `=>` introduces its proof. Lean actually *executes* `sumTo 0` inside the type-checker! Both sides compute to `0` (`2 * 0 = 0 * 1`), so `rfl` (reflexivity of `=`) closes Goal 1 instantly.',
        kernelCheck:
          'Reduced `2 * sumTo 0` → `0` and `0 * (0 + 1)` → `0`. Since `0 = 0`, `case zero` is discharged! 1 goal remains.',
        hint: 'Focus on `case zero`: both sides evaluate to `0`, so close it with `| zero => rfl`.',
        distractors: [
          {
            code: '  | zero => rw [ih]',
            error: "unknown identifier 'ih'\n(In `case zero`, there is no inductive hypothesis—`ih` only exists in `case succ`!)"
          },
          {
            code: '  | zero => exact n',
            error: "type mismatch: expected a proof of `2 * sumTo 0 = 0 * (0 + 1)`, not a natural number."
          }
        ],
        goals: [
          {
            label: 'case succ',
            context: [
              { name: 'k', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'ih', type: '2 * sumTo k = k * (k + 1)', kind: 'hyp', status: 'normal' }
            ],
            target: '2 * sumTo (k + 1) = (k + 1) * (k + 1 + 1)',
            english: 'Assuming 2 × sumTo(k) = k(k + 1), prove 2 × sumTo(k + 1) = (k + 1)(k + 2).'
          }
        ],
        visual: { type: 'gauss', stage: 2 }
      },
      {
        code: '  | succ k ih =>\n    simp only [sumTo]',
        accepts: ['| succ k ih => simp only [sumTo]', 'simp only [sumTo]', 'simp [sumTo]'],
        title: 'Unfold One Step of `sumTo (k + 1)`',
        concept: 'Controlled Simplification (`simp only`)',
        explanation:
          'Now we enter `| succ k ih =>` (naming the previous number `k` and our inductive hypothesis `ih`). Using `simp only [sumTo]` expands `sumTo (k + 1)` by one recursive step into `sumTo k + (k + 1)`—exposing the `sumTo k` that `ih` talks about!',
        kernelCheck:
          'Rewrote `sumTo (k + 1)` using its recursive equation `sumTo (k + 1) = sumTo k + (k + 1)`.',
        hint: 'Unfold `sumTo (k + 1)` using its definition: `| succ k ih => simp only [sumTo]`.',
        distractors: [
          {
            code: '  | succ k ih => rw [ih]',
            error: "tactic 'rewrite' failed: did not find instance of `2 * sumTo k` in the target.\n(You need to unfold `sumTo (k + 1)` first!)"
          },
          {
            code: '  | succ k ih => rfl',
            error: "tactic 'rfl' failed: left-hand side `2 * sumTo (k + 1)` does not reduce to `(k + 1) * (k + 1 + 1)`."
          }
        ],
        goals: [
          {
            label: 'case succ',
            context: [
              { name: 'k', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'ih', type: '2 * sumTo k = k * (k + 1)', kind: 'hyp', status: 'normal' }
            ],
            target: '2 * (sumTo k + (k + 1)) = (k + 1) * (k + 1 + 1)',
            targetChanged: true,
            english: 'Show 2 × (sumTo(k) + k + 1) = (k + 1)(k + 2).'
          }
        ],
        visual: { type: 'gauss', stage: 3 }
      },
      {
        code: '    rw [Nat.mul_add]',
        accepts: ['rw [Nat.mul_add]', 'rw [mul_add]'],
        title: 'Distribute `2 * (⋯ + ⋯)`',
        concept: 'Equational Rewriting (`rw`)',
        explanation:
          'We almost see `2 * sumTo k`, except the `2 *` is still outside the parentheses! Rewriting with distributivity `Nat.mul_add` turns `2 * (sumTo k + (k + 1))` into `2 * sumTo k + 2 * (k + 1)`.',
        kernelCheck:
          'Applied `Nat.mul_add 2 (sumTo k) (k + 1)` to rewrite the left-hand side.',
        hint: 'Distribute the multiplication by 2 over addition using `rw [Nat.mul_add]`.',
        distractors: [
          {
            code: '    rw [ih]',
            error: "tactic 'rewrite' failed: pattern `2 * sumTo k` is not present yet—`2 *` is still factored outside `(sumTo k + (k + 1))`."
          },
          {
            code: '    ring',
            error: "tactic 'ring' failed: `sumTo k` is still in the equation; you haven't used `ih` yet!"
          }
        ],
        goals: [
          {
            label: 'case succ',
            context: [
              { name: 'k', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'ih', type: '2 * sumTo k = k * (k + 1)', kind: 'hyp', status: 'normal' }
            ],
            target: '2 * sumTo k + 2 * (k + 1) = (k + 1) * (k + 1 + 1)',
            targetChanged: true,
            english: 'Show 2 × sumTo(k) + 2(k + 1) = (k + 1)(k + 2) — now ready for `ih`!'
          }
        ],
        visual: { type: 'gauss', stage: 4 }
      },
      {
        code: '    rw [ih]',
        accepts: ['rw [ih]'],
        title: 'Substitute the Inductive Hypothesis',
        concept: 'Using `ih`',
        explanation:
          'Boom! `2 * sumTo k` matches the left-hand side of `ih` verbatim. Rewriting with `ih` eliminates the recursive function `sumTo` completely, leaving pure polynomial algebra in `k`!',
        kernelCheck:
          'Substituted `2 * sumTo k` with `k * (k + 1)` using equality proof `ih`.',
        hint: 'Now `2 * sumTo k` appears verbatim in the goal! Substitute it with `rw [ih]`.',
        distractors: [
          {
            code: '    exact ih',
            error: "type mismatch:\n  `ih` proves `2 * sumTo k = k * (k + 1)`\n  not `2 * sumTo k + 2 * (k + 1) = (k + 1) * (k + 1 + 1)`."
          },
          {
            code: '    rw [← ih]',
            error: "tactic 'rewrite' failed: `← ih` looks for `k * (k + 1)` to replace with `2 * sumTo k`, which doesn't appear in the goal."
          }
        ],
        goals: [
          {
            label: 'case succ',
            context: [
              { name: 'k', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'ih', type: '2 * sumTo k = k * (k + 1)', kind: 'hyp', status: 'used' }
            ],
            target: 'k * (k + 1) + 2 * (k + 1) = (k + 1) * (k + 1 + 1)',
            targetChanged: true,
            english: 'Pure algebra: show k(k + 1) + 2(k + 1) equals (k + 1)(k + 2).'
          }
        ],
        visual: { type: 'gauss', stage: 5 }
      },
      {
        code: '    ring',
        accepts: ['ring'],
        title: 'Close Pure Polynomial Algebra',
        concept: 'Decision Procedures (`ring`)',
        explanation:
          'Both sides expand to `k² + 3k + 2`. Instead of manually applying associativity and commutativity ten times, Lean\'s `ring` tactic normalizes both polynomials and constructs the exact proof term automatically!',
        kernelCheck:
          'Verified polynomial identity `k * (k + 1) + 2 * (k + 1) = (k + 1) * (k + 2)`. Both induction subgoals are now closed!',
        hint: 'Both sides are identical polynomials in `k`. Which tactic closes polynomial identities automatically?',
        distractors: [
          {
            code: '    rfl',
            error: "tactic 'rfl' failed:\n  `k * (k + 1) + 2 * (k + 1)` and `(k + 1) * (k + 1 + 1)` are algebraically equal, not syntactically identical!"
          },
          {
            code: '    omega',
            error: "tactic 'omega' failed:\n  `omega` handles LINEAR arithmetic only—`k * (k + 1)` is quadratic (nonlinear). Use `ring`!"
          }
        ],
        goals: [],
        visual: { type: 'gauss', stage: 6 }
      }
    ]
  },

  /* ==========================================================================
   * LEVEL 3: IRRATIONALITY OF √2 (¬ ∃ p q : ℕ, gcd p q = 1 ∧ p² = 2q²)
   * ========================================================================== */
  {
    id: 'sqrt2',
    level: 3,
    shortTitle: '3. √2 Irrational',
    title: 'Irrationality of √2',
    subtitle: 'No coprime natural numbers satisfy p² = 2q²',
    difficulty: 'Classic Proof',
    concepts: ['¬ & ∃', '∧ & ∣', '⟨ , ⟩', 'have', 'rcases', 'rw ... at ...', 'omega'],
    overview:
      'One of mathematics\'s oldest gems, codified from scratch in Lean 4! To prove √2 cannot be written as a reduced fraction `p / q` (so `gcd p q = 1` and `p² = 2q²`), we assume such `p, q` exist and march step-by-step to the absurd conclusion `2 ∣ 1`.',
    preamble: [
      '-- Helper lemma (proved via mod-2 parity):',
      '-- lemma even_of_sq_even {n : ℕ} (h : 2 ∣ n * n) : 2 ∣ n',
      ''
    ],
    syntaxComments: [
      '-- SYNTAX AGENDA:',
      '--   `¬`        means "not" (in Lean, `¬ P` literally means `P → False`)',
      '--   `∃ p q : ℕ,` means "there exist natural numbers p and q such that…"',
      '--   `∧`        means "and";  `∣` means "divides evenly" (2 ∣ p means p = 2*k)',
      '--   `⟨a, b⟩`   packs or unpacks a bundle/witness pair;  `←` rewrites right-to-left'
    ],
    declaration: 'theorem sqrt2_irrational :\n    ¬ ∃ p q : ℕ, Nat.gcd p q = 1 ∧ p * p = 2 * (q * q) := by',
    steps: [
      {
        code: null,
        title: 'Initial Goal State',
        concept: 'Negation (`¬ P` means `P → False`)',
        explanation:
          'We want to prove `¬ ∃ p q : ℕ, ...`. In Lean, `¬ P` is literally `P → False`! So assuming a reduced fraction `p/q = √2` exists turns our target goal into `False` (a contradiction).',
        kernelCheck:
          'Parsed theorem statement; `¬ (...)` awaits an introduction of the existential assumption.',
        goals: [
          {
            label: null,
            context: [],
            target: '¬ ∃ p q : ℕ, Nat.gcd p q = 1 ∧ p * p = 2 * (q * q)',
            english: 'There do NOT exist coprime natural numbers p and q (gcd(p, q) = 1) such that p² = 2q².'
          }
        ],
        visual: { type: 'sqrt2', stage: 0 }
      },
      {
        code: '  rintro ⟨p, q, hcop, hsq⟩',
        accepts: ['rintro ⟨p, q, hcop, hsq⟩', 'rintro <p, q, hcop, hsq>'],
        title: 'Assume & Unpack the Reduced Fraction',
        concept: 'Recursive Intro (`rintro`)',
        explanation:
          'In one crisp stroke, `rintro ⟨p, q, hcop, hsq⟩` assumes the existential witness exists AND unpacks the angle-bracket bundle into four pieces: `p`, `q`, their coprimality `hcop : gcd p q = 1`, and `hsq : p * p = 2 * (q * q)`. Our target is now `False`!',
        kernelCheck:
          'Introduced assumption of type `∃ p q, ...`, destructured `∃` and `∧`, and set target goal to `False`.',
        hint: 'Assume the negation\'s premise and unpack `p`, `q`, `hcop`, and `hsq` in one step using `rintro ⟨p, q, hcop, hsq⟩`.',
        distractors: [
          {
            code: '  omega',
            error: "tactic 'omega' failed:\n  `p * p` and `q * q` are nonlinear, and `Nat.gcd` is uninterpreted by `omega`."
          },
          {
            code: '  rfl',
            error: "tactic 'rfl' failed: goal is a negation `¬ ∃ ...`, not an equality."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'p q', type: 'ℕ', kind: 'var', status: 'new' },
              { name: 'hcop', type: 'Nat.gcd p q = 1', kind: 'hyp', status: 'new' },
              { name: 'hsq', type: 'p * p = 2 * (q * q)', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            targetChanged: true,
            english: 'Derive a contradiction (False) from our assumptions that gcd(p, q) = 1 and p² = 2q².'
          }
        ],
        visual: { type: 'sqrt2', stage: 1 }
      },
      {
        code: '  have hp2 : 2 ∣ p * p := ⟨q * q, hsq⟩',
        accepts: ['have hp2 : 2 ∣ p * p := ⟨q * q, hsq⟩', 'have hp2 : 2 | p * p := <q * q, hsq>'],
        title: 'Deduce That `p²` Is Even',
        concept: 'Divisibility Witness (`⟨k, eq⟩`)',
        explanation:
          'In Lean, `2 ∣ m` ("2 divides m") is defined as `∃ c, m = 2 * c`. Since `hsq` literally says `p * p = 2 * (q * q)`, the angle-bracket pair `⟨q * q, hsq⟩` is *already* a complete proof of `2 ∣ p * p`!',
        kernelCheck:
          'Checked `⟨q * q, hsq⟩ : ∃ c, p * p = 2 * c`, adding `hp2 : 2 ∣ p * p` to the local context.',
        hint: 'Record the stepping stone `2 ∣ p * p` using `have hp2 : 2 ∣ p * p := ⟨q * q, hsq⟩`.',
        distractors: [
          {
            code: '  have hp : 2 ∣ p := ⟨q, hsq⟩',
            error: "type mismatch:\n  `hsq` proves `p * p = 2 * (q * q)`, NOT `p = 2 * q`!"
          },
          {
            code: '  exact hcop',
            error: "type mismatch: `hcop` has type `Nat.gcd p q = 1`, but goal is `False`."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'p q', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'hcop', type: 'Nat.gcd p q = 1', kind: 'hyp', status: 'normal' },
              { name: 'hsq', type: 'p * p = 2 * (q * q)', kind: 'hyp', status: 'used' },
              { name: 'hp2', type: '2 ∣ p * p', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'Derive a contradiction (now knowing that 2 divides p²).'
          }
        ],
        visual: { type: 'sqrt2', stage: 2 }
      },
      {
        code: '  have hp : 2 ∣ p := even_of_sq_even hp2',
        accepts: ['have hp : 2 ∣ p := even_of_sq_even hp2', 'have hp : 2 | p := even_of_sq_even hp2'],
        title: 'Apply Helper Lemma: `p` Must Be Even',
        concept: 'Composing Lemmas (`have`)',
        explanation:
          'If a square `p²` is even, `p` itself must be even (an odd number squared is always odd). We call our helper lemma `even_of_sq_even` like a function on the proof `hp2`!',
        kernelCheck:
          'Applied `even_of_sq_even` to `hp2 : 2 ∣ p * p`, producing `hp : 2 ∣ p`.',
        hint: 'Pass `hp2` to the helper lemma `even_of_sq_even` to get `hp : 2 ∣ p`.',
        distractors: [
          {
            code: '  have hq : 2 ∣ q := even_of_sq_even hp2',
            error: "type mismatch:\n  `even_of_sq_even hp2` proves `2 ∣ p`, not `2 ∣ q`."
          },
          {
            code: '  rw [hcop] at hp2',
            error: "tactic 'rewrite' failed: `Nat.gcd p q` does not appear inside `hp2 : 2 ∣ p * p`."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'p q', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'hcop', type: 'Nat.gcd p q = 1', kind: 'hyp', status: 'normal' },
              { name: 'hsq', type: 'p * p = 2 * (q * q)', kind: 'hyp', status: 'normal' },
              { name: 'hp2', type: '2 ∣ p * p', kind: 'hyp', status: 'used' },
              { name: 'hp', type: '2 ∣ p', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'Derive a contradiction (now knowing that p is even: 2 ∣ p).'
          }
        ],
        visual: { type: 'sqrt2', stage: 3 }
      },
      {
        code: '  rcases hp with ⟨k, hk⟩',
        accepts: ['rcases hp with ⟨k, hk⟩', 'rcases hp with <k, hk>'],
        title: 'Write `p = 2 * k`',
        concept: 'Unpacking Divisibility (`rcases`)',
        explanation:
          'Because `hp : 2 ∣ p` means `∃ k, p = 2 * k`, `rcases` extracts the explicit half `k : ℕ` along with the equation `hk : p = 2 * k` so we can substitute it into `hsq`!',
        kernelCheck:
          'Destructured `hp : 2 ∣ p` into `k : ℕ` and `hk : p = 2 * k`.',
        hint: 'Unpack `hp : 2 ∣ p` into an integer `k` and equation `hk : p = 2 * k` using `rcases`.',
        distractors: [
          {
            code: '  rw [hp] at hsq',
            error: "tactic 'rewrite' failed: `hp : 2 ∣ p` is a divisibility relation, not an equality `=`! Unpack it with `rcases` first."
          },
          {
            code: '  exact hp',
            error: "type mismatch: `hp` has type `2 ∣ p`, but goal is `False`."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'p q k', type: 'ℕ', kind: 'var', status: 'changed' },
              { name: 'hcop', type: 'Nat.gcd p q = 1', kind: 'hyp', status: 'normal' },
              { name: 'hsq', type: 'p * p = 2 * (q * q)', kind: 'hyp', status: 'normal' },
              { name: 'hk', type: 'p = 2 * k', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'Derive a contradiction (now with explicit k : ℕ satisfying p = 2k).'
          }
        ],
        visual: { type: 'sqrt2', stage: 4 }
      },
      {
        code: '  have h1 : 2 * (q * q) = 2 * (2 * (k * k)) := by\n    rw [← hsq, hk]; ring',
        accepts: ['have h1 : 2 * (q * q) = 2 * (2 * (k * k)) := by rw [← hsq, hk]; ring'],
        title: 'Substitute `p = 2k` into `p² = 2q²`',
        concept: 'Inline Sub-Proof (`:= by ...`)',
        explanation:
          'Plugging `p = 2k` into `2q² = p²` gives `2q² = (2k)(2k) = 2(2k²)`. Notice `← hsq`: the left arrow `←` rewrites `hsq` *backwards* (replacing `2 * (q * q)` with `p * p`), then `hk` swaps `p` for `2 * k`, and `ring` tidies the algebra!',
        kernelCheck:
          'Verified inline proof of `h1 : 2 * (q * q) = 2 * (2 * (k * k))` and added `h1` to context.',
        hint: 'Substitute `p = 2 * k` into `2 * (q * q) = p * p` to obtain `h1 : 2 * (q * q) = 2 * (2 * (k * k))`.',
        distractors: [
          {
            code: '  have hq2 : q * q = 2 * (k * k) := by omega',
            error: "tactic 'omega' failed: `(2 * k) * (2 * k)` is nonlinear, so `omega` cannot simplify `p * p` into `4 * (k * k)` directly."
          },
          {
            code: '  have h1 : 2 * (q * q) = 2 * (2 * (k * k)) := by rfl',
            error: "tactic 'rfl' failed: `q` and `k` are only related via hypotheses `hsq` and `hk`."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'p q k', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'hcop', type: 'Nat.gcd p q = 1', kind: 'hyp', status: 'normal' },
              { name: 'hsq', type: 'p * p = 2 * (q * q)', kind: 'hyp', status: 'used' },
              { name: 'hk', type: 'p = 2 * k', kind: 'hyp', status: 'used' },
              { name: 'h1', type: '2 * (q * q) = 2 * (2 * (k * k))', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'Derive a contradiction (now knowing 2q² = 2(2k²)).'
          }
        ],
        visual: { type: 'sqrt2', stage: 5 }
      },
      {
        code: '  have hq2 : q * q = 2 * (k * k) :=\n    Nat.eq_of_mul_eq_mul_left (by decide) h1',
        accepts: ['have hq2 : q * q = 2 * (k * k) := Nat.eq_of_mul_eq_mul_left (by decide) h1'],
        title: 'Cancel the Common Factor of `2`',
        concept: 'Nonzero Cancellation (`by decide`)',
        explanation:
          'To cancel `2 *` from both sides of `h1`, Lean insists we prove `2 > 0` (so we never silently divide by zero!). The tiny tactic `(by decide)` automatically certifies `0 < 2`, yielding `q² = 2k²`!',
        kernelCheck:
          'Verified `0 < 2` via `decide` and canceled left factor `2` in `h1` to derive `hq2 : q * q = 2 * (k * k)`.',
        hint: 'Cancel the factor of `2` on both sides of `h1` using `Nat.eq_of_mul_eq_mul_left (by decide) h1`.',
        distractors: [
          {
            code: '  have hq2 : q * q = 2 * (k * k) := Nat.eq_of_mul_eq_mul_left h1',
            error: "type mismatch: `Nat.eq_of_mul_eq_mul_left` expects a proof of `0 < 2` as its first argument before `h1`!"
          },
          {
            code: '  have hq2 : q = 2 * k := h1',
            error: "type mismatch: `h1` relates `q * q` and `2 * (k * k)`, not `q` and `2 * k`."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'p q k', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'hcop', type: 'Nat.gcd p q = 1', kind: 'hyp', status: 'normal' },
              { name: 'hk', type: 'p = 2 * k', kind: 'hyp', status: 'normal' },
              { name: 'hq2', type: 'q * q = 2 * (k * k)', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'Derive a contradiction (now knowing q² = 2k², so q² is also even!).'
          }
        ],
        visual: { type: 'sqrt2', stage: 6 }
      },
      {
        code: '  have hq : 2 ∣ q := even_of_sq_even ⟨k * k, hq2⟩',
        accepts: ['have hq : 2 ∣ q := even_of_sq_even ⟨k * k, hq2⟩', 'have hq : 2 | q := even_of_sq_even <k * k, hq2>'],
        title: 'Deduce That `q` Is Also Even!',
        concept: 'Reusing Our Lemma',
        explanation:
          'Just like we did for `p`, `⟨k * k, hq2⟩` proves `2 ∣ q * q`, so `even_of_sq_even` immediately gives `hq : 2 ∣ q`. Now BOTH `p` and `q` are even—the trap is closing!',
        kernelCheck:
          'Verified `⟨k * k, hq2⟩ : 2 ∣ q * q` and applied `even_of_sq_even` to get `hq : 2 ∣ q`.',
        hint: 'Apply `even_of_sq_even` to the witness `⟨k * k, hq2⟩` to conclude `hq : 2 ∣ q`.',
        distractors: [
          {
            code: '  have hq : 2 ∣ q := even_of_sq_even hq2',
            error: "type mismatch:\n  `hq2` is an equality `q * q = 2 * (k * k)`, whereas `even_of_sq_even` expects a divisibility proof `2 ∣ q * q` (`⟨k * k, hq2⟩`)."
          },
          {
            code: '  omega',
            error: "tactic 'omega' failed: you haven't linked `2 ∣ p` and `2 ∣ q` to `Nat.gcd p q = 1` yet!"
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'p q k', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'hcop', type: 'Nat.gcd p q = 1', kind: 'hyp', status: 'normal' },
              { name: 'hk', type: 'p = 2 * k', kind: 'hyp', status: 'normal' },
              { name: 'hq2', type: 'q * q = 2 * (k * k)', kind: 'hyp', status: 'used' },
              { name: 'hq', type: '2 ∣ q', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'Derive a contradiction (both p and q are divisible by 2!).'
          }
        ],
        visual: { type: 'sqrt2', stage: 7 }
      },
      {
        code: '  have hgcd : 2 ∣ Nat.gcd p q := Nat.dvd_gcd ⟨k, hk⟩ hq',
        accepts: ['have hgcd : 2 ∣ Nat.gcd p q := Nat.dvd_gcd ⟨k, hk⟩ hq', 'have hgcd : 2 | Nat.gcd p q := Nat.dvd_gcd <k, hk> hq'],
        title: 'Common Divisor Divides the GCD',
        concept: 'Library Composition (`Nat.dvd_gcd`)',
        explanation:
          'Any number that divides both `p` and `q` must divide their greatest common divisor `Nat.gcd p q`. Passing `⟨k, hk⟩ : 2 ∣ p` and `hq : 2 ∣ q` to `Nat.dvd_gcd` proves `2 ∣ Nat.gcd p q`!',
        kernelCheck:
          'Applied `Nat.dvd_gcd : d ∣ a → d ∣ b → d ∣ Nat.gcd a b` with `d := 2`.',
        hint: 'Combine `2 ∣ p` (`⟨k, hk⟩`) and `hq : 2 ∣ q` with `Nat.dvd_gcd` to prove `2 ∣ Nat.gcd p q`.',
        distractors: [
          {
            code: '  rw [hcop] at hq',
            error: "tactic 'rewrite' failed: `Nat.gcd p q` does not appear inside `hq : 2 ∣ q`."
          },
          {
            code: '  have hgcd : 2 ∣ Nat.gcd p q := Nat.dvd_gcd hk hq',
            error: "type mismatch: `hk` is `p = 2 * k`, not `2 ∣ p` (wrap it as `⟨k, hk⟩`)."
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'p q k', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'hcop', type: 'Nat.gcd p q = 1', kind: 'hyp', status: 'normal' },
              { name: 'hk', type: 'p = 2 * k', kind: 'hyp', status: 'used' },
              { name: 'hq', type: '2 ∣ q', kind: 'hyp', status: 'used' },
              { name: 'hgcd', type: '2 ∣ Nat.gcd p q', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'Derive a contradiction (we have 2 ∣ gcd(p, q) AND gcd(p, q) = 1!).'
          }
        ],
        visual: { type: 'sqrt2', stage: 8 }
      },
      {
        code: '  rw [hcop] at hgcd',
        accepts: ['rw [hcop] at hgcd'],
        title: 'Rewrite Inside a Hypothesis: `2 ∣ 1`!',
        concept: 'Hypothesis Rewriting (`rw ... at ...`)',
        explanation:
          'We assumed our fraction was in lowest terms: `hcop : Nat.gcd p q = 1`. Rewriting `hgcd` using `hcop` transforms `2 ∣ Nat.gcd p q` into the glaring impossibility `2 ∣ 1`!',
        kernelCheck:
          'Replaced `Nat.gcd p q` with `1` inside hypothesis `hgcd`, yielding `hgcd : 2 ∣ 1`.',
        hint: 'Substitute `hcop : Nat.gcd p q = 1` into `hgcd` using `rw [hcop] at hgcd`.',
        distractors: [
          {
            code: '  rw [hcop]',
            error: "tactic 'rewrite' failed: `Nat.gcd p q` does not appear in the goal `False`!\nUse `rw [hcop] at hgcd` to rewrite inside a hypothesis."
          },
          {
            code: '  omega',
            error: "tactic 'omega' failed: `omega` doesn't automatically substitute `Nat.gcd p q = 1` inside `2 ∣ Nat.gcd p q`. Rewrite `hcop` into `hgcd` first!"
          }
        ],
        goals: [
          {
            label: null,
            context: [
              { name: 'p q k', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'hcop', type: 'Nat.gcd p q = 1', kind: 'hyp', status: 'used' },
              { name: 'hgcd', type: '2 ∣ 1', kind: 'hyp', status: 'changed' }
            ],
            target: 'False',
            english: 'Derive False directly from the impossible fact `2 ∣ 1` ("2 divides 1")!'
          }
        ],
        visual: { type: 'sqrt2', stage: 9 }
      },
      {
        code: '  omega',
        accepts: ['omega'],
        title: 'Derive `False` from `2 ∣ 1`',
        concept: 'Closing Contradictions (`omega`)',
        explanation:
          'Can 2 divide 1? Never (`1 % 2 = 1 ≠ 0`). `omega` spots the impossible arithmetic hypothesis `hgcd : 2 ∣ 1` and derives `False`, completing our proof that √2 is irrational!',
        kernelCheck:
          'Derived `False` from `hgcd : 2 ∣ 1` via linear arithmetic decision procedure. Zero goals remain — Q.E.D.!',
        hint: 'Now `hgcd : 2 ∣ 1` is an impossible linear divisibility fact. Close the contradiction with `omega`!',
        distractors: [
          {
            code: '  ring',
            error: "tactic 'ring' failed: `ring` proves polynomial equalities, not `False` from divisibility."
          },
          {
            code: '  exact hgcd',
            error: "type mismatch: `hgcd` has type `2 ∣ 1`, whereas our goal is `False`."
          }
        ],
        goals: [],
        visual: { type: 'sqrt2', stage: 10 }
      }
    ]
  },

  /* ==========================================================================
   * LEVEL 4: MORE IRRATIONALS THAN RATIONALS (Cantor Diagonal + Countability)
   * ========================================================================== */
  {
    id: 'more-irrationals',
    level: 4,
    shortTitle: '4. More Irrationals',
    title: 'More Irrational Numbers Than Rationals',
    subtitle: 'Part A: Cantor Diagonalization (ℝ uncountable) → Part B: |ℚ| < |ℝ \\ ℚ|',
    difficulty: 'Higher-Order Logic',
    concepts: ['ℕ → (ℕ → Bool)', 'let & fun =>', '<;>', 'ℚ ⊕ Irr', '{x : ℝ // …}'],
    overview:
      'How do you compare two infinite sets in Lean? A set is **countable** if it can be listed by `ℕ`. In **Part A**, we prove Cantor\'s diagonal theorem (no function `ℕ → (ℕ → Bool)` is surjective—why `ℝ` is uncountable) in just 6 lines! In **Part B**, we combine `Countable ℚ` + `¬ Countable ℝ` to prove `¬ Countable (ℝ \\ ℚ)`, meaning strictly more irrationals than rationals (`#ℚ < #Irr`).',
    preamble: [
      '-- PART A: Cantor\'s Diagonal Argument (why ℝ is uncountable)',
      '-- Model infinite binary expansions as functions `ℕ → Bool`.',
      '-- PART B: Combine `Countable ℚ` + `¬ Countable ℝ` ⇒ `¬ Countable Irr`.'
    ],
    syntaxComments: [
      '-- SYNTAX AGENDA:',
      '--   `ℕ → (ℕ → Bool)`       a list (indexed by ℕ) of infinite bit-strings (each ℕ → Bool)',
      '--   `fun n => !(f n n)`    anonymous function mapping n to the flipped bit at (n, n)',
      '--   `<;>`                  "then run the next tactic on ALL generated subgoals"',
      '--   `ℚ ⊕ {x : ℝ // …}`     disjoint union of rationals (ℚ) and irrationals (subtype //)'
    ],
    declaration: 'theorem cantor_diagonal (f : ℕ → (ℕ → Bool)) : ¬ Function.Surjective f := by',
    partBDeclaration: 'theorem irrationals_uncountable (hQ : Countable ℚ) (hR : ¬ Countable ℝ) :\n    ¬ Countable {x : ℝ // Irrational x} := by',
    steps: [
      {
        code: null,
        part: 'A',
        title: 'Part A — Cantor\'s Diagonal Theorem',
        concept: 'Uncountability as ¬ Surjective',
        explanation:
          'Saying a set is **uncountable** means no list `f : ℕ → S` can hit every element (i.e., `f` is never surjective). Here `f : ℕ → (ℕ → Bool)` takes a row number `n : ℕ` and returns an infinite sequence `ℕ → Bool`, so `f n j` is the `j`-th bit of row `n`!',
        kernelCheck:
          'Parsed higher-order function `f : ℕ → (ℕ → Bool)`. Goal is `¬ Function.Surjective f`.',
        goals: [
          {
            label: 'Part A: cantor_diagonal',
            context: [
              { name: 'f', type: 'ℕ → (ℕ → Bool)', kind: 'var', status: 'new' }
            ],
            target: '¬ Function.Surjective f',
            english: 'Prove that no list `f` of infinite bit-strings can cover EVERY infinite bit-string.'
          }
        ],
        visual: { type: 'cantor', stage: 0 }
      },
      {
        code: '  intro hSurj',
        accepts: ['intro hSurj'],
        title: 'Assume `f` Lists Every Sequence',
        concept: 'Proof by Contradiction',
        explanation:
          'Suppose for contradiction that `f` IS surjective (`hSurj : ∀ y, ∃ k, f k = y`)—meaning every infinite sequence appears somewhere on our list. Now our goal is `False`.',
        kernelCheck:
          'Unfolded `¬ Function.Surjective f` to `Function.Surjective f → False` and introduced `hSurj`.',
        hint: 'Assume for contradiction that `f` is surjective using `intro hSurj`.',
        distractors: [
          {
            code: '  induction f',
            error: "tactic 'induction' failed: `f` is a function `ℕ → (ℕ → Bool)`, not an inductive data type like `ℕ`!"
          },
          {
            code: '  omega',
            error: "tactic 'omega' failed: `Function.Surjective` is higher-order logic, not linear arithmetic."
          }
        ],
        goals: [
          {
            label: 'Part A: cantor_diagonal',
            context: [
              { name: 'f', type: 'ℕ → (ℕ → Bool)', kind: 'var', status: 'normal' },
              { name: 'hSurj', type: 'Function.Surjective f', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            targetChanged: true,
            english: 'Derive a contradiction from assuming `f` lists every infinite bit-string.'
          }
        ],
        visual: { type: 'cantor', stage: 1 }
      },
      {
        code: '  let d : ℕ → Bool := fun n => !(f n n)',
        accepts: ['let d : ℕ → Bool := fun n => !(f n n)', 'let d := fun n => !(f n n)'],
        title: 'Construct the Diagonal Rebel `d`',
        concept: 'Local Definitions (`let` & `fun =>`)',
        explanation:
          'The genius move! `fun n => !(f n n)` defines an anonymous function taking `n : ℕ` and returning the **flipped** (`!`) diagonal bit `f n n`. By design, `d` differs from row `0` at bit `0`, from row `1` at bit `1`, ..., from *every* row `n` at bit `n`!',
        kernelCheck:
          'Defined `d : ℕ → Bool := fun n => !(f n n)` in the local context (preserving its transparent definition for later unfolding).',
        hint: 'Define the diagonal sequence `d` by flipping each diagonal entry: `let d : ℕ → Bool := fun n => !(f n n)`.',
        distractors: [
          {
            code: '  let d : ℕ → Bool := fun n => f n n',
            error: "Lean accepts this definition, BUT `d` agrees with `f n` on the diagonal instead of contradicting it—you need `!` (boolean negation) to force `d ≠ f n`!"
          },
          {
            code: '  have d : ℕ → Bool := fun n => !(f n n)',
            error: "Careful! `have` hides the body of `d` (making it opaque), so `dsimp [d]` won't be able to unfold `d k` to `!(f k k)`. Use `let` instead!"
          }
        ],
        goals: [
          {
            label: 'Part A: cantor_diagonal',
            context: [
              { name: 'f', type: 'ℕ → (ℕ → Bool)', kind: 'var', status: 'normal' },
              { name: 'hSurj', type: 'Function.Surjective f', kind: 'hyp', status: 'normal' },
              { name: 'd', type: 'ℕ → Bool := fun n => !(f n n)', kind: 'var', status: 'new' }
            ],
            target: 'False',
            english: 'Derive a contradiction using our newly constructed diagonal rebel `d`.'
          }
        ],
        visual: { type: 'cantor', stage: 2 }
      },
      {
        code: '  rcases hSurj d with ⟨k, hk⟩',
        accepts: ['rcases hSurj d with ⟨k, hk⟩', 'rcases hSurj d with <k, hk>'],
        title: 'Ask `hSurj`: "Which Row Is `d`?"',
        concept: 'Applying Surjectivity',
        explanation:
          'Since `hSurj` promised *every* sequence is on our list, applying `hSurj` to `d` must hand back some row index `k : ℕ` where `hk : f k = d`!',
        kernelCheck:
          'Applied `hSurj` to `d : ℕ → Bool` giving `∃ k, f k = d`, then unpacked witness `k : ℕ` and proof `hk : f k = d`.',
        hint: 'Feed `d` into `hSurj` and unpack the row index `k` and equality `hk : f k = d` using `rcases hSurj d with ⟨k, hk⟩`.',
        distractors: [
          {
            code: '  exact hSurj d',
            error: "type mismatch:\n  `hSurj d` has type `∃ k, f k = d`\n  but our goal is `False`."
          },
          {
            code: '  rcases hSurj with ⟨k, hk⟩',
            error: "tactic 'rcases' failed: `hSurj` is a `∀` (function), not an `∃`—you must apply it to a specific target (`hSurj d`) first!"
          }
        ],
        goals: [
          {
            label: 'Part A: cantor_diagonal',
            context: [
              { name: 'f', type: 'ℕ → (ℕ → Bool)', kind: 'var', status: 'normal' },
              { name: 'hSurj', type: 'Function.Surjective f', kind: 'hyp', status: 'used' },
              { name: 'd', type: 'ℕ → Bool := fun n => !(f n n)', kind: 'var', status: 'normal' },
              { name: 'k', type: 'ℕ', kind: 'var', status: 'new' },
              { name: 'hk', type: 'f k = d', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'Derive a contradiction from row `k` supposedly equaling `d` (`f k = d`).'
          }
        ],
        visual: { type: 'cantor', stage: 3 }
      },
      {
        code: '  have hdiag : f k k = d k := congrFun hk k',
        accepts: ['have hdiag : f k k = d k := congrFun hk k'],
        title: 'Inspect Cell `(k, k)` on the Diagonal',
        concept: 'Function Equality (`congrFun`)',
        explanation:
          'If two functions are equal (`hk : f k = d`), they must agree on every input—in particular at input `k`! Remember space-separated calls: `f k k` means `(f(k))(k)`. `congrFun hk k` zooms directly into cell `(k, k)`.',
        kernelCheck:
          'Applied `congrFun : g₁ = g₂ → ∀ x, g₁ x = g₂ x` to `hk` and `k`, producing `hdiag : f k k = d k`.',
        hint: 'Evaluate both sides of `hk : f k = d` at index `k` using `have hdiag : f k k = d k := congrFun hk k`.',
        distractors: [
          {
            code: '  have hdiag : f k k = d k := hk',
            error: "type mismatch:\n  `hk` equates functions `f k = d` (`ℕ → Bool`), not booleans `f k k = d k` (`Bool`). Use `congrFun hk k`!"
          },
          {
            code: '  contradiction',
            error: "tactic 'contradiction' failed: `f k = d` is not yet obviously contradictory—evaluate it at `k` first!"
          }
        ],
        goals: [
          {
            label: 'Part A: cantor_diagonal',
            context: [
              { name: 'f', type: 'ℕ → (ℕ → Bool)', kind: 'var', status: 'normal' },
              { name: 'd', type: 'ℕ → Bool := fun n => !(f n n)', kind: 'var', status: 'normal' },
              { name: 'k', type: 'ℕ', kind: 'var', status: 'normal' },
              { name: 'hk', type: 'f k = d', kind: 'hyp', status: 'used' },
              { name: 'hdiag', type: 'f k k = d k', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'Derive False from `f k k = d k` (where `d k` was defined as `!(f k k)`!).'
          }
        ],
        visual: { type: 'cantor', stage: 4 }
      },
      {
        code: '  dsimp [d] at hdiag\n  cases f k k <;> contradiction',
        accepts: ['dsimp [d] at hdiag; cases f k k <;> contradiction', 'cases f k k <;> contradiction'],
        title: 'Part A Complete: `b = !b` Is Impossible!',
        concept: 'Case Split + Combinator (`<;>`)',
        explanation:
          'Unfolding `d k` turns `hdiag` into `f k k = !(f k k)`. Splitting on the boolean `f k k` gives two cases: `true = false` or `false = true`—and `<;> contradiction` crushes BOTH at once! **Part A proved: `ℝ` is uncountable!** Now let\'s move to **Part B**.',
        kernelCheck:
          'Closed both boolean branches (`true = false` and `false = true`). Lemma `cantor_diagonal` verified! Advancing to Part B (`irrationals_uncountable`).',
        hint: 'Unfold `d` in `hdiag` and split on the boolean `f k k` with `dsimp [d] at hdiag` followed by `cases f k k <;> contradiction`.',
        distractors: [
          {
            code: '  rfl',
            error: "tactic 'rfl' failed: our goal is `False`, not an equality."
          },
          {
            code: '  ring',
            error: "tactic 'ring' failed: `Bool` is not a ring—split into `true` and `false` with `cases`!"
          }
        ],
        goals: [
          {
            label: 'Part B: irrationals_uncountable',
            context: [
              { name: 'hQ', type: 'Countable ℚ', kind: 'hyp', status: 'new' },
              { name: 'hR', type: '¬ Countable ℝ', kind: 'hyp', status: 'new' }
            ],
            target: '¬ Countable {x : ℝ // Irrational x}',
            targetChanged: true,
            english: 'Given ℚ is countable and ℝ is NOT countable, prove the set of irrational reals is NOT countable.'
          }
        ],
        visual: { type: 'cantor', stage: 5 }
      },
      {
        code: '  intro hIrr',
        part: 'B',
        title: 'Part B — Suppose Irrationals Were Countable',
        concept: 'Cardinality Contradiction',
        explanation:
          'Look at `{x : ℝ // Irrational x}`: the subtype braces `//` mean "the set of all real numbers `x` that satisfy `Irrational x`." To prove `¬ Countable Irr`, assume the opposite: `hIrr : Countable {x : ℝ // Irrational x}`.',
        kernelCheck:
          'Introduced `hIrr : Countable {x : ℝ // Irrational x}` and reduced target to `False`.',
        hint: 'Assume for contradiction that the irrationals are countable using `intro hIrr`.',
        distractors: [
          {
            code: '  exact hR',
            error: "type mismatch:\n  `hR` proves `¬ Countable ℝ`\n  not `¬ Countable {x : ℝ // Irrational x}`."
          },
          {
            code: '  exact hQ',
            error: "type mismatch: `hQ : Countable ℚ` does not match `¬ Countable {x : ℝ // Irrational x}`."
          }
        ],
        goals: [
          {
            label: 'Part B: irrationals_uncountable',
            context: [
              { name: 'hQ', type: 'Countable ℚ', kind: 'hyp', status: 'normal' },
              { name: 'hR', type: '¬ Countable ℝ', kind: 'hyp', status: 'normal' },
              { name: 'hIrr', type: 'Countable {x : ℝ // Irrational x}', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            targetChanged: true,
            english: 'Derive a contradiction from assuming both ℚ and the irrationals are countable.'
          }
        ],
        visual: { type: 'cantor', stage: 6 }
      },
      {
        code: '  have hUnion : Countable (ℚ ⊕ {x : ℝ // Irrational x}) :=\n    instCountableSum hQ hIrr',
        part: 'B',
        accepts: ['have hUnion : Countable (ℚ ⊕ {x : ℝ // Irrational x}) := instCountableSum hQ hIrr'],
        title: 'Union of Two Countable Sets Is Countable',
        concept: 'Disjoint Union (`⊕`) & Interleaving',
        explanation:
          '`ℚ ⊕ Irr` is the disjoint union ("either a rational OR an irrational"). If you can list all rationals (`q₀, q₁, ...`) AND list all irrationals (`r₀, r₁, ...`), you can zip them into one combined list (`q₀, r₀, q₁, r₁, ...`)! Lean\'s `instCountableSum` certifies that `ℚ ⊕ Irr` is countable.',
        kernelCheck:
          'Combined `hQ` and `hIrr` via `instCountableSum`, adding `hUnion : Countable (ℚ ⊕ Irr)` to context.',
        hint: 'Combine `hQ` and `hIrr` to show their disjoint union is countable via `instCountableSum hQ hIrr`.',
        distractors: [
          {
            code: '  exact hR hIrr',
            error: "type mismatch:\n  `hR` expects a proof of `Countable ℝ`, not `Countable {x : ℝ // Irrational x}`!"
          },
          {
            code: '  exact hR hQ',
            error: "type mismatch: `hQ` has type `Countable ℚ`, not `Countable ℝ`."
          }
        ],
        goals: [
          {
            label: 'Part B: irrationals_uncountable',
            context: [
              { name: 'hQ', type: 'Countable ℚ', kind: 'hyp', status: 'used' },
              { name: 'hR', type: '¬ Countable ℝ', kind: 'hyp', status: 'normal' },
              { name: 'hIrr', type: 'Countable {x : ℝ // Irrational x}', kind: 'hyp', status: 'used' },
              { name: 'hUnion', type: 'Countable (ℚ ⊕ {x : ℝ // Irrational x})', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'Derive a contradiction (now knowing the combined collection ℚ ⊕ Irr is countable).'
          }
        ],
        visual: { type: 'cantor', stage: 7 }
      },
      {
        code: '  have hR_count : Countable ℝ :=\n    countable_of_union_rat_irr hUnion',
        part: 'B',
        accepts: ['have hR_count : Countable ℝ := countable_of_union_rat_irr hUnion'],
        title: 'Every Real Is Either Rational or Irrational',
        concept: 'Surjection Preserves Countability',
        explanation:
          'By definition, every real number `r : ℝ` is either rational or irrational, so `ℚ ⊕ Irr` covers all of `ℝ`. Since `ℚ ⊕ Irr` is countable, that would force all of `ℝ` to be countable (`hR_count : Countable ℝ`)!',
        kernelCheck:
          'Applied surjection `ℚ ⊕ Irr ↠ ℝ` to `hUnion`, deriving `hR_count : Countable ℝ`.',
        hint: 'Transfer countability from `ℚ ⊕ Irr` to `ℝ` using `countable_of_union_rat_irr hUnion`.',
        distractors: [
          {
            code: '  exact hR hUnion',
            error: "type mismatch:\n  `hUnion` proves `Countable (ℚ ⊕ Irr)`, whereas `hR` needs `Countable ℝ`."
          },
          {
            code: '  omega',
            error: "tactic 'omega' failed: cardinality and countability are not linear integer arithmetic."
          }
        ],
        goals: [
          {
            label: 'Part B: irrationals_uncountable',
            context: [
              { name: 'hQ', type: 'Countable ℚ', kind: 'hyp', status: 'normal' },
              { name: 'hR', type: '¬ Countable ℝ', kind: 'hyp', status: 'normal' },
              { name: 'hUnion', type: 'Countable (ℚ ⊕ {x : ℝ // Irrational x})', kind: 'hyp', status: 'used' },
              { name: 'hR_count', type: 'Countable ℝ', kind: 'hyp', status: 'new' }
            ],
            target: 'False',
            english: 'We now hold BOTH `hR : ¬ Countable ℝ` AND `hR_count : Countable ℝ` — close `False`!'
          }
        ],
        visual: { type: 'cantor', stage: 8 }
      },
      {
        code: '  exact hR hR_count',
        part: 'B',
        accepts: ['exact hR hR_count'],
        title: 'Contradiction! Strictly More Irrationals Than Rationals',
        concept: 'Applying a Negation (`¬ P` is `P → False`)',
        explanation:
          'Look how clean Lean makes contradictions: `hR : ¬ Countable ℝ` is literally a function `Countable ℝ → False`. Feeding `hR_count : Countable ℝ` into `hR` (with space-separated call `hR hR_count`) produces `False`! Thus `ℚ` is countable (`ℵ₀`) while `ℝ \\ ℚ` is uncountable (`2^ℵ₀ > ℵ₀`): **there are strictly more irrational numbers than rational numbers!**',
        kernelCheck:
          'Function application `hR hR_count : False` closes the final goal. Theorem `irrationals_uncountable` is verified! Q.E.D.!',
        hint: 'Remember `hR : ¬ Countable ℝ` is a function `Countable ℝ → False`. Apply `hR` to `hR_count` with `exact`!',
        distractors: [
          {
            code: '  exact hR_count',
            error: "type mismatch:\n  `hR_count` has type `Countable ℝ`, not `False`! Apply `hR` to it: `exact hR hR_count`."
          },
          {
            code: '  exact hR_count hR',
            error: "function expected at `hR_count`!\n`hR` is the function `Countable ℝ → False`, so `hR` goes first: `exact hR hR_count`."
          }
        ],
        goals: [],
        visual: { type: 'cantor', stage: 9 }
      }
    ]
  }
];
