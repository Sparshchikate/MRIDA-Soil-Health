
const $ = id => document.getElementById(id);

let lang = 'mr';
let mode = 'farmer';
let step = 0;

let state = {
    area: 1,
    budget: 5000,
    crop: 0,
    problem: 2,
    residue: false,
    green: false,
    bed: false
};

const cropImages = [
    'assets/soy.avif',
    'assets/cotton.jpg',
    'assets/field.avif'
];

const problemImages = [
    'assets/dry.jpg',
    'assets/poor.avif',
    'assets/field.avif'
];

const preloadedImages = [
    ...new Set([...cropImages, ...problemImages])
].map(src => {
    const image = new Image();
    image.src = src;
    return image;
});

const t = i => words[lang][i];

const portalCopy = {
    en: [
        'Soil Health & Climate Resilience Portal',
        'Home',
        'Assessment',
        'Regional data',
        'Academic prototype — not an official government service.',
        'Balapur, Akola · Pilot region',
        'Healthy soil. Resilient agriculture.',
        'Farm profile',
        'Crop',
        'Soil concern',
        'Resources',
        'Action plan',
        'Available budget',
        'Remaining budget'
    ],

    mr: [
        'मृदा आरोग्य व हवामान लवचिकता पोर्टल',
        'मुख्यपृष्ठ',
        'मूल्यांकन',
        'प्रादेशिक माहिती',
        'शैक्षणिक नमुना — अधिकृत सरकारी सेवा नाही.',
        'बाळापूर, अकोला · प्रायोगिक क्षेत्र',
        'निरोगी माती, सक्षम शेती.',
        'शेताची माहिती',
        'पीक',
        'मातीची समस्या',
        'संसाधने',
        'कृती योजना',
        'उपलब्ध बजेट',
        'शिल्लक बजेट'
    ],

    hi: [
        'मृदा स्वास्थ्य एवं जलवायु अनुकूलन पोर्टल',
        'मुखपृष्ठ',
        'आकलन',
        'क्षेत्रीय जानकारी',
        'शैक्षणिक नमूना — आधिकारिक सरकारी सेवा नहीं।',
        'बालापुर, अकोला · प्रायोगिक क्षेत्र',
        'स्वस्थ मिट्टी, सक्षम खेती।',
        'खेत की जानकारी',
        'फसल',
        'मिट्टी की समस्या',
        'संसाधन',
        'कार्य योजना',
        'उपलब्ध बजट',
        'शेष बजट'
    ]
};

const pc = i => portalCopy[lang][i];

const money = n =>
    '₹' + Math.round(n).toLocaleString('en-IN');

function btn(label, action, cls = '') {
    return `
        <button class="${cls}" data-action="${action}">
            ${label}
        </button>
    `;
}

function photoCard(src, label, action) {
    return `
        <button data-action="${action}"
            style="display:flex;
                   flex-direction:column;
                   align-items:stretch;
                   min-width:0;
                   overflow:hidden;">

            <img
                src="${src}"
                alt="${label}"
                loading="eager"
                decoding="sync"
                style="display:block !important;
                       visibility:visible !important;
                       opacity:1 !important;
                       width:100% !important;
                       height:160px !important;
                       object-fit:cover !important;
                       border-radius:8px;
                       margin-bottom:12px;"
                onerror="this.onerror=null;
                         this.style.objectFit='contain';
                         this.alt='Image unavailable: ${src}';"
            >

            <span>${label}</span>

        </button>
    `;
}

function fields() {
    return `
        <div class="fields">

            <label>
                ${t(12)}
                <input id="area"
                    type="number"
                    min="0.1"
                    step="0.1"
                    value="${state.area}">
            </label>

            <label>
                ${t(13)}
                <input id="budget"
                    type="number"
                    min="0"
                    value="${state.budget}">
            </label>

        </div>
    ` + [
        ['residue', 30],
        ['green', 31],
        ['bed', 32]
    ].map(([key, index]) => `
        <p>
            <label>
                <input type="checkbox"
                    id="${key}"
                    ${state[key] ? 'checked' : ''}>

                ${t(index)}
            </label>
        </p>
    `).join('');
}

function capture() {
    for (const key of ['area', 'budget']) {
        const input = $(key);

        if (input &&
            input.value !== '' &&
            input.checkValidity()) {

            state[key] = Number(input.value);
        }
    }

    for (const key of ['residue', 'green', 'bed']) {
        if ($(key)) {
            state[key] = $(key).checked;
        }
    }
}

