// Stand-in for @docusaurus/Link. The real Link needs the React Router context of a built site. This one renders a
// plain anchor, so a test can check where a link points.
import React from "react";

export default function Link({
  to,
  href,
  children,
  // Link options with no meaning for a plain anchor
  autoAddBaseUrl, // eslint-disable-line no-unused-vars
  isNavLink, // eslint-disable-line no-unused-vars
  activeClassName, // eslint-disable-line no-unused-vars
  exact, // eslint-disable-line no-unused-vars
  ...props
}) {
  return (
    <a href={to ?? href} {...props}>
      {children}
    </a>
  );
}
