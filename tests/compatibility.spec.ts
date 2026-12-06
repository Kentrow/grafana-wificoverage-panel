import { test, expect } from '@grafana/plugin-e2e';
import type { Locator, Page } from '@playwright/test';

// saved-0.1.1.json was saved from the UI of Grafana 13.3.2 with the released plugin 0.1.1, whose options are
// those of every 0.1.x. It is frozen: never generate or save it again. The values below are the ones 0.1.1
// showed, read where they hold for 1% of the width around, as the size of the panel depends on Grafana; close to
// the APs the signal changes faster, so 1 dB either way is accepted there. If a test fails, dashboards already saved by
// users change too: add a step to src/migrations.ts rather than editing the dashboard or the values.

const FILE = { fileName: 'saved-0.1.1.json' };

/** Hover a point of the plan, from 0 to 1 on each axis, and expect these texts in the tooltip. */
async function expectAt(page: Page, panel: Locator, [x, y]: [number, number], texts: RegExp[]) {
  const box = (await panel.getByTestId('wifi-coverage-stage').boundingBox())!;
  await page.mouse.move(box.x + box.width * x, box.y + box.height * y);
  for (const text of texts) {
    await expect(page.getByTestId('wifi-coverage-tooltip')).toContainText(text);
  }
}

test('should show a panel saved by 0.1.1 with the default options as 0.1.1 did', async ({
  gotoDashboardPage,
  readProvisionedDashboard,
  page,
}) => {
  const dashboardPage = await gotoDashboardPage(await readProvisionedDashboard(FILE));
  const panel = dashboardPage.getPanelByTitle('Defaults').locator;
  const legend = panel.getByTestId('wifi-coverage-legend');
  await expect(legend).toContainText('Predicted coverage · 5 GHz');
  await expect(legend).toContainText('-90 dBm');
  await expect(legend).toContainText('-52 dBm');
  await expect(legend).toContainText('2/3 APs on this band · 1 down');
  await expect(panel.getByRole('button', { name: 'What if' })).toBeVisible();
  await expect(panel.getByTestId('wifi-ap-ap-1')).toContainText('ap-1');
  await expect(panel.getByTestId('wifi-ap-range')).toHaveCount(0);

  await expectAt(page, panel, [0.62, 0.8], [/Good/, /Best APap-2 · -(58|59|60) dBm/]);
  await expectAt(page, panel, [0.95, 0.2], [/Weak/, /ap-2 · -77 dBm · [\d.]+ m, 1 wall/, /ap-1 · -84 dBm/]);

  // Still the signal from red to green: green next to an AP, more red than green behind the wall.
  const colour = (x: number, y: number) =>
    panel.getByTestId('wifi-coverage-heatmap').evaluate(
      (canvas: HTMLCanvasElement, at) => {
        const { width, height } = canvas;
        const pixel = canvas.getContext('2d')!.getImageData(at.x * width, at.y * height, 1, 1).data;
        return { red: pixel[0], green: pixel[1], blue: pixel[2] };
      },
      { x, y }
    );
  const strong = await colour(0.5, 0.4);
  expect(strong.green).toBeGreaterThan(Math.max(strong.red, strong.blue));
  const weak = await colour(0.95, 0.9);
  expect(weak.red).toBeGreaterThan(Math.max(weak.green, weak.blue));
});

test('should keep the options and the plan of a panel customised with 0.1.1', async ({
  gotoDashboardPage,
  readProvisionedDashboard,
  page,
}) => {
  const dashboardPage = await gotoDashboardPage(await readProvisionedDashboard(FILE));
  const panel = dashboardPage.getPanelByTitle('Customised').locator;
  const legend = panel.getByTestId('wifi-coverage-legend');
  await expect(legend).toContainText('Predicted coverage · 2.4 GHz');
  // Best AP view: the legend names the APs.
  await expect(legend).toContainText('ap-1');
  await expect(panel.getByTestId('wifi-floor-plan')).toHaveAttribute('src', /^data:image\/svg\+xml;base64,/);
  await expect(panel.getByTestId('wifi-ap-range')).toHaveCount(2);
  await expect(panel.getByTestId('wifi-ap-ap-1')).not.toContainText('ap-1');
  await expect(panel.getByRole('button', { name: 'What if' })).toHaveCount(0);

  // The drawn walls, the concrete at 20 dB, the path loss exponent, the moved ap-2 and the thresholds all count.
  await expectAt(
    page,
    panel,
    [0.28, 0.8],
    [/Best APap-1 · -(46|47|48) dBm/, /ap-2 · -(79|80|81) dBm · [\d.]+ m, 1 wall/]
  );
  await expectAt(page, panel, [0.9, 0.2], [/Fair/, /ap-2 · -61 dBm · [\d.]+ m, 1 wall/]);
  await expectAt(page, panel, [0.95, 0.2], [/Weak/, /ap-2 · -63 dBm · [\d.]+ m, 1 wall/]);
});
