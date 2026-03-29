import { useState } from 'react'
import HomePage from './home/HomePage'
import LoginPage from './login/LoginPage'
import RegisterPage from './login/register/RegisterPage'

type AppMode = 'login' | 'register' | 'home'

function App() {
  const [mode, setMode] = useState<AppMode>('login')

  if (mode === 'home') {
    return <HomePage />
  }

  if (mode === 'register') {
    return <RegisterPage onGoLogin={() => setMode('login')} />
  }

  return (
    <LoginPage
      onGoRegister={() => setMode('register')}
      onLoggedIn={() => setMode('home')}
    />
  )
}

export default App
