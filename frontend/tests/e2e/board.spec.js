const { test, expect } = require('@playwright/test');

test.describe('Kanban Board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display all 5 columns', async ({ page }) => {
    await expect(page.getByText('To Do')).toBeVisible();
    await expect(page.getByText('Doing')).toBeVisible();
    await expect(page.getByText('Review')).toBeVisible();
    await expect(page.getByText('Testing')).toBeVisible();
    await expect(page.getByText('Done')).toBeVisible();
  });

  test('should add a new card', async ({ page }) => {
    await page.getByTestId('add-card-col-1').click();
    await page.getByPlaceholder('Card Title').fill('New E2E Card');
    await page.getByPlaceholder('Card Details').fill('E2E Details');
    await page.getByRole('button', { name: 'Add', exact: true }).click();
    await expect(page.getByText('New E2E Card')).toBeVisible();
    await expect(page.getByText('E2E Details')).toBeVisible();
  });

  test('should rename a column', async ({ page }) => {
    const colTitle = page.getByTestId('column-title-col-1');
    await colTitle.dblclick();
    
    const input = page.getByTestId('column-input-col-1');
    await input.fill('Backlog');
    await input.press('Enter');

    await expect(page.getByTestId('column-title-col-1')).toHaveText('Backlog');
  });
  
  test('should delete a card', async ({ page }) => {
    await expect(page.getByText('Design System')).toBeVisible();
    await page.getByTestId('delete-card-1').click();
    await expect(page.getByText('Design System')).not.toBeVisible();
  });
});
