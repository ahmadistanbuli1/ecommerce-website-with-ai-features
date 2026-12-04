// import { SignUp } from "@clerk/nextjs";
// import { Suspense } from "react";

// export default function Page() {
//   return (
//     <Suspense fallback={<div>Loading...</div>}>
//       <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 dark:bg-black">
//         <SignUp />
//       </div>
//     </Suspense>
//   );
// }

import { SignUp } from '@clerk/nextjs';
import { Suspense } from 'react';
import { GridBackground } from '@/components/ui/GridBackground';

export default function Page() {
  return (
    <GridBackground>
      <Suspense
        fallback={
          <div className="h-105 w-full max-w-100 animate-pulse rounded-2xl border border-teal-500/15 bg-slate-100 dark:border-teal-400/10 dark:bg-slate-900" />
        }
      >
        <SignUp
          appearance={{
            variables: {
              colorPrimary: '#0d9488',
            },
            elements: {
              card: 'border border-teal-500/15 shadow-lg shadow-teal-500/5 dark:border-teal-400/10',
            },
          }}
        />
      </Suspense>
    </GridBackground>
  );
}
