(function (global) {
  const VOWELS = /[аеиоуыэюя]/;
  const PERFECTIVE_GERUND = /((?:ив|ивши|ившись|ыв|ывши|ывшись)|([ая])(?:в|вши|вшись))$/;
  const ADJECTIVE = /(ее|ие|ые|ое|ими|ыми|ей|ий|ый|ой|ем|им|ым|ом|его|ого|ему|ому|их|ых|ую|юю|ая|яя|ою|ею)$/;
  const PARTICIPLE = /((?:ивш|ывш|ующ)|([ая])(?:ем|нн|вш|ющ|щ))$/;
  const REFLEXIVE = /(ся|сь)$/;
  const VERB = /((?:ила|ыла|ена|ейте|уйте|ите|или|ыли|ей|уй|ил|ыл|им|ым|ен|ило|ыло|ено|ят|ует|уют|ит|ыт|ены|ить|ыть|ишь|ую|ю)|([ая])(?:ла|на|ете|йте|ли|й|л|ем|н|ло|но|ет|ют|ны|ть|ешь|нно))$/;
  const NOUN = /(а|ев|ов|ие|ье|е|иями|ями|ами|еи|ии|и|ией|ей|ой|ий|й|иям|ям|ием|ем|ам|ом|о|у|ах|иях|ях|ы|ь|ию|ью|ю|ия|ья|я)$/;
  const DERIVATIONAL = /.*[^аеиоуыэюя]+[аеиоуыэюя].*(?:ость|ост)$/;
  const SUPERLATIVE = /(ейше|ейш)$/;

  function normalizeWord(word) {
    return (word || "")
      .toLowerCase()
      .replace(/ё/g, "е")
      .replace(/[^а-яa-z0-9]/g, "");
  }

  // Russian Snowball (Porter2) stemmer
  function stemRu(rawWord) {
    let word = normalizeWord(rawWord);
    if (word.length < 3 || !/[а-я]/.test(word)) return word;

    const m = word.match(VOWELS);
    if (!m) return word;
    const rvStart = m.index + 1;
    let rv = word.slice(rvStart);
    let head = word.slice(0, rvStart);

    // R1 and R2
    let r1 = "";
    const r1m = word.match(/[аеиоуыэюя][^аеиоуыэюя]/);
    if (r1m) r1 = word.slice(r1m.index + 2);
    let r2 = "";
    const r2m = r1.match(/[аеиоуыэюя][^аеиоуыэюя]/);
    if (r2m) r2 = r1.slice(r2m.index + 2);

    function replaceInRv(re, repl) {
      const next = rv.replace(re, repl);
      if (next !== rv) {
        rv = next;
        word = head + rv;
        return true;
      }
      return false;
    }

    // Step 1
    if (!replaceInRv(PERFECTIVE_GERUND, "$2")) {
      replaceInRv(REFLEXIVE, "");
      const adjMatch = rv.match(ADJECTIVE);
      if (adjMatch) {
        rv = rv.slice(0, rv.length - adjMatch[0].length);
        rv = rv.replace(PARTICIPLE, "$2");
        word = head + rv;
      } else if (!replaceInRv(VERB, "$2")) {
        replaceInRv(NOUN, "");
      }
    }

    // Step 2: remove trailing 'и'
    replaceInRv(/и$/, "");

    // Step 3: derivational in R2
    const wordNow = head + rv;
    const r1Now = r1m ? wordNow.slice(r1m.index + 2) : "";
    const r2Now = r2m && r1Now ? r1Now.slice((r1Now.match(/[аеиоуыэюя][^аеиоуыэюя]/) || { index: r1Now.length }).index + 2) : "";
    if (DERIVATIONAL.test(wordNow) && /(?:ость|ост)$/.test(r2Now)) {
      rv = rv.replace(/(?:ость|ост)$/, "");
    }

    // Step 4: nn -> n, superlative, soft sign
    if (!replaceInRv(/ь$/, "")) {
      replaceInRv(SUPERLATIVE, "");
      replaceInRv(/нн$/, "н");
    } else {
      replaceInRv(/нн$/, "н");
    }

    const result = head + rv;
    return result.length >= 2 ? result : word;
  }

  const STOP_WORDS = new Set([
    "в", "во", "на", "и", "а", "но", "или", "при", "по", "о", "об", "обо",
    "из", "от", "до", "к", "ко", "с", "со", "за", "для", "как", "что", "это"
  ]);

  // Двустороннее расширение частых школьных сокращений
  const ABBREV_EXPANSIONS = {
    "вэ": ["внутренн", "энерг"],
    "утб": ["уравнен", "теплов", "баланс"],
    "кпд": ["коэффициент", "полезн", "действ"],
    "двс": ["двигател", "внутрен", "сгоран"],
    "мэ": ["механическ", "энерг"],
    "вах": ["вольт", "амперн", "характеристик"],
    "зсмэ": ["закон", "сохранен", "механическ", "энерг"],
    "зсз": ["закон", "сохранен", "заряд", "франклин"],
    "эл": ["электрическ"],
    "мкт": ["молекулярн", "кинетическ", "агрегатн"],
    "кз": ["коротк", "замыкан"]
  };

  function stripHtml(html) {
    return (html || "").replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/gi, " ");
  }

  function tokenizeWords(text) {
    return (text || "")
      .toLowerCase()
      .replace(/ё/g, "е")
      .split(/[^а-яa-z0-9]+/)
      .filter(Boolean);
  }

  function levenshtein(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) dp[i][0] = i;
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[a.length][b.length];
  }

  function buildIndex(terms, tickets) {
    const entries = [];

    for (const t of terms) {
      const titleText = t.title + " " + (t.aliases || []).join(" ");
      const defText = [t.definition, t.physicalMeaning, ...(t.details || []), ...(t.formulas || []).map(f => stripHtml(f.expr) + " " + f.desc)].join(" ");
      entries.push({
        type: "term",
        id: t.id,
        item: t,
        titleText,
        bodyText: stripHtml(defText),
        titleStems: tokenizeWords(titleText).map(stemRu),
        bodyStems: tokenizeWords(stripHtml(defText)).map(stemRu)
      });
    }

    for (const k of tickets) {
      const titleText = k.shortTitle + " " + k.officialPrompt + " " + (k.aliases || []).join(" ");
      const bodyParts = [];
      for (const b of k.blocks || []) {
        bodyParts.push(b.heading, stripHtml(b.contentHtml), b.note || "");
        for (const f of b.formulas || []) {
          bodyParts.push(stripHtml(f.expr), f.legend || "");
        }
      }
      const bodyText = bodyParts.join(" ");
      entries.push({
        type: "ticket",
        id: k.id,
        item: k,
        titleText,
        bodyText,
        titleStems: tokenizeWords(titleText).map(stemRu),
        bodyStems: tokenizeWords(bodyText).map(stemRu)
      });
    }

    return entries;
  }

  function matchToken(stem, stemList, allowFuzzy) {
    if (!stem) return 0;
    for (const target of stemList) {
      if (target === stem) return 3;
      if (stem.length >= 3 && target.startsWith(stem)) return 2;
      if (allowFuzzy && stem.length >= 5 && target.length >= 5 && levenshtein(stem, target) <= 1) return 1;
    }
    return 0;
  }

  function expandQueryTokens(rawQuery) {
    const rawTokens = tokenizeWords(rawQuery);
    const meaningful = rawTokens.filter(w => !STOP_WORDS.has(w));
    const base = meaningful.length ? meaningful : rawTokens;
    const expanded = [];
    for (const tok of base) {
      if (ABBREV_EXPANSIONS[tok]) {
        expanded.push({ original: tok, alternatives: [tok, ...ABBREV_EXPANSIONS[tok]], isGroup: true });
      } else {
        expanded.push({ original: tok, stem: stemRu(tok), isGroup: false });
      }
    }
    return expanded;
  }

  function searchIndex(entries, rawQuery) {
    const q = (rawQuery || "").trim();
    if (!q) return [];
    const tokens = expandQueryTokens(q);
    if (!tokens.length) return [];

    function runPass(allowFuzzy) {
      const results = [];
      for (const entry of entries) {
        let totalScore = 0;
        let allMatched = true;

        for (const tok of tokens) {
          if (tok.isGroup) {
            // Либо сама аббревиатура в алиасах, либо все слова расшифровки
            const direct = Math.max(
              matchToken(tok.original, entry.titleStems, false) * 4,
              matchToken(tok.original, entry.bodyStems, false) * 2
            );
            const wordsMatch = tok.alternatives.slice(1).every(part => {
              const pStem = stemRu(part);
              return matchToken(pStem, entry.titleStems, false) > 0 || matchToken(pStem, entry.bodyStems, false) > 0;
            });
            if (direct > 0) {
              totalScore += direct + 6;
            } else if (wordsMatch) {
              totalScore += 8;
            } else {
              allMatched = false;
              break;
            }
          } else {
            const titleHit = matchToken(tok.stem, entry.titleStems, allowFuzzy);
            const bodyHit = matchToken(tok.stem, entry.bodyStems, allowFuzzy);
            if (!titleHit && !bodyHit) {
              allMatched = false;
              break;
            }
            totalScore += titleHit * 5 + bodyHit * 2;
          }
        }

        if (allMatched) {
          results.push({ ...entry, score: totalScore });
        }
      }
      return results;
    }

    let hits = runPass(false);
    if (!hits.length) {
      hits = runPass(true);
    }

    hits.sort((a, b) => b.score - a.score || (a.type === "ticket" ? -1 : 1) || a.id - b.id);
    return hits;
  }

  function highlightText(text, rawQuery) {
    const str = String(text || "");
    const tokens = expandQueryTokens(rawQuery);
    const stems = [];
    for (const t of tokens) {
      if (t.isGroup) {
        stems.push(t.original, ...t.alternatives.slice(1).map(stemRu));
      } else if (t.stem && t.stem.length >= 2) {
        stems.push(t.stem);
      }
    }
    if (!stems.length) return str;

    return str.replace(/[а-яА-ЯёЁa-zA-Z0-9]+/g, (word) => {
      const wStem = stemRu(word);
      const hit = stems.some(s => wStem === s || (s.length >= 3 && wStem.startsWith(s)));
      return hit ? `<mark>${word}</mark>` : word;
    });
  }

  global.PhysicsSearch = {
    stemRu,
    normalizeWord,
    buildIndex,
    searchIndex,
    highlightText
  };
})(typeof window !== "undefined" ? window : globalThis);
