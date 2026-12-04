'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Mail, Eye, EyeOff, ArrowRight } from 'lucide-react';
import styles from './LoginForm.module.css';

const SafeLink = Link as unknown as React.FC<any>;
const SafeMail = Mail as unknown as React.FC<any>;
const SafeEye = Eye as unknown as React.FC<any>;
const SafeEyeOff = EyeOff as unknown as React.FC<any>;
const SafeArrowRight = ArrowRight as unknown as React.FC<any>;

export default function LoginForm() {
  const params = useParams();
  const router = useRouter();
  const locale = (params?.locale as string) || 'en';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSession, setKeepSession] = useState(false);

  // حالات تتبع التفاعل للأنيميشن
  const [focusedField, setFocusedField] = useState<'email' | 'password' | null>(null);
  const [emailPulse, setEmailPulse] = useState(false);
  const [passwordPulse, setPasswordPulse] = useState(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setEmailPulse(false);
    setTimeout(() => setEmailPulse(true), 10);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setPasswordPulse(false);
    setTimeout(() => setPasswordPulse(true), 10);
  };

  const getStrengthClass = () => {
    if (password.length === 0) return styles.strengthEmpty;
    if (password.length < 5) return styles.strengthWeak;
    if (password.length < 9) return styles.strengthMedium;
    return styles.strengthStrong;
  };

  // تحديد حالة السمايل التفاعلي
  const isWatchingEmail = focusedField === 'email';
  const isHidingPassword = focusedField === 'password' && !showPassword;
  const isPeekingPassword = focusedField === 'password' && showPassword;

  const getSmileyContainerClass = () => {
    if (isHidingPassword) return `${styles.smileyFace} ${styles.smileyHiding}`;
    if (isPeekingPassword) return `${styles.smileyFace} ${styles.smileyPeeking}`;
    if (isWatchingEmail) return `${styles.smileyFace} ${styles.smileyWatching}`;
    return styles.smileyFace;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Logging in:', { email, keepSession });
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.leftVisualSection}>
        <div className={styles.carBackground} />
        <div className={styles.visualOverlay} />
      </div>

      <div className={styles.rightFormSection}>
        <div className={styles.topLogoRow}>
          <div className={styles.logoBadge}>XCB</div>
        </div>

        <div className={styles.formContainer}>
          {/* رأس النموذج + السمايل التفاعلي */}
          <div className={styles.headerGroup}>
            <div>
              <h1 className={styles.title}>Welcome Back</h1>
              <p className={styles.subtitle}>AUTHORIZED ACCESS ONLY</p>
            </div>

            <div className={getSmileyContainerClass()} aria-hidden="true">
              <div className={styles.eyesRow}>
                {isHidingPassword ? (
                  <>
                    <span className={styles.eyeClosed} />
                    <span className={styles.eyeClosed} />
                  </>
                ) : isPeekingPassword ? (
                  <>
                    <span className={styles.eyeClosed} />
                    <span className={styles.eyeWink} />
                  </>
                ) : isWatchingEmail ? (
                  <>
                    <span className={styles.eyeLookDown} />
                    <span className={styles.eyeLookDown} />
                  </>
                ) : (
                  <>
                    <span className={styles.eyeOpen} />
                    <span className={styles.eyeOpen} />
                  </>
                )}
              </div>
              <div
                className={
                  isHidingPassword
                    ? styles.mouthFlat
                    : isWatchingEmail
                    ? styles.mouthO
                    : styles.mouthSmile
                }
              />
            </div>
          </div>

          <form className={styles.form} onSubmit={handleLogin}>
            {/* حقل البريد الإلكتروني */}
            <div className={styles.inputGroup}>
              <label htmlFor="email" className={styles.label}>
                Email
              </label>
              <div
                className={`${styles.inputWrapper} ${
                  emailPulse ? styles.inputTypingPulse : ''
                }`}
              >
                <input
                  id="email"
                  type="email"
                  placeholder="name@email.com"
                  className={styles.input}
                  value={email}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  onChange={handleEmailChange}
                  required
                />
                <span className={styles.inputIconBtn}>
                  <SafeMail size={18} />
                </span>
              </div>
            </div>

            {/* حقل كلمة المرور */}
            <div className={styles.inputGroupDelay}>
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              <div
                className={`${styles.inputWrapper} ${
                  passwordPulse ? styles.inputTypingPulse : ''
                }`}
              >
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  className={styles.input}
                  value={password}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  onChange={handlePasswordChange}
                  required
                />
                <button
                  type="button"
                  className={styles.inputIconBtn}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <SafeEyeOff size={18} /> : <SafeEye size={18} />}
                </button>
                <div className={styles.passwordStrengthTrack}>
                  <div
                    className={`${styles.passwordStrengthFill} ${getStrengthClass()}`}
                  />
                </div>
              </div>
            </div>

            {/* خيارات الجلسة */}
            <div className={styles.optionsRow}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={keepSession}
                  onChange={(e) => setKeepSession(e.target.checked)}
                />
                <span>KEEP SESSION ACTIVE</span>
              </label>

              <button
                type="button"
                className={styles.forgotLink}
                onClick={() => router.push(`/${locale}/forgot-password`)}
              >
                Forget Password?
              </button>
            </div>

            {/* زر الدخول */}
            <button type="submit" className={styles.submitBtn}>
              <span>LOGIN</span>
              <SafeArrowRight size={16} className={styles.btnArrow} />
            </button>
          </form>

          <div className={styles.divider}>
            <span className={styles.dividerLine} />
            <span className={styles.dividerText}>OR</span>
            <span className={styles.dividerLine} />
          </div>

          <div className={styles.createAccountRow}>
            <span>NEW TO THE NETWORK?</span>
            <SafeLink href={`/${locale}/signup`} className={styles.createAccountLink}>
              Create New ACCOUNT
            </SafeLink>
          </div>
        </div>

        <div className={styles.footerText}>© 2024 XMANDOS LOGISTICS AG.</div>
      </div>
    </div>
  );
}