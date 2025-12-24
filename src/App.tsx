import React from 'react'
import { Suspense, lazy } from 'react';
const RemoteButton = React.lazy(() => import("remote_app/Button"));

const App = () => {
  return (
    <div>
      <h1>Host App</h1>
      <Suspense fallback={<div>Loading remote...</div>}>
        <RemoteButton/>
      </Suspense>
    </div>
  )
}

export default App
