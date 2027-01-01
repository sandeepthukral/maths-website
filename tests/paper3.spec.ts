import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

type Line = { label: string; slope: number; intercept: number };
type Question = { id: number; part: 'a' | 'b'; label: string; marks: number; hint?: string; answerBox: string };
type Answer = {
  questionId: number;
  points?: { marks: number; text: string }[];
  modelAnswer?: string;
  diagram?: { lines: Line[]; points: { x: number; y: number }[] };
};

const TOPIC = 'economics-hl-paper-3';
const dataDir = join(__dirname, '..', 'data', 'grade-11', TOPIC);

// The data files are plain browser scripts, so run them and read the globals they set.
function load(file: string): Record<string, any> {
  const scope: Record<string, any> = {};
  runInNewContext(readFileSync(join(dataDir, file), 'utf8'), scope);
  return scope;
}

const url = (n: number, markscheme = false) =>
  `/paper3.html?grade=grade-11&topic=${TOPIC}&set=set-0${n}${markscheme ? '&view=markscheme' : ''}`;

async function open(page: Page, n: number, markscheme = false) {
  await page.goto(url(n, markscheme));
  await expect(page.locator('#part-b')).toBeVisible();
}

const cross = (a: Line, b: Line) => {
  const x = (b.intercept - a.intercept) / (a.slope - b.slope);
  return { x, y: a.intercept + a.slope * x };
};
const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);
const pct = (from: number, to: number) => (to - from) / from * 100;
const money = (n: number) => n.toLocaleString('en-GB');

const mocks = [1, 2].map(n => {
  const paper = load(`set-0${n}.js`);
  const answers: Answer[] = load(`markscheme-0${n}.js`).MARKSCHEME.answers;
  return { n, questions: paper.QUESTIONS as Question[], answers };
});

// Strings that appear in the answers and would give something away.
const leaks: Record<number, string[]> = {
  1: ['1,170,000', '2,250,000', '€1,500', 'Shortage = ', '22.01', 'is price elastic', 'Recommended policy'],
  2: ['26.25', '1.875', '52.5', '0.375', '1.375', 'PED = −0.5', 'MSB', 'Recommended policy']
};

