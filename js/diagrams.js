window.PHYSICS_DIAGRAMS = {
  "heat-transfer": {
    title: "Три вида теплопередачи",
    caption: "Тепло всегда самопроизвольно переходит от тела с большей температурой к телу с меньшей. Излучение — единственный вид, работающий в вакууме.",
    svg: `
      <svg viewBox="0 0 640 210" class="w-full h-auto block" role="img" aria-label="Схема трёх видов теплопередачи">
        <rect x="0" y="0" width="640" height="210" fill="#ffffff"/>
        <!-- 1. Теплопроводность -->
        <g transform="translate(12,12)">
          <rect x="0" y="0" width="196" height="186" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <rect x="0" y="0" width="196" height="28" fill="#111111"/>
          <text x="10" y="19" fill="#ffffff" font-size="13" font-weight="600">1. Теплопроводность</text>
          <rect x="20" y="76" width="156" height="22" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <rect x="20" y="76" width="44" height="22" fill="#ff4d00"/>
          <circle cx="42" cy="87" r="4" fill="#ffffff"/>
          <circle cx="84" cy="87" r="4" fill="#111111"/>
          <circle cx="116" cy="87" r="4" fill="#111111"/>
          <circle cx="148" cy="87" r="4" fill="#111111"/>
          <path d="M58 60 L138 60" stroke="#ff4d00" stroke-width="2.5"/>
          <polygon points="138,55 150,60 138,65" fill="#ff4d00"/>
          <text x="16" y="128" fill="#111111" font-size="12">При контакте без</text>
          <text x="16" y="146" fill="#111111" font-size="12">переноса вещества</text>
          <text x="16" y="170" fill="#52525b" font-size="12">Пример: кочерга в печке</text>
        </g>
        <!-- 2. Конвекция -->
        <g transform="translate(222,12)">
          <rect x="0" y="0" width="196" height="186" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <rect x="0" y="0" width="196" height="28" fill="#111111"/>
          <text x="10" y="19" fill="#ffffff" font-size="13" font-weight="600">2. Конвекция</text>
          <rect x="52" y="102" width="92" height="14" fill="#ff4d00" stroke="#111111" stroke-width="1.5"/>
          <path d="M98 98 C98 76, 66 76, 66 54 C66 44, 130 44, 130 54 C130 76, 98 76, 98 98" fill="none" stroke="#1d4ed8" stroke-width="2"/>
          <path d="M98 98 L98 46" stroke="#ff4d00" stroke-width="2.5"/>
          <polygon points="93,52 98,40 103,52" fill="#ff4d00"/>
          <text x="16" y="138" fill="#111111" font-size="12">Струями жидкости</text>
          <text x="16" y="154" fill="#111111" font-size="12">или газа (тёплый вверх)</text>
          <text x="16" y="172" fill="#52525b" font-size="12">Пример: батарея</text>
        </g>
        <!-- 3. Излучение -->
        <g transform="translate(432,12)">
          <rect x="0" y="0" width="196" height="186" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <rect x="0" y="0" width="196" height="28" fill="#111111"/>
          <text x="10" y="19" fill="#ffffff" font-size="13" font-weight="600">3. Излучение</text>
          <circle cx="42" cy="74" r="18" fill="#f5c542" stroke="#111111" stroke-width="2"/>
          <path d="M68 62 Q78 54 88 62 T108 62 T128 62" fill="none" stroke="#ff4d00" stroke-width="2"/>
          <path d="M68 78 Q78 70 88 78 T108 78 T128 78" fill="none" stroke="#ff4d00" stroke-width="2"/>
          <path d="M68 94 Q78 86 88 94 T108 94 T128 94" fill="none" stroke="#ff4d00" stroke-width="2"/>
          <rect x="142" y="54" width="34" height="46" fill="#111111"/>
          <text x="16" y="132" fill="#111111" font-size="12">Электромагнитными</text>
          <text x="16" y="148" fill="#111111" font-size="12">ИК-волнами в вакууме</text>
          <text x="16" y="172" fill="#52525b" font-size="12">Пример: Солнце</text>
        </g>
      </svg>`
  },
  "heating-graph": {
    title: "График t(Q) при нагревании и охлаждении",
    caption: "Чем меньше удельная теплоёмкость вещества c (при равных массах), тем круче идёт прямая на графике t(Q): медь нагревается быстрее воды.",
    svg: `
      <svg viewBox="0 0 640 240" class="w-full h-auto block" role="img" aria-label="График зависимости температуры от количества теплоты">
        <rect x="0" y="0" width="640" height="240" fill="#ffffff"/>
        <!-- Левый график: сравнение c1 и c2 -->
        <g transform="translate(20,16)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">Нагрев двух тел равной массы (c₂ &lt; c₁)</text>
          <line x1="42" y1="184" x2="292" y2="184" stroke="#111111" stroke-width="2"/>
          <line x1="42" y1="30" x2="42" y2="184" stroke="#111111" stroke-width="2"/>
          <line x1="42" y1="108" x2="270" y2="108" stroke="#d4d4d8" stroke-dasharray="4 4" stroke-width="1"/>
          <line x1="158" y1="38" x2="158" y2="184" stroke="#d4d4d8" stroke-dasharray="4 4" stroke-width="1"/>
          <!-- Медь (круче) -->
          <line x1="42" y1="164" x2="182" y2="44" stroke="#ff4d00" stroke-width="3"/>
          <!-- Вода (положе) -->
          <line x1="42" y1="164" x2="276" y2="112" stroke="#1d4ed8" stroke-width="2.5"/>
          <circle cx="42" cy="164" r="4" fill="#111111"/>
          <text x="16" y="40" fill="#111111" font-size="13" font-family="Consolas, monospace">t°</text>
          <text x="280" y="202" fill="#111111" font-size="13" font-family="Consolas, monospace">Q</text>
          <text x="20" y="168" fill="#52525b" font-size="12" font-family="Consolas, monospace">t₀</text>
          <text x="150" y="202" fill="#52525b" font-size="12" font-family="Consolas, monospace">Q₁</text>
          <text x="188" y="46" fill="#ff4d00" font-size="12" font-weight="600">Медь (c₂ = 390)</text>
          <text x="166" y="156" fill="#1d4ed8" font-size="12" font-weight="600">Вода (c₁ = 4200)</text>
        </g>
        <!-- Правый график: нагрев и охлаждение -->
        <g transform="translate(340,16)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">Знак ΔU и Q на графике</text>
          <line x1="42" y1="184" x2="268" y2="184" stroke="#111111" stroke-width="2"/>
          <line x1="42" y1="30" x2="42" y2="184" stroke="#111111" stroke-width="2"/>
          <line x1="42" y1="158" x2="146" y2="56" stroke="#ff4d00" stroke-width="3"/>
          <line x1="146" y1="56" x2="250" y2="158" stroke="#1d4ed8" stroke-width="3"/>
          <circle cx="146" cy="56" r="4.5" fill="#111111"/>
          <text x="18" y="40" fill="#111111" font-size="13" font-family="Consolas, monospace">t°</text>
          <text x="252" y="202" fill="#111111" font-size="13" font-family="Consolas, monospace">τ</text>
          <text x="48" y="72" fill="#ff4d00" font-size="12" font-weight="600">Нагрев</text>
          <text x="48" y="88" fill="#ff4d00" font-size="12" font-weight="600">Q &gt; 0</text>
          <text x="186" y="72" fill="#1d4ed8" font-size="12" font-weight="600">Охлаждение</text>
          <text x="196" y="88" fill="#1d4ed8" font-size="12" font-weight="600">Q &lt; 0</text>
        </g>
      </svg>`
  },
  "melting-graph": {
    title: "Плавление кристаллического и аморфного вещества",
    caption: "У кристаллического тела на температуре плавления есть горизонтальная полка (Q = λm, кинетическая энергия молекул не меняется, растёт потенциальная). Аморфное тело размягчается плавно.",
    svg: `
      <svg viewBox="0 0 640 230" class="w-full h-auto block" role="img" aria-label="График плавления кристаллического и аморфного вещества">
        <rect x="0" y="0" width="640" height="230" fill="#ffffff"/>
        <!-- Кристаллическое (например, лёд) -->
        <g transform="translate(20,16)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">Кристаллическое тело (лёд → вода)</text>
          <line x1="44" y1="130" x2="310" y2="130" stroke="#111111" stroke-width="1.5"/>
          <line x1="44" y1="30" x2="44" y2="184" stroke="#111111" stroke-width="2"/>
          <polyline points="44,174 114,130 224,130 292,50" fill="none" stroke="#111111" stroke-width="2.5"/>
          <line x1="114" y1="130" x2="224" y2="130" stroke="#ff4d00" stroke-width="4"/>
          <circle cx="114" cy="130" r="4" fill="#111111"/>
          <circle cx="224" cy="130" r="4" fill="#111111"/>
          <text x="12" y="176" fill="#52525b" font-size="12" font-family="Consolas, monospace">−40°</text>
          <text x="20" y="134" fill="#111111" font-size="12" font-family="Consolas, monospace">0°</text>
          <text x="18" y="40" fill="#111111" font-size="12" font-family="Consolas, monospace">t°</text>
          <text x="298" y="146" fill="#111111" font-size="12" font-family="Consolas, monospace">Q</text>
          <text x="48" y="164" fill="#1d4ed8" font-size="12">1. cmΔt</text>
          <text x="132" y="118" fill="#ff4d00" font-size="12" font-weight="600">2. Плавление: Q = λm</text>
          <text x="234" y="84" fill="#111111" font-size="12">3. Нагрев жидкости</text>
        </g>
        <!-- Аморфное -->
        <g transform="translate(360,16)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">Аморфное тело (смола, стекло)</text>
          <line x1="38" y1="184" x2="260" y2="184" stroke="#111111" stroke-width="2"/>
          <line x1="38" y1="30" x2="38" y2="184" stroke="#111111" stroke-width="2"/>
          <path d="M38,168 C100,152 150,104 246,46" fill="none" stroke="#111111" stroke-width="3"/>
          <text x="14" y="40" fill="#111111" font-size="12" font-family="Consolas, monospace">t°</text>
          <text x="250" y="202" fill="#111111" font-size="12" font-family="Consolas, monospace">Q</text>
          <text x="86" y="106" fill="#ff4d00" font-size="12" font-weight="600">Нет полки плавления</text>
          <text x="86" y="124" fill="#52525b" font-size="12">(плавное размягчение)</text>
        </g>
      </svg>`
  },
  "phase-full": {
    title: "Полный график фазовых переходов воды и 3 стадии кипения",
    caption: "Горизонтальная полка кипения при 100 °C (L = 2260 кДж/кг) почти в 7 раз длиннее полки плавления при 0 °C (λ = 330 кДж/кг) для одной и той же массы.",
    svg: `
      <svg viewBox="0 0 640 235" class="w-full h-auto block" role="img" aria-label="График фазовых переходов и кипение">
        <rect x="0" y="0" width="640" height="235" fill="#ffffff"/>
        <g transform="translate(18,16)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">Лёд (−20 °C) → Вода → Пар (&gt;100 °C)</text>
          <line x1="42" y1="158" x2="404" y2="158" stroke="#111111" stroke-width="1.5"/>
          <line x1="42" y1="30" x2="42" y2="196" stroke="#111111" stroke-width="2"/>
          <line x1="42" y1="74" x2="404" y2="74" stroke="#d4d4d8" stroke-dasharray="4 4" stroke-width="1"/>
          <polyline points="42,188 74,158 134,158 188,74 342,74 388,36" fill="none" stroke="#111111" stroke-width="2.5"/>
          <line x1="74" y1="158" x2="134" y2="158" stroke="#1d4ed8" stroke-width="3.5"/>
          <line x1="188" y1="74" x2="342" y2="74" stroke="#ff4d00" stroke-width="3.5"/>
          <text x="12" y="78" fill="#111111" font-size="12" font-family="Consolas, monospace">100°</text>
          <text x="20" y="162" fill="#111111" font-size="12" font-family="Consolas, monospace">0°</text>
          <text x="18" y="40" fill="#111111" font-size="12" font-family="Consolas, monospace">t°</text>
          <text x="394" y="174" fill="#111111" font-size="12" font-family="Consolas, monospace">Q</text>
          <text x="76" y="148" fill="#1d4ed8" font-size="12" font-weight="600">Q = λm</text>
          <text x="226" y="64" fill="#ff4d00" font-size="12" font-weight="600">Кипение: Q = Lm</text>
          <text x="128" y="122" fill="#52525b" font-size="12">c·m·Δt</text>
        </g>
        <!-- Кипение -->
        <g transform="translate(442,16)">
          <rect x="0" y="0" width="182" height="198" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <rect x="0" y="0" width="182" height="28" fill="#111111"/>
          <text x="10" y="19" fill="#ffffff" font-size="12" font-weight="600">Стадии кипения</text>
          <rect x="26" y="44" width="130" height="84" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
          <path d="M26 60 Q48 54 70 60 T114 60 T156 60" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
          <circle cx="52" cy="114" r="5" fill="#ffffff" stroke="#ff4d00" stroke-width="2"/>
          <circle cx="88" cy="96" r="8" fill="#ffffff" stroke="#ff4d00" stroke-width="2"/>
          <circle cx="122" cy="74" r="10" fill="#ffffff" stroke="#ff4d00" stroke-width="2"/>
          <line x1="88" y1="86" x2="88" y2="70" stroke="#111111" stroke-width="1.5"/>
          <polygon points="84,74 88,65 92,74" fill="#111111"/>
          <text x="12" y="148" fill="#111111" font-size="12">1. Пузырьки у стенок</text>
          <text x="12" y="166" fill="#111111" font-size="12">2. Подъём и схлопывание</text>
          <text x="12" y="184" fill="#111111" font-size="12">3. Бурный рост по объёму</text>
        </g>
      </svg>`
  },
  "utb-balance": {
    title: "Схема оценки неалгоритмизированной задачи на УТБ",
    caption: "Сначала сравниваем теплоты доведения до пограничной температуры (0 °C или 100 °C). Это сразу отсекает невозможные сценарии и даёт правильный знак для λm или Lm.",
    svg: `
      <svg viewBox="0 0 640 220" class="w-full h-auto block" role="img" aria-label="Схема проверки сценариев УТБ">
        <rect x="0" y="0" width="640" height="220" fill="#ffffff"/>
        <!-- Блок-схема оценки -->
        <g transform="translate(16,16)">
          <rect x="0" y="0" width="188" height="72" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="12" y="22" fill="#ff4d00" font-size="12" font-weight="600">ШАГ 1. ОЦЕНКА ДО 0 °C</text>
          <text x="12" y="42" fill="#111111" font-size="12">Q₁ (отдаст вода до 0°)</text>
          <text x="12" y="60" fill="#111111" font-size="12">Q₂ (нужно льду до 0°)</text>

          <line x1="188" y1="36" x2="224" y2="36" stroke="#111111" stroke-width="2"/>
          <polygon points="220,31 232,36 220,41" fill="#111111"/>

          <rect x="234" y="0" width="174" height="72" fill="#f5c542" stroke="#111111" stroke-width="2"/>
          <text x="246" y="22" fill="#111111" font-size="12" font-weight="600">ШАГ 2. СРАВНЕНИЕ</text>
          <text x="246" y="42" fill="#111111" font-size="12">Если Q₂ &gt; Q₁ ⇒ лёд</text>
          <text x="246" y="60" fill="#111111" font-size="12">не тает; греем до 0°</text>

          <line x1="408" y1="36" x2="444" y2="36" stroke="#111111" stroke-width="2"/>
          <polygon points="440,31 452,36 440,41" fill="#111111"/>

          <rect x="454" y="0" width="154" height="72" fill="#111111"/>
          <text x="466" y="22" fill="#f5c542" font-size="12" font-weight="600">ШАГ 3. ЗАПИСЬ УТБ</text>
          <text x="466" y="42" fill="#ffffff" font-size="12">Ставим верный знак:</text>
          <text x="466" y="60" fill="#ffffff" font-size="12">−λm (замёрзло)</text>

          <!-- Пример -->
          <rect x="0" y="96" width="608" height="92" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="14" y="118" fill="#111111" font-size="13" font-weight="600">Пример: 2 кг воды (+5 °C) + 5 кг льда (−40 °C)</text>
          <line x1="14" y1="128" x2="594" y2="128" stroke="#d4d4d8" stroke-width="1"/>
          <text x="14" y="148" fill="#111111" font-size="12">• Вода до 0 °C отдаст: Q₁ = 42 кДж  |  Лёд до 0 °C возьмёт: Q₂ = 420 кДж</text>
          <text x="14" y="168" fill="#111111" font-size="12">• Полное замерзание воды даёт Q₄ = 660 кДж. 42 + 660 &gt; 420 ⇒ θ = 0 °C, замерзает часть воды.</text>
        </g>
      </svg>`
  },
  "heat-engines": {
    title: "Схема теплового двигателя и 4 такта ДВС",
    caption: "В любом тепловом двигателе рабочее тело получает Qₙ от нагревателя, совершает работу A_мех = Qₙ − Qₓ и отдаёт Qₓ холодильнику (атмосфере).",
    svg: `
      <svg viewBox="0 0 640 230" class="w-full h-auto block" role="img" aria-label="Схема теплового двигателя и ДВС">
        <rect x="0" y="0" width="640" height="230" fill="#ffffff"/>
        <!-- Левая часть: принципиальная схема -->
        <g transform="translate(16,14)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">Принцип теплового двигателя</text>
          <rect x="28" y="30" width="150" height="38" fill="#ff4d00" stroke="#111111" stroke-width="2"/>
          <text x="46" y="54" fill="#ffffff" font-size="13" font-weight="600">Нагреватель (Tₙ)</text>

          <line x1="103" y1="68" x2="103" y2="94" stroke="#111111" stroke-width="2.5"/>
          <polygon points="98,90 103,100 108,90" fill="#111111"/>
          <text x="114" y="88" fill="#ff4d00" font-size="12" font-family="Consolas, monospace">Qₙ</text>

          <rect x="28" y="102" width="150" height="40" fill="#f5c542" stroke="#111111" stroke-width="2"/>
          <text x="48" y="126" fill="#111111" font-size="13" font-weight="600">Рабочее тело</text>

          <line x1="178" y1="122" x2="236" y2="122" stroke="#111111" stroke-width="2.5"/>
          <polygon points="232,117 244,122 232,127" fill="#111111"/>
          <text x="190" y="114" fill="#111111" font-size="12" font-weight="600">A_мех</text>

          <line x1="103" y1="142" x2="103" y2="168" stroke="#111111" stroke-width="2.5"/>
          <polygon points="98,164 103,174 108,164" fill="#111111"/>
          <text x="114" y="162" fill="#1d4ed8" font-size="12" font-family="Consolas, monospace">Qₓ</text>

          <rect x="28" y="174" width="150" height="36" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="38" y="196" fill="#111111" font-size="12" font-weight="600">Холодильник (Tₓ)</text>
        </g>
        <!-- Правая часть: 4 такта ДВС -->
        <g transform="translate(284,14)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">Четыре такта 4-тактного ДВС</text>
          <g transform="translate(0,30)">
            <rect x="0" y="0" width="78" height="176" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
            <text x="8" y="20" fill="#111111" font-size="12" font-weight="600">1. Впуск</text>
            <rect x="14" y="88" width="50" height="24" fill="#111111"/>
            <line x1="39" y1="112" x2="39" y2="148" stroke="#1d4ed8" stroke-width="2.5"/>
            <polygon points="34,142 39,154 44,142" fill="#1d4ed8"/>
            <text x="8" y="168" fill="#52525b" font-size="11">Клапан откр.</text>
          </g>
          <g transform="translate(88,30)">
            <rect x="0" y="0" width="78" height="176" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
            <text x="6" y="20" fill="#111111" font-size="12" font-weight="600">2. Сжатие</text>
            <rect x="14" y="64" width="50" height="24" fill="#111111"/>
            <line x1="39" y1="60" x2="39" y2="38" stroke="#111111" stroke-width="2.5"/>
            <polygon points="34,42 39,32 44,42" fill="#111111"/>
            <text x="8" y="168" fill="#52525b" font-size="11">Оба закр.</text>
          </g>
          <g transform="translate(176,30)">
            <rect x="0" y="0" width="84" height="176" fill="#fff7ed" stroke="#ff4d00" stroke-width="2.5"/>
            <text x="6" y="20" fill="#ff4d00" font-size="12" font-weight="600">3. Раб. ход</text>
            <polygon points="42,32 37,46 47,46" fill="#ff4d00"/>
            <rect x="17" y="86" width="50" height="24" fill="#ff4d00"/>
            <line x1="42" y1="110" x2="42" y2="146" stroke="#ff4d00" stroke-width="2.5"/>
            <polygon points="37,140 42,152 47,140" fill="#ff4d00"/>
            <text x="6" y="168" fill="#111111" font-size="11" font-weight="600">Искра + A&gt;0</text>
          </g>
          <g transform="translate(270,30)">
            <rect x="0" y="0" width="78" height="176" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
            <text x="6" y="20" fill="#111111" font-size="12" font-weight="600">4. Выпуск</text>
            <rect x="14" y="64" width="50" height="24" fill="#111111"/>
            <line x1="39" y1="60" x2="39" y2="38" stroke="#52525b" stroke-width="2.5"/>
            <polygon points="34,42 39,32 44,42" fill="#52525b"/>
            <text x="8" y="168" fill="#52525b" font-size="11">Выхлоп</text>
          </g>
        </g>
      </svg>`
  },
  "dissipation": {
    title: "Опыт Джоуля и диссипация механической энергии",
    caption: "Опускание грузов вращает лопатки в калориметре. Работа трения о воду равна убыли механической энергии, и температура воды растёт.",
    svg: `
      <svg viewBox="0 0 640 210" class="w-full h-auto block" role="img" aria-label="Схема опыта Джоуля и диссипации">
        <rect x="0" y="0" width="640" height="210" fill="#ffffff"/>
        <!-- Установка Джоуля -->
        <g transform="translate(20,16)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">Схема опыта Джоуля</text>
          <!-- Блоки и грузы -->
          <circle cx="48" cy="48" r="10" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <circle cx="240" cy="48" r="10" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <line x1="38" y1="48" x2="38" y2="124" stroke="#111111" stroke-width="1.5"/>
          <line x1="250" y1="48" x2="250" y2="124" stroke="#111111" stroke-width="1.5"/>
          <line x1="48" y1="38" x2="144" y2="38" stroke="#111111" stroke-width="1.5"/>
          <line x1="144" y1="46" x2="240" y2="38" stroke="#111111" stroke-width="1.5"/>
          <rect x="26" y="124" width="24" height="30" fill="#111111"/>
          <rect x="238" y="124" width="24" height="30" fill="#111111"/>
          <text x="12" y="172" fill="#52525b" font-size="12">Груз ↓</text>
          <text x="230" y="172" fill="#52525b" font-size="12">Груз ↓</text>
          <!-- Калориметр -->
          <rect x="92" y="76" width="104" height="98" fill="#eff6ff" stroke="#111111" stroke-width="2"/>
          <line x1="144" y1="34" x2="144" y2="156" stroke="#111111" stroke-width="3"/>
          <line x1="112" y1="116" x2="176" y2="116" stroke="#ff4d00" stroke-width="3"/>
          <line x1="112" y1="140" x2="176" y2="140" stroke="#ff4d00" stroke-width="3"/>
          <text x="108" y="190" fill="#111111" font-size="12">Вода (ΔU &gt; 0)</text>
        </g>
        <!-- Правая схема: баланс энергии -->
        <g transform="translate(324,16)">
          <rect x="0" y="24" width="296" height="156" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="16" y="50" fill="#111111" font-size="13" font-weight="600">Учёт потерь и КПД процесса</text>
          <rect x="16" y="68" width="264" height="24" fill="#111111"/>
          <text x="24" y="84" fill="#ffffff" font-size="12">Потеря МЭ: −ΔE_мех = |A_трения|</text>
          <rect x="16" y="106" width="180" height="24" fill="#ff4d00"/>
          <text x="24" y="122" fill="#ffffff" font-size="12">Нагрев тела: ΔU = Q</text>
          <rect x="200" y="106" width="80" height="24" fill="#d4d4d8" stroke="#111111" stroke-width="1"/>
          <text x="206" y="122" fill="#111111" font-size="11">В среду</text>
          <text x="16" y="158" fill="#111111" font-size="13" font-family="Consolas, monospace" font-weight="600">η = ΔU / (−ΔE_мех) = Q / (mgh)</text>
        </g>
      </svg>`
  },
  "electrization": {
    title: "Взаимодействие зарядов и три способа электризации",
    caption: "Одноимённые заряды отталкиваются, разноимённые притягиваются. В электрически замкнутой системе суммарный заряд сохраняется (закон Франклина).",
    svg: `
      <svg viewBox="0 0 640 200" class="w-full h-auto block" role="img" aria-label="Взаимодействие зарядов и способы электризации">
        <rect x="0" y="0" width="640" height="200" fill="#ffffff"/>
        <g transform="translate(16,14)">
          <rect x="0" y="0" width="290" height="172" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="14" y="24" fill="#111111" font-size="13" font-weight="600">Закон взаимодействия</text>
          <!-- Отталкивание -->
          <circle cx="96" cy="70" r="14" fill="#ff4d00" stroke="#111111" stroke-width="2"/>
          <text x="91" y="75" fill="#ffffff" font-size="15" font-weight="700">+</text>
          <line x1="78" y1="70" x2="40" y2="70" stroke="#111111" stroke-width="2"/>
          <polygon points="44,65 32,70 44,75" fill="#111111"/>

          <circle cx="194" cy="70" r="14" fill="#ff4d00" stroke="#111111" stroke-width="2"/>
          <text x="189" y="75" fill="#ffffff" font-size="15" font-weight="700">+</text>
          <line x1="212" y1="70" x2="250" y2="70" stroke="#111111" stroke-width="2"/>
          <polygon points="246,65 258,70 246,75" fill="#111111"/>
          <text x="94" y="98" fill="#52525b" font-size="12">Одноимённые: отталкиваются</text>

          <!-- Притяжение -->
          <circle cx="96" cy="134" r="14" fill="#ff4d00" stroke="#111111" stroke-width="2"/>
          <text x="91" y="139" fill="#ffffff" font-size="15" font-weight="700">+</text>
          <line x1="114" y1="134" x2="138" y2="134" stroke="#111111" stroke-width="2"/>
          <polygon points="134,129 144,134 134,139" fill="#111111"/>

          <circle cx="194" cy="134" r="14" fill="#1d4ed8" stroke="#111111" stroke-width="2"/>
          <text x="189" y="139" fill="#ffffff" font-size="15" font-weight="700">−</text>
          <line x1="176" y1="134" x2="152" y2="134" stroke="#111111" stroke-width="2"/>
          <polygon points="156,129 146,134 156,139" fill="#111111"/>
          <text x="86" y="162" fill="#52525b" font-size="12">Разноимённые: притягиваются</text>
        </g>

        <g transform="translate(324,14)">
          <rect x="0" y="0" width="300" height="172" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="14" y="24" fill="#111111" font-size="13" font-weight="600">Три способа электризации</text>
          <rect x="14" y="42" width="272" height="34" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
          <text x="24" y="64" fill="#111111" font-size="12">1. При контакте / трении (переход e⁻)</text>
          <rect x="14" y="84" width="272" height="34" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
          <text x="24" y="106" fill="#111111" font-size="12">2. Светом или УФ-излучением</text>
          <rect x="14" y="126" width="272" height="34" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
          <text x="24" y="148" fill="#111111" font-size="12">3. Влиянием (индукция без касания)</text>
        </g>
      </svg>`
  },
  "rutherford": {
    title: "Опыт Резерфорда и планетарная модель атома",
    caption: "Большинство тяжёлых положительных α-частиц пролетают золотую фольгу свободно, а редкие резко отскакивают от крошечного плотного положительного ядра.",
    svg: `
      <svg viewBox="0 0 640 220" class="w-full h-auto block" role="img" aria-label="Схема опыта Резерфорда">
        <rect x="0" y="0" width="640" height="220" fill="#ffffff"/>
        <!-- Установка -->
        <g transform="translate(16,14)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">Установка Резерфорда</text>
          <rect x="6" y="84" width="76" height="44" fill="#111111"/>
          <text x="12" y="110" fill="#ffffff" font-size="12">Источник α</text>
          <!-- Фольга -->
          <rect x="210" y="44" width="8" height="128" fill="#f5c542" stroke="#111111" stroke-width="1.5"/>
          <text x="178" y="190" fill="#111111" font-size="12">Золотая фольга</text>
          <!-- Экран -->
          <path d="M332 34 A 110 110 0 0 1 332 186" fill="none" stroke="#111111" stroke-width="4"/>
          <text x="328" y="196" fill="#111111" font-size="12">Экран (вспышки)</text>
          <!-- Прямые пучки -->
          <line x1="82" y1="98" x2="352" y2="98" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 3"/>
          <line x1="82" y1="114" x2="352" y2="114" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 3"/>
          <!-- Отклонённые -->
          <polyline points="82,106 210,106 290,46" fill="none" stroke="#ff4d00" stroke-width="2.5"/>
          <polyline points="82,106 210,106 130,52" fill="none" stroke="#ff4d00" stroke-width="2.5"/>
          <circle cx="214" cy="106" r="5" fill="#ff4d00"/>
        </g>
        <!-- Планетарная модель vs Томсон -->
        <g transform="translate(432,14)">
          <rect x="0" y="0" width="192" height="190" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="14" y="22" fill="#111111" font-size="12" font-weight="600">Планетарная модель</text>
          <ellipse cx="96" cy="96" rx="64" ry="28" fill="none" stroke="#111111" stroke-width="1.5" transform="rotate(-25 96 96)"/>
          <ellipse cx="96" cy="96" rx="64" ry="28" fill="none" stroke="#111111" stroke-width="1.5" transform="rotate(35 96 96)"/>
          <circle cx="96" cy="96" r="11" fill="#ff4d00" stroke="#111111" stroke-width="2"/>
          <text x="91" y="101" fill="#ffffff" font-size="13" font-weight="700">+</text>
          <circle cx="44" cy="76" r="5" fill="#1d4ed8"/>
          <circle cx="148" cy="122" r="5" fill="#1d4ed8"/>
          <text x="14" y="162" fill="#111111" font-size="12">Ядро (+) в центре</text>
          <text x="14" y="178" fill="#52525b" font-size="12">Электроны (−) на орбитах</text>
        </g>
      </svg>`
  },
  "coulomb-superposition": {
    title: "Закон Кулона и принцип суперпозиции напряжённостей",
    caption: "Вектор напряжённости E направлен так же, как сила на положительный пробный заряд. При нескольких зарядах векторы складываются геометрически: E = E₁ + E₂.",
    svg: `
      <svg viewBox="0 0 640 215" class="w-full h-auto block" role="img" aria-label="Закон Кулона и суперпозиция векторов E">
        <rect x="0" y="0" width="640" height="215" fill="#ffffff"/>
        <!-- Направление E для + и - пробного заряда -->
        <g transform="translate(16,14)">
          <rect x="0" y="0" width="292" height="186" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="14" y="24" fill="#111111" font-size="13" font-weight="600">Направление векторов E и F</text>
          <circle cx="48" cy="100" r="18" fill="#ff4d00" stroke="#111111" stroke-width="2"/>
          <text x="41" y="106" fill="#ffffff" font-size="18" font-weight="700">+</text>

          <!-- Пробный - -->
          <circle cx="176" cy="68" r="10" fill="#1d4ed8"/>
          <text x="172" y="72" fill="#ffffff" font-size="13" font-weight="700">−</text>
          <line x1="164" y1="68" x2="112" y2="68" stroke="#1d4ed8" stroke-width="2.5"/>
          <polygon points="118,63 106,68 118,73" fill="#1d4ed8"/>
          <text x="116" y="56" fill="#1d4ed8" font-size="12" font-weight="600">F (к +)</text>
          <line x1="188" y1="68" x2="244" y2="68" stroke="#ff4d00" stroke-width="2.5"/>
          <polygon points="238,63 250,68 238,73" fill="#ff4d00"/>
          <text x="218" y="56" fill="#ff4d00" font-size="12" font-weight="600">E (от +)</text>

          <!-- Пробный + -->
          <circle cx="176" cy="134" r="10" fill="#ff4d00"/>
          <text x="171" y="138" fill="#ffffff" font-size="13" font-weight="700">+</text>
          <line x1="188" y1="130" x2="246" y2="130" stroke="#111111" stroke-width="2.5"/>
          <polygon points="240,125 252,130 240,135" fill="#111111"/>
          <text x="200" y="120" fill="#111111" font-size="12" font-weight="600">E и F сонаправлены</text>
          <text x="14" y="170" fill="#52525b" font-size="12">Заряд q_пр &gt; 0: вектор E вдоль F</text>
        </g>

        <!-- Сложение векторов E = E+ + E- -->
        <g transform="translate(324,14)">
          <rect x="0" y="0" width="300" height="186" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="14" y="24" fill="#111111" font-size="13" font-weight="600">Принцип суперпозиции: E = E₁ + E₂</text>
          <circle cx="56" cy="60" r="12" fill="#ff4d00" stroke="#111111" stroke-width="2"/>
          <text x="51" y="65" fill="#ffffff" font-size="14" font-weight="700">+</text>
          <circle cx="240" cy="60" r="12" fill="#1d4ed8" stroke="#111111" stroke-width="2"/>
          <text x="235" y="65" fill="#ffffff" font-size="14" font-weight="700">−</text>
          <!-- Точка А ниже оси -->
          <circle cx="148" cy="126" r="4" fill="#111111"/>
          <text x="132" y="122" fill="#111111" font-size="12">точка A</text>
          <!-- Вектор E+ (вправо-вниз) -->
          <line x1="148" y1="126" x2="196" y2="160" stroke="#ff4d00" stroke-width="2.5"/>
          <polygon points="190,162 202,164 196,154" fill="#ff4d00"/>
          <text x="160" y="166" fill="#ff4d00" font-size="12" font-weight="600">E₊</text>
          <!-- Вектор E- (вправо-вверх к -) -->
          <line x1="148" y1="126" x2="196" y2="92" stroke="#1d4ed8" stroke-width="2.5"/>
          <polygon points="190,90 202,88 196,98" fill="#1d4ed8"/>
          <text x="164" y="94" fill="#1d4ed8" font-size="12" font-weight="600">E₋</text>
          <!-- Сумма Eобщ -->
          <line x1="148" y1="126" x2="244" y2="126" stroke="#111111" stroke-width="3"/>
          <polygon points="238,121 250,126 238,131" fill="#111111"/>
          <text x="220" y="144" fill="#111111" font-size="12" font-weight="600">E_общ</text>
        </g>
      </svg>`
  },
  "field-lines": {
    title: "Силовые линии: монополи, диполь и два одноимённых заряда",
    caption: "Линии начинаются на «+» и заканчиваются на «−», никогда не пересекаются. Между двумя одинаковыми зарядами напряжённость в центре равна нулю.",
    svg: `
      <svg viewBox="0 0 640 215" class="w-full h-auto block" role="img" aria-label="Силовые линии монополя и диполя">
        <rect x="0" y="0" width="640" height="215" fill="#ffffff"/>
        <!-- 1. Монополь + и - -->
        <g transform="translate(12,12)">
          <rect x="0" y="0" width="184" height="190" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="12" y="22" fill="#111111" font-size="12" font-weight="600">Монополи (+ и −)</text>
          <!-- + -->
          <circle cx="52" cy="96" r="10" fill="#ff4d00" stroke="#111111" stroke-width="1.5"/>
          <text x="48" y="100" fill="#ffffff" font-size="13" font-weight="700">+</text>
          <line x1="52" y1="84" x2="52" y2="50" stroke="#111111" stroke-width="1.5"/>
          <line x1="52" y1="108" x2="52" y2="142" stroke="#111111" stroke-width="1.5"/>
          <line x1="40" y1="96" x2="14" y2="96" stroke="#111111" stroke-width="1.5"/>
          <line x1="64" y1="96" x2="88" y2="96" stroke="#111111" stroke-width="1.5"/>
          <polygon points="82,92 90,96 82,100" fill="#111111"/>
          <polygon points="48,56 52,48 56,56" fill="#111111"/>
          <!-- - -->
          <circle cx="136" cy="96" r="10" fill="#1d4ed8" stroke="#111111" stroke-width="1.5"/>
          <text x="132" y="100" fill="#ffffff" font-size="13" font-weight="700">−</text>
          <line x1="136" y1="50" x2="136" y2="82" stroke="#111111" stroke-width="1.5"/>
          <polygon points="132,76 136,84 140,76" fill="#111111"/>
          <line x1="136" y1="142" x2="136" y2="110" stroke="#111111" stroke-width="1.5"/>
          <polygon points="132,116 136,108 140,116" fill="#111111"/>
          <line x1="100" y1="96" x2="122" y2="96" stroke="#111111" stroke-width="1.5"/>
          <polygon points="116,92 124,96 116,100" fill="#111111"/>
          <text x="18" y="172" fill="#52525b" font-size="12">От «+» · к «−»</text>
        </g>
        <!-- 2. Диполь -->
        <g transform="translate(210,12)">
          <rect x="0" y="0" width="206" height="190" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="12" y="22" fill="#111111" font-size="12" font-weight="600">Электрический диполь</text>
          <line x1="60" y1="100" x2="144" y2="100" stroke="#ff4d00" stroke-width="2"/>
          <polygon points="104,96 114,100 104,104" fill="#ff4d00"/>
          <path d="M52 88 C66 40, 140 40, 154 88" fill="none" stroke="#111111" stroke-width="1.75"/>
          <path d="M52 112 C66 160, 140 160, 154 112" fill="none" stroke="#111111" stroke-width="1.75"/>
          <path d="M44 88 C46 18, 160 18, 162 88" fill="none" stroke="#52525b" stroke-width="1.5"/>
          <path d="M44 112 C46 182, 160 182, 162 112" fill="none" stroke="#52525b" stroke-width="1.5"/>
          <circle cx="52" cy="100" r="12" fill="#ff4d00" stroke="#111111" stroke-width="2"/>
          <text x="47" y="105" fill="#ffffff" font-size="14" font-weight="700">+</text>
          <circle cx="154" cy="100" r="12" fill="#1d4ed8" stroke="#111111" stroke-width="2"/>
          <text x="149" y="105" fill="#ffffff" font-size="14" font-weight="700">−</text>
          <text x="14" y="176" fill="#52525b" font-size="12">От + к − (гуще у оси)</text>
        </g>
        <!-- 3. Два одноимённых (- и -) -->
        <g transform="translate(430,12)">
          <rect x="0" y="0" width="198" height="190" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="12" y="22" fill="#111111" font-size="12" font-weight="600">Два заряда (− и −)</text>
          <path d="M90 36 C90 76, 68 88, 56 94" fill="none" stroke="#111111" stroke-width="1.75"/>
          <path d="M108 36 C108 76, 130 88, 142 94" fill="none" stroke="#111111" stroke-width="1.75"/>
          <path d="M90 162 C90 122, 68 110, 56 104" fill="none" stroke="#111111" stroke-width="1.75"/>
          <path d="M108 162 C108 122, 130 110, 142 104" fill="none" stroke="#111111" stroke-width="1.75"/>
          <circle cx="48" cy="100" r="11" fill="#1d4ed8" stroke="#111111" stroke-width="2"/>
          <text x="44" y="104" fill="#ffffff" font-size="14" font-weight="700">−</text>
          <circle cx="150" cy="100" r="11" fill="#1d4ed8" stroke="#111111" stroke-width="2"/>
          <text x="146" y="104" fill="#ffffff" font-size="14" font-weight="700">−</text>
          <circle cx="99" cy="100" r="4" fill="#ff4d00"/>
          <text x="64" y="176" fill="#ff4d00" font-size="12" font-weight="600">В центре E = 0</text>
        </g>
      </svg>`
  },
  "conductor-field": {
    title: "Проводник в электростатическом поле (электростатическая индукция)",
    caption: "Свободные электроны смещаются к краю, обращённому к «+» пластине. Собственное поле E_внут полностью гасит внешнее поле E_внешнее внутри металла.",
    svg: `
      <svg viewBox="0 0 640 205" class="w-full h-auto block" role="img" aria-label="Проводник в электростатическом поле">
        <rect x="0" y="0" width="640" height="205" fill="#ffffff"/>
        <g transform="translate(20,16)">
          <!-- Положительная пластина -->
          <rect x="14" y="16" width="26" height="148" fill="#ff4d00" stroke="#111111" stroke-width="2"/>
          <text x="21" y="46" fill="#ffffff" font-size="16" font-weight="700">+</text>
          <text x="21" y="78" fill="#ffffff" font-size="16" font-weight="700">+</text>
          <text x="21" y="110" fill="#ffffff" font-size="16" font-weight="700">+</text>
          <text x="21" y="142" fill="#ffffff" font-size="16" font-weight="700">+</text>
          <!-- Внешнее поле -->
          <line x1="42" y1="40" x2="150" y2="40" stroke="#ff4d00" stroke-width="2"/>
          <line x1="42" y1="90" x2="150" y2="90" stroke="#ff4d00" stroke-width="2"/>
          <line x1="42" y1="140" x2="150" y2="140" stroke="#ff4d00" stroke-width="2"/>
          <polygon points="142,35 152,40 142,45" fill="#ff4d00"/>
          <polygon points="142,85 152,90 142,95" fill="#ff4d00"/>
          <polygon points="142,135 152,140 142,145" fill="#ff4d00"/>
          <text x="58" y="30" fill="#ff4d00" font-size="12" font-weight="600">E_внешнее</text>

          <!-- Металл -->
          <rect x="160" y="26" width="220" height="128" rx="48" fill="#f4f4f5" stroke="#111111" stroke-width="2.5"/>
          <line x1="270" y1="26" x2="270" y2="154" stroke="#111111" stroke-dasharray="4 4" stroke-width="1"/>
          <text x="176" y="56" fill="#1d4ed8" font-size="15" font-weight="700">−</text>
          <text x="172" y="94" fill="#1d4ed8" font-size="15" font-weight="700">−</text>
          <text x="176" y="132" fill="#1d4ed8" font-size="15" font-weight="700">−</text>
          <text x="352" y="56" fill="#ff4d00" font-size="15" font-weight="700">+</text>
          <text x="356" y="94" fill="#ff4d00" font-size="15" font-weight="700">+</text>
          <text x="352" y="132" fill="#ff4d00" font-size="15" font-weight="700">+</text>

          <!-- Компенсация внутри -->
          <line x1="214" y1="76" x2="322" y2="76" stroke="#ff4d00" stroke-width="2"/>
          <polygon points="316,72 324,76 316,80" fill="#ff4d00"/>
          <line x1="322" y1="100" x2="214" y2="100" stroke="#1d4ed8" stroke-width="2"/>
          <polygon points="220,96 212,100 220,104" fill="#1d4ed8"/>
          <rect x="220" y="114" width="102" height="26" fill="#111111"/>
          <text x="230" y="131" fill="#f5c542" font-size="12" font-family="Consolas, monospace" font-weight="600">E_внутри = 0</text>

          <!-- Пояснение справа -->
          <rect x="408" y="16" width="194" height="148" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="422" y="42" fill="#111111" font-size="13" font-weight="600">Клетка Фарадея</text>
          <text x="422" y="66" fill="#111111" font-size="12">Замкнутая оболочка</text>
          <text x="422" y="84" fill="#111111" font-size="12">из проводника полностью</text>
          <text x="422" y="102" fill="#111111" font-size="12">защищает внутреннее</text>
          <text x="422" y="120" fill="#111111" font-size="12">пространство от</text>
          <text x="422" y="138" fill="#111111" font-size="12">внешнего поля (E = 0).</text>
        </g>
      </svg>`
  },
  "dielectric-field": {
    title: "Диэлектрик в электростатическом поле (поляризация)",
    caption: "Свободных зарядов нет: молекулы-диполи только поворачиваются по полю. На гранях выступают связанные заряды, которые лишь ослабляют поле в ε раз.",
    svg: `
      <svg viewBox="0 0 640 205" class="w-full h-auto block" role="img" aria-label="Поляризация диэлектрика во внешнем поле">
        <rect x="0" y="0" width="640" height="205" fill="#ffffff"/>
        <g transform="translate(20,16)">
          <!-- + пластина -->
          <rect x="14" y="16" width="24" height="148" fill="#ff4d00" stroke="#111111" stroke-width="2"/>
          <text x="20" y="54" fill="#ffffff" font-size="16" font-weight="700">+</text>
          <text x="20" y="96" fill="#ffffff" font-size="16" font-weight="700">+</text>
          <text x="20" y="138" fill="#ffffff" font-size="16" font-weight="700">+</text>
          <line x1="40" y1="88" x2="128" y2="88" stroke="#ff4d00" stroke-width="2.5"/>
          <polygon points="122,83 134,88 122,93" fill="#ff4d00"/>
          <text x="48" y="76" fill="#ff4d00" font-size="12" font-weight="600">E_внешнее</text>

          <!-- Образец диэлектрика с диполями -->
          <rect x="144" y="22" width="240" height="136" fill="#fefce8" stroke="#111111" stroke-width="2.5"/>
          <!-- Диполи (2 ряда по 3) -->
          <g transform="translate(166,44)">
            <rect x="0" y="0" width="52" height="24" rx="12" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
            <text x="10" y="16" fill="#1d4ed8" font-size="13" font-weight="700">−</text>
            <text x="34" y="16" fill="#ff4d00" font-size="13" font-weight="700">+</text>
          </g>
          <g transform="translate(238,44)">
            <rect x="0" y="0" width="52" height="24" rx="12" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
            <text x="10" y="16" fill="#1d4ed8" font-size="13" font-weight="700">−</text>
            <text x="34" y="16" fill="#ff4d00" font-size="13" font-weight="700">+</text>
          </g>
          <g transform="translate(310,44)">
            <rect x="0" y="0" width="52" height="24" rx="12" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
            <text x="10" y="16" fill="#1d4ed8" font-size="13" font-weight="700">−</text>
            <text x="34" y="16" fill="#ff4d00" font-size="13" font-weight="700">+</text>
          </g>
          <g transform="translate(166,86)">
            <rect x="0" y="0" width="52" height="24" rx="12" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
            <text x="10" y="16" fill="#1d4ed8" font-size="13" font-weight="700">−</text>
            <text x="34" y="16" fill="#ff4d00" font-size="13" font-weight="700">+</text>
          </g>
          <g transform="translate(238,86)">
            <rect x="0" y="0" width="52" height="24" rx="12" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
            <text x="10" y="16" fill="#1d4ed8" font-size="13" font-weight="700">−</text>
            <text x="34" y="16" fill="#ff4d00" font-size="13" font-weight="700">+</text>
          </g>
          <g transform="translate(310,86)">
            <rect x="0" y="0" width="52" height="24" rx="12" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
            <text x="10" y="16" fill="#1d4ed8" font-size="13" font-weight="700">−</text>
            <text x="34" y="16" fill="#ff4d00" font-size="13" font-weight="700">+</text>
          </g>
          <line x1="312" y1="136" x2="216" y2="136" stroke="#1d4ed8" stroke-width="2"/>
          <polygon points="222,132 210,136 222,140" fill="#1d4ed8"/>
          <text x="234" y="150" fill="#1d4ed8" font-size="12" font-weight="600">E_внут (слабее)</text>

          <!-- Справа вывод -->
          <rect x="404" y="16" width="198" height="148" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="418" y="42" fill="#111111" font-size="13" font-weight="600">Молекулы диэлектрика</text>
          <text x="418" y="66" fill="#111111" font-size="12">• Полярные: уже диполи</text>
          <text x="418" y="84" fill="#111111" font-size="12">• Неполярные: вытягиваются</text>
          <text x="418" y="102" fill="#111111" font-size="12">  в диполи под полем</text>
          <rect x="418" y="118" width="170" height="30" fill="#111111"/>
          <text x="428" y="137" fill="#f5c542" font-size="12" font-family="Consolas, monospace">E_диэл = E_внеш / ε</text>
        </g>
      </svg>`
  },
  "electric-circuit": {
    title: "Электрическая цепь и направление тока",
    caption: "В цепи ток идёт от «+» клеммы источника к «−», а свободные электроны в металлическом проводе движутся в противоположную сторону. Амперметр включают последовательно, вольтметр — параллельно.",
    svg: `
      <svg viewBox="0 0 640 215" class="w-full h-auto block" role="img" aria-label="Схема простейшей электрической цепи">
        <rect x="0" y="0" width="640" height="215" fill="#ffffff"/>
        <g transform="translate(24,18)">
          <!-- Контур цепи -->
          <line x1="70" y1="36" x2="330" y2="36" stroke="#111111" stroke-width="2"/>
          <line x1="70" y1="150" x2="330" y2="150" stroke="#111111" stroke-width="2"/>
          <line x1="70" y1="36" x2="70" y2="78" stroke="#111111" stroke-width="2"/>
          <line x1="70" y1="106" x2="70" y2="150" stroke="#111111" stroke-width="2"/>
          <line x1="330" y1="36" x2="330" y2="150" stroke="#111111" stroke-width="2"/>

          <!-- Источник тока слева -->
          <line x1="52" y1="80" x2="88" y2="80" stroke="#111111" stroke-width="2.5"/>
          <line x1="60" y1="92" x2="80" y2="92" stroke="#111111" stroke-width="4"/>
          <line x1="52" y1="104" x2="88" y2="104" stroke="#111111" stroke-width="2.5"/>
          <text x="36" y="74" fill="#ff4d00" font-size="14" font-weight="700">+</text>
          <text x="36" y="118" fill="#1d4ed8" font-size="14" font-weight="700">−</text>
          <text x="8" y="96" fill="#52525b" font-size="11">Источник</text>

          <!-- Амперметр сверху -->
          <circle cx="152" cy="36" r="16" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <text x="147" y="41" fill="#111111" font-size="14" font-weight="700">A</text>
          <text x="116" y="14" fill="#52525b" font-size="11">Амперметр (посл.)</text>

          <!-- Резистор R -->
          <rect x="220" y="24" width="66" height="24" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <text x="248" y="41" fill="#111111" font-size="13" font-weight="600">R</text>

          <!-- Вольтметр параллельно R -->
          <polyline points="204,36 204,98 302,98 302,36" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
          <circle cx="253" cy="98" r="16" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>
          <text x="248" y="103" fill="#1d4ed8" font-size="14" font-weight="700">V</text>
          <text x="210" y="130" fill="#1d4ed8" font-size="11">Вольтметр (парал.)</text>

          <!-- Ключ снизу -->
          <circle cx="174" cy="150" r="3" fill="#111111"/>
          <circle cx="216" cy="150" r="3" fill="#111111"/>
          <line x1="174" y1="150" x2="216" y2="150" stroke="#111111" stroke-width="3"/>
          <text x="178" y="172" fill="#52525b" font-size="12">Ключ (замкнут)</text>

          <!-- Стрелка тока I -->
          <line x1="94" y1="22" x2="124" y2="22" stroke="#ff4d00" stroke-width="2.5"/>
          <polygon points="120,18 128,22 120,26" fill="#ff4d00"/>
          <text x="102" y="14" fill="#ff4d00" font-size="12" font-weight="700">I</text>

          <!-- Пояснение справа -->
          <rect x="372" y="16" width="228" height="156" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="386" y="40" fill="#111111" font-size="13" font-weight="600">Амперметр</text>
          <text x="386" y="62" fill="#111111" font-size="12">1. Измеряет ток через себя</text>
          <text x="386" y="80" fill="#111111" font-size="12">2. R_A = 0  (идеальный)</text>
          <text x="386" y="98" fill="#111111" font-size="12">3. U_A = 0</text>
          <text x="386" y="116" fill="#111111" font-size="12">4. Вкл. последовательно</text>
          <text x="386" y="150" fill="#ff4d00" font-size="12" font-weight="600">Ток I: от «+» к «−» (против e⁻)</text>
        </g>
      </svg>`
  },
  "ohm-vah": {
    title: "Вольт-амперная характеристика I(U) и зависимость I(R)",
    caption: "Для металлических проводников I(U) — прямая через ноль. Чем круче наклон графика I(U), тем меньше сопротивление проводника (R₁ < R₂).",
    svg: `
      <svg viewBox="0 0 640 225" class="w-full h-auto block" role="img" aria-label="Вольт-амперная характеристика и зависимость I от R">
        <rect x="0" y="0" width="640" height="225" fill="#ffffff"/>
        <!-- ВАХ I(U) -->
        <g transform="translate(22,16)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">ВАХ: зависимость I(U) при R = const</text>
          <line x1="40" y1="176" x2="274" y2="176" stroke="#111111" stroke-width="2"/>
          <line x1="40" y1="30" x2="40" y2="176" stroke="#111111" stroke-width="2"/>
          <line x1="40" y1="176" x2="180" y2="40" stroke="#ff4d00" stroke-width="3"/>
          <line x1="40" y1="176" x2="260" y2="108" stroke="#1d4ed8" stroke-width="2.5"/>
          <text x="18" y="40" fill="#111111" font-size="13" font-family="Consolas, monospace">I</text>
          <text x="264" y="194" fill="#111111" font-size="13" font-family="Consolas, monospace">U</text>
          <text x="186" y="54" fill="#ff4d00" font-size="12" font-weight="600">R₁ (меньше)</text>
          <text x="188" y="102" fill="#1d4ed8" font-size="12" font-weight="600">R₂ (больше)</text>
        </g>
        <!-- I(R) -->
        <g transform="translate(340,16)">
          <text x="0" y="14" fill="#111111" font-size="13" font-weight="600">Зависимость I(R) при U = const</text>
          <line x1="40" y1="176" x2="274" y2="176" stroke="#111111" stroke-width="2"/>
          <line x1="40" y1="30" x2="40" y2="176" stroke="#111111" stroke-width="2"/>
          <path d="M56 38 Q78 136 254 162" fill="none" stroke="#111111" stroke-width="3"/>
          <text x="18" y="40" fill="#111111" font-size="13" font-family="Consolas, monospace">I</text>
          <text x="264" y="194" fill="#111111" font-size="13" font-family="Consolas, monospace">R</text>
          <text x="116" y="102" fill="#111111" font-size="12">Гипербола I = U / R</text>
          <text x="116" y="120" fill="#52525b" font-size="12">R = ρ · l / S</text>
        </g>
      </svg>`
  },
  "series-circuit": {
    title: "Схема последовательного соединения с потенциалами",
    caption: "Один путь для тока ⇒ I₀ = I₁ = I₂ = I₃. Разности потенциалов складываются по длине цепи: U₀ = φ₁ − φ₄ = U₁ + U₂ + U₃.",
    svg: `
      <svg viewBox="0 0 640 190" class="w-full h-auto block" role="img" aria-label="Схема последовательного соединения">
        <rect x="0" y="0" width="640" height="190" fill="#ffffff"/>
        <g transform="translate(20,24)">
          <!-- Линия и 3 резистора -->
          <line x1="20" y1="64" x2="90" y2="64" stroke="#111111" stroke-width="2.5"/>
          <rect x="90" y="48" width="84" height="32" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <text x="122" y="69" fill="#111111" font-size="14" font-weight="600">R₁</text>
          <line x1="174" y1="64" x2="236" y2="64" stroke="#111111" stroke-width="2.5"/>
          <rect x="236" y="48" width="84" height="32" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <text x="268" y="69" fill="#111111" font-size="14" font-weight="600">R₂</text>
          <line x1="320" y1="64" x2="382" y2="64" stroke="#111111" stroke-width="2.5"/>
          <rect x="382" y="48" width="84" height="32" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <text x="414" y="69" fill="#111111" font-size="14" font-weight="600">R₃</text>
          <line x1="466" y1="64" x2="560" y2="64" stroke="#111111" stroke-width="2.5"/>

          <!-- Точки потенциалов φ1..φ4 -->
          <circle cx="52" cy="64" r="4.5" fill="#ff4d00"/>
          <text x="44" y="42" fill="#ff4d00" font-size="14" font-weight="600">φ₁</text>
          <circle cx="205" cy="64" r="4.5" fill="#ff4d00"/>
          <text x="197" y="42" fill="#ff4d00" font-size="14" font-weight="600">φ₂</text>
          <circle cx="351" cy="64" r="4.5" fill="#ff4d00"/>
          <text x="343" y="42" fill="#ff4d00" font-size="14" font-weight="600">φ₃</text>
          <circle cx="516" cy="64" r="4.5" fill="#ff4d00"/>
          <text x="508" y="42" fill="#ff4d00" font-size="14" font-weight="600">φ₄</text>

          <!-- Стрелка тока -->
          <line x1="530" y1="44" x2="574" y2="44" stroke="#1d4ed8" stroke-width="2.5"/>
          <polygon points="568,40 578,44 568,48" fill="#1d4ed8"/>
          <text x="540" y="34" fill="#1d4ed8" font-size="13" font-weight="600">I₀</text>

          <!-- Напряжения снизу -->
          <text x="108" y="106" fill="#52525b" font-size="12" font-family="Consolas, monospace">U₁ = φ₁−φ₂</text>
          <text x="252" y="106" fill="#52525b" font-size="12" font-family="Consolas, monospace">U₂ = φ₂−φ₃</text>
          <text x="398" y="106" fill="#52525b" font-size="12" font-family="Consolas, monospace">U₃ = φ₃−φ₄</text>
          <line x1="52" y1="126" x2="516" y2="126" stroke="#111111" stroke-width="1.5"/>
          <text x="210" y="146" fill="#111111" font-size="13" font-family="Consolas, monospace" font-weight="600">U₀ = φ₁ − φ₄ = U₁ + U₂ + U₃</text>
        </g>
      </svg>`
  },
  "parallel-circuit": {
    title: "Схема параллельного соединения с узлами φ_A и φ_Б",
    caption: "Все ветви включены между одними и теми же узлами φ_A и φ_Б, поэтому U₀ = U₁ = U₂ = U₃. Ток I₀ разветвляется: I₀ = I₁ + I₂ + I₃.",
    svg: `
      <svg viewBox="0 0 640 215" class="w-full h-auto block" role="img" aria-label="Схема параллельного соединения">
        <rect x="0" y="0" width="640" height="215" fill="#ffffff"/>
        <g transform="translate(24,18)">
          <!-- Главные провода -->
          <line x1="20" y1="90" x2="110" y2="90" stroke="#111111" stroke-width="2.5"/>
          <line x1="360" y1="90" x2="450" y2="90" stroke="#111111" stroke-width="2.5"/>
          <!-- Вертикальные шины узлов A и Б -->
          <line x1="110" y1="26" x2="110" y2="154" stroke="#111111" stroke-width="2.5"/>
          <line x1="360" y1="26" x2="360" y2="154" stroke="#111111" stroke-width="2.5"/>
          <circle cx="110" cy="90" r="5" fill="#ff4d00"/>
          <circle cx="360" cy="90" r="5" fill="#ff4d00"/>
          <text x="80" y="76" fill="#ff4d00" font-size="14" font-weight="700">φ_A</text>
          <text x="368" y="76" fill="#ff4d00" font-size="14" font-weight="700">φ_Б</text>

          <!-- 3 ветви -->
          <line x1="110" y1="26" x2="360" y2="26" stroke="#111111" stroke-width="2"/>
          <rect x="195" y="12" width="80" height="28" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <text x="226" y="31" fill="#111111" font-size="13" font-weight="600">R₁</text>
          <text x="140" y="19" fill="#1d4ed8" font-size="12" font-weight="600">I₁ →</text>

          <line x1="110" y1="90" x2="360" y2="90" stroke="#111111" stroke-width="2"/>
          <rect x="195" y="76" width="80" height="28" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <text x="226" y="95" fill="#111111" font-size="13" font-weight="600">R₂</text>
          <text x="140" y="83" fill="#1d4ed8" font-size="12" font-weight="600">I₂ →</text>

          <line x1="110" y1="154" x2="360" y2="154" stroke="#111111" stroke-width="2"/>
          <rect x="195" y="140" width="80" height="28" fill="#ffffff" stroke="#111111" stroke-width="2"/>
          <text x="226" y="159" fill="#111111" font-size="13" font-weight="600">R₃</text>
          <text x="140" y="147" fill="#1d4ed8" font-size="12" font-weight="600">I₃ →</text>

          <text x="34" y="80" fill="#1d4ed8" font-size="13" font-weight="700">I₀ →</text>
          <text x="404" y="80" fill="#1d4ed8" font-size="13" font-weight="700">→ I₀</text>

          <!-- Справа вывод -->
          <rect x="466" y="16" width="136" height="148" fill="#f8f8f9" stroke="#111111" stroke-width="2"/>
          <text x="478" y="40" fill="#111111" font-size="12" font-weight="600">Вывод</text>
          <text x="478" y="66" fill="#111111" font-size="12" font-family="Consolas, monospace">U₀ = φ_A − φ_Б</text>
          <text x="478" y="90" fill="#111111" font-size="12" font-family="Consolas, monospace">I₀ = I₁ + I₂ + I₃</text>
          <text x="478" y="114" fill="#ff4d00" font-size="12" font-family="Consolas, monospace">1/R₀ = Σ (1/Rᵢ)</text>
          <text x="478" y="146" fill="#52525b" font-size="11">1/R — проводимость</text>
        </g>
      </svg>`
  }
};
