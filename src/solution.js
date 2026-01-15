function solution(D) {
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const orderedDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const sums = {
        Mon: null,
        Tue: null,
        Wed: null,
        Thu: null,
        Fri: null,
        Sat: null,
        Sun: null,
    };

    for (const dateStr in D) {
        const value = D[dateStr];
        const date = new Date(dateStr);
        const day = dayNames[date.getUTCDay()];

        if (sums[day] === null) sums[day] = 0;
        sums[day] += value;
    }

    let i = 0;
    while (i < orderedDays.length) {
        if (sums[orderedDays[i]] !== null) {
            i++;
            continue;
        }
        let start = i - 1;
        let j = i;
        while (j < orderedDays.length && sums[orderedDays[j]] === null) {
            j++;
        }
        let end = j;
        const startVal = sums[orderedDays[start]];
        const endVal = sums[orderedDays[end]];
        const gap = end - start;
        const step = (endVal - startVal) / gap;
        for (let k = 1; k < gap; k++) {
            sums[orderedDays[start + k]] = startVal + step * k;
        }
        i = end;
    }
    for (const d of orderedDays) {
        sums[d] = Math.round(sums[d]);
    }
    return sums;
}

module.exports = solution;
