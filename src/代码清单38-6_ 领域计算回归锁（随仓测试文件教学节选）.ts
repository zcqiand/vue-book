fnTest(["M03.F03.I01"], "soil-compaction：二次拟合峰值", () => {
  const r = computeCompactionPeak([
    { moisture: 8, dryDensity: 1.7 },
    { moisture: 12, dryDensity: 1.9 },
    { moisture: 16, dryDensity: 1.8 },
  ]);
  expect(r.maxDryDensity).toBeGreaterThan(1.9);
  expect(r.optimalMoisture).toBeGreaterThan(11);
});

fnTest(["M03.F03.I01"], "soil-compaction-degree：干密度 + 压实度 + 评定", () => {
  const r = computeCompactionDegree(
    { code: "", part: "", layer: "", designDegree: 96, wetDensity: 1.92, moisture: 10 },
    1.9,
  );
  expect(r.dryDensity).toBeCloseTo(1.745, 2);
  expect(r.degree).toBeCloseTo(91.8, 1);
  expect(r.verdict).toBe("不合格");
});