/*
 * lessons-qr.js — Quantitative Reasoning skill lessons (Phase 1).
 *
 * Five substantial lessons covering the QR section in full.
 * Lesson shape (SCHEMA §4.6): { id, section, title, html, skillTags:[] }.
 * Delivery model: pushes into window.UCAT_DATA.lessons (created by loader.js).
 */
(function (root) {
  "use strict";

  var DATA = root.UCAT_DATA;
  if (!DATA) {
    (root.console || { error: function () {} }).error(
      "[UCAT] lessons-qr.js loaded before loader.js — window.UCAT_DATA is missing."
    );
    return;
  }

  DATA.lessons.push(

    /* ------------------------------------------------------------------ */
    /* 1. QR Overview                                                       */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-qr-overview",
      section: "QR",
      title: "Quantitative Reasoning — overview and exam strategy",
      html:
        "<h3>The section at a glance</h3>" +
        "<p><strong>Quantitative Reasoning (QR)</strong> gives you <strong>36 questions in 26 minutes</strong> — " +
        "roughly <strong>43 seconds per question</strong>. That is the central challenge: the maths itself is " +
        "GCSE-level, but the clock turns routine calculations into a genuine pressure test.</p>" +

        "<h3>How questions are structured</h3>" +
        "<p>QR questions do not arrive one by one. Instead they come in <strong>groups of 4–5 questions built " +
        "around a shared data set</strong> — a table, a chart, or a short text scenario. You read the data " +
        "once, then answer the cluster of questions that follows it. Each individual question is a standard " +
        "<strong>five-option multiple-choice item</strong> (A–E). There is <strong>no negative marking</strong>, " +
        "so you should always give an answer — a blank is a guaranteed zero.</p>" +

        "<ul>" +
        "<li><strong>On-screen calculator:</strong> available throughout. Use it for messy arithmetic; avoid it " +
        "when a quick mental estimate is faster.</li>" +
        "<li><strong>Five options:</strong> unlike most UCAT sections, QR has five answer choices. Distractors " +
        "are carefully placed near the correct answer, so a calculation error will often land on one of them. " +
        "Getting the right method matters more than rushing.</li>" +
        "<li><strong>Topic mix:</strong> percentages, ratios, rates, averages, currency/unit conversions, area, " +
        "volume, and basic graph reading. No calculus, no trigonometry beyond basic shapes.</li>" +
        "</ul>" +

        "<h3>Time management essentials</h3>" +
        "<p>With about 43 seconds per question, every second counts. Use this approach:</p>" +
        "<ul>" +
        "<li><strong>Scan the data set first</strong> — 15–20 seconds understanding the table or chart saves " +
        "re-reading it for every question.</li>" +
        "<li><strong>Flag and move on</strong> — if a question needs more than ~50 seconds, mark it and come " +
        "back. A later question in the same cluster may be quicker.</li>" +
        "<li><strong>Estimate before you calculate</strong> — for many questions, elimination by magnitude " +
        "removes two or three options before you touch the calculator.</li>" +
        "<li><strong>Never leave blanks</strong> — with five options you have a 20% chance of a random correct " +
        "answer. Always fill something in before time runs out.</li>" +
        "</ul>" +

        "<h3>What this lesson set covers</h3>" +
        "<p>The remaining lessons in this QR set break the syllabus into four skill areas: " +
        "<em>percentages, fractions and ratios</em> · <em>rates and conversions</em> · " +
        "<em>geometry and data interpretation</em> · <em>calculator efficiency and error avoidance</em>. " +
        "Work through each, then practise on the QR question bank to build the speed you need.</p>",

      skillTags: ["qrOverview", "qrData", "pacing", "flagAndMove", "examStrategy"]
    },

    /* ------------------------------------------------------------------ */
    /* 2. Percentages, Fractions & Ratios                                   */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-qr-percentages",
      section: "QR",
      title: "Percentages, fractions and ratios",
      html:
        "<h3>Why this topic dominates QR</h3>" +
        "<p>Roughly half of all QR questions involve a percentage, a fraction, or a ratio in some form. " +
        "Mastering the core techniques — and knowing when to switch between them — is the single highest-" +
        "return skill you can build for this section.</p>" +

        "<h3>Percentage change</h3>" +
        "<p>The formula is always the same:</p>" +
        "<p><strong>% change = (new value − original value) ÷ original value × 100</strong></p>" +
        "<p>The <em>original</em> (base) value goes on the bottom. This is the most common error: using " +
        "the new value as the base instead of the old one.</p>" +
        "<p><strong>Worked example:</strong> A product costs £80 in January and £92 in March. " +
        "What is the percentage increase?<br>" +
        "Change = 92 − 80 = 12. Base = 80. % increase = 12 ÷ 80 × 100 = <strong>15%</strong>.</p>" +

        "<h3>Reverse percentages</h3>" +
        "<p>You are given the <em>result after</em> a percentage change and asked for the original. " +
        "Do <strong>not</strong> simply apply the same percentage in reverse — that gives the wrong answer. " +
        "Instead, divide by the multiplier.</p>" +
        "<p><strong>Worked example:</strong> After a 20% increase a salary is £36,000. What was the " +
        "original salary?<br>" +
        "Multiplier = 1.20. Original = 36,000 ÷ 1.20 = <strong>£30,000</strong>.<br>" +
        "<em>Common error:</em> subtracting 20% of 36,000 gives £28,800 — wrong base.</p>" +

        "<h3>Converting between %, decimal, fraction</h3>" +
        "<ul>" +
        "<li>% → decimal: divide by 100 (35% = 0.35)</li>" +
        "<li>Decimal → %: multiply by 100 (0.075 = 7.5%)</li>" +
        "<li>Fraction → %: divide numerator by denominator, multiply by 100 (3/8 = 0.375 = 37.5%)</li>" +
        "<li>% → fraction: write over 100 and simplify (60% = 60/100 = 3/5)</li>" +
        "</ul>" +

        "<h3>Sharing in a ratio</h3>" +
        "<p>To divide a quantity in the ratio <em>a : b</em>:</p>" +
        "<ol>" +
        "<li>Add the parts: total parts = a + b</li>" +
        "<li>One part = total quantity ÷ (a + b)</li>" +
        "<li>Multiply by each share: a parts × one part, b parts × one part</li>" +
        "</ol>" +
        "<p><strong>Worked example:</strong> A prize of £1,400 is split in the ratio 3 : 4. " +
        "How much does each person receive?<br>" +
        "Total parts = 7. One part = 1,400 ÷ 7 = 200. " +
        "Shares: 3 × 200 = <strong>£600</strong> and 4 × 200 = <strong>£800</strong>.</p>" +

        "<h3>Quick-check table</h3>" +
        "<table>" +
        "<tr><th>Task</th><th>Method</th></tr>" +
        "<tr><td>% increase/decrease</td><td>(new − old) ÷ old × 100</td></tr>" +
        "<tr><td>Reverse %</td><td>result ÷ multiplier (e.g. ÷ 1.15)</td></tr>" +
        "<tr><td>Fraction of total</td><td>part ÷ whole</td></tr>" +
        "<tr><td>Ratio share</td><td>total ÷ sum-of-parts × each-part</td></tr>" +
        "</table>",

      skillTags: ["percentages", "percentageChange", "reversePercentage", "fractions", "ratios"]
    },

    /* ------------------------------------------------------------------ */
    /* 3. Rates & Conversions                                               */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-qr-rates",
      section: "QR",
      title: "Rates and conversions",
      html:
        "<h3>The speed–distance–time triangle</h3>" +
        "<p>Speed, distance, and time are linked by one relationship. Rearrange it for whatever " +
        "is unknown:</p>" +
        "<ul>" +
        "<li><strong>Speed = Distance ÷ Time</strong></li>" +
        "<li><strong>Distance = Speed × Time</strong></li>" +
        "<li><strong>Time = Distance ÷ Speed</strong></li>" +
        "</ul>" +
        "<p><strong>Units must match.</strong> If speed is in km/h, time must be in hours. " +
        "If a question gives time in minutes, convert to hours first (divide by 60).</p>" +
        "<p><strong>Worked example:</strong> A car travels 135 km at an average speed of 90 km/h. " +
        "How long does the journey take?<br>" +
        "Time = 135 ÷ 90 = 1.5 hours = <strong>1 hour 30 minutes</strong>.</p>" +

        "<h3>Unit conversions</h3>" +
        "<p>QR data sets frequently mix units — prices per kg vs per 100 g, litres vs millilitres, " +
        "minutes vs hours. Carry out all conversions <em>before</em> comparing values.</p>" +

        "<table>" +
        "<tr><th>Convert</th><th>Multiply / Divide</th></tr>" +
        "<tr><td>kg → g</td><td>× 1,000</td></tr>" +
        "<tr><td>litres → ml</td><td>× 1,000</td></tr>" +
        "<tr><td>hours → minutes</td><td>× 60</td></tr>" +
        "<tr><td>minutes → hours</td><td>÷ 60</td></tr>" +
        "<tr><td>km → m</td><td>× 1,000</td></tr>" +
        "<tr><td>m → cm</td><td>× 100</td></tr>" +
        "</table>" +

        "<h3>Best-value comparisons</h3>" +
        "<p>To compare prices for different pack sizes, reduce both to a <strong>common unit " +
        "price</strong> (e.g. price per 100 g).</p>" +
        "<p><strong>Worked example:</strong> Shop A sells 400 g of coffee for £3.20. Shop B " +
        "sells 750 g for £5.85. Which is better value?<br>" +
        "Shop A: 3.20 ÷ 400 × 100 = 80p per 100 g.<br>" +
        "Shop B: 5.85 ÷ 750 × 100 = 78p per 100 g.<br>" +
        "<strong>Shop B</strong> is better value (lower price per 100 g).</p>" +

        "<h3>Currency and rate problems</h3>" +
        "<p>When converting between currencies, always identify the <em>direction</em> of " +
        "conversion. If £1 = €1.17:</p>" +
        "<ul>" +
        "<li>£ → €: multiply by 1.17</li>" +
        "<li>€ → £: divide by 1.17</li>" +
        "</ul>" +
        "<p><strong>Worked example:</strong> Convert €250 to pounds at the rate £1 = €1.17 (no " +
        "commission).<br>" +
        "£ = 250 ÷ 1.17 = <strong>£213.68</strong> (to 2 d.p.).</p>" +

        "<h3>Average rate problems</h3>" +
        "<p>For a two-leg journey at different speeds, the overall average speed is <em>not</em> " +
        "the arithmetic mean of the two speeds. Use: " +
        "<strong>average speed = total distance ÷ total time</strong>.</p>" +
        "<p><strong>Worked example:</strong> A cyclist rides 30 km at 15 km/h, then 30 km at " +
        "10 km/h. What is the overall average speed?<br>" +
        "Time leg 1 = 30 ÷ 15 = 2 h. Time leg 2 = 30 ÷ 10 = 3 h.<br>" +
        "Average speed = 60 ÷ 5 = <strong>12 km/h</strong> (not 12.5 km/h).</p>",

      skillTags: ["rates", "speedDistanceTime", "unitConversion", "bestValue", "currency"]
    },

    /* ------------------------------------------------------------------ */
    /* 4. Geometry & Data Interpretation                                    */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-qr-geometry",
      section: "QR",
      title: "Geometry and data interpretation",
      html:
        "<h3>Area and perimeter</h3>" +
        "<p>QR geometry questions use standard 2-D shapes. Know these formulas without needing " +
        "to derive them — looking them up mid-test costs time you do not have.</p>" +

        "<table>" +
        "<tr><th>Shape</th><th>Area</th><th>Perimeter</th></tr>" +
        "<tr><td>Rectangle (l × w)</td><td>l × w</td><td>2(l + w)</td></tr>" +
        "<tr><td>Triangle (base b, height h)</td><td>½ × b × h</td><td>sum of 3 sides</td></tr>" +
        "<tr><td>Circle (radius r)</td><td>π r²</td><td>2πr (circumference)</td></tr>" +
        "<tr><td>Trapezium (parallel sides a, b; height h)</td><td>½(a + b) × h</td><td>sum of 4 sides</td></tr>" +
        "</table>" +

        "<p><strong>Worked example:</strong> A circular pond has radius 3.5 m. What is its " +
        "area to 1 decimal place?<br>" +
        "Area = π × 3.5² = π × 12.25 ≈ <strong>38.5 m²</strong> (using π ≈ 3.14159).</p>" +

        "<h3>Volume</h3>" +
        "<p>Volume = cross-sectional area × length (for prisms and cylinders).</p>" +
        "<ul>" +
        "<li><strong>Cuboid:</strong> l × w × h</li>" +
        "<li><strong>Cylinder:</strong> π r² × h</li>" +
        "</ul>" +
        "<p><strong>Worked example:</strong> A cylindrical tank has radius 0.4 m and height " +
        "2 m. What volume of water does it hold (to 2 d.p.)?<br>" +
        "Volume = π × 0.4² × 2 = π × 0.16 × 2 ≈ <strong>1.01 m³</strong>.</p>" +

        "<h3>Reading tables quickly</h3>" +
        "<p>Most QR data sets are tables. Train yourself to:</p>" +
        "<ul>" +
        "<li>Identify row and column headers <em>before</em> looking at the numbers.</li>" +
        "<li>Note units (£000s? per 100 g?) — these change the arithmetic.</li>" +
        "<li>Go directly to the cell the question asks about; do not read the whole table.</li>" +
        "</ul>" +

        "<h3>Bar and line charts</h3>" +
        "<p>For bar charts, read values off the y-axis carefully — the scale may not start at " +
        "zero (a common trick that exaggerates visual differences). For line charts, " +
        "rate-of-change questions ask about gradient (steepness of slope), not absolute value.</p>" +

        "<h3>Pie charts</h3>" +
        "<p>A pie chart sector representing <em>x</em>% of a total T has value <em>x/100 × T</em>. " +
        "If the question gives an angle, convert: sector value = (angle ÷ 360) × T.</p>" +
        "<p><strong>Worked example:</strong> A pie chart shows total annual sales of £240,000. " +
        "The 'Online' sector has an angle of 90°. What are online sales?<br>" +
        "Sales = (90 ÷ 360) × 240,000 = 0.25 × 240,000 = <strong>£60,000</strong>.</p>" +

        "<h3>Finding the right figure fast</h3>" +
        "<p>Under time pressure, the biggest risk is reading the <em>wrong cell</em> from a " +
        "table or the <em>wrong bar</em> from a chart. Always re-read the question stem after " +
        "you have found a number — confirm the year, category, and unit match exactly what " +
        "was asked.</p>",

      skillTags: ["geometry", "area", "perimeter", "volume", "tables", "charts", "dataReading"]
    },

    /* ------------------------------------------------------------------ */
    /* 5. Calculator Efficiency, Estimation & Common Errors                 */
    /* ------------------------------------------------------------------ */
    {
      id: "lesson-qr-calculator",
      section: "QR",
      title: "Calculator efficiency, estimation and common errors",
      html:
        "<h3>The on-screen calculator: when to use it</h3>" +
        "<p>The UCAT on-screen calculator is a basic four-function calculator (+ − × ÷) with " +
        "a square-root button. It is slower to click than a physical calculator, so it should " +
        "be reserved for calculations where mental arithmetic would take more than a few seconds " +
        "or where precision matters (e.g. multi-step currency conversions).</p>" +
        "<p><strong>Use the calculator for:</strong> multi-step percentage chains, division that " +
        "produces ugly decimals, volume calculations involving π.</p>" +
        "<p><strong>Do not reach for the calculator for:</strong> halving or doubling, multiplying " +
        "by 10/100/1000, simple fractions (½, ¼, ⅓), or anything where estimation gives a " +
        "confident answer.</p>" +

        "<h3>Estimation as a speed tool</h3>" +
        "<p>Estimation lets you eliminate wrong options before calculating — or replace the " +
        "calculation entirely when the options are spread far apart.</p>" +
        "<p><strong>Round aggressively</strong> to the nearest convenient number:</p>" +
        "<ul>" +
        "<li>£3.87 → £4, 197 → 200, 0.48 → 0.5</li>" +
        "<li>Then compute mentally, compare with options, and refine only if needed.</li>" +
        "</ul>" +
        "<p><strong>Worked example:</strong> 38.6 × 51.2 ÷ 4.9. Options: 390, 403, 417, 425, 438.<br>" +
        "Estimate: 40 × 50 ÷ 5 = 400. Only <strong>403</strong> is close — select it without " +
        "typing the full calculation.</p>" +

        "<h3>The five most common QR errors</h3>" +
        "<ul>" +
        "<li><strong>Wrong base for percentage change.</strong> Always use the <em>original</em> " +
        "value as the denominator, not the new value.</li>" +
        "<li><strong>Area vs perimeter confusion.</strong> Re-read the question: 'how much fencing?' " +
        "= perimeter; 'how much carpet?' = area.</li>" +
        "<li><strong>Minutes vs hours.</strong> Speed in km/h × time in minutes gives the wrong " +
        "distance. Convert minutes → hours (÷ 60) before using the formula.</li>" +
        "<li><strong>Misreading table scale.</strong> If a table header says '(£000s)', a cell " +
        "showing 42 means £42,000 — failing to scale up or down is a frequent trap.</li>" +
        "<li><strong>Ratio arithmetic.</strong> In a 2 : 3 split, each 'part' is total ÷ 5, not " +
        "total ÷ 2 or total ÷ 3. Always sum the ratio parts first.</li>" +
        "</ul>" +

        "<h3>The flag-and-move-on rule</h3>" +
        "<p>If you are more than 50 seconds into a single question and still uncertain:</p>" +
        "<ol>" +
        "<li>Mark your best guess from the remaining options.</li>" +
        "<li>Flag the question.</li>" +
        "<li>Move to the next question and earn marks there.</li>" +
        "<li>Return at the end only if time genuinely permits.</li>" +
        "</ol>" +
        "<p>One difficult question is worth exactly the same mark as one easy question. Do not " +
        "let a single item steal time from three others you could answer correctly.</p>" +

        "<h3>End-of-section routine</h3>" +
        "<p>With 30 seconds left, stop working on the current question and spend those seconds " +
        "ensuring <em>every</em> question has an answer. A filled-in guess beats a blank by a " +
        "guaranteed margin in expected marks.</p>",

      skillTags: ["calculatorUse", "estimation", "rounding", "commonErrors", "flagAndMove", "examStrategy"]
    }

  );

})(typeof window !== "undefined" ? window : this);
