import { useId, useState } from 'react'
import iconPasswordShow from '../assets/figma/icon-password-show.svg'
import { AuthShell } from './AuthShell'
import styles from './authShell.module.css'

type LoginPageProps = {
  onGoRegister?: () => void
  onLoggedIn?: () => void
}

export default function LoginPage({ onGoRegister, onLoggedIn }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false)
  const passwordId = useId()

  return (
    <AuthShell title="欢迎登录" dataName="登录">
      <form
        className={styles.form}
        onSubmit={(e) => {
          e.preventDefault()
          onLoggedIn?.()
        }}
      >
        <div className={styles.fields}>
          <label className={styles.field}>
            <span className={styles.visuallyHidden}>账号</span>
            <input
              className={styles.input}
              name="account"
              type="text"
              autoComplete="username"
              placeholder="请输入账号"
            />
          </label>

          <label className={styles.field}>
            <span className={styles.visuallyHidden}>密码</span>
            <div className={styles.passwordWrap}>
              <input
                id={passwordId}
                className={styles.input}
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="请输入密码"
              />
              <button
                type="button"
                className={styles.togglePw}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
              >
                <img
                  src={iconPasswordShow}
                  alt=""
                  width={24}
                  height={24}
                />
              </button>
            </div>
          </label>
        </div>

        <div className={styles.forgotRow}>
          <button type="button" className={styles.linkMuted}>
            忘记密码
          </button>
        </div>

        <button type="submit" className={styles.submit}>
          登录
        </button>
      </form>

      <p className={styles.registerRow}>
        <span className={styles.registerMuted}>没有账号？</span>
        <button
          type="button"
          className={styles.linkAccent}
          onClick={onGoRegister}
        >
          去注册
        </button>
      </p>
    </AuthShell>
  )
}
