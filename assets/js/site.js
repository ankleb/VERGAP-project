// Small helpers for the VERGAP website. No libraries needed.

// "Last updated" dates for the edition and transcriptions.
// For each <span data-gh-repo="..." data-gh-path="...">, ask GitHub when that
// file in ankleb/VERGAP was last changed, and show the date. This happens in
// the visitor's browser, so the date is always current without rebuilding the
// website. If GitHub cannot be reached, nothing is shown.
(function () {
  var spans = document.querySelectorAll("[data-gh-path]");
  spans.forEach(function (el) {
    var api = "https://api.github.com/repos/" + el.dataset.ghRepo +
      "/commits?per_page=1&path=" + encodeURIComponent(el.dataset.ghPath);
    fetch(api)
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (commits) {
        if (!commits.length) return;
        var d = new Date(commits[0].commit.committer.date);
        el.textContent = "Last updated " + d.toLocaleDateString("en-GB",
          { day: "numeric", month: "long", year: "numeric" });
      })
      .catch(function () {});
  });
})();

// Drop-down menus: only one open at a time; clicking elsewhere or Esc closes them.
(function () {
  var menus = document.querySelectorAll(".menu details");
  function closeAll(except) {
    menus.forEach(function (d) { if (d !== except) d.removeAttribute("open"); });
  }
  menus.forEach(function (d) {
    d.addEventListener("toggle", function () { if (d.open) closeAll(d); });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".menu details")) closeAll(null);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll(null);
  });
})();

// Script switch for the verses: Roman, Devanāgarī or Śāradā.
// The verses are stored once, in Roman transliteration (_data/verses/). This
// converts what is shown in the visitor's browser and remembers the choice.
// Only complete Sanskrit passages (marked lang="sa-Latn") change; variants,
// notes and sources stay in Roman. Without JavaScript, everything is Roman.
(function () {
  var list = document.querySelector(".verse-list");
  if (!list) return;

  var CONSONANTS = "k kh g gh ṅ c ch j jh ñ ṭ ṭh ḍ ḍh ṇ t th d dh n p ph b bh m y r l v ś ṣ s h".split(" ");
  var VOWELS = "a ā i ī u ū ṛ ṝ ḷ ḹ e ai o au".split(" ");

  // Builds { roman letter: character } from a list of Unicode code points
  function table(keys, codes) {
    var t = {};
    keys.forEach(function (k, i) { t[k] = String.fromCodePoint(codes[i]); });
    return t;
  }
  function range(from, to) {
    var r = [];
    for (var c = from; c <= to; c++) r.push(c);
    return r;
  }

  var SCRIPTS = {
    "sa-Deva": {
      consonants: table(CONSONANTS, range(0x915, 0x928).concat(range(0x92A, 0x930), [0x932], range(0x935, 0x939))),
      vowels: table(VOWELS, range(0x905, 0x90B).concat([0x960, 0x90C, 0x961, 0x90F, 0x910, 0x913, 0x914])),
      signs: table(VOWELS.slice(1), range(0x93E, 0x944).concat([0x962, 0x963, 0x947, 0x948, 0x94B, 0x94C])),
      others: table(["ṃ", "ḥ", "'", "’", "|", "||"], [0x902, 0x903, 0x93D, 0x93D, 0x964, 0x965]),
      virama: "\u094D", zero: 0x966
    },
    "sa-Shrd": {
      consonants: table(CONSONANTS, range(0x11191, 0x111AC).concat(range(0x111AE, 0x111B2))),
      vowels: table(VOWELS, range(0x11183, 0x11190)),
      signs: table(VOWELS.slice(1), range(0x111B3, 0x111BF)),
      others: table(["ṃ", "ḥ", "'", "’", "|", "||"], [0x11181, 0x11182, 0x111C1, 0x111C1, 0x111C5, 0x111C6]),
      virama: String.fromCodePoint(0x111C0), zero: 0x111D0
    }
  };

  // Longest units first: "kh" before "k", "ai" before "a", "||" before "|"
  var UNIT = /[kgcjṭḍtdpb]h|ai|au|\|\||\s+|[\s\S]/g;

  // Word spaces of the Roman text that Indian scripts do not show:
  //   after a consonant, before a letter:  "evam eva" -> evameva, "khalāt tatra" -> khalāttatra
  //   before an avagraha:                  "suduḥsaho 'nalaḥ" -> suduḥsaho'nalaḥ
  // Spaces after a vowel, ṃ or ḥ stay ("kiṃ punaḥ"), and so do those before | and ||.
  // Same principle as "smush" in the TST viewer (github.com/TST-Project/lib).
  function dropsSpace(next, open, script) {
    if (next === "'" || next === "’") return true;
    return open && Boolean(script.consonants[next] || script.vowels[next]);
  }

  function convert(text, script) {
    var out = "", open = false;   // open: the last consonant has no vowel yet
    (text.normalize("NFC").match(UNIT) || []).forEach(function (u, i, units) {
      if (/^\s/.test(u) && dropsSpace(units[i + 1], open, script)) return;
      if (script.consonants[u]) {
        out += (open ? script.virama : "") + script.consonants[u];
        open = true;
      } else if (script.vowels[u]) {
        out += open ? (script.signs[u] || "") : script.vowels[u];
        open = false;
      } else {
        if (open) out += script.virama;
        open = false;
        out += script.others[u] || (/[0-9]/.test(u) ? String.fromCodePoint(script.zero + Number(u)) : u);
      }
    });
    return open ? out + script.virama : out;
  }

  // Remember the Roman text of every passage; note numbers (<sup>) are left alone
  var passages = [];
  list.querySelectorAll('[lang="sa-Latn"]').forEach(function (el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement.closest("sup")) nodes.push({ node: node, roman: node.data });
    }
    passages.push({ el: el, nodes: nodes });
  });

  function show(lang) {
    passages.forEach(function (p) {
      p.el.lang = lang;
      p.nodes.forEach(function (n) {
        n.node.data = SCRIPTS[lang] ? convert(n.roman, SCRIPTS[lang]) : n.roman;
      });
    });
  }

  var saved = "sa-Latn";
  try { saved = localStorage.getItem("verse-script") || saved; } catch (e) {}
  if (!SCRIPTS[saved]) saved = "sa-Latn";

  var box = document.createElement("fieldset");
  box.className = "script-switch";
  box.innerHTML = "<legend>Show the verses in</legend>";
  [["sa-Latn", "Roman"], ["sa-Deva", "Devanāgarī"], ["sa-Shrd", "Śāradā"]].forEach(function (s) {
    var label = document.createElement("label"), input = document.createElement("input");
    input.type = "radio"; input.name = "verse-script"; input.value = s[0]; input.checked = s[0] === saved;
    input.addEventListener("change", function () {
      show(s[0]);
      try { localStorage.setItem("verse-script", s[0]); } catch (e) {}
    });
    label.append(input, " " + s[1]);
    box.append(label);
  });
  list.before(box);
  if (saved !== "sa-Latn") show(saved);
})();
