import { fireEvent, render, screen } from '@testing-library/react';
import Navbar from './Navbar';
import ProjectCard from './ProjectCard';

test('Escape closes mobile navigation and returns focus to its toggle', () => {
  const desktop = new EventTarget();
  window.matchMedia = () => desktop;
  render(<Navbar />);
  const toggle = screen.getByRole('button', { name: 'Open menu' });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const links = screen.getAllByRole('link', { name: '<Projects/>' });
  expect(links).toHaveLength(2);
  const mobileLink = links.find(link => !link.closest('#navbar'));
  expect(mobileLink).toHaveAttribute('href', '#projects');
  mobileLink.focus();
  fireEvent.keyDown(mobileLink, { key: 'Escape' });
  expect(toggle).toHaveFocus();
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(toggle);
  fireEvent(desktop, new Event('change'));
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('project cards omit placeholder destinations and protect external links', () => {
  const props = { title: 'Project', imgUrl: '/images/projects/4.webp', gitUrl: '/' };
  const { rerender } = render(<ProjectCard {...props} previewUrl="/" />);
  expect(screen.queryByRole('link')).toBeNull();
  const demo = 'https://example.org/';
  rerender(<ProjectCard {...props} previewUrl={demo} />);
  expect(screen.getByRole('link', { name: 'Live Demo' })).toHaveAttribute('href', demo);
  for (const link of screen.getAllByRole('link')) {
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
});
