// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

import { expect, test } from '@jupyterlab/galata';

test('interrupting a kernel works while kernel tracking is enabled', async ({
  page
}) => {
  await page.notebook.createNew();
  await page.notebook.setCell(0, 'code', 'import time; time.sleep(30)');

  // Do not await run(): the cell must still be executing when it is interrupted.
  void page.notebook.run();
  await expect(page.locator('.jp-InputPrompt').first()).toHaveText('[*]:');

  await page.evaluate(() =>
    (window as any).jupyterapp.commands.execute('notebook:interrupt-kernel')
  );

  await expect(page.locator('.jp-OutputArea-output')).toContainText(
    'KeyboardInterrupt'
  );
});
