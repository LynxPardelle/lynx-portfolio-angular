import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { PortfolioDiscovery } from './portfolio-discovery.service';

describe('Article discovery', () => {
  it('emits localized BlogPosting evidence and removes it when navigating away', () => {
    const discovery = TestBed.inject(PortfolioDiscovery);
    const doc = TestBed.inject(DOCUMENT);
    discovery.apply('/en/blog/article/aws-guide', {
      title: 'AWS guide', description: 'A practical AWS guide.', hasTranslation: true,
      publishedAt: '2026-11-28T18:00:00Z', modifiedAt: '2026-11-28T19:00:00Z',
      sources: ['https://docs.aws.amazon.com/'],
    });
    const schema = JSON.parse(doc.head.querySelector('script[data-portfolio-discovery]')!.textContent!);
    expect(schema['@type']).toBe('BlogPosting');
    expect(schema.inLanguage).toBe('en');
    expect(schema.author['@id']).toBe('https://lynxpardelle.com/#person');
    expect(schema.datePublished).toBe('2026-11-28T18:00:00Z');
    expect(schema.citation).toEqual(['https://docs.aws.amazon.com/']);
    expect(doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://lynxpardelle.com/en/blog/article/aws-guide');
    discovery.apply('/admin/blog');
    expect(doc.head.querySelector('script[data-portfolio-discovery]')).toBeNull();
  });
});