for (const { n, questions, answers } of mocks) {
  test.describe(`mock ${n}`, () => {
    test('marks add up in the data and on the page', async ({ page }) => {
      const marks = (part?: string) => sum(questions.filter(q => !part || q.part === part).map(q => q.marks));
      expect([marks(), marks('a'), marks('b')]).toEqual([30, 20, 10]);

      await open(page, n);
      const shown = async (scope: string) =>
        sum((await page.locator(`${scope} .p3-question__marks`).allTextContents()).map(t => Number(t.slice(1, -1))));
      expect([await shown('#part-a'), await shown('#part-b')]).toEqual([20, 10]);
      await expect(page.locator('.p3-cover__facts')).toContainText('Total: 30 marks');
    });

    test('every question has an answer whose marks match', async ({ page }) => {
      expect(answers.map(a => a.questionId)).toEqual(questions.map(q => q.id));
      for (const q of questions.filter(q => q.part === 'a')) {
        const a = answers.find(a => a.questionId === q.id)!;
        expect(sum(a.points!.map(p => p.marks)), q.label).toBe(q.marks);
        expect(Boolean(a.diagram), q.label).toBe(q.answerBox === 'diagram');
      }
      await open(page, n, true);
      await expect(page.locator('.p3-answer')).toHaveCount(questions.length);
      await expect(page.locator('.p3-markband tbody tr')).toHaveCount(6);
    });

    test('the question paper contains no answers', async ({ page }) => {
      const loaded: string[] = [];
      page.on('response', r => { if (/\.(html|js)(\?|$)/.test(r.url())) loaded.push(r.url()); });
      await open(page, n);
      const html = await page.content();
      const source = await Promise.all(loaded.map(async u => (await page.request.get(u)).text()));
      expect(source.length).toBeGreaterThanOrEqual(3);
      for (const text of leaks[n]) {
        expect(html, `"${text}" in the page`).not.toContain(text);
        expect(source.join('\n'), `"${text}" in a loaded file`).not.toContain(text);
      }
      expect(loaded.some(u => u.includes('markscheme-'))).toBe(false);
      await expect(page.locator('svg')).toHaveCount(0);

      // Guard against a typo in the list above: each string must really be in the mark scheme.
      const scheme = readFileSync(join(dataDir, `markscheme-0${n}.js`), 'utf8');
      for (const text of leaks[n]) expect(scheme).toContain(text);
    });

    test('hints are hidden until asked for, and exam conditions removes them', async ({ page }) => {
      await open(page, n);
      const buttons = page.getByRole('button', { name: 'Show hint' });
      await expect(buttons).toHaveCount(questions.filter(q => q.hint).length);
      const text = page.locator('.p3-hint__text').first();
      await expect(text).toBeHidden();
      await buttons.first().click();
      await expect(text).toBeVisible();

      await page.getByLabel('Exam conditions').check();
      await expect(page.locator('.p3-hint button')).toHaveCount(0);
      await expect(page.locator('.p3-hint__text')).toHaveCount(0);
      await page.getByLabel('Exam conditions').uncheck();
      await expect(page.locator('.p3-hint__text').first()).toBeHidden();
    });

    test('print has no controls, starts part (b) on a new page and leaves writing space', async ({ page }) => {
      await open(page, n);
      await page.emulateMedia({ media: 'print' });
      for (const hidden of ['.breadcrumb', '.exam-bar', '.p3-actions']) await expect(page.locator(hidden)).toBeHidden();
      await expect(page.locator('button:visible')).toHaveCount(0);
      await expect(page.locator('#part-b')).toHaveCSS('break-before', 'page');
      await expect(page.locator('#part-b .p3-lines div')).toHaveCount(40);
      await expect(page.locator('#part-b .p3-lines')).toBeVisible();
      const box = await page.locator('.p3-diagram-box').boundingBox();
      expect(box!.height).toBeCloseTo(12 / 2.54 * 96, 0);

      await open(page, n, true);
      await expect(page.locator('button:visible')).toHaveCount(0);
      await expect(page.locator('.p3-markscheme')).toHaveCSS('break-before', 'page');
      await expect(page.locator('.p3-print-only')).toBeVisible();
    });

    test('nothing overflows on a phone', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      for (const markscheme of [false, true]) {
        await open(page, n, markscheme);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
      }
    });

    test('the drawn curves cross at the right values', async ({ page }) => {
      await open(page, n, true);
      // Turn the drawn pixel positions back into price and quantity.
      const drawn = await page.locator('svg.diagram').evaluate(svg => {
        const [left, top, width, height] = svg.getAttribute('data-plot')!.split(' ').map(Number);
        const [maxX, maxY] = svg.getAttribute('data-max')!.split(' ').map(Number);
        const num = (el: Element, name: string) => Number(el.getAttribute(name));
        const at = (x: number, y: number) => ({ x: (x - left) / width * maxX, y: (top + height - y) / height * maxY });
        return {
          maxX, maxY,
          curves: [...svg.querySelectorAll('[data-curve]')].map(el => ({
            label: el.getAttribute('data-curve')!,
            from: at(num(el, 'x1'), num(el, 'y1')),
            to: at(num(el, 'x2'), num(el, 'y2'))
          })),
          points: [...svg.querySelectorAll('.dg-point')].map(el => at(num(el, 'cx'), num(el, 'cy')))
        };
      });
      const lines: Line[] = drawn.curves.map(({ label, from, to }) => {
        const slope = (to.y - from.y) / (to.x - from.x);
        return { label, slope, intercept: from.y - slope * from.x };
      });
      const line = (label: string) => lines.find(l => l.label === label)!;
      const near = (p: { x: number; y: number }, x: number, y: number) => {
        expect(Math.abs(p.x - x)).toBeLessThan(drawn.maxX * 0.005);
        expect(Math.abs(p.y - y)).toBeLessThan(drawn.maxY * 0.005);
      };

      if (n === 1) {
        near(cross(line('D'), line('S')), 1500, 1500);
        near(cross(line('S'), line('Pmax = €1,200')), 900, 1200);
        near(cross(line('D'), line('Pmax = €1,200')), 2400, 1200);
      } else {
        near(cross(line('D'), line('S')), 60, 1.5);
        near(cross(line('D'), line('S + tax')), 52.5, 1.875);
        expect(line('S + tax').slope).toBeCloseTo(line('S').slope, 6);
      }
      expect(drawn.points).toHaveLength(3);
      for (const p of drawn.points) {
        expect(lines.some(l => Math.abs(l.intercept + l.slope * p.x - p.y) < drawn.maxY * 0.005)).toBe(true);
      }
    });
  });
}

// Answer text on the rendered mark scheme, by question number.
async function answerText(page: Page, id: number) {
  return (await page.locator(`#q-${id} .p3-answer`).innerText()).replace(/\s+/g, ' ');
}