function plan(d, h) {
    const p = optimize(d, h);

    return `
        <div class="result">

            <h2>${t(18)}</h2>

            <div class="budget-grid">

                <div>
                    ${pc(12)}
                    <strong>
                        ${money(d.budget)}
                    </strong>
                </div>

                <div>
                    ${pc(13)}
                    <strong>
                        ${money(d.budget - p.cost)}
                    </strong>
                </div>

            </div>

            <p>${t(19)}</p>
            <p>${t(20)}</p>

            ${p.ids.length
                ? p.ids.map(i => `
                    <p>
                        ${t(24 + i)} —
                        ${money(options[i].cost * d.area)}
                    </p>
                `).join('')
                : `<p>${t(23)}</p>`
            }

            <b>
                ${t(22)}: ${money(p.cost)}
            </b>

            <p>${t(29)}</p>

        </div>
    `;
}

function render() {

    document.documentElement.lang = lang;

    [
        'subtitle',
        'navhome',
        'navassess',
        'navregion',
        'disclaimer'
    ].forEach((id, i) => {
        if ($(id)) {
            $(id).textContent = pc(i);
        }
    });

    const location = document.querySelector('.location');

    if (location) {
        location.textContent = pc(5);
    }

    $('farmer').textContent = t(0);
    $('expert').textContent = t(1);

    $('farmer').className =
        mode === 'farmer' ? 'active' : '';

    $('expert').className =
        mode === 'expert' ? 'active' : '';

    $('farmer').setAttribute(
        'aria-pressed',
        mode === 'farmer'
    );

    $('expert').setAttribute(
        'aria-pressed',
        mode === 'expert'
    );

    $('historical').textContent = t(21);

    if (mode === 'expert') {
        renderExpert();
        return;
    }

    let html = '';

    // Homepage

    if (step === 0) {

        html = `
            <div class="hero"
                style="background-image:
                url('assets/field.avif');">

                <div class="hero-copy">

                    <span>
                        MRIDA · TEAM SASYA
                    </span>

                    <h2>${pc(6)}</h2>

                </div>

            </div>

            <h1>${t(2)}</h1>

            ${btn(t(3), 'next', 'primary')}
        `;
    }

    // Crop selection

    if (step === 1) {

        html = `
            <h1>${t(4)}</h1>

            <div class="choices">

                ${photoCard(
                    cropImages[0],
                    t(5),
                    'crop0'
                )}

                ${photoCard(
                    cropImages[1],
                    t(6),
                    'crop1'
                )}

                ${photoCard(
                    cropImages[2],
                    t(7),
                    'crop2'
                )}

            </div>
        `;
    }

    // Soil problem selection

    if (step === 2) {

        html = `
            <h1>${t(8)}</h1>

            <div class="choices">

                ${photoCard(
                    problemImages[0],
                    t(9),
                    'problem0'
                )}

                ${photoCard(
                    problemImages[1],
                    t(10),
                    'problem1'
                )}

                ${photoCard(
                    problemImages[2],
                    t(11),
                    'problem2'
                )}

            </div>
        `;
    }

    // Farm resources and budget

    if (step === 3) {

        html = `
            <h1>${pc(10)}</h1>

            ${fields()}

            ${btn(t(14), 'next', 'primary')}
        `;
    }

    // Restoration recommendations

    if (step === 4) {

        const d = {
            ...state,
            drought: state.problem === 0 ? 70 : 30,
            heat: 30
        };

        html = `
            ${plan(d, assess(d))}

            <div class="actions">

                ${btn(t(16), 'restart')}

                ${btn(t(17), 'print')}

            </div>
        `;
    }

    if (step > 0) {

        html += `
            <p>
                ${btn('← ' + t(15), 'back')}
            </p>
        `;
    }

    const progress = step > 0 ? `
        <div class="progress-label">

            ${pc(7 + step)}

            <span>${step}/4</span>

        </div>

        <div class="progress-track"
            role="progressbar"
            aria-label="Assessment progress"
            aria-valuemin="0"
            aria-valuemax="4"
            aria-valuenow="${step}">

            <i style="width:${step * 25}%"></i>

        </div>
    ` : '';

    $('screen').innerHTML = progress + html;
}

function renderExpert() {

    const measurements = [
        ['soc', 'SOC (g/kg)'],
        ['moisture', 'Moisture (m³/m³)'],
        ['fc', 'Field capacity (m³/m³)'],
        ['wp', 'Wilting point (m³/m³)'],
        ['microbe', 'Microbial score (0–100; simulation only)'],
        ['drought', 'Rainfall deficit scenario (%)'],
        ['heat', 'Heat stress scenario (%)']
    ];

    $('screen').innerHTML = `

        <h1>Scientific assessment</h1>

        <p>Expert mode · Experimental model</p>

        ${fields()}

        <div class="fields">

            ${measurements.map(([id, label]) => `

                <label>

                    ${label}

                    <input id="${id}"
                        type="number"
                        step="any"

                        ${id === 'drought' || id === 'heat'
                            ? 'value="30"'
                            : ''
                        }>

                </label>

            `).join('')}

        </div>

        <p>
            Leave unknown measurements blank.
            Historical averages are not automatically inserted.
        </p>

        ${btn('Analyse', 'analyse', 'primary')}

        ${btn('Load simulated example', 'sample')}

        <div id="output"></div>
    `;
}

