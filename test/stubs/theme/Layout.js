// Stand-in for @theme/Layout. The real Layout renders the navbar, footer, and site-wide providers. This one renders
// only the page content.
import React from "react";

export default function Layout({ children }) {
  return <div data-testid="layout">{children}</div>;
}
