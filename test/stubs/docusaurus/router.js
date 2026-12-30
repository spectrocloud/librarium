// Stand-in for @docusaurus/router. The real module re-exports React Router hooks that need a router context. These read
// the jsdom URL instead, so a test sets the current page with window.history.pushState({}, "", "/path/").
import React from "react";

export { matchPath } from "@docusaurus/core/lib/client/exports/router.js";

function currentLocation() {
  const { pathname, search, hash } = window.location;
  return { pathname, search, hash, state: window.history.state };
}

export function useLocation() {
  return currentLocation();
}

export function useHistory() {
  return {
    get location() {
      return currentLocation();
    },
    push: (path) => window.history.pushState({}, "", path),
    replace: (path) => window.history.replaceState({}, "", path),
    goBack: () => window.history.back(),
    listen: () => () => {},
  };
}

// Renders a marker instead of navigating, so a test can check the redirect target.
export function Redirect({ to }) {
  return <span data-testid="redirect" data-to={typeof to === "string" ? to : to?.pathname} />;
}
