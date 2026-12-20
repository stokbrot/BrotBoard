import { expect, test, type Page } from '@playwright/test';

const run = (page: Page) => page.getByTestId('opening-run');

async function tapMove(page: Page, uci: string) {
  await page.locator(`[data-square="${uci.slice(0, 2)}"]`).click();
  await page.locator(`[data-square="${uci.slice(2, 4)}"]`).click();
}

/** Plays my side of the line until the run reports `done`. Returns the alerts seen on the way. */
async function playOut(page: Page): Promise<string[]> {
  const alerts: string[] = [];
  for (let i = 0; i < 160; i++) {
    const phase = await run(page).getAttribute('data-phase');
    if (phase === 'done') return alerts;
    const alert = await run(page).getAttribute('data-alert');
    if (alert && !alerts.includes(alert)) alerts.push(alert);
    const exp = await run(page).getAttribute('data-expected');
    if (phase === 'play' && exp) await tapMove(page, exp);
    await page.waitForTimeout(200);
  }
  return alerts;
}

async function openItalian(page: Page) {
  await page.goto('/#train/openings');
  await expect(page.getByTestId('opening-row-italian')).toBeVisible();
  await page.getByTestId('opening-row-italian').click();
  await expect(page.getByTestId('opening-detail')).toBeVisible();
}

async function startItalian(page: Page) {
  await openItalian(page);
  await page.getByTestId('opening-learn').click();
  await expect(run(page)).toBeVisible();
}

/** Learns the first Italian line and comes back to the detail screen. */
async function learnFirst(page: Page) {
  await startItalian(page);
  await page.getByTestId('opening-skip').click();
  await playOut(page);
  await page.getByTestId('opening-done').click();
  await expect(page.getByTestId('opening-detail')).toBeVisible();
}

