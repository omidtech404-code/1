import { useState } from 'react'
import './App.css'

const initialForm = {
  email: '',
  password: '',
  rememberMe: false,
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState(null)

  const updateField = (event) => {
    const { name, type, checked, value } = event.target
    const nextValue = name === 'email' ? value.trim() : value

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : nextValue,
    }))
    setMessage(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const email = form.email.trim()

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMessage({
        type: 'error',
        text: 'لطفاً یک ایمیل معتبر وارد کنید.',
      })
      return
    }

    setMessage({
      type: 'success',
      text: `خوش آمدید ${email}! ورود شما با موفقیت ثبت شد.`,
    })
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

            <button type="button" className="link-button">
              بازیابی رمز عبور
            </button>
          </div>

          <button type="submit" className="submit-button">
            ورود
          </button>
        </form>

        <p
          className={`status-message ${message?.type ?? ''}`}
          role={message?.type === 'error' ? 'alert' : undefined}
          aria-live={message?.type === 'error' ? 'assertive' : 'polite'}
        >
          {message?.text ?? ''}
        </p>
      </section>
    </main>
  )
}

export default App
