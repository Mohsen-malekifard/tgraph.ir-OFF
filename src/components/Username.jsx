"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, X } from "lucide-react";
import { useData } from "@/context/DataContext";
import { useTheme } from "@/context/ThemeContext";

export default function Username({
  setDes,
  theme,
  isDark,
  language,
  isActive,
}) {
  const { userName } = useData();
  const { back } = useTheme();

  const isEnglish = language === "english";
  const isB = false;

  const initialUserName = userName
    ? String(userName).startsWith("@")
      ? String(userName)
      : `@${userName}`
    : "@";

  const [newUserName, setNewUserName] = useState(initialUserName);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const inputRef = useRef(null);

  /*
  |--------------------------------------------------------------------------
  | Theme
  |--------------------------------------------------------------------------
  */

  const mainTextClass = isDark
    ? "text-white"
    : "text-[#252525]";

  const inputTextClass = isDark
    ? "text-white caret-white"
    : "text-[#252525] caret-[#252525]";

  const grayTextClass = isDark
    ? "text-gray-500"
    : "text-gray-700";

  const placeholderClass = isDark
    ? "placeholder:text-gray-500"
    : "placeholder:text-gray-600";

  const headerTextClass = isDark
    ? "text-white"
    : "text-[#252525]";

  const pageBackgroundColor = back[1];
  const panelBackgroundColor = back[2];

  const isBlueTheme = theme === "blue";
  const isPurpleTheme = theme === "purple";

  const accentTextClass = isBlueTheme
    ? isDark
      ? "text-[#91a8ef]"
      : "text-[#1278e6]"
    : isPurpleTheme
      ? isDark
        ? "text-[#c084fc]"
        : "text-[#7e22ce]"
      : isDark
        ? "text-[#f08080]"
        : "text-[#d93636]";

  /*
  |--------------------------------------------------------------------------
  | Username Validation
  |--------------------------------------------------------------------------
  */

  const isValidUsername = /^@[A-Za-z0-9_]{5,19}$/.test(
    newUserName
  );

  const hasChanged = newUserName !== initialUserName;

  const canSave = hasChanged && isValidUsername;

  const handleChange = (e) => {
    const newValue = e.target.value;

    if (!newValue.startsWith("@")) return;

    const usernameWithoutAt = newValue.slice(1);

    const isValid = /^[A-Za-z0-9_]{0,19}$/.test(
      usernameWithoutAt
    );

    if (isValid) {
      setNewUserName(newValue);
    }
  };

  const handleKeyDown = (e) => {
    if (
      e.key === "Backspace" &&
      inputRef.current.selectionStart <= 1
    ) {
      e.preventDefault();
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Synchronize Username
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    setNewUserName(initialUserName);
  }, [initialUserName]);

  useEffect(() => {
    if (!isActive) return;

    const timer = setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 330);

    return () => clearTimeout(timer);
  }, [isActive]);

  /*
  |--------------------------------------------------------------------------
  | Panel Entrance Animation
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setIsVisible(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Scroll
  |--------------------------------------------------------------------------
  */

  const handleScroll = (e) => {
    setIsScrolled(e.currentTarget.scrollTop > 10);
  };

  /*
  |--------------------------------------------------------------------------
  | Render
  |--------------------------------------------------------------------------
  */

  return (
    <div
      onScroll={handleScroll}
      className={`
        absolute
        inset-0
        ${pageBackgroundColor}
        h-screen
        w-full
        min-w-0
        max-w-full
        overflow-x-hidden
        overflow-y-auto
        scrollbar-none
        pb-[200px]
        overscroll-contain
        will-change-transform
        transition-[transform,opacity]
        duration-300
        ease-[cubic-bezier(0.22,1,0.36,1)]
      `}
      style={{
        transform: isVisible
          ? "translateX(0)"
          : "translateX(100%)",
        opacity: isVisible ? 1 : 0,
      }}
    >

      {/* Header */}

      <div
        className={`fixed ${
          isB ? "w-3/3 min-md:w-2/3" : "w-3/3"
        } h-[110px] z-[40] flex items-center justify-between px-[15px] ${headerTextClass}`}
      >

        {/* Layer 1: soft blur across the whole header */}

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

        {/* Layer 2: stronger blur at the top, fading out toward the bottom */}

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

        {/* Layer 3: dark (or white in light mode) gradient on top of the blur */}

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-linear-to-b transition-opacity duration-300 ease-out ${
            isDark
              ? "from-[#000]/55 via-[#000]/20"
              : "from-[#ffffff]/55 via-[#ffffff]/20"
          } to-transparent ${
            isScrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Close Button */}

        <div
          onClick={() => setDes("account")}
          className={`
            w-[50px]
            h-[50px]
            rounded-full
            ${isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"}
            z-[50]
            top-[14px]
            left-[15px]
            absolute
            border-y
            border-white/6
            flex
            items-center
            justify-center
            cursor-pointer shadow-lg
          `}
        >
          <X size={22.5} />
        </div>

        {/* Header Title */}

        <span
          className={`relative text-[17px] -mt-[41px] font-bold mx-auto`}
        >
          {isEnglish ? "Username" : "تغییر نام کاربری"}
        </span>

        {/* Header Check */}

        <div
          className={`
            ${canSave && "scale-100 opacity-100"}
            transition-all
            duration-250
            scale-0
            opacity-0
            w-[50px]
            h-[50px]
            rounded-full
            ${isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"}
            z-[50]
            top-[14px]
            right-[15px]
            absolute
            border-y
            border-white/6
            flex
            items-center
            justify-center shadow-lg
          `}
        >
          <CheckIcon size={22.5} />
        </div>

      </div>

      {/* Username Content */}

      <div className="mt-[80px]">

        {/* Username Input */}

        <div
          className={`
            relative
            mx-[15px]
            mt-[15px]
            max-w-full
            rounded-2xl
            ${panelBackgroundColor}
            h-[85px]
            pt-[8px]
            px-[18px]
            flex
            flex-col
            transition-colors
            duration-200 border-y border-white/6 shadow-lg
            ${isEnglish ? "items-start" : "items-end"}
          `}
        >

          <span
            className={`
              font-semibold
              text-[16px]
              ${accentTextClass}
            `}
          >
            {isEnglish ? "Set username" : "نام کاربری"}
          </span>

          <input
            ref={inputRef}
            required
            minLength={6}
            maxLength={20}
            type="text"
            dir="ltr"
            autoComplete="off"
            spellCheck={false}
            value={newUserName}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="@username"
            className={`
              border-0
              bg-transparent
              ${inputTextClass}
              ${placeholderClass}
              font-medium
              text-[15px]
              text-left
              w-full
              h-[55px]
              appearance-none
              outline-0
              resize-none
            `}
          />

        </div>

        {/* Description */}

        <div
          className={`
            flex
            flex-col
            gap-[15px]
            text-justify
            pt-[10px]
            px-[20px]
            w-full
            text-[15px]
            tracking-normal
            font-normal
            leading-[25px]
            ${grayTextClass}
          `}
        >

          {isEnglish ? (
            <>
              <span>
                You can choose a username on Telegraph. If you do,
                people will be able to find you by this username and
                contact you without needing your phone number.
              </span>

              <span className="tracking-normal">
                You can use a-z, 0-9 and underscores. Minimum length
                is 5 characters.
              </span>
            </>
          ) : (
            <>
              <span>
                شما می‌توانید برای حساب تلگراف خود یک نام کاربری
                انتخاب کنید. با انتخاب نام کاربری، دیگران می‌توانند
                بدون نیاز به شماره تلفن شما را پیدا کنند و با شما
                ارتباط داشته باشند.
              </span>

              <span className="tracking-normal">
                برای نام کاربری می‌توانید از حروف انگلیسی،
                اعداد و آندرلاین (_) استفاده کنید.
                حداقل طول نام کاربری ۵ کاراکتر است.
              </span>
            </>
          )}

        </div>

      </div>

    </div>
  );
}