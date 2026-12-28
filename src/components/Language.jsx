"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { CheckIcon } from "lucide-react";

export default function Language({
  setDes,
  theme,
  isDark,
  language,
  isActive,
  setLanguage,
}) {
  const { back } = useTheme();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isSearch, setIsSearch] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [showTranslate, setShowTranslate] = useState(false);

  const [selectedLanguage, setSelectedLanguage] = useState(
    language || "english"
  );

  const searchRef = useRef(null);

  const isEnglish = language === "english";
  const isB = false;

  /*
  |--------------------------------------------------------------------------
  | Languages
  |--------------------------------------------------------------------------
  */

  const languages = [
    { id: "english", native: "English", name: "English" },
    { id: "persian", native: "فارسی", name: "Persian" },
    { id: "arabic", native: "العربية", name: "Arabic" },
    { id: "belarusian", native: "Беларуская", name: "Belarusian" },
    { id: "catalan", native: "Català", name: "Catalan" },
    {
      id: "chinese-simplified",
      native: "简体中文",
      name: "Chinese (Simplified)",
    },
    {
      id: "chinese-traditional",
      native: "繁體中文",
      name: "Chinese (Traditional)",
    },
    { id: "croatian", native: "Hrvatski", name: "Croatian" },
    { id: "czech", native: "Čeština", name: "Czech" },
    { id: "danish", native: "Dansk", name: "Danish" },
    { id: "dutch", native: "Nederlands", name: "Dutch" },
    { id: "finnish", native: "Suomi", name: "Finnish" },
    { id: "french", native: "Français", name: "French" },
    { id: "german", native: "Deutsch", name: "German" },
    { id: "greek", native: "Ελληνικά", name: "Greek" },
    { id: "hebrew", native: "עברית", name: "Hebrew" },
    { id: "hindi", native: "हिन्दी", name: "Hindi" },
    { id: "hungarian", native: "Magyar", name: "Hungarian" },
    {
      id: "indonesian",
      native: "Bahasa Indonesia",
      name: "Indonesian",
    },
    { id: "italian", native: "Italiano", name: "Italian" },
    { id: "japanese", native: "日本語", name: "Japanese" },
    { id: "korean", native: "한국어", name: "Korean" },
    { id: "malay", native: "Bahasa Melayu", name: "Malay" },
    { id: "norwegian", native: "Norsk", name: "Norwegian" },
    { id: "polish", native: "Polski", name: "Polish" },
    { id: "portuguese", native: "Português", name: "Portuguese" },
    { id: "romanian", native: "Română", name: "Romanian" },
    { id: "russian", native: "Русский", name: "Russian" },
    { id: "serbian", native: "Српски", name: "Serbian" },
    { id: "slovak", native: "Slovenčina", name: "Slovak" },
    { id: "spanish", native: "Español", name: "Spanish" },
    { id: "swedish", native: "Svenska", name: "Swedish" },
    { id: "thai", native: "ไทย", name: "Thai" },
    { id: "turkish", native: "Türkçe", name: "Turkish" },
    { id: "ukrainian", native: "Українська", name: "Ukrainian" },
    { id: "urdu", native: "اردو", name: "Urdu" },
    { id: "vietnamese", native: "Tiếng Việt", name: "Vietnamese" },
  ];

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

  const accentColor = isBlueTheme
    ? isDark
      ? "#91a8ef"
      : "#1278e6"
    : isPurpleTheme
      ? isDark
        ? "#c084fc"
        : "#7e22ce"
      : isDark
        ? "#f08080"
        : "#d93636";

  /*
  |--------------------------------------------------------------------------
  | Synchronize Language
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    setSelectedLanguage(language || "english");
  }, [language]);

  /*
  |--------------------------------------------------------------------------
  | Search Focus
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!isSearch) return;

    const timer = setTimeout(() => {
      searchRef.current?.focus({ preventScroll: true });
    }, 100);

    return () => clearTimeout(timer);
  }, [isSearch]);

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
  | Search Languages
  |--------------------------------------------------------------------------
  */

  const filteredLanguages = languages.filter((item) => {
    const value = searchValue.toLowerCase().trim();

    return (
      item.name.toLowerCase().includes(value) ||
      item.native.toLowerCase().includes(value)
    );
  });

  const handleSearch = () => {
    if (isSearch) {
      setSearchValue("");
      setIsSearch(false);
    } else {
      setIsSearch(true);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Language Selection
  |--------------------------------------------------------------------------
  */

  const handleLanguageSelect = (item) => {
    setSelectedLanguage(item.id);

    if (setLanguage) {
      setLanguage(item.id);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Translate Messages
  |--------------------------------------------------------------------------
  */

  const handleTranslate = () => {
    setShowTranslate((prev) => !prev);
  };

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

      <div className={`sticky top-0 ${isB ? "w-3/3 min-md:w-2/3" : "w-3/3"} h-[110px] z-[40] flex items-center justify-between px-[15px] ${headerTextClass}`}>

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

        <div
          onClick={() => {
            setDes(null);
            setIsS(false);
          }}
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
            justify-center shadow-lg
          `}
        >
          <X size={22.5} />
        </div>

        <span className={`relative text-[17px] -mt-[41px] font-bold mx-auto`}>
          Account
        </span>

        <div
          onClick={() => {
            setDes(null);
            setIsS(false);
          }}
          className={`
            ${(2*2==4) && "scale-100 opacity-100"}
            transition-all
            duration-250 scale-0 opacity-0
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

      {/* Language Content */}

      <div className="mt-[-30px]">

        {/* Translate Messages */}

        <div
          className={`
            relative
            mx-[15px]
            mt-[15px]
            max-w-full
            rounded-2xl
            ${panelBackgroundColor}
            min-h-[110px]
            py-[11px]
            px-[15px]
            flex
            flex-col
            transition-colors
            duration-200
            border-y
            border-white/6
            shadow-lg
          `}
        >

          {/* Section Title */}

          <span
            className={`
              font-semibold
              text-[14px]
              ${accentTextClass}
              ${isEnglish ? "text-left" : "text-right"}
            `}
          >
            {isEnglish
              ? "Translate Messages"
              : "ترجمه پیام‌ها"}
          </span>

          {/* Translate Toggle */}

          <div
            className={`
              flex
              items-center
              justify-between
              mt-[13px]
              min-h-[40px]
              ${isEnglish ? "flex-row" : "flex-row-reverse"}
            `}
          >

            <span
              className={`
                ${mainTextClass}
                font-medium
                text-[14px]
              `}
            >
              {isEnglish
                ? "Show Translate Button"
                : "نمایش دکمه ترجمه"}
            </span>

            <button
              type="button"
              onClick={handleTranslate}
              role="switch"
              aria-checked={showTranslate}
              className="relative w-[46px] h-[25px] rounded-full shrink-0 transition-colors duration-200"
              style={{
                backgroundColor: showTranslate
                  ? accentColor
                  : isDark
                    ? "#626262"
                    : "#c4c4c4",
              }}
            >
              <span
                className={`
                  absolute
                  top-[4px]
                  left-[4px]
                  w-[17px]
                  h-[17px]
                  rounded-full
                  transition-transform
                  duration-200
                  shadow-sm
                  ${isDark ? "bg-[#181818]" : "bg-white"}
                  ${showTranslate ? "translate-x-[21px]" : "translate-x-0"}
                `}
              />
            </button>

          </div>

        </div>

        {/* Translate Description */}

        <div
          className={`
            flex
            flex-col
            text-justify
            pt-[9px]
            px-[20px]
            w-full
            text-[12.5px]
            tracking-normal
            font-normal
            leading-[20px]
            ${grayTextClass}
          `}
        >

          {isEnglish ? (
            <span>
              The ‘Translate’ button will appear when you make a
              single tap on a text message.
            </span>
          ) : (
            <span>
              دکمه «ترجمه» هنگام ضربه زدن روی یک پیام متنی
              نمایش داده می‌شود.
            </span>
          )}

        </div>

        {/* Language Selection */}

        <div
          className={`
            relative
            mx-[15px]
            mt-[20px]
            max-w-full
            rounded-2xl
            ${panelBackgroundColor}
            py-[12px]
            flex
            flex-col
            transition-colors
            duration-200
            border-y
            border-white/6
            shadow-lg
          `}
        >

          {/* Section Title */}

          <span
            className={`
              font-semibold
              text-[14px]
              px-[15px]
              ${accentTextClass}
              ${isEnglish ? "text-left" : "text-right"}
            `}
          >
            {isEnglish ? "Language" : "زبان"}
          </span>

          {/* Languages List */}

          <div className="mt-[6px]">

            {filteredLanguages.length > 0 ? (
              filteredLanguages.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLanguageSelect(item)}
                  className={`
                    flex
                    ${isEnglish ? "flex-row" : "flex-row-reverse"}
                    gap-[12px]
                    items-center
                    h-[68px]
                    w-full
                    px-[15px]
                    text-left
                  `}
                >

                  {/* Radio */}

                  <div className="w-[36px] shrink-0 flex items-center justify-center">

                    <div
                      className="
                        w-[22px]
                        h-[22px]
                        rounded-full
                        border-[2px]
                        flex
                        items-center
                        justify-center
                        transition-colors
                        duration-200
                      "
                      style={{
                        borderColor:
                          selectedLanguage === item.id
                            ? accentColor
                            : isDark
                              ? "#626262"
                              : "#aaaaaa",
                      }}
                    >
                      {selectedLanguage === item.id && (
                        <div
                          className="w-[11px] h-[11px] rounded-full"
                          style={{
                            backgroundColor: accentColor,
                          }}
                        />
                      )}
                    </div>

                  </div>

                  {/* Language Information */}

                  <div
                    className={`
                      flex
                      flex-1
                      min-w-0
                      flex-col
                      justify-center
                      h-[68px]
                      py-[8px]
                      ${
                        index !== filteredLanguages.length - 1
                          ? isDark
                            ? "border-b border-[#080808]"
                            : "border-b border-[#d1d1d1]"
                          : ""
                      }
                    `}
                  >

                    <span
                      dir="auto"
                      className={`
                        ${mainTextClass}
                        font-medium
                        text-[15px]
                        leading-[22px]
                      `}
                    >
                      {item.native}
                    </span>

                    <span
                      className={`
                        ${grayTextClass}
                        font-normal
                        text-[12px]
                        mt-[2px]
                        leading-[18px]
                      `}
                    >
                      {item.name}
                    </span>

                  </div>

                </button>
              ))
            ) : (
              <div
                className={`
                  py-[25px]
                  text-center
                  ${grayTextClass}
                  text-[13px]
                `}
              >
                {isEnglish
                  ? "No languages found"
                  : "زبانی پیدا نشد"}
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}