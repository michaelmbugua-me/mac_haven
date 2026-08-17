import { test, expect, type Page } from '@playwright/test';

const mockHomePage = [
  {
    id: 1,
    title: { rendered: 'Home' },
    slug: 'home',
    content: { rendered: '' },
    acf: {
      hero_headline: 'Shape the Future of Tomorrow.',
      hero_subtext: 'For over the years, MacHaven Agency has shaped visionary leaders.',
      hero_image: '/home/hero.webp',
      hero_cta_label: 'Apply for 2026',
      hero_cta_url: '/application-overview',
      hero_cta_secondary_label: 'Explore Programs',
      hero_cta_secondary_url: '/academics',
      stat_programmes: '10+',
      stat_students: '1000+',
      campus_title: 'CAMPUS',
      campus_description: 'Our campus is located in a serene environment.',
      campus_image: '/home/below_hero.webp',
      campus_link_label: 'University Overview',
      campus_link_url: '/about',
      studying_intro: 'We offer a diverse range of programs.',
    },
  },
];

const mockSchools = [
  {
    id: 1, title: { rendered: 'School of Business' }, slug: 'school-of-business',
    acf: { description: 'Leading business education', image: '/home/sob.webp', dean_name: '', dean_title: '', dean_subtitle: '', dean_salutation: '', dean_message: '', dean_image: '', hero_title_prefix: '', hero_title_highlight: '', hero_title_suffix: '', hero_description: '', hero_image: '', hero_pill_text: '', hero_pill_icon_url: '' },
  },
  {
    id: 2, title: { rendered: 'School of Engineering' }, slug: 'school-of-engineering',
    acf: { description: 'Innovative engineering programs', image: '/home/sob.webp', dean_name: '', dean_title: '', dean_subtitle: '', dean_salutation: '', dean_message: '', dean_image: '', hero_title_prefix: '', hero_title_highlight: '', hero_title_suffix: '', hero_description: '', hero_image: '', hero_pill_text: '', hero_pill_icon_url: '' },
  },
  {
    id: 3, title: { rendered: 'School of Health Sciences' }, slug: 'school-of-health',
    acf: { description: 'Health sciences programs', image: '/home/sob.webp', dean_name: '', dean_title: '', dean_subtitle: '', dean_salutation: '', dean_message: '', dean_image: '', hero_title_prefix: '', hero_title_highlight: '', hero_title_suffix: '', hero_description: '', hero_image: '', hero_pill_text: '', hero_pill_icon_url: '' },
  },
  {
    id: 4, title: { rendered: 'School of Law' }, slug: 'school-of-law',
    acf: { description: 'Comprehensive legal education', image: '/home/sob.webp', dean_name: '', dean_title: '', dean_subtitle: '', dean_salutation: '', dean_message: '', dean_image: '', hero_title_prefix: '', hero_title_highlight: '', hero_title_suffix: '', hero_description: '', hero_image: '', hero_pill_text: '', hero_pill_icon_url: '' },
  },
];

const mockCampusLife = [
  {
    id: 1, title: { rendered: 'Modern Library' },
    acf: { description: 'State-of-the-art library', image: '/home/world_class_facilities.webp', category: 'overview' },
  },
  {
    id: 2, title: { rendered: 'Sports Complex' },
    acf: { description: 'World-class sports facilities', image: '/home/world_class_facilities.webp', category: 'overview' },
  },
  {
    id: 3, title: { rendered: 'Student Accommodation' },
    acf: { description: 'Comfortable living spaces', image: '/home/world_class_facilities.webp', category: 'accommodation' },
  },
];

const mockNews = [
  {
    id: 1, date: '2024-01-15', title: { rendered: 'University Wins Award' },
    acf: { image: '/home/news.webp', description: 'Prestigious award win', category: 'achievements', featured: true, link_url: 'https://example.com/news/1' },
  },
  {
    id: 2, date: '2024-01-10', title: { rendered: 'New Program Launch' },
    acf: { image: '/home/news.webp', description: 'Data science program announced', category: 'academics', link_url: '' },
  },
  {
    id: 3, date: '2024-01-05', title: { rendered: 'Research Breakthrough' },
    acf: { image: '/home/news.webp', description: 'Renewable energy breakthrough', category: 'research', link_url: 'https://example.com/news/3' },
  },
];

