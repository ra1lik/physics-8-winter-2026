window.TICKETS_CURRENT = [
  {
    id: 15,
    section: "current",
    sectionTitle: "Электрический ток",
    shortTitle: "Ток, сила тока, напряжение, цепь и условия тока",
    officialPrompt: "Электрический ток. Сила тока. Направление электрического тока. Электрическое напряжение. Условия существование электрического тока в проводнике и электрической цепи. Электрическая цепь, её составные элементы.",
    blocks: [
      {
        heading: "Электрический ток, его направление и сила тока",
        source: "notebook",
        contentHtml: "<p><strong>Электрический ток</strong> — это явление упорядоченного движения заряженных частиц.</p><p><strong>Направление электрического тока</strong> совпадает с направлением движения положительных зарядов или противоположно движению отрицательных зарядов (в металлах — против движения электронов).</p><p><strong>Сила тока (I)</strong> — это скалярная физическая величина, равная отношению заряда, проходящего через поперечное сечение проводника, ко времени прохождения.</p>",
        formulas: [
          { expr: "I = <span class='frac'><span class='num'>q</span><span class='den'>t</span></span>", legend: "q — заряд (Кл), t — время (с); Ампер — основная единица СИ", units: "А (ампер)" }
        ],
        note: "Ампер определяется экспериментально по магнитному взаимодействию токов, как килограмм, метр и секунда."
      },
      {
        heading: "Электрическое напряжение и общее напряжение",
        source: "notebook",
        contentHtml: "<p><strong>Электрическое напряжение (U)</strong> — это скалярная физическая величина, равная отношению работы электрического поля по перемещению заряда к величине этого заряда.</p><p>Для однородного участка напряжение равно разности потенциалов: U = φ<sub>1</sub> − φ<sub>2</sub>. <strong>Важно:</strong> это определение не работает для источников тока!</p><p><strong>Общее напряжение</strong> — скалярная физическая величина, равная отношению работы электрического поля и сторонних сил по переносу заряда к величине этого заряда.</p>",
        formulas: [
          { expr: "U = <span class='frac'><span class='num'>A<sub>поля</sub></span><span class='den'>q</span></span> = φ<sub>1</sub> − φ<sub>2</sub>", legend: "для участка цепи без источника тока", units: "В (вольт)" },
          { expr: "U<sub>общ</sub> = <span class='frac'><span class='num'>A<sub>поля</sub> + A<sub>стор</sub></span><span class='den'>q</span></span>", legend: "общее напряжение на произвольном участке", units: "В" }
        ],
        note: ""
      },
      {
        heading: "Условия существования тока в проводнике и в цепи. Состав цепи",
        source: "notebook",
        contentHtml: "<p><strong>Условия существования тока в проводнике:</strong> 1) наличие электрического поля (источник электрического поля = источник тока); 2) наличие свободных зарядов.</p><p><strong>Условия существования тока в цепи:</strong> 1) наличие источника тока; 2) наличие свободных зарядов (проводников); 3) цепь замкнута.</p><p><strong>Электрическая цепь</strong> состоит из: 1) источника тока (роль: создаёт электрическое поле в проводниках); 2) ключа; 3) соединительных проводников; 4) потребителей (резисторы, лампы и др.). Для измерений добавляют амперметр (последовательно, R<sub>A</sub> ≈ 0, U<sub>A</sub> ≈ 0) и вольтметр (параллельно).</p>",
        formulas: [],
        note: "Действия электрического тока: тепловое (плиты), химическое (гальванопластика), магнитное (электромоторы и электромагнит)."
      }
    ],
    diagrams: ["electric-circuit"],
    relatedTerms: [41, 43, 44, 45, 46, 47, 48],
    aliases: ["электрический ток", "сила тока", "напряжение", "цепь", "амперметр"]
  },
  {
    id: 16,
    section: "current",
    sectionTitle: "Электрический ток",
    shortTitle: "Закон Ома, ВАХ, сопротивление и удельное сопротивление",
    officialPrompt: "Закон Ома для однородного участка цепи. Графическая интерпретация. Электрическое сопротивление проводников. Удельное электрическое сопротивление вещества.",
    blocks: [
      {
        heading: "Закон Ома для однородного участка цепи и графическая интерпретация",
        source: "notebook",
        contentHtml: "<p><strong>Закон Ома для однородных проводников:</strong> сила тока в проводнике прямо пропорциональна напряжению на его концах и обратно пропорциональна его сопротивлению.</p><p><strong>Важное ограничение:</strong> закон Ома работает только для металлических проводников (при постоянной температуре).</p><p><strong>Графическая интерпретация (вольт-амперная характеристика — ВАХ):</strong> график зависимости силы тока I от напряжения U при R = const — прямая, выходящая из начала координат (0, 0). Чем круче идёт прямая I(U), тем <strong>меньше</strong> сопротивление проводника (I/U = 1/R). Зависимость силы тока I(R) при постоянном напряжении U = const — гипербола.</p>",
        formulas: [
          { expr: "I = <span class='frac'><span class='num'>U</span><span class='den'>R</span></span>", legend: "U — напряжение (В), R — сопротивление (Ом)", units: "А" }
        ],
        note: ""
      },
      {
        heading: "Электрическое сопротивление и удельное сопротивление вещества",
        source: "notebook",
        contentHtml: "<p><strong>Сопротивление (R)</strong> — это характеристика проводника, зависящая от его состава и размеров и определяющая зависимость силы тока от напряжения на его концах (возникает из-за столкновений электронов с кристаллической решёткой).</p><p><strong>Удельное электрическое сопротивление (ρ)</strong> — физическая величина, численно равная сопротивлению цилиндрического проводника из данного вещества единичной длины и единичной площади поперечного сечения. Измеряется в Ом·м или Ом·мм<sup>2</sup>/м.</p>",
        formulas: [
          { expr: "R = ρ · <span class='frac'><span class='num'>l</span><span class='den'>S</span></span>", legend: "l — длина проводника, S — площадь поперечного сечения", units: "Ом" },
          { expr: "ρ = <span class='frac'><span class='num'>R · S</span><span class='den'>l</span></span>", legend: "удельное сопротивление материала (для меди 0,017 Ом·мм<sup>2</sup>/м)", units: "Ом·мм<sup>2</sup>/м или Ом·м" }
        ],
        note: "Сопротивление металлического проводника НЕ зависит от приложенного напряжения и силы тока, а зависит только от материала (ρ), длины l, сечения S и температуры."
      }
    ],
    diagrams: ["ohm-vah"],
    relatedTerms: [44, 45, 49, 50, 53],
    aliases: ["закон ома", "вах", "сопротивление", "удельное сопротивление"]
  },
  {
    id: 17,
    section: "current",
    sectionTitle: "Электрический ток",
    shortTitle: "Последовательное соединение проводников (с выводом)",
    officialPrompt: "Закон Ома для однородного участка цепи. Законы последовательного соединения проводников (с выводом).",
    blocks: [
      {
        heading: "Закон Ома и формулировка законов последовательного соединения",
        source: "notebook",
        contentHtml: "<p>По закону Ома для однородного участка цепи сила тока прямо пропорциональна напряжению и обратно пропорциональна сопротивлению: I = U / R, откуда U = I · R.</p><p>При <strong>последовательном соединении</strong> (резисторы включены один за другим без разветвлений):</p><ul><li>Общая сила тока равна силе тока в каждом из резисторов (сила тока в каждом проводнике одинаковая).</li><li>Общее напряжение равно сумме напряжений на каждом из проводников.</li><li>Общее сопротивление равно сумме сопротивлений.</li></ul>",
        formulas: [
          { expr: "I<sub>0</sub> = I<sub>1</sub> = I<sub>2</sub> = I<sub>3</sub>", legend: "сила тока во всех элементах одинакова", units: "А" },
          { expr: "U<sub>0</sub> = U<sub>1</sub> + U<sub>2</sub> + U<sub>3</sub>", legend: "общее напряжение равно сумме напряжений", units: "В" },
          { expr: "R<sub>0</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub>", legend: "общее сопротивление (для n одинаковых R<sub>0</sub> = n·R)", units: "Ом" }
        ],
        note: ""
      },
      {
        heading: "Полный вывод законов через потенциалы и закон Ома",
        source: "notebook",
        contentHtml: "<p>Пусть три резистора R<sub>1</sub>, R<sub>2</sub>, R<sub>3</sub> соединены последовательно, а потенциалы в точках до, между и после резисторов равны φ<sub>1</sub>, φ<sub>2</sub>, φ<sub>3</sub>, φ<sub>4</sub>.</p><ol><li><strong>Ток (I<sub>0</sub> = I<sub>1</sub> = I<sub>2</sub> = I<sub>3</sub>):</strong> так как ветвлений нет и заряды в цепи не накапливаются, через сечение каждого проводника за время t проходит один и тот же заряд q ⇒ I<sub>0</sub> = I<sub>1</sub> = I<sub>2</sub> = I<sub>3</sub>.</li><li><strong>Напряжение (U<sub>0</sub> = U<sub>1</sub> + U<sub>2</sub> + U<sub>3</sub>):</strong> запишем напряжения на каждом участке и на всём участке через потенциалы:<br>U<sub>1</sub> = φ<sub>1</sub> − φ<sub>2</sub>, U<sub>2</sub> = φ<sub>2</sub> − φ<sub>3</sub>, U<sub>3</sub> = φ<sub>3</sub> − φ<sub>4</sub>.<br>Общее напряжение: U<sub>0</sub> = φ<sub>1</sub> − φ<sub>4</sub> = (φ<sub>1</sub> − φ<sub>2</sub>) + (φ<sub>2</sub> − φ<sub>3</sub>) + (φ<sub>3</sub> − φ<sub>4</sub>) = U<sub>1</sub> + U<sub>2</sub> + U<sub>3</sub>.</li><li><strong>Сопротивление (R<sub>0</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub>):</strong> разделим равенство U<sub>0</sub> = U<sub>1</sub> + U<sub>2</sub> + U<sub>3</sub> почленно на общий ток I<sub>0</sub> (помня, что I<sub>0</sub> = I<sub>1</sub> = I<sub>2</sub> = I<sub>3</sub>), и применим закон Ома R = U / I к каждому слагаемому:</li></ol>",
        formulas: [
          { expr: "<span class='frac'><span class='num'>U<sub>0</sub></span><span class='den'>I<sub>0</sub></span></span> = <span class='frac'><span class='num'>U<sub>1</sub></span><span class='den'>I<sub>0</sub></span></span> + <span class='frac'><span class='num'>U<sub>2</sub></span><span class='den'>I<sub>0</sub></span></span> + <span class='frac'><span class='num'>U<sub>3</sub></span><span class='den'>I<sub>0</sub></span></span> = <span class='frac'><span class='num'>U<sub>1</sub></span><span class='den'>I<sub>1</sub></span></span> + <span class='frac'><span class='num'>U<sub>2</sub></span><span class='den'>I<sub>2</sub></span></span> + <span class='frac'><span class='num'>U<sub>3</sub></span><span class='den'>I<sub>3</sub></span></span>", legend: "откуда R<sub>0</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub>", units: "Ом" }
        ],
        note: "Следствие: напряжения на резисторах распределяются прямо пропорционально их сопротивлениям: U₁ / U₂ = R₁ / R₂."
      }
    ],
    diagrams: ["series-circuit"],
    relatedTerms: [44, 45, 49, 51, 53],
    aliases: ["последовательное соединение", "вывод последовательного", "потенциалы"]
  },
  {
    id: 18,
    section: "current",
    sectionTitle: "Электрический ток",
    shortTitle: "Параллельное соединение проводников (с выводом)",
    officialPrompt: "Закон Ома для однородного участка цепи. Законы параллельного соединения проводников (с выводом).",
    blocks: [
      {
        heading: "Закон Ома и формулировка законов параллельного соединения",
        source: "notebook",
        contentHtml: "<p>Из закона Ома для однородного участка I = U / R следует, что I / U = 1 / R (величина 1/R называется <strong>проводимостью</strong>).</p><p>При <strong>параллельном соединении</strong> (начала всех резисторов соединены в один узел A, а концы — в другой узел B):</p><ul><li>Общее напряжение равно напряжению на каждом резисторе.</li><li>Общая сила тока равна сумме токов во всех ветвях.</li><li>Общая проводимость равна сумме проводимостей.</li></ul>",
        formulas: [
          { expr: "U<sub>0</sub> = U<sub>1</sub> = U<sub>2</sub> = U<sub>3</sub>", legend: "напряжение на всех ветвях одинаково", units: "В" },
          { expr: "I<sub>0</sub> = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>", legend: "общий ток равен сумме токов в ветвях", units: "А" },
          { expr: "<span class='frac'><span class='num'>1</span><span class='den'>R<sub>0</sub></span></span> = <span class='frac'><span class='num'>1</span><span class='den'>R<sub>1</sub></span></span> + <span class='frac'><span class='num'>1</span><span class='den'>R<sub>2</sub></span></span> + <span class='frac'><span class='num'>1</span><span class='den'>R<sub>3</sub></span></span>", legend: "для двух резисторов R<sub>0</sub> = R<sub>1</sub>·R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>); для n одинаковых R<sub>0</sub> = R / n", units: "Ом<sup>−1</sup>" }
        ],
        note: ""
      },
      {
        heading: "Полный вывод законов через потенциалы узлов и закон Ома",
        source: "notebook",
        contentHtml: "<p>Пусть три резистора R<sub>1</sub>, R<sub>2</sub>, R<sub>3</sub> соединены параллельно между узлами с потенциалами φ<sub>A</sub> (слева) и φ<sub>Б</sub> (справа).</p><ol><li><strong>Напряжение (U<sub>0</sub> = U<sub>1</sub> = U<sub>2</sub> = U<sub>3</sub>):</strong> все ветви подключены к одним и тем же узлам A и Б, а соединительные провода идеальны (на них потенциал не падает), поэтому для каждой ветви напряжение равно одной и той же разности потенциалов: φ<sub>A</sub> − φ<sub>Б</sub> = U<sub>0</sub> = U<sub>1</sub> = U<sub>2</sub> = U<sub>3</sub>.</li><li><strong>Сила тока (I<sub>0</sub> = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>):</strong> заряд, входящий в узел A за время t, не накапливается в узле, а расходится по ветвям (q<sub>0</sub> = q<sub>1</sub> + q<sub>2</sub> + q<sub>3</sub>), откуда I<sub>0</sub> = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub>.</li><li><strong>Сопротивление / проводимость:</strong> разделим I<sub>0</sub> = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub> почленно на общее напряжение U<sub>0</sub> (учитывая U<sub>0</sub> = U<sub>1</sub> = U<sub>2</sub> = U<sub>3</sub>), и подставим закон Ома I / U = 1 / R:</li></ol>",
        formulas: [
          { expr: "<span class='frac'><span class='num'>I<sub>0</sub></span><span class='den'>U<sub>0</sub></span></span> = <span class='frac'><span class='num'>I<sub>1</sub></span><span class='den'>U<sub>0</sub></span></span> + <span class='frac'><span class='num'>I<sub>2</sub></span><span class='den'>U<sub>0</sub></span></span> + <span class='frac'><span class='num'>I<sub>3</sub></span><span class='den'>U<sub>0</sub></span></span> = <span class='frac'><span class='num'>I<sub>1</sub></span><span class='den'>U<sub>1</sub></span></span> + <span class='frac'><span class='num'>I<sub>2</sub></span><span class='den'>U<sub>2</sub></span></span> + <span class='frac'><span class='num'>I<sub>3</sub></span><span class='den'>U<sub>3</sub></span></span>", legend: "откуда 1/R<sub>0</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>", units: "Ом<sup>−1</sup>" }
        ],
        note: "Если параллельно резисторам подключить идеальную перемычку с R = 0 (короткое замыкание), то φ<sub>A</sub> = φ<sub>Б</sub>, напряжение на резисторах падает до нуля и ток через них равен нулю (весь ток уходит в перемычку)."
      }
    ],
    diagrams: ["parallel-circuit"],
    relatedTerms: [44, 45, 49, 52, 53],
    aliases: ["параллельное соединение", "вывод параллельного", "проводимость", "короткое замыкание"]
  }
];
