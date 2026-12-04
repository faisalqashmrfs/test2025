'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ChevronDown,
  Info,
  Check,
} from 'lucide-react';
import styles from './ScheduleMeetingForm.module.css';

const SafeArrowLeft = ArrowLeft as unknown as React.FC<any>;
const SafeArrowRight = ArrowRight as unknown as React.FC<any>;
const SafeCalendar = Calendar as unknown as React.FC<any>;
const SafeClock = Clock as unknown as React.FC<any>;
const SafeChevronDown = ChevronDown as unknown as React.FC<any>;
const SafeInfo = Info as unknown as React.FC<any>;
const SafeCheck = Check as unknown as React.FC<any>;

const DURATION_OPTIONS = [
  '15 Minutes — Quick Intro',
  '30 Minutes — Standard Onboarding',
  '45 Minutes — Fleet & Operations Review',
  '60 Minutes — Full Enterprise Setup',
];

export default function ScheduleMeetingForm() {
  const params = useParams();
  const router = useRouter();
  const locale = (params?.locale as string) || 'en';

  const [meetingDate, setMeetingDate] = useState('');
  const [meetingTime, setMeetingTime] = useState('');
  const [duration, setDuration] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // إغلاق القائمة المنسدلة عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // استرجاع أي بيانات محفوظة مسبقاً (في حال رجع المستخدم من الخطوة التالية عبر Edit)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('xcb_meeting_schedule');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.date) setMeetingDate(parsed.date);
          if (parsed.time) setMeetingTime(parsed.time);
          if (parsed.duration) setDuration(parsed.duration);
        } catch {
          // تجاهل أي خطأ في التحليل
        }
      }
    }
  }, []);

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(
        'xcb_meeting_schedule',
        JSON.stringify({
          date: meetingDate,
          time: meetingTime,
          duration,
        })
      );
    }
    router.push(`/${locale}/signup/details`);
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
            onClick={() => router.push(`/${locale}/signup`)}
          >
            <SafeArrowLeft size={14} className={styles.backArrow} />
            <span>BACK</span>
          </button>

          <div className={styles.logoBadge}>XCB</div>
        </div>

        {/* المحتوى الأساسي */}
        <div className={styles.contentContainer}>
          {/* شريط اكتمال الملف 25% */}
          <div className={styles.progressSection}>
            <div className={styles.progressHeader}>
              <span className={styles.progressLabel}>YOUR PROFILE COMPLETENESS</span>
              <span className={styles.progressPercent}>25%</span>
            </div>
            <div className={styles.progressTrack}>
              <div className={styles.progressFill} />
            </div>
          </div>

          {/* العنوان والوصف */}
          <div className={styles.headerGroup}>
            <h1 className={styles.title}>Meet Our Team</h1>
            <p className={styles.subtitle}>
              Pick a date and time below to schedule your onboarding call with our team. This is a
              great opportunity to get familiar with the platform, ask any questions, and make sure
              everything is aligned before you get started. We look forward to speaking with you.
            </p>
          </div>

          {/* النموذج */}
          <form className={styles.form} onSubmit={handleContinue}>
            {/* صف التاريخ والوقت */}
            <div className={styles.dateTimeGrid}>
              <div className={styles.fieldGroup}>
                <div className={styles.labelRow}>
                  <label htmlFor="meeting-date" className={styles.label}>
                    Date
                  </label>
                  <span className={styles.tagHint}>(required)</span>
                </div>
                <div className={styles.inputBox}>
                  <input
                    id="meeting-date"
                    type="date"
                    className={styles.nativeInput}
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    required
                  />
                  <span className={styles.fieldIcon}>
                    <SafeCalendar size={17} />
                  </span>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <div className={styles.labelRow}>
                  <label htmlFor="meeting-time" className={styles.label}>
                    Time
                  </label>
                  <span className={styles.tagHint}>(+2 gmt)</span>
                </div>
                <div className={styles.inputBox}>
                  <input
                    id="meeting-time"
                    type="time"
                    className={styles.nativeInput}
                    value={meetingTime}
                    onChange={(e) => setMeetingTime(e.target.value)}
                    required
                  />
                  <span className={styles.fieldIcon}>
                    <SafeClock size={17} />
                  </span>
                </div>
              </div>
            </div>

            {/* مدة الاجتماع (قائمة منسدلة ديناميكية) */}
            <div className={styles.durationGroup} ref={dropdownRef}>
              <div className={styles.labelRow}>
                <span className={styles.label}>Meeting Duration</span>
                <span className={styles.tagHint}>(required)</span>
              </div>

              <button
                type="button"
                className={`${styles.selectTrigger} ${
                  duration ? styles.selectTriggerHasValue : ''
                } ${isDropdownOpen ? styles.selectTriggerOpen : ''}`}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                aria-expanded={isDropdownOpen}
              >
                <span>{duration || 'Select meeting duration'}</span>
                <SafeChevronDown
                  size={17}
                  className={`${styles.chevronIcon} ${
                    isDropdownOpen ? styles.chevronOpen : ''
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <div className={styles.dropdownMenu} role="listbox">
                  {DURATION_OPTIONS.map((option) => {
                    const isSelected = duration === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`${styles.dropdownItem} ${
                          isSelected ? styles.dropdownItemSelected : ''
                        }`}
                        onClick={() => {
                          setDuration(option);
                          setIsDropdownOpen(false);
                        }}
                      >
                        <span>{option}</span>
                        {isSelected && <SafeCheck size={15} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* شريط معلومات Google Meet */}
            <div className={styles.meetBanner}>
              <SafeInfo size={17} className={styles.meetIcon} />
              <span>The Meeting is on Google Meet Platform</span>
            </div>

            {/* زر المتابعة للخطوة الأخيرة */}
            <button type="submit" className={styles.continueBtn}>
              <span>CONTINUE</span>
              <SafeArrowRight size={16} className={styles.btnArrow} />
            </button>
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