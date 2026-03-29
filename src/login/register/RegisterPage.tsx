import { useState } from 'react'
import registerSuccessCheck from '../../assets/figma/register-success-check.svg'
import { AuthShell } from '../AuthShell'
import styles from '../authShell.module.css'

type RegisterPageProps = {
  onGoLogin?: () => void
}

export default function RegisterPage({ onGoLogin }: RegisterPageProps) {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  if (success) {
    return (
      <AuthShell title="欢迎进入Vortexa" dataName="注册成功">
        <div className={styles.registerSuccess}>
          <div className={styles.registerSuccessHero}>
            <img
              className={styles.registerSuccessIcon}
              src={registerSuccessCheck}
              alt=""
              width={80}
              height={80}
            />
            <p className={styles.registerSuccessCaption}>注册成功</p>
          </div>
          <button
            type="button"
            className={styles.submit}
            onClick={onGoLogin}
          >
            直接登录
          </button>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell title="账号注册" dataName="账号注册-第二步">
      <form
        className={styles.form}
        onSubmit={(e) => {
          e.preventDefault()
          setError(null)
          const fd = new FormData(e.currentTarget)
          const username = String(fd.get('username') ?? '').trim()
          const password = String(fd.get('password') ?? '')
          const confirm = String(fd.get('confirm') ?? '')
          if (!username) {
            setError('请填写用户名')
            return
          }
          if (!password) {
            setError('请填写密码')
            return
          }
          if (password !== confirm) {
            setError('两次输入的密码不一致')
            return
          }
          // 可在此接入真实注册 API；成功后 setSuccess(true)
          console.info('register', { username })
          setSuccess(true)
        }}
      >
        <div className={styles.fields}>
          <label className={styles.field}>
            <span className={styles.visuallyHidden}>用户名</span>
            <input
              className={styles.input}
              name="username"
              type="text"
              autoComplete="username"
              placeholder="请输入用户名"
            />
          </label>

          <label className={styles.field}>
            <span className={styles.visuallyHidden}>密码</span>
            <input
              className={styles.input}
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="请输入密码"
            />
          </label>

          <label className={styles.field}>
            <span className={styles.visuallyHidden}>确认密码</span>
            <input
              className={styles.input}
              name="confirm"
              type="password"
              autoComplete="new-password"
              placeholder="请再次输入密码确认"
            />
          </label>
        </div>

        {error ? <p className={styles.fieldError}>{error}</p> : null}

        <button type="submit" className={styles.submit}>
          注册
        </button>
      </form>

      <p className={styles.registerRow}>
        <span className={styles.registerMuted}>已有账号？</span>
        <button
          type="button"
          className={styles.linkAccent}
          onClick={onGoLogin}
        >
          去登录
        </button>
      </p>
    </AuthShell>
  )
}
