import {
  createBrowserRouter,
  Link,
  Outlet,
  useLocation,
  useNavigationType,
  useRouteError,
} from 'react-router-dom';
import { useEffect, useLayoutEffect, useRef } from 'react';
import HomePage from '../pages/HomePage';
import RecruiterViewPage from '../pages/RecruiterViewPage';
import HealBoxxCaseStudyPage from '../pages/HealBoxxCaseStudyPage';
import PkEnterprisesCaseStudyPage from '../pages/PkEnterprisesCaseStudyPage';
import SriAzhagarFinanceCaseStudyPage from '../pages/SriAzhagarFinanceCaseStudyPage';

if (typeof window !== 'undefined') {
  // Let the router's scroll manager handle history positions so the browser
  // cannot reapply an old position after a direct load or refresh.
  window.history.scrollRestoration = 'manual';
}

function NotFoundPage() {
  return (
    <main className="page-shell" id="main-content">
      <section className="page-placeholder" aria-labelledby="not-found-title">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1 id="not-found-title">That page isn’t here.</h1>
        <p className="page-placeholder__copy">
          Return to the portfolio home page to continue browsing.
        </p>
        <Link className="text-link" to="/">
          Back to portfolio
        </Link>
      </section>
    </main>
  );
}

function RouteErrorPage() {
  const error = useRouteError();
  const message =
    error instanceof Error ? error.message : 'An unexpected route error occurred.';

  return (
    <main className="page-shell" id="main-content">
      <section className="page-placeholder" aria-labelledby="error-title">
        <p className="eyebrow">APPLICATION ERROR</p>
        <h1 id="error-title">This page could not be opened.</h1>
        <p className="page-placeholder__copy">{message}</p>
        <Link className="text-link" to="/">
          Return home
        </Link>
      </section>
    </main>
  );
}

function RouteScrollRestoration() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const scrollPositions = useRef(new Map<string, { left: number; top: number }>());
  const currentLocation = useRef<{
    key: string;
    pathname: string;
    hash: string;
  } | null>(null);

  useEffect(() => {
    const savePosition = () => {
      const activeLocation = currentLocation.current;
      if (activeLocation) {
        scrollPositions.current.set(activeLocation.key, {
          left: window.scrollX,
          top: window.scrollY,
        });
      }
    };

    window.addEventListener('scroll', savePosition, { passive: true });
    return () => window.removeEventListener('scroll', savePosition);
  }, []);

  useLayoutEffect(() => {
    const previousLocation = currentLocation.current;
    if (previousLocation) {
      scrollPositions.current.set(previousLocation.key, {
        left: window.scrollX,
        top: window.scrollY,
      });
    }

    const savedPosition =
      navigationType === 'POP' ? scrollPositions.current.get(location.key) : undefined;
    const hashId = location.hash ? decodeURIComponent(location.hash.slice(1)) : '';
    const hashTarget = hashId ? document.getElementById(hashId) : null;

    // Back and Forward restore their saved history entry first. Hash links
    // target their section, while pathname changes without a hash start at top.
    if (savedPosition) {
      window.scrollTo({
        left: savedPosition.left,
        top: savedPosition.top,
        behavior: 'instant',
      });
    } else if (hashId && hashTarget) {
      hashTarget.scrollIntoView({ block: 'start', behavior: 'instant' });
    } else {
      window.scrollTo({ left: 0, top: 0, behavior: 'instant' });
    }

    currentLocation.current = {
      key: location.key,
      pathname: location.pathname,
      hash: location.hash,
    };
  }, [location.hash, location.key, location.pathname, navigationType]);

  return null;
}

function PortfolioRouteLayout() {
  return (
    <>
      <RouteScrollRestoration />
      <Outlet />
    </>
  );
}

export const router = createBrowserRouter([
  {
    element: <PortfolioRouteLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'recruiter-view', element: <RecruiterViewPage /> },
      { path: 'projects/healboxx', element: <HealBoxxCaseStudyPage /> },
      { path: 'projects/pk-enterprises', element: <PkEnterprisesCaseStudyPage /> },
      { path: 'projects/sri-azhagar-finance', element: <SriAzhagarFinanceCaseStudyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
