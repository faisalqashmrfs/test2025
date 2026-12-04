'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, User, Building2 } from 'lucide-react';
import styles from './AccountTypeSelector.module.css';

const SafeArrowLeft = ArrowLeft as unknown as React.FC<any>;
const SafeArrowRight = ArrowRight as unknown as React.FC<any>;
const SafeUser = User as unknown as React.FC<any>;
const SafeBuilding2 = Building2 as unknown as React.FC<any>;

export type AccountType = 'personal' | 'company';

export default function AccountTypeSelector() {
  const params = useParams();
  const router = useRouter();
  const locale = (params?.locale as string) || 'en';

  const [selectedType, setSelectedType] = useState<AccountType>('company');

  const handleSelect = (type: AccountType) => {
    setSelectedType(type);
  };

  const handleContinue = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('xcb_account_type', selectedType);
    }
    router.push(`/${locale}/signup/schedule`);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* القسم الأيسر: نموذج اختيار نوع الحساب */}
      <div className={styles.leftFormSection}>
        {/* الشريط العلوي */}
        <div className={styles.topBar}>
          <button
            type="button"
            className={styles.backBtn}
            onClick={() => router.push(`/${locale}/login`)}
          >
            <SafeArrowLeft size={14} className={styles.backArrow} />
            <span>BACK</span>
          </button>

          <div className={styles.logoBadge}>XCB</div>
        </div>

        {/* المحتوى الأساسي */}
        <div className={styles.contentContainer}>
          <div className={styles.headerGroup}>
            <h1 className={styles.title}>Account Type</h1>
            <p className={styles.subtitle}>Choose the entity type for your client account.</p>
          </div>

          <div className={styles.cardsStack} role="radiogroup" aria-label="Account Type">
            {/* البطاقة الأولى: Personal Account */}
            <div className={styles.cardEntranceFirst}>
              <button
                type="button"
                role="radio"
                aria-checked={selectedType === 'personal'}
                className={`${styles.optionCard} ${
                  selectedType === 'personal' ? styles.optionCardSelected : ''
                }`}
                onClick={() => handleSelect('personal')}
              >
                <div className={styles.cardTopRow}>
                  <div className={styles.cardTitleGroup}>
                    <span className={styles.cardIcon}>
                      <SafeUser size={16} />
                    </span>
                    <span className={styles.cardTitle}>Personal Account</span>
                  </div>

                  <span className={styles.radioOuter}>
                    <span className={styles.radioInner} />
                  </span>
                </div>

                <p className={styles.cardDescription}>
                  Request car transport quickly and easily. Post your route, track your car live,
                  and pay securely — no business details required.
                </p>
              </button>
            </div>

            {/* البطاقة الثانية: Company Account */}
            <div className={styles.cardEntranceSecond}>
              <button
                type="button"
                role="radio"
                aria-checked={selectedType === 'company'}
                className={`${styles.optionCard} ${
                  selectedType === 'company' ? styles.optionCardSelected : ''
                }`}
                onClick={() => handleSelect('company')}
              >
                <div className={styles.cardTopRow}>
                  <div className={styles.cardTitleGroup}>
                    <span className={styles.cardIcon}>
                      <SafeBuilding2 size={16} />
                    </span>
                    <span className={styles.cardTitle}>Company Account</span>
                  </div>

                  <span className={styles.radioOuter}>
                    <span className={styles.radioInner} />
                  </span>
                </div>

                <p className={styles.cardDescription}>
                  Manage your fleet&apos;s transport needs at scale. Post single or bulk transport
                  requests, monitor all active jobs, and keep your team aligned from one
                  central dashboard.
                </p>
              </button>
            </div>
          </div>

          {/* زر المتابعة للخطوة الثالثة */}
          <button type="button" className={styles.continueBtn} onClick={handleContinue}>
            <span>CONTINUE</span>
            <SafeArrowRight size={16} className={styles.btnArrow} />
          </button>

          {/* رابط العودة لتسجيل الدخول */}
          <div className={styles.loginPromptRow}>
            <span>Already part of the Systen</span>
            <button
              type="button"
              className={styles.loginLink}
              onClick={() => router.push(`/${locale}/login`)}
            >
              Log In To you Account
            </button>
          </div>
        </div>

        {/* حقوق النشر */}
        <div className={styles.footerText}>© 2024 XMANDOS LOGISTICS AG.</div>
      </div>

      {/* القسم الأيمن: الصورة التفاعلية */}
      <div className={styles.rightVisualSection}>
        <div className={styles.carFrontBackground} />
        <div className={styles.visualOverlay} />
      </div>
    </div>
  );
}