test('mock 1 numbers are right', async ({ page }) => {
  const qd = (p: number) => 6000 - 3 * p;
  const qs = (p: number) => -1500 + 2 * p;
  const p0 = (6000 + 1500) / (3 + 2), q0 = qd(p0), max = 1200;
  expect([p0, q0, qd(max), qs(max), qd(max) - qs(max)]).toEqual([1500, 1500, 2400, 900, 1500]);
  const before = p0 * q0, after = max * qs(max);
  expect([before, after, after - before]).toEqual([2250000, 1080000, -1170000]);
  const pes = pct(q0, qs(max)) / pct(p0, max);
  expect(pes).toBe(2);

  await open(page, 1, true);
  const has = async (id: number, ...values: string[]) => {
    const text = await answerText(page, id);
    for (const v of values) expect(text).toContain(v);
  };
  await has(3, `P = €${money(p0)}`, `${money(q0)} homes`);
  await has(4, `= ${money(qd(max))}`, `= ${money(qs(max))}`, `${money(qd(max) - qs(max))} homes`);
  await has(6, `€${money(before)}`, `€${money(after)}`, `−€${money(before - after)}`);
  await has(7, '= −40%', '= −20%', `= ${pes}`);
  await has(8, `${pct(53275, 65000).toFixed(2)}%`);
});

test('mock 2 numbers are right', async ({ page }) => {
  const qd = (p: number) => 90 - 20 * p;
  const tax = Number((50.45 / 100).toFixed(2));
  // With the tax, producers keep P − tax, so the supply intercept moves from −30 to −30 − 60 × tax.
  const p0 = (90 + 30) / 80, p1 = (90 + 30 + 60 * tax) / 80;
  const q0 = qd(p0), q1 = qd(p1);
  expect([tax, -30 - 60 * tax, p0, q0, p1, q1, p1 - tax]).toEqual([0.5, -60, 1.5, 60, 1.875, 52.5, 1.375]);
  const ped = pct(q0, q1) / pct(p0, p1);
  expect([ped, tax * q1, p0 * q0, p1 * q1]).toEqual([-0.5, 26.25, 90, 98.4375]);

  await open(page, 2, true);
  const has = async (id: number, ...values: string[]) => {
    const text = await answerText(page, id);
    for (const v of values) expect(text).toContain(v);
  };
  await has(3, 'P = €1.50', `${q0} million`);
  await has(4, '€0.5045', `€${tax.toFixed(2)} per litre`);
  await has(5, `P = €${p1}`, `${q1} million`);
  await has(6, `€${p1 - tax}`);
  await has(7, `€${p1 - p0}`, `€${p0 - (p1 - tax)}`, '75%', '25%');
  await has(8, `€${tax * q1} million`);
  await has(9, 'PED = −0.5', '−12.5%', '+25%', '€90m', `€${(p1 * q1).toFixed(2)}m`);
});

test('the timer starts, pauses and survives a refresh', async ({ page }) => {
  await open(page, 1);
  const timer = page.locator('#timer');
  await expect(timer).toHaveText('1:30:00');
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(timer).toHaveText('1:29:58');
  await page.getByRole('button', { name: 'Pause' }).click();
  const paused = await timer.textContent();
  await page.reload();
  await expect(timer).toHaveText(paused!);
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(timer).toHaveText('1:30:00');
});

test('both mocks are listed, and stay out of the random test', async ({ page }) => {
  await page.goto(`/topic.html?grade=grade-11&slug=${TOPIC}`);
  await expect(page.locator('.set-card')).toHaveCount(2);
  await page.locator('.set-card').first().click();
  await expect(page.locator('h1')).toHaveText('Mock 1: Rent controls in the Netherlands');
  await page.getByRole('link', { name: 'Open the mark scheme' }).click();
  await expect(page.locator('.p3-cover__exam')).toContainText('Mark scheme');

  // The modes that came before still open in their own pages.
  for (const [slug, target] of [['biology-hl-midterms', 'exam.html'], ['mid-year-mocks', 'practice.html']]) {
    await page.goto(`/topic.html?grade=grade-11&slug=${slug}`);
    await expect(page.locator('.set-card').first()).toHaveAttribute('href', new RegExp(`^${target}`));
  }
  await page.goto('/test.html');
  await expect(page.locator('.topic-check').first()).toBeVisible();
  await expect(page.locator('body')).not.toContainText('Economics HL');
});