function analyse() {

    const d = {...state};

    const keys = [
        'soc',
        'moisture',
        'fc',
        'wp',
        'microbe',
        'drought',
        'heat'
    ];

    for (const key of keys) {

        d[key] = $(key).value === ''
            ? null
            : Number($(key).value);
    }

    const invalid =

        d.soc < 0 ||

        ['moisture', 'fc', 'wp'].some(key =>
            d[key] != null &&
            (d[key] < 0 || d[key] > 1)
        ) ||

        (d.fc != null &&
         d.wp != null &&
         d.fc <= d.wp) ||

        ['microbe', 'drought', 'heat'].some(key =>
            d[key] != null &&
            (d[key] < 0 || d[key] > 100)
        ) ||

        d.drought == null ||
        d.heat == null;

    if (invalid) {

        $('output').textContent =
            'Invalid measurement or scenario. Check the values.';

        return;
    }

    const h = assess(d);

    const missing = [
        h.c == null ? 'SOC' : '',
        h.w == null ? 'Water measurements' : '',
        h.b == null ? 'Calibrated biological indicator' : ''
    ].filter(Boolean).join(', ') || 'None';

    const indicators = [
        ['Carbon', h.c],
        ['Water', h.w],
        ['Biological', h.b],
        ['Coverage', h.coverage],
        ['Scenario stress', h.stress]
    ];

    $('output').innerHTML = `

        <h2>
            Experimental soil index:
            ${h.min.toFixed(1)}–
            ${h.max.toFixed(1)} / 100
        </h2>

        <p>
            Indicator coverage:
            ${h.coverage.toFixed(0)}%
        </p>

        <p>
            Scenario stress:
            ${h.stress.toFixed(0)}%
        </p>

        <p>
            Simulated resilience:
            ${h.resilienceMin.toFixed(1)}–
            ${h.resilienceMax.toFixed(1)}
        </p>

        <div class="chart-panel">

            <h3>
                Indicator scores (experimental)
            </h3>

            ${indicators.map(([name, value]) => `

                <div class="chart-row">

                    <span>${name}</span>

                    <div class="bar">

                        <i style="width:${
                            value == null
                            ? 0
                            : Math.max(
                                0,
                                Math.min(100, value)
                            )
                        }%"></i>

                    </div>

                    <b>
                        ${value == null
                            ? 'Unknown'
                            : value.toFixed(1)}
                    </b>

                </div>

            `).join('')}

        </div>

        <p>Missing: ${missing}</p>

        ${plan(d, h)}

        ${btn('Print report', 'print')}
    `;
}

// Language selection

$('lang').onchange = e => {

    capture();

    lang = e.target.value;

    render();
};

// Farmer mode

$('farmer').onclick = () => {

    capture();

    mode = 'farmer';

    render();
};

// Expert mode

$('expert').onclick = () => {

    capture();

    mode = 'expert';

    render();
};

// Application navigation

$('screen').onclick = e => {

    const action = e.target.closest('[data-action]')
        ?.dataset.action;

    if (!action) return;

    if (action === 'next' ||
        action === 'analyse') {

        const invalid = ['area', 'budget'].some(key =>
            $(key) && (
                !$(key).checkValidity() ||
                $(key).value === ''
            )
        );

        if (invalid) {

            const messages = {
                en: 'Check farm area and budget.',
                mr: 'शेताचे क्षेत्र आणि बजेट तपासा.',
                hi: 'खेत का क्षेत्र और बजट जांचें।'
            };

            alert(messages[lang]);

            return;
        }
    }

    capture();

    if (action === 'analyse') {

        analyse();

        return;
    }

    if (action === 'sample') {

        const sample = {
            soc: 3,
            moisture: 0.18,
            fc: 0.30,
            wp: 0.10,
            drought: 60,
            heat: 40
        };

        for (const [key, value] of Object.entries(sample)) {
            $(key).value = value;
        }

        $('microbe').value = '';

        return;
    }

    if (action === 'print') {

        window.print();

        return;
    }

    if (action === 'next') {
        step = Math.min(4, step + 1);
    }

    if (action === 'back') {
        step = Math.max(0, step - 1);
    }

    if (action === 'restart') {
        step = 0;
    }

    if (action.startsWith('crop')) {

        state.crop = Number(action.slice(4));

        step = 2;
    }

    if (action.startsWith('problem')) {

        state.problem = Number(action.slice(7));

        step = 3;
    }

    render();
};

if ($('navhome')) {

    $('navhome').addEventListener('click', () => {

        capture();

        mode = 'farmer';

        step = 0;

        render();
    });
}

if ($('navassess')) {

    $('navassess').addEventListener('click', () => {

        capture();

        mode = 'farmer';

        step = 1;

        render();
    });
}

$('lang').value = lang;

render();
