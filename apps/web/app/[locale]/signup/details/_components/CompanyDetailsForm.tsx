'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Mail, X, Send } from 'lucide-react';
import styles from './CompanyDetailsForm.module.css';

const SafeArrowLeft = ArrowLeft as unknown as React.FC<any>;
const SafeMail = Mail as unknown as React.FC<any>;
const SafeX = X as unknown as React.FC<any>;
const SafeSend = Send as unknown as React.FC<any>;

const MAX_GUESTS = 10;

export default function CompanyDetailsForm() {
  const params = useParams();
  const router = useRouter();
  const locale = (params?.locale as string) || 'en';

  const [scheduleSummary, setScheduleSummary] = useState(
    'Wednesday. September. 31, 2026 at --:-- PM'
  );
  const [companyName, setCompanyName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  // حقل ضيف افتراضي واحد كما في التصميم، ويمكن إضافة حتى 10 ضيوف
  const [guests, setGuests] = useState<string[]>(['']);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedSchedule = sessionStorage.getItem('xcb_meeting_schedule');
      if (savedSchedule) {
        try {
          const parsed = JSON.parse(savedSchedule);
          if (parsed.date || parsed.time) {
            const datePart = parsed.date || 'September 31, 2026';
            const timePart = parsed.time || '--:--';
            setScheduleSummary(`${datePart} at ${timePart}`);
          }
        } catch {
          // تجاهل الخطأ في حال عدم وجود بيانات
        }
      }
    }
  }, []);

  const handleAddGuest = () => {
    if (guests.length < MAX_GUESTS) {
      setGuests((prev) => [...prev, '']);
    }
  };

  const handleGuestChange = (index: number, value: string) => {
    setGuests((prev) => prev.map((item, idx) => (idx === index ? value : item)));
  };

  const handleRemoveGuest = (index: number) => {
    setGuests((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const activeGuests = guests.map((g) => g.trim()).filter(Boolean);
    console.log('Meeting Inquiry Submitted:', {
      scheduleSummary,
      companyName,
      firstName,
      lastName,
      email,
      guests: activeGuests,
    });
    setSubmittedSuccess(true);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* القسم الأيسر: النموذج */}
      <div className={styles.leftFormSection}>
        {/* الشريط العلوي */}
        <div className={styles.topBar}>
          <button
            type="button"
            className={styles.backBtn}
            onClick={() => router.push(`/${locale}/signup/schedule`)}
          >
            <SafeArrowLeft size={14} className={styles.backArrow} />
            <span>BACK</span>
          </button>

          <div className={styles.logoBadge}>XCB</div>
        </div>

        {/* المحتوى الأساسي */}
        <div className={styles.contentContainer}>
          {/* شريط اكتمال الملف 50% */}
          <div className={styles.progressSection}>
            <div className={styles.progressHeader}>
              <span className={styles.progressLabel}>YOUR PROFILE COMPLETENESS</span>
              <span className={styles.progressPercent}>50%</span>
            </div>
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} />
            </div>
          </div>

          {/* العنوان والوصف */}
          <div className={styles.headerGroup}>
            <h1 className={styles.title}>Tell us about you</h1>
            <p className={styles.subtitle}>
              We need your official company details to verify your business and set up your
              account correctly. Make sure the information matches your official registration
              documents.
            </p>
          </div>

          {/* ملخص الموعد المختار مع زر Edit */}
          <div className={styles.scheduleSummaryCard}>
            <span className={styles.summaryText}>
              <span className={styles.summaryHighlight}>{scheduleSummary}</span>
            </span>
            <button
              type="button"
              className={styles.editBtn}
              onClick={() => router.push(`/${locale}/signup/schedule`)}
            >
              Edit
            </button>
          </div>

          {/* النموذج */}
          <form className={styles.form} onSubmit={handleSubmitInquiry}>
            <h2 className={styles.sectionHeading}>Your Information</h2>
            <p className={styles.sectionHint}>Please fill the from below.</p>

            {/* Company Name */}
            <div className={styles.fieldGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="companyName" className={styles.label}>
                  Company Name
                </label>
                <span className={styles.requiredTag}>(required)</span>
              </div>
              <div className={styles.inputBox}>
                <input
                  id="companyName"
                  type="text"
                  placeholder="please enter your company name"
                  className={styles.input}
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* First Name & Last Name */}
            <div className={styles.twoColsGrid}>
              <div className={styles.fieldGroup}>
                <div className={styles.labelRow}>
                  <label htmlFor="firstName" className={styles.label}>
                    First Name
                  </label>
                  <span className={styles.requiredTag}>(required)</span>
                </div>
                <div className={styles.inputBox}>
                  <input
                    id="firstName"
                    type="text"
                    placeholder="your first name"
                    className={styles.input}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <div className={styles.labelRow}>
                  <label htmlFor="lastName" className={styles.label}>
                    Last Name
                  </label>
                  <span className={styles.requiredTag}>(required)</span>
                </div>
                <div className={styles.inputBox}>
                  <input
                    id="lastName"
                    type="text"
                    placeholder="your last name"
                    className={styles.input}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            {/* your email */}
            <div className={styles.fieldGroup}>
              <div className={styles.labelRow}>
                <label htmlFor="userEmail" className={styles.label}>
                  your email
                </label>
                <span className={styles.requiredTag}>(required)</span>
              </div>
              <div className={styles.inputBox}>
                <input
                  id="userEmail"
                  type="email"
                  placeholder="name@email.com"
                  className={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <span className={styles.inputIcon}>
                  <SafeMail size={16} />
                </span>
              </div>
            </div>

            {/* Add Guests */}
            <div className={styles.guestsSection}>
              <div className={styles.guestsHeaderRow}>
                <div>
                  <h3 className={styles.guestsTitle}>Add Guests:</h3>
                  <p className={styles.guestsSubtitle}>
                    Invite up to 10 guests to attend the meeting.
                  </p>
                </div>

                <div className={styles.guestsControls}>
                  <span className={styles.counterBadge} key={guests.length}>
                    {guests.length}/{MAX_GUESTS}
                  </span>
                  <button
                    type="button"
                    className={styles.addGuestBtn}
                    onClick={handleAddGuest}
                    disabled={guests.length >= MAX_GUESTS}
                  >
                    Add
                  </button>
                </div>
              </div>

              {guests.map((guestEmail, index) => (
                <div
                  key={index}
                  className={`${styles.fieldGroup} ${
                    index > 0 ? styles.guestItemAnimated : ''
                  }`}
                >
                  <div className={styles.labelRow}>
                    <label htmlFor={`guest-${index}`} className={styles.label}>
                      #{index + 1} Guest email
                    </label>
                    <span className={styles.requiredTag}>(optional)</span>
                  </div>
                  <div className={styles.inputBox}>
                    <input
                      id={`guest-${index}`}
                      type="email"
                      placeholder={`guest-${index + 1}-@email.com`}
                      className={styles.input}
                      value={guestEmail}
                      onChange={(e) => handleGuestChange(index, e.target.value)}
                    />
                    <span className={styles.inputIcon}>
                      <SafeMail size={16} />
                    </span>
                    {guests.length > 1 && (
                      <button
                        type="button"
                        className={styles.removeGuestBtn}
                        onClick={() => handleRemoveGuest(index)}
                        aria-label={`Remove guest ${index + 1}`}
                      >
                        <SafeX size={15} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* زر إرسال الطلب */}
            <button type="submit" className={styles.submitBtn}>
              <span>SEND MEETING INQUIRY</span>
              <SafeSend size={15} />
            </button>

            {submittedSuccess && (
              <div className={styles.submittedBanner}>
                Meeting inquiry prepared successfully. Check console or connect your API handler.
              </div>
            )}
          </form>
        </div>

        {/* حقوق النشر */}
        <div className={styles.footerText}>© 2024 XMANDOS LOGISTICS AG.</div>
      </div>

      {/* القسم الأيمن: صورة قاعة الاجتماعات */}
      <div className={styles.rightVisualSection}>
        <div className={styles.meetingRoomBackground} />
        <div className={styles.visualOverlay} />
      </div>
    </div>
  );
}