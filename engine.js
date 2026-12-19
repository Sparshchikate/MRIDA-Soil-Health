
 // Experimental screening model, not an agronomic prescription.

const clamp = x => Math.max(0, Math.min(1, x));

const options = [
    {id:0, cost:931, carbon:3, water:4},
    {id:1, cost:2914, carbon:7, water:2},
    {id:2, cost:3743, carbon:8, water:2},
    {id:3, cost:5050, carbon:6, water:0},
    {id:4, cost:607, carbon:0, water:6}
];

function assess(d) {
    const c = d.soc == null
        ? null
        : clamp(d.soc / 8) * 100;

    const w = d.moisture == null ||
              d.fc == null ||
              d.wp == null
        ? null
        : clamp((d.moisture - d.wp) /
          (d.fc - d.wp)) * 100;

    const b = d.microbe == null
        ? null
        : d.microbe;

    const parts = [
        [c, 0.4],
        [w, 0.4],
        [b, 0.2]
    ];

    let min = 0;
    let max = 0;
    let coverage = 0;

    for (const [v, k] of parts) {
        if (v == null) {
            max += 100 * k;
        } else {
            min += v * k;
            max += v * k;
            coverage += k * 100;
        }
    }

    const stress = clamp(
        0.6 * d.drought / 100 +
        0.4 * d.heat / 100
    );

    return {
        min,
        max,
        coverage,
        stress: stress * 100,
        resilienceMin: min * (1 - 0.5 * stress),
        resilienceMax: max * (1 - 0.5 * stress),
        c,
        w,
        b
    };
}

function optimize(d, h) {

    // Compare intervention combinations
    // under two illustrative climate scenarios.

    let best = {
        ids: [],
        cost: 0,
        score: 0
    };

    for (let mask = 1; mask < 32; mask++) {

        const chosen = options.filter(
            (o, i) => mask & (1 << i)
        );

        if (chosen.some(o => o.id === 3) && !d.green)
            continue;

        if (chosen.some(o => o.id === 4) && !d.bed)
            continue;

        if (chosen.some(o => o.id === 0) && !d.residue)
            continue;

        if (chosen.some(o => o.id === 1) &&
            chosen.some(o => o.id === 2))
            continue;

        const cost = chosen.reduce(
            (s, o) => s + o.cost * d.area, 0
        );

        if (cost > d.budget)
            continue;

        const scoreAt = stress => chosen.reduce(
            (s, o) =>
                s + o.carbon *
                (h.c == null ? 0.5 : 1 - h.c / 100)
                + o.water *
                (h.w == null ? 0.5 : 1 - h.w / 100)
                * (1 + stress),
            0
        );

        const score = Math.min(
            scoreAt(0),
            scoreAt(h.stress / 100)
        );

        if (score > best.score ||
            (score === best.score && cost < best.cost)) {

            best = {
                ids: chosen.map(o => o.id),
                cost,
                score
            };
        }
    }

    return best;
}
