import React, { createContext, useContext } from 'react';

export const NavigationContext = createContext(null);

export default function SiteLink({ to, children, ...props }) {
  const navigate = useContext(NavigationContext);

  function handleClick(event) {
    if (!navigate || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;

    event.preventDefault();
    navigate(to);
  }

  return <a {...props} href={to} onClick={handleClick}>{children}</a>;
}
