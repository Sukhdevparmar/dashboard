import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.css"
import  store  from './store/index.js'
import { Provider } from 'react-redux'
import "bootstrap/dist/js/bootstrap.bundle.js"
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  
    <StrictMode>
      <Provider store={store}>
      <App />
      </Provider>
    </StrictMode>,
)
