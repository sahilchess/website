// Used only by scripts/prerender.js at build time: renders a route to an HTML string.
import { renderToString } from 'react-dom/server'
import App from './App'

export const render = (url) => renderToString(<App url={url} />)
