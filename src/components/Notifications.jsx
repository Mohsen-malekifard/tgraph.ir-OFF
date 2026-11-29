"use client";

import { useEffect, useState } from "react";
import {
  EllipsisVertical,
  SearchIcon,
  LogOut,
  Bell,
  MessageCircle,
  Users,
  Megaphone,
  Phone,
  Volume2,
  Vibrate,
  Eye,
  Smartphone,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

const STORAGE_KEY = "telegraph_notification_settings_v1";

const DEFAULT_SETTINGS = {
  privateChats: true,
  groups: true,
  channels: true,
  calls: true,
  sound: true,
  vibration: true,
  preview: true,
  badge: true,
};

export default function Notifications({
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

  const handleLogoutMenu = () => {
    // Sign-out is intentionally unavailable in the offline demo.
    setIsOpen(false);
    setIsOpen2(false);
  };

  const notificationRows = [
    {
      key: "privateChats",
      title: isEnglish ? "Private Chats" : "گفت‌وگوهای خصوصی",
      description: isEnglish
        ? "Notifications for one-to-one conversations"
        : "اعلان پیام‌های گفت‌وگوهای دونفره",
      icon: <MessageCircle size={19} />,
    },
    {
      key: "groups",
      title: isEnglish ? "Groups" : "گروه‌ها",
      description: isEnglish
        ? "Notifications for group messages"
        : "اعلان پیام‌های گروهی",
      icon: <Users size={19} />,
    },
    {
      key: "channels",
      title: isEnglish ? "Channels" : "کانال‌ها",
      description: isEnglish
        ? "Notifications for channel posts"
        : "اعلان انتشار پیام در کانال‌ها",
      icon: <Megaphone size={19} />,
    },
    {
      key: "calls",
      title: isEnglish ? "Calls" : "تماس‌ها",
      description: isEnglish
        ? "Incoming call notifications"
        : "اعلان تماس‌های ورودی",
      icon: <Phone size={19} />,
    },
  ];

  const behaviorRows = [
    {
      key: "sound",
      title: isEnglish ? "Sound" : "صدا",
      description: isEnglish
        ? "Play a sound for new notifications"
        : "پخش صدا هنگام دریافت اعلان جدید",
      icon: <Volume2 size={19} />,
    },
    {
      key: "vibration",
      title: isEnglish ? "Vibration" : "لرزش",
      description: isEnglish
        ? "Vibrate when a notification arrives"
        : "لرزش دستگاه هنگام دریافت اعلان",
      icon: <Vibrate size={19} />,
    },
    {
      key: "preview",
      title: isEnglish ? "Message Preview" : "پیش‌نمایش پیام",
      description: isEnglish
        ? "Show message text in notifications"
        : "نمایش متن پیام در اعلان‌ها",
      icon: <Eye size={19} />,
    },
    {
      key: "badge",
      title: isEnglish ? "App Icon Badge" : "نشان اعلان برنامه",
      description: isEnglish
        ? "Show the unread count on the app icon"
        : "نمایش تعداد پیام‌های خوانده‌نشده روی آیکون برنامه",
      icon: <Smartphone size={19} />,
    },
  ];

  const renderToggleRows = (rows) =>
    rows.map((item, index) => (
      <div
        key={item.key}
        className={`flex min-h-[76px] w-full items-center gap-[12px] py-[10px] ${
          index !== rows.length - 1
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

        <button
          type="button"
          role="switch"
          aria-checked={Boolean(settings[item.key])}
          aria-label={item.title}
          onClick={() => updateSetting(item.key, !settings[item.key])}
          className={`relative h-[25px] w-[45px] shrink-0 rounded-full transition-colors duration-200 ${
            settings[item.key] ? "" : isDark ? "bg-[#454545]" : "bg-[#c9c9c9]"
          }`}
          style={settings[item.key] ? { backgroundColor: accentColor } : undefined}
        >
          <span
            className={`absolute top-[3px] h-[19px] w-[19px] rounded-full bg-white shadow-sm transition-all duration-200 ${
              settings[item.key] ? "left-[23px]" : "left-[3px]"
            }`}
          />
        </button>
      </div>
    ));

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
          {isEnglish ? "Notifications" : "اعلان‌ها"}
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
      <div className="mt-[80px] px-[15px] pb-[20px]" dir={isEnglish ? "ltr" : "rtl"}>
        <div
          className={`${panelBackgroundColor} max-w-full rounded-2xl px-[20px] py-[15px] transition-colors duration-200`}
        >
          <div className={`mb-[5px] flex items-center gap-[10px] text-[16px] font-semibold ${accentTextClass}`}>
            <Bell size={20} />
            <span>{isEnglish ? "Message Notifications" : "اعلان پیام‌ها"}</span>
          </div>
          {renderToggleRows(notificationRows)}
        </div>

        <div
          className={`${panelBackgroundColor} mt-[15px] max-w-full rounded-2xl px-[20px] py-[15px] transition-colors duration-200`}
        >
          <div className={`mb-[5px] flex items-center gap-[10px] text-[16px] font-semibold ${accentTextClass}`}>
            <Smartphone size={20} />
            <span>{isEnglish ? "Notification Behavior" : "نحوه نمایش اعلان‌ها"}</span>
          </div>
          {renderToggleRows(behaviorRows)}
        </div>

        <div
          className={`mt-[10px] flex items-start gap-[8px] px-[5px] text-[12px] leading-[19px] ${grayTextClass}`}
        >
          <Bell size={16} className={`mt-[1px] shrink-0 ${accentTextClass}`} />
          <span>
            {isEnglish
              ? "These preferences are saved on this device in the offline demo. System notification permissions and push delivery are not connected yet."
              : "این ترجیحات در نسخه آفلاین روی همین دستگاه ذخیره می‌شوند؛ مجوز اعلان‌های سیستم‌عامل و ارسال Push هنوز متصل نشده‌اند."}
          </span>
        </div>
      </div>
    </div>
  );
}
