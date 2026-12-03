import React from 'react';
import Head from '@docusaurus/Head';
import {useLocation} from '@docusaurus/router';
import {shouldNoIndexPath} from '@site/src/config/noIndexRoutes';

export default function Root({children}: {children: React.ReactNode}) {
  const {pathname} = useLocation();
  const noIndex = shouldNoIndexPath(pathname);

  return (
    <>
      {noIndex && (
        <Head>
          <meta name="googlebot" content="noindex, nofollow" />
          <meta name="bingbot" content="noindex, nofollow" />
        </Head>
      )}
      {children}
    </>
  );
}
