const solution = require("../src/solution");

test("Example 1: normal aggregation", () => {
    const input = {
        "2020-01-01": 4,
        "2020-01-02": 4,
        "2020-01-03": 6,
        "2020-01-04": 8,
        "2020-01-05": 2,
        "2020-01-06": -6,
        "2020-01-07": 2,
        "2020-01-08": -2,
    };

    const output = solution(input);
    expect(output).toEqual({
        Mon: -6,
        Tue: 2,
        Wed: 2,
        Thu: 4,
        Fri: 6,
        Sat: 8,
        Sun: 2,
    });
});

test("Example 2: missing Thu & Fri", () => {
    const input = {
        "2020-01-01": 6,
        "2020-01-04": 12,
        "2020-01-05": 14,
        "2020-01-06": 2,
        "2020-01-07": 4,
    };
    const output = solution(input);
    expect(output).toEqual({
        Mon: 2,
        Tue: 4,
        Wed: 6,
        Thu: 8,
        Fri: 10,
        Sat: 12,
        Sun: 14,
    });
});

test("All days present", () => {
    const input = {
        "2020-01-06": 1,
        "2020-01-07": 2,
        "2020-01-08": 3,
        "2020-01-09": 4,
        "2020-01-10": 5,
        "2020-01-11": 6,
        "2020-01-12": 7,
    };
    const output = solution(input);
    expect(output).toEqual({
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6,
        Sun: 7,
    });
});
