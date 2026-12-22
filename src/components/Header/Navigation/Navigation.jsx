import React, { useEffect, useState } from 'react';
import { Navbar, List, ListItem, Link } from './Navigation.styled';
import { navItems } from 'data/data';

// Highlights the menu item of the section that is on screen, also while scrolling
export const Navigation = () => {
  const [activeHref, setActiveHref] = useState(navItems[0].href);

  useEffect(() => {
    const sections = navItems
      .map(item => document.querySelector(item.href))
      .filter(Boolean);

    // the page scrolls inside <main>, not the window
    const scroller = sections[0] && sections[0].closest('main');
    if (!scroller) return undefined;

    const onScroll = () => {
      // the section whose top has passed the upper third of the visible area
      const line =
        scroller.getBoundingClientRect().top + scroller.clientHeight / 3;
      let current = sections[0];
      sections.forEach(section => {
        if (section.getBoundingClientRect().top <= line) current = section;
      });
      // the last section can be too short to reach that line
      const atBottom =
        scroller.scrollTop > 0 &&
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
      if (atBottom) current = sections[sections.length - 1];
      setActiveHref(`#${current.id}`);
    };

    onScroll();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <Navbar>
      <List>
        {navItems.map(item => (
          <ListItem key={item.value}>
            <Link
              href={item.href}
              data-hover={item.value}
              className={item.href === activeHref ? 'active' : undefined}
              onClick={() => setActiveHref(item.href)}
            >
              {item.value}
            </Link>
          </ListItem>
        ))}
      </List>
    </Navbar>
  );
};
