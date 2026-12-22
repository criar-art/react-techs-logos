import { describe, expect, it, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import ReactTechsLogos from './index';
import techs from './techs';
import { filterTechs, getTech } from './filter';
import { techCategories } from './meta';

describe('Should render <ReactTechsLogos/>', () => {
  beforeEach(() => {
    render(<ReactTechsLogos />);
  });
  it('renders simple ReactTechsLogos', () => {
    expect(screen.getByTestId('techs-container')).toBeInTheDocument()
  });
});

describe('Should render list techs', () => {
  beforeEach(() => {
    render(<ReactTechsLogos list={['vue','javascript', 'react', 'angular']} />);
  });
  it('renders simple ReactTechsLogos hiddenLogos', () => {
    expect(screen.getByTestId('techs-container-list')).toBeInTheDocument()
  });
});

describe('Should render hiddenLogos', () => {
  beforeEach(() => {
    render(<ReactTechsLogos hiddenLogos={['vue','javascript', 'react', 'angular', 'android']} />);
  });
  it('renders simple ReactTechsLogos hiddenLogos', () => {
    expect(screen.getByTestId('techs-container-hiddenLogos')).toBeInTheDocument()
  });
});


describe('Features', () => {
  it('filters by category and search', () => {
    const { container } = render(<ReactTechsLogos category="brazil" search="pay" />);
    const names = [...container.querySelectorAll('figcaption')].map((el) => el.textContent);
    expect(names).toEqual(['PicPay']);
  });

  it('accepts several categories', () => {
    const ai = filterTechs({ category: 'ai' }).length;
    const os = filterTechs({ category: 'os' }).length;
    expect(filterTechs({ category: ['ai', 'os'] })).toHaveLength(ai + os);
  });

  it('keeps the old names of merged logos working', () => {
    expect(getTech('HTML5')?.name).toBe('HTML');
    expect(getTech('turbo')?.name).toBe('Turborepo');
    expect(filterTechs({ list: ['Linux Tux'] }).map((t) => t.name)).toEqual(['Linux']);
  });

  it('has no repeated logos', () => {
    const names = techs.map((t) => t.name.toLowerCase());
    expect(new Set(names).size).toBe(names.length);
  });

  it('matches names case insensitively', () => {
    expect(filterTechs({ list: ['CLAUDE', 'vue'] }).map((t) => t.name)).toEqual(['Vue', 'Claude']);
    expect(filterTechs({ hiddenLogos: ['Vue'] })).toHaveLength(techs.length - 1);
  });

  it('every tech has a category from techCategories', () => {
    const ids = techCategories.map((c) => c.id) as string[];
    expect(techs.every((t) => ids.includes(t.category))).toBe(true);
  });

  it('uses a custom label for a single logo', () => {
    render(<ReactTechsLogos name="react" label="React 19" />);
    expect(screen.getByText('React 19')).toBeInTheDocument();
  });

  it('links to the website', () => {
    render(<ReactTechsLogos name="claude" link />);
    const a = screen.getByRole('link');
    expect(a).toHaveAttribute('href', 'https://claude.ai');
    expect(a).toHaveAttribute('target', '_blank');
    expect(a).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('reserves the space, then shows the downloaded logo', async () => {
    // Fresh module: no logo downloaded yet by the other tests
    vi.resetModules();
    const { default: FreshTechsLogos } = await import('./index');
    const { container } = render(<FreshTechsLogos name="ollama" />);
    expect(container.querySelector('.tech-icon-placeholder')).toBeInTheDocument();
    expect(await screen.findByRole('img', { name: 'Ollama logo' })).toBeInTheDocument();
    expect(container.querySelector('.tech-icon-placeholder')).not.toBeInTheDocument();
  });

  it('adds an accessible name to every logo', async () => {
    render(<ReactTechsLogos list={['claude', 'vue']} />);
    expect(await screen.findByRole('img', { name: 'Claude logo' })).toBeInTheDocument();
    expect(await screen.findByRole('img', { name: 'Vue logo' })).toBeInTheDocument();
  });

  it('applies size and mono', () => {
    const { container } = render(<ReactTechsLogos list={['vue']} size="80px" mono />);
    const figure = container.querySelector('figure')!;
    expect(figure.style.getPropertyValue('--vtl-size')).toBe('80px');
    expect(figure).toHaveClass('mono');
  });

  it('renders mono raw icons', async () => {
    render(<ReactTechsLogos name="vue" raw mono />);
    expect(await screen.findByRole('img', { name: 'Vue logo' })).toHaveClass('tech-icon', 'mono');
  });
});
