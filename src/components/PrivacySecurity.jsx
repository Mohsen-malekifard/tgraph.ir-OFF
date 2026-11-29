"use client";

import { useEffect, useState } from "react";
import {
  EllipsisVertical,
  SearchIcon,
  LogOut,
  ShieldCheck,
  ChevronDown,
  Check,
  Eye,
  Phone,
  Users,
  Link2,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

const STORAGE_KEY = "telegraph_privacy_settings_v1";

const DEFAULT_SETTINGS = {
  lastSeen: "contacts",
  profilePhoto: "contacts",
  phoneNumber: "nobody",
  calls: "contacts",
  groups: "contacts",
  forwardedMessages: "contacts",
  readReceipts: true,
};

export default function PrivacySecurity({
  activeB,
  setActiveB,
  theme,
  setTheme,
  isDark,
  setIsDark,
  language,
  isB,
  setIsS,
  setDes,
}) {
  const { back } = useTheme();

  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isSettingsLoaded, setIsSettingsLoaded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);

  const isEnglish = language === "english";
  const isBlueTheme = theme === "blue";

  const accentTextClass = isBlueTheme
    ? isDark
      ? "text-[#91a8ef]"
      : "text-[#1278e6]"
    : isDark
      ? "text-[#f08080]"
      : "text-[#d93636]";

  const mainTextClass = isDark ? "text-white" : "text-[#252525]";
  const grayTextClass = isDark ? "text-gray-500" : "text-gray-700";
  const inputTextClass = isDark
    ? "text-white caret-white"
    : "text-[#252525] caret-[#252525]";
  const placeholderClass = isDark
    ? "placeholder:text-gray-500"
    : "placeholder:text-gray-600";
  const pageBackgroundColor = back[1];
  const panelBackgroundColor = back[2];
  const menuTextClass = isDark ? "text-white" : "text-[#252525]";
  const accentColor = isBlueTheme
    ? isDark
      ? "#91a8ef"
      : "#1278e6"
    : isDark
      ? "#f08080"
      : "#d93636";

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          setSettings({ ...DEFAULT_SETTINGS, ...parsed });
        }
      }
    } catch {
      setSettings(DEFAULT_SETTINGS);
    } finally {
      setIsSettingsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isSettingsLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage restrictions must not break the settings screen.
    }
  }, [settings, isSettingsLoaded]);

  const handleScroll = (e) => {
    setIsScrolled(e.currentTarget.scrollTop > 10);
  };

  const handleBack = () => {
    setIsOpen(false);
    setIsOpen2(false);
    if (typeof setDes === "function") setDes(null);
    if (typeof setIsS === "function") setIsS(false);
    if (typeof setActiveB === "function") setActiveB("settings");
  };

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const visibilityOptions = [
    { value: "everyone", label: isEnglish ? "Everybody" : "همه" },
    { value: "contacts", label: isEnglish ? "My Contacts" : "مخاطبین من" },
    { value: "nobody", label: isEnglish ? "Nobody" : "هیچ‌کس" },
  ];

  const privacyRows = [
    {
      key: "lastSeen",
      title: isEnglish ? "Last Seen & Online" : "آخرین بازدید و وضعیت آنلاین",
      description: isEnglish
        ? "Who can see when you were last online"
        : "چه کسانی آخرین بازدید و وضعیت آنلاین شما را ببینند",
      icon: <Eye size={19} />,
    },
    {
      key: "profilePhoto",
      title: isEnglish ? "Profile Photos" : "تصویر پروفایل",
      description: isEnglish
        ? "Who can see your profile photo"
        : "چه کسانی تصویر پروفایل شما را ببینند",
      icon: <ShieldCheck size={19} />,
    },
    {
      key: "phoneNumber",
      title: isEnglish ? "Phone Number" : "شماره همراه",
      description: isEnglish
        ? "Who can see your phone number"
        : "چه کسانی شماره همراه شما را ببینند",
      icon: <Phone size={19} />,
    },
    {
      key: "calls",
      title: isEnglish ? "Calls" : "تماس‌ها",
      description: isEnglish
        ? "Who can call you"
        : "چه کسانی بتوانند با شما تماس بگیرند",
      icon: <Phone size={19} />,
    },
    {
      key: "groups",
      title: isEnglish ? "Groups & Channels" : "گروه‌ها و کانال‌ها",
      description: isEnglish
        ? "Who can add you to groups and channels"
        : "چه کسانی بتوانند شما را به گروه‌ها و کانال‌ها اضافه کنند",
      icon: <Users size={19} />,
    },
    {
      key: "forwardedMessages",
      title: isEnglish ? "Forwarded Messages" : "پیام‌های بازنشرشده",
      description: isEnglish
        ? "Who can link forwarded messages to your account"
        : "چه کسانی بتوانند پیام‌های بازنشرشده را به حساب شما پیوند دهند",
      icon: <Link2 size={19} />,
    },
  ];

  const handleLogoutMenu = () => {
    // Sign-out is intentionally unavailable in the offline demo.
    setIsOpen(false);
    setIsOpen2(false);
  };

  return (
    <div
      onScroll={handleScroll}
      className={`
        relative
        ${pageBackgroundColor}
        h-screen
        w-full
        min-w-0
        max-w-full
        overflow-x-hidden
        overflow-y-auto
        overscroll-contain
        pb-[200px]
        transition-colors
        duration-200
      `}
    >
      {/* Menu */}
      <div
        className={`${panelBackgroundColor} fixed ${
          isEnglish
            ? "right-[20px] origin-top-right"
            : "left-[20px] origin-top-left"
        } top-[62px] z-[50] flex w-[200px] flex-col gap-[25px] rounded-[5px] px-[12.5px] py-[12.5px] shadow-lg ring-1 ring-black/[0.06] transition-all duration-200 ease-out ${
          isOpen
            ? "pointer-events-auto translate-x-0 translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-x-[-10px] translate-y-[10px] scale-0 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={handleLogoutMenu}
          className={`flex cursor-pointer items-center gap-[10px] text-left ${menuTextClass}`}
        >
          <span className={accentTextClass}>
            <LogOut size={22.5} />
          </span>
          <span>{isEnglish ? "Log Out" : "خروج از حساب"}</span>
        </button>
      </div>

      {/* Header */}
      <div
        className={`fixed ${isB ? "w-3/3 min-md:w-2/3" : "w-3/3"} h-[110px] z-[40] flex items-center justify-between px-[15px] ${mainTextClass}`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 backdrop-blur-[7px] transition-opacity duration-300 ease-out ${
            isScrolled ? "opacity-100" : "opacity-0"
          }`}
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)",
          }}
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 backdrop-blur-[3.5px] transition-opacity duration-300 ease-out ${
            isScrolled ? "opacity-100" : "opacity-0"
          }`}
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 0%, #000 35%, transparent 75%)",
            maskImage:
              "linear-gradient(to bottom, #000 0%, #000 35%, transparent 75%)",
          }}
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-linear-to-b transition-opacity duration-300 ease-out ${
            isDark
              ? "from-[#000]/55 via-[#000]/20"
              : "from-[#ffffff]/55 via-[#ffffff]/20"
          } to-transparent ${isScrolled ? "opacity-100" : "opacity-0"}`}
        />

        <div
          onClick={handleBack}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              handleBack();
            }
          }}
          aria-label={isEnglish ? "Back to Settings" : "بازگشت به تنظیمات"}
          className={`
            w-[40px] h-[40px] rounded-full ${isDark ? "bg-[#151515]" : "bg-[#edebeb]"}
            z-[50] top-[14px] left-[15px] absolute outline-1 outline-white/10 -outline-offset-1 flex items-center justify-center px-[12.5px] cursor-pointer
          `}
        />

        <span className="relative mx-auto -mt-[41px] text-[17px] font-bold">
          {isEnglish ? "Privacy & Security" : "حریم خصوصی و امنیت"}
        </span>

        <div
          className={`${
            isOpen2
              ? `min-w-[160px] h-auto px-[15px] py-[10px] rounded-2xl ${
                  isDark ? "bg-[#151515]" : "bg-[#edebeb]"
                }`
              : `w-[85px] h-[40px] rounded-3xl ${
                  isDark ? "bg-[#151515]" : "bg-[#edebeb]"
                }`
          } transition-all duration-100 ease-in-out z-[50] top-[14px] right-[15px] absolute outline-1 outline-white/10 -outline-offset-1 flex items-center justify-between px-[12.5px]`}
        >
          {!isOpen2 && (
            <span className="transition-opacity duration-100">
              <SearchIcon size={20} />
            </span>
          )}

          {!isOpen2 && (
            <button
              type="button"
              onClick={() => setIsOpen2(true)}
              aria-label={isEnglish ? "More options" : "گزینه‌های بیشتر"}
              className="transition-opacity duration-100"
            >
              <EllipsisVertical size={20} />
            </button>
          )}

          {isOpen2 && (
            <button
              type="button"
              onClick={handleLogoutMenu}
              className="flex w-full items-center gap-[10px] text-left transition-opacity duration-100"
            >
              <LogOut size={22} />
              <span className="tracking-wide">
                {isEnglish ? "Log Out" : "خروج از حساب"}
              </span>
            </button>
          )}
        </div>
      </div>

      <div
        onClick={isOpen2 ? () => setIsOpen2(false) : undefined}
        className={`fixed inset-0 z-[40] ${
          isOpen2 ? "panels-a-backdrop-enter" : "panels-a-backdrop-exit"
        }`}
      />

      {/* Settings Content */}
      <div className="mt-[80px] px-[15px] pb-[20px]">
        <div
          className={`${panelBackgroundColor} max-w-full rounded-2xl px-[20px] py-[15px] transition-colors duration-200`}
          dir={isEnglish ? "ltr" : "rtl"}
        >
          <div className={`mb-[5px] flex items-center gap-[10px] text-[16px] font-semibold ${accentTextClass}`}>
            <ShieldCheck size={20} />
            <span>{isEnglish ? "Privacy" : "حریم خصوصی"}</span>
          </div>

          {privacyRows.map((item, index) => (
            <div
              key={item.key}
              className={`flex min-h-[76px] w-full items-center gap-[12px] py-[10px] ${
                index !== privacyRows.length - 1
                  ? isDark
                    ? "border-b border-white/[0.07]"
                    : "border-b border-black/[0.08]"
                  : ""
              }`}
            >
              <div
                className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-xl ${
                  isDark ? "bg-white/[0.07]" : "bg-black/[0.045]"
                } ${accentTextClass}`}
              >
                {item.icon}
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                <span className={`${mainTextClass} text-[14.5px] font-medium`}>
                  {item.title}
                </span>
                <span className={`${grayTextClass} text-[11.5px] leading-[17px]`}>
                  {item.description}
                </span>
              </div>

              <div className="relative shrink-0">
                <select
                  value={settings[item.key]}
                  onChange={(e) => updateSetting(item.key, e.target.value)}
                  aria-label={item.title}
                  className={`h-[36px] max-w-[116px] appearance-none rounded-xl border-0 py-[6px] pl-[10px] pr-[27px] text-[11.5px] outline-none ${
                    isDark
                      ? "bg-[#151515] text-white"
                      : "bg-white/70 text-[#252525]"
                  }`}
                >
                  {visibilityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={13}
                  className={`pointer-events-none absolute right-[8px] top-1/2 -translate-y-1/2 ${grayTextClass}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          className={`${panelBackgroundColor} mt-[15px] max-w-full rounded-2xl px-[20px] py-[15px] transition-colors duration-200`}
          dir={isEnglish ? "ltr" : "rtl"}
        >
          <div className={`mb-[13px] text-[15.5px] font-semibold ${accentTextClass}`}>
            {isEnglish ? "Security" : "امنیت"}
          </div>

          <div className="flex min-h-[62px] items-center gap-[12px]">
            <div
              className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-xl ${
                isDark ? "bg-white/[0.07]" : "bg-black/[0.045]"
              } ${accentTextClass}`}
            >
              <Check size={19} />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
              <span className={`${mainTextClass} text-[14.5px] font-medium`}>
                {isEnglish ? "Read Receipts" : "رسید خواندن پیام"}
              </span>
              <span className={`${grayTextClass} text-[11.5px] leading-[17px]`}>
                {isEnglish
                  ? "Allow others to know when you have read their messages"
                  : "به دیگران اجازه دهید از خوانده‌شدن پیامشان مطلع شوند"}
              </span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={settings.readReceipts}
              aria-label={isEnglish ? "Read receipts" : "رسید خواندن پیام"}
              onClick={() => updateSetting("readReceipts", !settings.readReceipts)}
              className={`relative h-[25px] w-[45px] shrink-0 rounded-full transition-colors duration-200 ${
                settings.readReceipts ? "" : isDark ? "bg-[#454545]" : "bg-[#c9c9c9]"
              }`}
              style={settings.readReceipts ? { backgroundColor: accentColor } : undefined}
            >
              <span
                className={`absolute top-[3px] h-[19px] w-[19px] rounded-full bg-white shadow-sm transition-all duration-200 ${
                  settings.readReceipts ? "left-[23px]" : "left-[3px]"
                }`}
              />
            </button>
          </div>
        </div>

        <div
          className={`mt-[10px] flex items-start gap-[8px] px-[5px] text-[12px] leading-[19px] ${grayTextClass}`}
          dir={isEnglish ? "ltr" : "rtl"}
        >
          <ShieldCheck size={16} className={`mt-[1px] shrink-0 ${accentTextClass}`} />
          <span>
            {isEnglish
              ? "These preferences are saved on this device in the offline demo. Server-side privacy enforcement is not connected yet."
              : "این ترجیحات در نسخه آفلاین روی همین دستگاه ذخیره می‌شوند؛ اعمال محدودیت‌های حریم خصوصی در سرور هنوز متصل نشده است."}
          </span>
        </div>
      </div>
    </div>
  );
}
