import { useState } from 'react'
import './App.css'

const initialForm = {
  email: '',
  password: '',
  rememberMe: false,
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')

  const updateField = (event) => {
    const { name, type, checked, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.email.trim() || !form.password.trim()) {
      setMessage('لطفاً ایمیل و رمز عبور را وارد کنید.')
      return
    }

    setMessage(`خوش آمدید ${form.email.trim()}! ورود شما با موفقیت ثبت شد.`)
  }

  return (
    <main className="page">
      <section className="login-card">
        <div className="login-copy">
          <p className="eyebrow">اپلیکیشن ریکت</p>
          <h1>ورود به حساب کاربری</h1>
          <p className="description">
            برای دسترسی به پنل، اطلاعات حساب خود را وارد کنید.
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>ایمیل</span>
            <input
              type="email"
              name="email"
              dir="ltr"
              autoComplete="email"
              required
              placeholder="name@example.com"
              value={form.email}
              onChange={updateField}
            />
          </label>

          <label className="field">
            <span>رمز عبور</span>
            <input
              type="password"
              name="password"
              dir="ltr"
              autoComplete="current-password"
              required
              placeholder="••••••••"
              value={form.password}
              onChange={updateField}
            />
          </label>

          <div className="form-options">
            <label className="remember-me">
              <input
                type="checkbox"
                name="rememberMe"
                checked={form.rememberMe}
                onChange={updateField}
              />
              <span>مرا به خاطر بسپار</span>
            </label>

            <a href="/" onClick={(event) => event.preventDefault()}>
              بازیابی رمز عبور
            </a>
          </div>

          <button type="submit" className="submit-button">
            ورود
          </button>
        </form>

        {message ? (
          <p className="status-message" role="status">
            {message}
          </p>
        ) : null}
      </section>
    </main>
  )
}

export default App
