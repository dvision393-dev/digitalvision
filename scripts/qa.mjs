// QA كامل: تمرير عبر الصفحة، فحص الصور، فلاتر المعرض، ثم لقطات
export default async function run(page) {
  const result = { sections: {}, imgsBroken: 0, filterTest: null, shots: [] };
  // scroll gradually to trigger reveals & lazy images
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
  });
  await page.waitForTimeout(1500);
  for (const id of ["about", "services", "portfolio", "why", "follow", "contact"]) {
    const info = await page.evaluate((pid) => {
      const el = document.getElementById(pid);
      if (el) el.scrollIntoView();
      return el ? Math.round(el.getBoundingClientRect().height) : -1;
    }, id);
    result.sections[id] = info;
    await page.waitForTimeout(600);
    const p = `C:/Users/Al-Huda/Desktop/systm-dig/sec-${id}.png`;
    await page.screenshot({ path: p });
    result.shots.push(p);
  }
  result.imgsBroken = await page.evaluate(() =>
    [...document.images].filter(i => i.naturalWidth === 0).length
  );
  // filter test
  const btns = await page.$$("#portfolio button");
  if (btns.length > 2) {
    await btns[2].click();
    await page.waitForTimeout(800);
    result.filterTest = await page.evaluate(() => document.querySelectorAll("#portfolio figure").length);
  }
  return result;
}