async function mockWpApi(page: Page) {
  await page.route('**/wp-json/wp/v2/pages?slug=home', async (route) => {
    await route.fulfill({ json: mockHomePage });
  });
  await page.route('**/wp-json/wp/v2/school', async (route) => {
    await route.fulfill({ json: mockSchools });
  });
  await page.route('**/wp-json/wp/v2/campus_life*', async (route) => {
    await route.fulfill({ json: mockCampusLife });
  });
  await page.route('**/wp-json/wp/v2/news*', async (route) => {
    await route.fulfill({ json: mockNews });
  });
}

test.beforeEach(async ({ page }) => {
  await mockWpApi(page);
  await page.goto('/');
  await page.waitForSelector('app-home', { timeout: 15_000 });
});

test.describe('Home page', () => {

  test('page title is correct', async ({ page }) => {
    await expect(page).toHaveTitle('MacHaven Agency');
  });

  test('hero section renders with all elements', async ({ page }) => {
    await expect(page.getByText('EST. 1992')).toBeVisible();
    await expect(page.getByText('YEARS OF EXCELLENCE')).toBeVisible();
    await expect(page.getByText('ACADEMIC PROGRAMS', { exact: true })).toBeVisible();
    await expect(page.getByText('ENROLLED STUDENTS')).toBeVisible();

    const applyButton = page.getByRole('link', { name: /apply for 2026/i });
    await expect(applyButton).toBeVisible();
    await expect(applyButton).toHaveAttribute('href', '/application-overview');

    const exploreButton = page.getByRole('link', { name: /explore programs/i });
    await expect(exploreButton).toBeVisible();
    await expect(exploreButton).toHaveAttribute('href', '/academics');
  });

  test('campus overview section renders', async ({ page }) => {
    const campusSection = page.locator('.campus-intro');
    await expect(campusSection).toBeVisible();

    await expect(campusSection.getByRole('heading', { name: /campus/i })).toBeVisible();
    await expect(campusSection.getByText('Our campus is located in a serene environment.')).toBeVisible();

    const overviewLink = campusSection.getByRole('link', { name: /university overview/i });
    await expect(overviewLink).toBeVisible();
    await expect(overviewLink).toHaveAttribute('href', '/about');
  });

  test('study section renders video and program cards', async ({ page }) => {
    const studySection = page.locator('.study');
    await expect(studySection).toBeVisible();

    await expect(studySection.getByRole('heading', { name: /studying at MacHaven Agency/i })).toBeVisible();

    const video = studySection.locator('video');
    await expect(video).toBeVisible();
    await expect(video).toHaveAttribute('controls');

    for (const level of ['Undergraduate', "Master's", 'Doctorate']) {
      await expect(studySection.getByRole('heading', { name: level })).toBeVisible();
    }

    const viewProgramsButtons = await studySection.getByRole('link', { name: /view programs/i }).all();
    expect(viewProgramsButtons.length).toBe(3);
    for (const btn of viewProgramsButtons) {
      await expect(btn).toHaveAttribute('href', '/academics');
    }
  });

  test('academic programs slider displays schools and supports navigation', async ({ page }) => {
    const programsSection = page.locator('.programs');
    await expect(programsSection).toBeVisible();
    await expect(programsSection.getByRole('heading', { name: /academic programs/i })).toBeVisible();

    for (const school of mockSchools) {
      await expect(programsSection.getByText(school.title.rendered)).toBeVisible();
    }

    const prevArrow = programsSection.locator('img[alt="Previous programs"]');
    const nextArrow = programsSection.locator('img[alt="Next programs"]');

    await expect(prevArrow).toHaveClass(/disabled/);
    await expect(nextArrow).not.toHaveClass(/disabled/);

    const dots = programsSection.locator('.slider-dots span');
    await expect(dots).toHaveCount(2);
    await expect(dots.first()).toHaveClass(/active/);
    await expect(dots.nth(1)).not.toHaveClass(/active/);

    await nextArrow.click();
    await page.waitForTimeout(300);

    await expect(prevArrow).not.toHaveClass(/disabled/);
    await expect(nextArrow).toHaveClass(/disabled/);
    await expect(dots.first()).not.toHaveClass(/active/);
    await expect(dots.nth(1)).toHaveClass(/active/);

    await prevArrow.click();
    await page.waitForTimeout(300);

    await expect(prevArrow).toHaveClass(/disabled/);
    await expect(dots.first()).toHaveClass(/active/);
  });

  test('campus life section renders', async ({ page }) => {
    const campusLifeSection = page.locator('.campus-life');
    await expect(campusLifeSection).toBeVisible();
    await expect(campusLifeSection.getByRole('heading', { name: /experience campus life/i })).toBeVisible();

    for (const item of mockCampusLife) {
      await expect(campusLifeSection.getByText(item.title.rendered)).toBeVisible();
    }

    const exploreLink = campusLifeSection.getByRole('link', { name: /explore campus life/i });
    await expect(exploreLink).toBeVisible();
    await expect(exploreLink).toHaveAttribute('href', '/campus-life-overview');
  });

  test('scholarship section renders', async ({ page }) => {
    await expect(page.locator('app-scholarship-section')).toBeVisible();
  });

  test('news section displays items and supports selection', async ({ page }) => {
    const newsSection = page.locator('.news');
    await expect(newsSection).toBeVisible();
    await expect(newsSection.getByRole('heading', { name: /news & updates/i })).toBeVisible();

    await expect(newsSection.locator('.news-feature img')).toBeVisible();

    const newsItems = newsSection.locator('.news-list article');
    await expect(newsItems).toHaveCount(3);
    await expect(newsItems.first()).toHaveClass(/active/);

    await newsItems.nth(1).click();
    await expect(newsItems.nth(1)).toHaveClass(/active/);
    await expect(newsItems.first()).not.toHaveClass(/active/);
  });

  test('next step CTA section renders with links', async ({ page }) => {
    const nextStep = page.locator('.next-step');
    await expect(nextStep).toBeVisible();
    await expect(nextStep.getByText(/ready to take the next step/i)).toBeVisible();

    const appFormLink = nextStep.getByRole('link', { name: /application form/i });
    await expect(appFormLink).toBeVisible();
    await expect(appFormLink).toHaveAttribute('href', '/application-overview');

    const virtualTourLink = nextStep.getByRole('link', { name: /virtual tour/i });
    await expect(virtualTourLink).toBeVisible();
    await expect(virtualTourLink).toHaveAttribute('href', '/virtual-tour');

    const programsLink = nextStep.getByRole('link', { name: /^programs$/i });
    await expect(programsLink).toBeVisible();
    await expect(programsLink).toHaveAttribute('href', '/academics');
  });

  test('scroll to top button is present', async ({ page }) => {
    const scrollBtn = page.locator('.scroll-to-top');
    await expect(scrollBtn).toBeVisible();
    await expect(scrollBtn).toHaveAttribute('aria-label', 'Scroll to top');
  });

  test('router links navigate to correct routes', async ({ page }) => {
    const links: { name: string | RegExp; expectedUrl: string }[] = [
      { name: /apply for 2026/i, expectedUrl: '/application-overview' },
      { name: /explore programs/i, expectedUrl: '/academics' },
      { name: /university overview/i, expectedUrl: '/about' },
    ];

    for (const { name, expectedUrl } of links) {
      await page.getByRole('link', { name }).first().click();
      await page.waitForURL(`**${expectedUrl}`);
      await expect(page).toHaveURL(expectedUrl);
      await page.goBack();
      await page.waitForSelector('app-home', { timeout: 10_000 });
    }
  });

});