test.describe('openings', () => {
  test('the list has White and Black, grouped, without a separate traps group', async ({ page }) => {
    await page.goto('/#train');
    await expect(page.getByTestId('opening-summary')).toHaveText('Learn one');
    await page.getByTestId('tile-openings').click();
    await expect(page.getByTestId('openings')).toBeVisible();
    await expect(page.getByTestId('opening-row-italian')).toBeVisible();
    await expect(page.getByRole('heading', { name: '1.e4' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Traps' })).toHaveCount(0);
    await expect(page.getByTestId('opening-row-caro-kann')).toHaveCount(0);
    await page.getByTestId('openings-side-black').click();
    await expect(page.getByTestId('opening-row-caro-kann')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'vs 1.d4' })).toBeVisible();
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
  });

  test('the detail shows the drills and the lines by kind, traps included', async ({ page }) => {
    await openItalian(page);
    for (const id of ['opening-learn', 'opening-practise', 'opening-traps', 'opening-playout']) await expect(page.getByTestId(id)).toBeVisible();
    await expect(page.getByTestId('opening-practise')).toBeDisabled();
    await expect(page.getByTestId('opening-playout')).toBeDisabled();
    await expect(page.getByRole('heading', { name: 'Main lines' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Traps you can set' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Punish their mistakes' })).toBeVisible();
    await expect(page.getByTestId('opening-lines-main').locator('[data-mastery="new"]').first()).toBeVisible();
    // Every line row is a comfortable touch target.
    const h = await page.getByTestId('opening-lines-main').locator('button').first().evaluate((el) => el.getBoundingClientRect().height);
    expect(h).toBeGreaterThanOrEqual(44);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
  });

  test('learn a line: watch it with notes, play it, and it is remembered after a reload', async ({ page }) => {
    await startItalian(page);
    await expect(run(page)).toHaveAttribute('data-phase', 'watch');
    await expect(run(page)).toHaveAttribute('data-kind', 'main');
    await page.getByTestId('opening-step').click();
    await expect(page.getByTestId('opening-notes')).toContainText('1.e4');
    await page.getByTestId('opening-skip').click();
    await expect(run(page)).toHaveAttribute('data-phase', 'play');
    await expect(run(page)).toHaveAttribute('data-orientation', 'white');
    // A wrong move: the card says so, Try again puts the position back.
    expect(await run(page).getAttribute('data-expected')).toBe('e2e4');
    await tapMove(page, 'a2a3');
    await expect(page.getByTestId('opening-card')).toContainText('Not your repertoire move');
    await page.getByTestId('opening-retry').click();
    await expect(run(page)).toHaveAttribute('data-fen', /^rnbqkbnr\/pppppppp\/8\/8\/8\/8\/PPPPPPPP\/RNBQKBNR w/);
    await expect(run(page)).toHaveAttribute('data-expected', 'e2e4');
    // The note of my move stays readable after the reply.
    await tapMove(page, 'e2e4');
    await expect(page.getByTestId('opening-notes')).toContainText('1.e4');
    await playOut(page);
    await expect(page.getByTestId('opening-result')).toBeVisible();
    await page.reload();
    await page.goto('/#train');
    await expect(page.getByTestId('opening-summary')).toContainText('Italian Game · 0/');
  });

  test('practise: right answers move positions up, a wrong one sends it back', async ({ page }) => {
    await learnFirst(page);
    await expect(page.getByTestId('opening-practise')).toBeEnabled();
    await page.getByTestId('opening-practise').click();
    await expect(run(page)).toHaveAttribute('data-mode', 'practise');
    await expect(run(page)).toHaveAttribute('data-phase', 'play');
    await tapMove(page, 'a2a3');
    await expect(run(page)).toHaveAttribute('data-phase', 'wrong');
    await page.getByTestId('opening-show').click();
    await expect(run(page)).toHaveAttribute('data-expected', 'e2e4');
    await expect(run(page)).toHaveAttribute('data-phase', 'play');
    await playOut(page);
    await expect(page.getByTestId('opening-result')).toContainText('to repeat');
    await page.getByTestId('opening-done').click();
    await expect(page.getByTestId('opening-practise')).toContainText('1 due');
  });

  test('with nothing due: weakest lines, play it out, and a tapped line replays', async ({ page }) => {
    await learnFirst(page);
    await page.getByTestId('opening-practise').click();
    await playOut(page);
    await expect(page.getByTestId('opening-result')).toContainText('All');
    await page.getByTestId('opening-done').click();
    await expect(page.getByTestId('opening-practise')).toHaveCount(0);
    await page.getByTestId('opening-weakest').click();
    await expect(run(page)).toHaveAttribute('data-mode', 'weakest');
    await playOut(page);
    await expect(page.getByTestId('opening-result')).toContainText('All');
    await page.getByTestId('opening-done').click();
    await page.getByTestId('opening-playout').click();
    await expect(run(page)).toHaveAttribute('data-mode', 'playout');
    await playOut(page);
    await expect(page.getByTestId('opening-result')).toBeVisible();
    await page.getByTestId('opening-done').click();
    // The learned main line, tapped: played straight away, no watching.
    await page.getByTestId('opening-lines-main').locator('[data-mastery="learning"]').first().click();
    await expect(run(page)).toHaveAttribute('data-mode', 'line');
    await expect(run(page)).toHaveAttribute('data-phase', 'play');
    await playOut(page);
    await expect(page.getByTestId('opening-again')).toBeVisible();
  });

  test('a trap line sits inside the opening, says when they fall for it, and Play on opens the free board', async ({ page }) => {
    await openItalian(page);
    await page.getByTestId('opening-lines-trap').locator('button').first().click();
    await expect(run(page)).toHaveAttribute('data-kind', 'trap');
    await expect(page.getByTestId('opening-kind')).toHaveText('Trap');
    await page.getByTestId('opening-skip').click();
    const alerts = await playOut(page);
    expect(alerts).toContain('trap');
    await expect(page.getByTestId('opening-result')).toBeVisible();
    const fen = (await run(page).getAttribute('data-fen'))!;
    await page.getByTestId('opening-play-on').click();
    await expect(page.getByTestId('free-board')).toHaveAttribute('data-fen', fen);
    await expect(page.getByTestId('free-board')).toHaveAttribute('data-orientation', 'white');
    await page.getByTestId('board-back').click();
    await expect(page.getByTestId('openings')).toBeVisible();
  });

  test('traps & tricks plays a punish line with the mistake message', async ({ page }) => {
    await openItalian(page);
    await page.getByTestId('opening-lines-punish').locator('button').first().click();
    await page.getByTestId('opening-skip').click();
    const alerts = await playOut(page);
    expect(alerts).toContain('mistake');
    await page.getByTestId('opening-done').click();
    await page.getByTestId('opening-traps').click();
    await expect(run(page)).toHaveAttribute('data-mode', 'traps');
    await expect(run(page)).not.toHaveAttribute('data-kind', /^(main|side)?$/);
  });

  test('a tap that wobbles into a tiny drag does not lock the board', async ({ page }, info) => {
    test.skip(!info.project.use.hasTouch, 'touch only');
    await startItalian(page);
    await page.getByTestId('opening-skip').click();
    await expect(run(page)).toHaveAttribute('data-expected', 'e2e4');
    // Start, move 6 px and lift in one task, before React can re-render (as a fast finger does).
    await page.evaluate(() => {
      const piece = document.querySelector('[data-square="e2"] [data-piece]')!;
      const r = piece.getBoundingClientRect();
      const x = r.x + r.width / 2;
      const y = r.y + r.height / 2;
      const t = (dx: number) => new Touch({ identifier: 1, target: piece, clientX: x + dx, clientY: y + dx });
      piece.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, cancelable: true, touches: [t(0)], targetTouches: [t(0)], changedTouches: [t(0)] }));
      piece.dispatchEvent(new TouchEvent('touchmove', { bubbles: true, cancelable: true, touches: [t(6)], targetTouches: [t(6)], changedTouches: [t(6)] }));
      piece.dispatchEvent(new TouchEvent('touchend', { bubbles: true, cancelable: true, touches: [], targetTouches: [], changedTouches: [t(6)] }));
    });
    await expect(page.locator('[data-square="e2"] [data-piece]')).toHaveCSS('opacity', '1');
    await tapMove(page, 'e2e4');
    await expect(run(page)).toHaveAttribute('data-fen', /4P3/);
  });

  test('a Black opening is shown from Black\'s side and the opponent moves first', async ({ page }) => {
    await page.goto('/#train/openings');
    await page.getByTestId('openings-side-black').click();
    await page.getByTestId('opening-row-caro-kann').click();
    await page.getByTestId('opening-learn').click();
    await page.getByTestId('opening-skip').click();
    await expect(run(page)).toHaveAttribute('data-orientation', 'black');
    await expect(run(page)).toHaveAttribute('data-expected', 'c7c6', { timeout: 5000 });
  });

  test('at most five new lines a day', async ({ page }) => {
    await startItalian(page);
    for (let n = 1; n <= 5; n++) {
      await page.getByTestId('opening-skip').click();
      await playOut(page);
      await expect(page.getByTestId('opening-result')).toBeVisible();
      if (n < 5) await page.getByTestId('opening-next').click();
    }
    await expect(page.getByTestId('opening-next')).toHaveCount(0);
    await page.getByTestId('opening-done').click();
    await expect(page.getByTestId('opening-limit')).toBeVisible();
    await expect(page.getByTestId('opening-learn')).toBeDisabled();
  });
});
