"use client";

import { useEffect, useState } from "react";

import {
  X,
  LogOut,
  EllipsisVertical,
  SunMedium,
  Paintbrush,
  SearchIcon,
  Edit2
} from "lucide-react";

import { useTheme as useAppTheme } from "@/context/ThemeContext";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage } from "@fortawesome/free-solid-svg-icons";

import Gap from "./Gap";
import { Share } from "lucide-react";
import { Share2 } from "lucide-react";
import { ScreenShare } from "lucide-react";
import { LucideShare2 } from "lucide-react";
import { LucideShare } from "lucide-react";
import { Palette } from "lucide-react";
import { TimerReset } from "lucide-react";

export default function ChatSettings({
  activeB,
  setActiveB,
  theme,
  setTheme,
  isDark,
  setIsDark,
  language,
  isB,
  setIsS,
  setDes
}) {
  const { back } = useAppTheme();

  const [divide, setDevide] = useState(16);
  const [divide2, setDevide2] = useState(15);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen7, setIsOpen7] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState(5);
  const [isDayMode, setIsDayMode] = useState(false);

  const MIN_TEXT_SIZE = 12;
  const MAX_TEXT_SIZE = 20;
  const TEXT_SIZE_STORAGE_KEY = "chat_message_text_size";
  const THEME_STORAGE_KEY = "chat_color_theme";
  const DAY_MODE_STORAGE_KEY = "chat_day_mode";

  const MIN_CORNER_SIZE = 10;
  const MAX_CORNER_SIZE = 20;
  const CORNER_SIZE_STORAGE_KEY = "chat_message_corner_size";

  /*
  |--------------------------------------------------------------------------
  | Theme Colors
  |--------------------------------------------------------------------------
  */

  const pageBackgroundColor =
    back[1];

  const panelBackgroundColor =
    back[2];

  const dividerBackgroundColor = isDark
    ? "rgba(255,255,255,0.09)"
    : "rgba(0,0,0,0.10)";

  const headerTextClass = isDark
    ? "text-white"
    : "text-[#252525]";

  const isBlueTheme = theme === "blue";
  const isPurpleTheme = theme === "purple";

  const accentColor = isBlueTheme
    ? isDark
      ? "#91a8ef"
      : "#1278e6"
    : isPurpleTheme
      ? isDark
        ? "#c084fc"
        : "#9333ea"
      : isDark
        ? "#f08080"
        : "#e04444";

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

  const menuTextClass = isDark
    ? "text-white"
    : "text-[#252525]";

  /*
  |--------------------------------------------------------------------------
  | Theme Options
  |--------------------------------------------------------------------------
  */

  const themes = [
    {
      isDark: true,
      id: 1,
      bg: "radial-gradient(circle at 70% 15%, rgba(52,153,255,.2), transparent 100%), #07090d",
      accent: "#2c9cf2",
      second: "#30343b",
      pattern:
        "radial-gradient(circle at 10% 90%, rgba(255,255,255,.08) 1px, transparent 1px)",
    },
    {
      isDark: true,
      id: 2,
      bg: "radial-gradient(circle at 70% 15%, rgba(185, 86, 86, 0.4), transparent 100%), #080b09",
      accent: "#f22c2c",
      second: "#303833",
      pattern:
        "radial-gradient(circle at 10% 90%, rgba(255,255,255,.08) 1px, transparent 1px)",
    },
    {
      isDark: false,
      id: 3,
      bg: "radial-gradient(circle at 60% 20%, rgba(79,186,217,.8), transparent 100%), #ffffff",
      accent: "#50b7d0",
      second: "#343b40",
      pattern:
        "radial-gradient(circle at 10% 90%, rgba(255,255,255,.08) 1px, transparent 1px)",
    },
    {
      isDark: false,
      id: 4,
      bg: "radial-gradient(circle at 60% 20%, rgba(217, 79, 79, 0.8), transparent 100%), #ffffff",
      accent: "#ec5454",
      second: "#30313a",
      pattern:
        "radial-gradient(circle at 10% 90%, rgba(255,255,255,.08) 1px, transparent 1px)",
    },
    {
      isDark: true,
      id: 5,
      bg: "radial-gradient(circle at 70% 15%, rgba(168, 85, 247, 0.38), transparent 100%), #09070f",
      accent: "#c084fc",
      second: "#30263b",
      pattern:
        "radial-gradient(circle at 10% 90%, rgba(255,255,255,.08) 1px, transparent 1px)",
    },
    {
      isDark: false,
      id: 6,
      bg: "radial-gradient(circle at 60% 20%, rgba(192, 132, 252, 0.72), transparent 100%), #ffffff",
      accent: "#9333ea",
      second: "#403447",
      pattern:
        "radial-gradient(circle at 10% 90%, rgba(255,255,255,.08) 1px, transparent 1px)",
    },
  ];

  /*
  |--------------------------------------------------------------------------
  | Restore Settings
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const savedTextSize = localStorage.getItem(
      TEXT_SIZE_STORAGE_KEY
    );

    if (savedTextSize !== null) {
      const parsedTextSize = Number(savedTextSize);

      if (
        Number.isFinite(parsedTextSize) &&
        parsedTextSize >= MIN_TEXT_SIZE &&
        parsedTextSize <= MAX_TEXT_SIZE
      ) {
        setDevide(parsedTextSize);
      }
    }

    const savedCornerSize = localStorage.getItem(
      CORNER_SIZE_STORAGE_KEY
    );

    if (savedCornerSize !== null) {
      const parsedCornerSize = Number(savedCornerSize);

      if (
        Number.isFinite(parsedCornerSize) &&
        parsedCornerSize >= MIN_CORNER_SIZE &&
        parsedCornerSize <= MAX_CORNER_SIZE
      ) {
        setDevide2(parsedCornerSize);
      }
    }

    const savedTheme = localStorage.getItem(
      THEME_STORAGE_KEY
    );

    const parsedTheme = Number(savedTheme);

    let nextTheme = "purple";
    let nextIsDark = isDark;

    let nextThemeId = nextIsDark ? 5 : 6;

    if (
      savedTheme !== null &&
      Number.isInteger(parsedTheme) &&
      parsedTheme >= 1 &&
      parsedTheme <= themes.length
    ) {
      nextThemeId = parsedTheme;

      nextTheme =
        parsedTheme === 1 || parsedTheme === 3
          ? "blue"
          : parsedTheme === 5 || parsedTheme === 6
            ? "purple"
            : "red";

      nextIsDark =
        parsedTheme === 1 ||
        parsedTheme === 2 ||
        parsedTheme === 5;
    }

    const savedDayMode = localStorage.getItem(
      DAY_MODE_STORAGE_KEY
    );

    if (savedDayMode !== null) {
      nextIsDark = savedDayMode !== "true";

      nextThemeId =
        nextTheme === "blue"
          ? nextIsDark
            ? 1
            : 3
          : nextTheme === "purple"
            ? nextIsDark
              ? 5
              : 6
            : nextIsDark
              ? 2
              : 4;
    }

    setSelectedTheme(nextThemeId);
    setTheme(nextTheme);
    setIsDark(nextIsDark);
    setIsDayMode(!nextIsDark);

    localStorage.setItem(
      THEME_STORAGE_KEY,
      String(nextThemeId)
    );

    localStorage.setItem(
      DAY_MODE_STORAGE_KEY,
      String(!nextIsDark)
    );
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Slider Values
  |--------------------------------------------------------------------------
  */

  const sliderPercent =
    ((divide - MIN_TEXT_SIZE) /
      (MAX_TEXT_SIZE - MIN_TEXT_SIZE)) *
    100;

  const sliderPercent2 =
    ((divide2 - MIN_CORNER_SIZE) /
      (MAX_CORNER_SIZE - MIN_CORNER_SIZE)) *
    100;

  /*
  |--------------------------------------------------------------------------
  | Text Size
  |--------------------------------------------------------------------------
  */

  const handleTextSizeChange = (e) => {
    const newSize = Number(e.target.value);

    setDevide(newSize);

    localStorage.setItem(
      TEXT_SIZE_STORAGE_KEY,
      String(newSize)
    );
  };

  /*
  |--------------------------------------------------------------------------
  | Message Corner Size
  |--------------------------------------------------------------------------
  */

  const handleCornerSizeChange = (e) => {
    const newSize = Number(e.target.value);

    setDevide2(newSize);

    localStorage.setItem(
      CORNER_SIZE_STORAGE_KEY,
      String(newSize)
    );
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
  | Change Theme
  |--------------------------------------------------------------------------
  */

  const handleThemeChange = (themeId) => {
    const selectedColor =
      [1, 3].includes(themeId)
        ? "blue"
        : [5, 6].includes(themeId)
          ? "purple"
          : "red";

    const selectedDarkMode =
      themeId === 1 ||
      themeId === 2 ||
      themeId === 5;

    setSelectedTheme(themeId);
    setTheme(selectedColor);
    setIsDark(selectedDarkMode);
    setIsDayMode(!selectedDarkMode);

    localStorage.setItem(
      THEME_STORAGE_KEY,
      String(themeId)
    );

    localStorage.setItem(
      DAY_MODE_STORAGE_KEY,
      String(!selectedDarkMode)
    );
  };

  /*
  |--------------------------------------------------------------------------
  | Day / Night Mode
  |--------------------------------------------------------------------------
  */

  const handleDayMode = () => {
    const nextIsDark = !isDark;

    const nextThemeId =
      theme === "blue"
        ? nextIsDark
          ? 1
          : 3
        : theme === "purple"
          ? nextIsDark
            ? 5
            : 6
          : nextIsDark
            ? 2
            : 4;

    setIsDark(nextIsDark);
    setIsDayMode(!nextIsDark);
    setSelectedTheme(nextThemeId);

    localStorage.setItem(
      THEME_STORAGE_KEY,
      String(nextThemeId)
    );

    localStorage.setItem(
      DAY_MODE_STORAGE_KEY,
      String(!nextIsDark)
    );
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
      {/* Overlay */}

      {/* Menu */}

      <div
        className={`${panelBackgroundColor} fixed ${
          language == "english"
            ? "right-[20px] origin-top-right"
            : "left-[20px] origin-top-left"
        } top-[62px] z-[50] flex w-[200px] flex-col gap-[25px] rounded-[5px] px-[12.5px] py-[12.5px] shadow-lg ring-1 ring-black/[0.06] transition-all duration-200 ease-out ${
          isOpen
            ? "pointer-events-auto translate-x-0 translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-x-[-10px] translate-y-[10px] scale-0 opacity-0"
        }`}
      >
        <div
          onClick={() => setIsOpen(false)}
          className={`flex cursor-pointer gap-[10px] ${menuTextClass}`}
        >
          <span className={accentTextClass}>
            <LogOut size={22.5} />
          </span>

          <span>Log Out</span>
        </div>
      </div>

      {/* Header */}

      <div className={`fixed ${isB ? "w-3/3 min-md:w-2/3" : "w-3/3"} h-[110px] z-[40] flex items-center justify-between px-[15px] ${headerTextClass}`}>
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
              z-[30]
              top-[14px]
              left-[15px]
              absolute
              border-y
              border-white/6
              flex
              items-center
              justify-center
              shadow-lg
            `}
        >
          <X size={22.5} />
        </div>

        <span className={`relative text-[17px] -mt-[41px] font-bold mx-auto `}>
          Chat Settings
        </span>

        {isOpen7 && (
          <div
            onClick={() => setIsOpen7(false)}
            className={`${isDark ? "bg-black/17" : "bg-black/3"} fixed inset-0 z-[40]`}
          />
        )}

        <div
          className={`
    ${
      isOpen7
        ? `pl-[12.5px] pr-[20px] py-[15px] rounded-2xl ${
            isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"
          }`
        : `rounded-3xl ${
            isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"
          }`
    }
    transition-all
    duration-300 overflow-hidden
    ease-[cubic-bezier(0.16,1,0.3,1)]
    z-[100]
    top-[14px]
    right-[15px]
    fixed
    border-y border-white/6
    flex
    items-center
    justify-between shadow-lg
    px-[13.5px] ${isOpen7 ? "w-[260px] h-auto" : "w-[50px] h-[50px]"}
  `}
        >
          {!isOpen7 && (
            <span
              onClick={() => setIsOpen7(true)}
              className={`
        transition-all
        duration-300
        cursor-pointer
        ${isOpen7 ? "opacity-0" : "opacity-100"}
      `}
            >
              <EllipsisVertical size={22} />
            </span>
          )}

          <div className={`overflow-hidden text-nowrap flex flex-col gap-[27px] font-normal text-[17px] ml-[7px] transition-all duration-750 ${isOpen7 ? "opacity-100" : "opacity-0"}`}>

            <div
              className={`
          flex items-center
          gap-[19px]
          w-full
        `}
            >
              <LucideShare size={22.5} />

              <span className="tracking-wide">
                Share theme
              </span>
            </div>

            <div
              className={`
          flex items-center
          gap-[19px]
          w-full
        `}
            >
              <Edit2 size={22.5} />

              <span className="tracking-wide">
                Edit colors
              </span>
            </div>

            <div
              className={`
          flex items-center
          gap-[19px]
          w-full shrink-0
        `}
            >
              <div className="shrink-0">
                <Palette size={22.5} />
              </div>

              <span className="tracking-wide">
                Create New Theme
              </span>
            </div>

            <div
              className={`
          flex items-center
          gap-[19px]
          w-full
        `}
            >
              <TimerReset size={22.5} />

              <span className="tracking-wide">
                Reset to default
              </span>
            </div>

          </div>
        </div>
      </div>

      <div
        onClick={isOpen2 ? () => setIsOpen2(null) : undefined}
        className={`fixed inset-0 z-0 ${
          isOpen2 ? "panels-a-backdrop-enter" : "panels-a-backdrop-exit"
        }`}
      />

      {/* Settings Content */}

      <div className="relative mt-[80px] w-full px-[15px] pb-[15px]">

        <div className="w-full overflow-hidden rounded-[15px] shadow-lg">

          {/* Message Text Size */}

          <div
            className={`h-[98px] w-full px-[20px] pt-[15px] transition-colors duration-200 border-t border-white/6 ${panelBackgroundColor}`}
          >
            {language == "english" ? (
              <div
                className={`text-[15.5px] font-semibold ${accentTextClass}`}
              >
                Message text size
              </div>
            ) : (
              <div
                className={`text-[15.5px] text-right font-semibold ${accentTextClass}`}
              >
                اندازه متن پیام
              </div>
            )}

            <div className="mt-[22px] flex items-center gap-[14px]">
              <div className="relative h-[18px] min-w-0 flex-1">

                {/* Track */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    left-0
                    right-0
                    top-1/2
                    h-[3px]
                    -translate-y-1/2
                    rounded-full
                    bg-[#46495a]
                  "
                />

                {/* Active Track */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    left-0
                    top-1/2
                    h-[3px]
                    -translate-y-1/2
                    rounded-full
                  "
                  style={{
                    width: `${sliderPercent}%`,
                    backgroundColor: accentColor,
                  }}
                />

                {/* Range */}

                <input
                  type="range"
                  min={MIN_TEXT_SIZE}
                  max={MAX_TEXT_SIZE}
                  step={1}
                  value={divide}
                  onChange={handleTextSizeChange}
                  aria-label="Message text size"
                  aria-valuemin={MIN_TEXT_SIZE}
                  aria-valuemax={MAX_TEXT_SIZE}
                  aria-valuenow={divide}
                  aria-valuetext={`${divide}px`}
                  style={{
                    "--slider-accent": accentColor,
                  }}
                  className="
                    absolute
                    left-0
                    right-0
                    top-1/2
                    h-[18px]
                    w-full
                    -translate-y-1/2
                    cursor-pointer
                    appearance-none
                    bg-transparent
                    p-0

                    [&::-webkit-slider-runnable-track]:h-[3px]
                    [&::-webkit-slider-runnable-track]:rounded-full
                    [&::-webkit-slider-runnable-track]:bg-transparent

                    [&::-webkit-slider-thumb]:mt-[-4.5px]
                    [&::-webkit-slider-thumb]:h-[12px]
                    [&::-webkit-slider-thumb]:w-[12px]
                    [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:rounded-full
                    [&::-webkit-slider-thumb]:border-0
                    [&::-webkit-slider-thumb]:bg-[var(--slider-accent)]

                    [&::-moz-range-track]:h-[3px]
                    [&::-moz-range-track]:rounded-full
                    [&::-moz-range-track]:bg-transparent

                    [&::-moz-range-thumb]:h-[12px]
                    [&::-moz-range-thumb]:w-[12px]
                    [&::-moz-range-thumb]:rounded-full
                    [&::-moz-range-thumb]:border-0
                    [&::-moz-range-thumb]:bg-[var(--slider-accent)]
                  "
                />
              </div>

              <span
                className={`w-[22px] select-none text-[15px] tabular-nums ${accentTextClass}`}
              >
                {divide}
              </span>
            </div>
          </div>

          {/* Message Preview */}

          <div
            style={{
              backgroundColor: pageBackgroundColor,
            }}
            className="h-auto w-full overflow-hidden px-[7px] py-[14px] scrollbar-none"
          >
            {language == "english" ? (
              <div className="flex h-full flex-col gap-[12px]">
                <Gap
                  messageId="chat-settings-preview-1"
                  side="left"
                  time="20:18"
                  selectionMode={true}
                  messageTextSize={divide}
                  messageCornerSize={divide2}
                  bubbleClassName="max-w-[calc(100%_-_18px)]"
                >
                  <div className="text-[#7bd46b]">
                    <span className="font-semibold">
                      Mohsen Dev
                    </span>
                  </div>

                  <div>Good morning!</div>

                  <div>Do you know what time it is?</div>
                </Gap>

                <Gap
                  messageId="chat-settings-preview-2"
                  side="right"
                  time="20:33"
                  status="read"
                  selectionMode={true}
                  messageTextSize={divide}
                  messageCornerSize={divide2}
                  bubbleClassName="max-w-[calc(100%_-_18px)]"
                >
                  It's morning in Tokyo
                </Gap>
              </div>
            ) : (
              <div className="flex h-full flex-col gap-[12px]">
                <Gap
                  messageId="chat-settings-preview-1"
                  side="left"
                  time="20:18"
                  selectionMode={true}
                  messageTextSize={divide}
                  messageCornerSize={divide2}
                  bubbleClassName="max-w-[calc(100%_-_18px)]"
                >
                  <div className="text-[#7bd46b]">
                    <span className="font-semibold">
                      Mohsen Dev
                    </span>
                  </div>

                  <div className="text-right">
                    صبح بخیر!
                  </div>

                  <div className="text-right">
                    میدونی ساعت چنده؟
                  </div>
                </Gap>

                <Gap
                  messageId="chat-settings-preview-2"
                  side="right"
                  time="20:33"
                  status="read"
                  selectionMode={true}
                  messageTextSize={divide}
                  messageCornerSize={divide2}
                  bubbleClassName="max-w-[calc(100%_-_18px)]"
                >
                  تو توکیو شبه!
                </Gap>
              </div>
            )}
          </div>

          {/* Wallpaper / Name Color */}

          <div
            className={`${panelBackgroundColor} h-[52px] w-full px-[20px] transition-colors duration-200 border-b border-white/6`}
          >
            {language == "english" ? (
              <div className="flex h-[52px] items-center">
                <div className="flex w-[43px] justify-start">
                  <FontAwesomeIcon
                    icon={faImage}
                    className={`text-[21px] ${accentTextClass}`}
                  />
                </div>

                <div className="flex-1">
                  <span
                    className={`text-[15.5px] font-medium ${accentTextClass}`}
                  >
                    Change Chat Wallpaper
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-row-reverse h-[52px] items-center ">
                <div className="flex flex-row-reverse w-[43px] justify-start">
                  <FontAwesomeIcon
                    icon={faImage}
                    className={`text-[21px] ${accentTextClass}`}
                  />
                </div>

                <div className="flex-1 text-right">
                  <span
                    className={`text-[15.5px] text-right font-medium ${accentTextClass}`}
                  >
                    تغییر پس زمینه مکالمه
                  </span>
                </div>
              </div>
            )}

            {language == "english" ? (
              <div
                className="ml-[43px] h-px"
                style={{
                  backgroundColor: dividerBackgroundColor,
                }}
              />
            ) : (
              <div
                className="mr-[43px] h-px"
                style={{
                  backgroundColor: dividerBackgroundColor,
                }}
              />
            )}
          </div>
        </div>

        {/* Color Theme */}

        <div
          className={`${panelBackgroundColor} mt-[14px] w-full overflow-hidden rounded-[15px] transition-colors duration-200 border-y border-white/6 shadow-lg`}
        >
          <div className="px-[20px] pt-[17px]">
            {language == "english" ? (
              <div
                className={`text-[15.5px] font-semibold ${accentTextClass}`}
              >
                Color theme
              </div>
            ) : (
              <div
                className={`text-[15.5px] text-right font-semibold ${accentTextClass}`}
              >
                تغییر تم
              </div>
            )}
          </div>

          {/* Theme List */}

          <div className="mt-[23px] w-full overflow-x-auto px-[20px] scrollbar-none">
            <div className="flex min-w-max gap-[11px] pb-[3px]">
              {themes
                .filter((themeOption) => themeOption.isDark === isDark)
                .map((themeOption) => {
                  const isSelected =
                    selectedTheme === themeOption.id;

                  return (
                    <div key={themeOption.id}>
                      {themeOption.isDark === true &&
                      isDark === true ? (
                        <button
                          type="button"
                          onClick={() =>
                            handleThemeChange(themeOption.id)
                          }
                          aria-label={`Theme ${themeOption.id}`}
                          style={
                            isSelected
                              ? { borderColor: accentColor }
                              : undefined
                          }
                          className={`group relative h-[126px] w-[88px] shrink-0 overflow-hidden rounded-[12px] bg-[#101218] p-[2px] transition-all duration-200 ${
                            isSelected
                              ? "scale-[1.01] shadow-[0_8px_22px_rgba(0,0,0,.28)] border-2"
                              : "ring-1 ring-white/[0.07] hover:-translate-y-[2px] hover:ring-white/[0.14]"
                          }`}
                        >
                          <div
                            className="relative h-full w-full overflow-hidden rounded-[10px]"
                            style={{
                              background: themeOption.bg,
                            }}
                          >
                            {/* Pattern */}

                            <div
                              className="absolute inset-0 opacity-50"
                              style={{
                                backgroundImage:
                                  themeOption.pattern,
                                backgroundSize: "20px 20px",
                              }}
                            />

                            {/* Soft Overlay */}

                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.08] via-transparent to-black/20" />

                            {/* Header */}

                            <div className="absolute left-0 right-0 top-0 flex h-[24px] items-center justify-between px-[7px]">
                              <div className="flex items-center gap-[3px]">
                                <span className="h-[3px] w-[3px] rounded-full bg-white/45" />
                                <span className="h-[3px] w-[3px] rounded-full bg-white/30" />
                                <span className="h-[3px] w-[3px] rounded-full bg-white/20" />
                              </div>

                              <div className="h-[4px] w-[20px] rounded-full bg-white/15" />
                            </div>

                            {/* Left Message */}

                            <div
                              className="absolute left-[7px] top-[43px] rounded-[7px] rounded-tl-[3px] px-[7px] py-[4px] shadow-[0_3px_8px_rgba(0,0,0,.12)]"
                              style={{
                                backgroundColor:
                                  themeOption.second,
                              }}
                            >
                              <div className="h-[3px] w-[26px] rounded-full bg-white/35" />
                              <div className="mt-[3px] h-[3px] w-[18px] rounded-full bg-white/20" />
                            </div>

                            {/* Right Message */}

                            <div
                              className="absolute right-[7px] top-[31px] rounded-[7px] rounded-tr-[3px] px-[7px] py-[5px] shadow-[0_3px_8px_rgba(0,0,0,.14)]"
                              style={{
                                backgroundColor:
                                  themeOption.accent,
                              }}
                            >
                              <div className="h-[3px] w-[25px] rounded-full bg-white/65" />
                              <div className="mt-[3px] h-[3px] w-[16px] rounded-full bg-white/35" />
                            </div>

                            {/* Small Right Message */}

                            <div
                              className="absolute right-[8px] top-[62px] rounded-[6px] rounded-tr-[2px] px-[6px] py-[4px]"
                              style={{
                                backgroundColor:
                                  themeOption.second,
                              }}
                            >
                              <div className="h-[3px] w-[16px] rounded-full bg-white/20" />
                            </div>

                            {/* Bottom Badge */}

                            {themeOption.id === 1 ? (
                              <div className="absolute bottom-[8px] left-1/2 flex h-[31px] w-[31px] -translate-x-1/2 rounded-full bg-radial-[at_50%_75%] rotate-180 from-[#092188]/30 via-[#092188]/80 to-[#092188] to-90%" />
                            ) : themeOption.id === 2 ? (
                              <div className="absolute bottom-[8px] left-1/2 flex h-[31px] w-[31px] -translate-x-1/2 rounded-full bg-radial-[at_50%_75%] from-[#880909]/30 via-[#880909]/80 to-[#880909] rotate-180 to-90%" />
                            ) : (
                              themeOption.id === 5 && (
                                <div className="absolute bottom-[8px] left-1/2 flex h-[31px] w-[31px] -translate-x-1/2 rounded-full bg-radial-[at_50%_75%] from-[#581c87]/30 via-[#581c87]/80 to-[#581c87] rotate-180 to-90%" />
                              )
                            )}

                            {/* Selected */}

                            {isSelected && (
                              <div
                                style={{
                                  backgroundColor: accentColor,
                                }}
                                className="absolute right-[6px] top-[6px] flex h-[19px] w-[19px] items-center justify-center rounded-full border border-white/30 text-[11px] font-bold text-[#151824] shadow-[0_3px_10px_rgba(0,0,0,.3)]"
                              >
                                ✓
                              </div>
                            )}

                            {/* Hover Highlight */}

                            <div className="pointer-events-none absolute inset-0 rounded-[10px] bg-white opacity-0 transition-opacity duration-200 group-hover:opacity-[0.045]" />
                          </div>
                        </button>
                      ) : themeOption.isDark === false &&
                        isDark === false ? (
                        <button
                          type="button"
                          onClick={() =>
                            handleThemeChange(themeOption.id)
                          }
                          aria-label={`Theme ${themeOption.id}`}
                          style={
                            isSelected
                              ? { borderColor: accentColor }
                              : undefined
                          }
                          className={`group relative h-[126px] w-[88px] shrink-0 overflow-hidden rounded-[12px] bg-[#101218] p-[2px] transition-all duration-200 ${
                            isSelected
                              ? "scale-[1.01] shadow-[0_8px_22px_rgba(0,0,0,.28)] border-2"
                              : "ring-1 ring-white/[0.07] hover:-translate-y-[2px] hover:ring-white/[0.14]"
                          }`}
                        >
                          <div
                            className="relative h-full w-full overflow-hidden rounded-[10px]"
                            style={{
                              background: themeOption.bg,
                            }}
                          >
                            {/* Pattern */}

                            <div
                              className="absolute inset-0 opacity-50"
                              style={{
                                backgroundImage:
                                  themeOption.pattern,
                                backgroundSize: "20px 20px",
                              }}
                            />

                            {/* Soft Overlay */}

                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/[0.08] via-transparent to-black/20" />

                            {/* Header */}

                            <div className="absolute left-0 right-0 top-0 flex h-[24px] items-center justify-between px-[7px]">
                              <div className="flex items-center gap-[3px]">
                                <span className="h-[3px] w-[3px] rounded-full bg-black/45" />
                                <span className="h-[3px] w-[3px] rounded-full bg-black/30" />
                                <span className="h-[3px] w-[3px] rounded-full bg-black/20" />
                              </div>

                              <div className="h-[4px] w-[20px] rounded-full bg-black/15" />
                            </div>

                            {/* Left Message */}

                            <div
                              className="absolute left-[7px] top-[43px] rounded-[7px] rounded-tl-[3px] px-[7px] py-[4px] shadow-[0_3px_8px_rgba(0,0,0,.12)]"
                              style={{
                                backgroundColor:
                                  themeOption.second,
                              }}
                            >
                              <div className="h-[3px] w-[26px] rounded-full bg-white/35" />
                              <div className="mt-[3px] h-[3px] w-[18px] rounded-full bg-white/20" />
                            </div>

                            {/* Right Message */}

                            <div
                              className="absolute right-[7px] top-[31px] rounded-[7px] rounded-tr-[3px] px-[7px] py-[5px] shadow-[0_3px_8px_rgba(0,0,0,.14)]"
                              style={{
                                backgroundColor:
                                  themeOption.accent,
                              }}
                            >
                              <div className="h-[3px] w-[25px] rounded-full bg-white/65" />
                              <div className="mt-[3px] h-[3px] w-[16px] rounded-full bg-white/35" />
                            </div>

                            {/* Small Right Message */}

                            <div
                              className="absolute right-[8px] top-[62px] rounded-[6px] rounded-tr-[2px] px-[6px] py-[4px]"
                              style={{
                                backgroundColor:
                                  themeOption.second,
                              }}
                            >
                              <div className="h-[3px] w-[16px] rounded-full bg-white/20" />
                            </div>

                            {/* Bottom Badge */}

                            {themeOption.id === 3 ? (
                              <div className="absolute bottom-[8px] left-1/2 flex h-[31px] w-[31px] -translate-x-1/2 rounded-full bg-radial-[at_50%_75%] from-cyan-50 via-cyan-300 to-cyan-500 rotate-180 to-90%" />
                            ) : themeOption.id === 4 ? (
                              <div className="absolute bottom-[8px] left-1/2 flex h-[31px] w-[31px] -translate-x-1/2 rounded-full bg-radial-[at_50%_75%] from-red-50 via-red-300 to-red-500 rotate-180 to-90%" />
                            ) : (
                              themeOption.id === 6 && (
                                <div className="absolute bottom-[8px] left-1/2 flex h-[31px] w-[31px] -translate-x-1/2 rounded-full bg-radial-[at_50%_75%] from-purple-50 via-purple-300 to-purple-500 rotate-180 to-90%" />
                              )
                            )}

                            {/* Selected */}

                            {isSelected && (
                              <div
                                style={{
                                  backgroundColor: accentColor,
                                }}
                                className="absolute right-[6px] top-[6px] flex h-[19px] w-[19px] items-center justify-center rounded-full border border-white/30 text-[11px] font-bold text-[#151824] shadow-[0_3px_10px_rgba(0,0,0,.3)]"
                              >
                                ✓
                              </div>
                            )}

                            {/* Hover Highlight */}

                            <div className="pointer-events-none absolute inset-0 rounded-[10px] bg-white opacity-0 transition-opacity duration-200 group-hover:opacity-[0.045]" />
                          </div>
                        </button>
                      ) : null}
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Switch to Day / Night Mode */}

          {language == "english" ? (
            <button
              type="button"
              onClick={handleDayMode}
              className="flex h-[59px] w-full items-center px-[20px] transition-colors duration-200"
            >
              <div className="flex w-[43px] shrink-0 justify-start">
                <SunMedium
                  size={27}
                  strokeWidth={1.8}
                  className={accentTextClass}
                />
              </div>

              <span
                className={`text-[15.5px] font-medium ${accentTextClass}`}
              >
                {isDayMode
                  ? "Switch to Night Mode"
                  : "Switch to Day Mode"}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleDayMode}
              className="flex flex-row-reverse h-[59px] w-full items-center px-[20px] transition-colors duration-200"
            >
              <div className="flex flex-row-reverse w-[43px] shrink-0">
                <SunMedium
                  size={27}
                  strokeWidth={1.8}
                  className={accentTextClass}
                />
              </div>

              <span
                className={`text-[15.5px] text-right font-medium ${accentTextClass}`}
              >
                {isDayMode
                  ? "تغییر به حالت شب"
                  : "تغییر به حالت روز"}
              </span>
            </button>
          )}

          {/* Divider */}

          {language == "english" ? (
            <div
              className="ml-[43px] h-px"
              style={{
                backgroundColor: dividerBackgroundColor,
              }}
            />
          ) : (
            <div
              className="mr-[55px] h-px"
              style={{
                backgroundColor: dividerBackgroundColor,
              }}
            />
          )}

          {/* Browse Themes */}

          {language == "english" ? (
            <button
              type="button"
              className="flex h-[59px] w-full items-center px-[20px] transition-colors duration-200"
            >
              <div className="flex w-[43px] shrink-0 justify-start">
                <Paintbrush
                  size={27}
                  strokeWidth={1.8}
                  className={accentTextClass}
                />
              </div>

              <span
                className={`text-[15.5px] font-medium ${accentTextClass}`}
              >
                Browse Themes
              </span>
            </button>
          ) : (
            <button
              type="button"
              className="flex flex-row-reverse h-[59px] w-full items-center px-[20px] transition-colors duration-200"
            >
              <div className="flex flex-row-reverse w-[43px] shrink-0 justify-start">
                <Paintbrush
                  size={27}
                  strokeWidth={1.8}
                  className={accentTextClass}
                />
              </div>

              <span
                className={`text-[15.5px] text-right font-medium ${accentTextClass}`}
              >
                مشاهده تم ها
              </span>
            </button>
          )}
        </div>

        {/* Message Corners */}

        <div
          className={`${panelBackgroundColor} mt-[14px] h-[98px] w-full rounded-[15px] px-[20px] pt-[15px] transition-colors duration-200 border-y border-white/6 shadow-lg`}
        >
          {language == "english" ? (
            <div
              className={`text-[15.5px] font-semibold ${accentTextClass}`}
            >
              Message corners
            </div>
          ) : (
            <div
              className={`text-[15.5px] text-right font-semibold ${accentTextClass}`}
            >
              میزان گرد بودن گوشه های پیام
            </div>
          )}

          <div className="mt-[22px] flex items-center gap-[14px]">
            <div className="relative h-[18px] min-w-0 flex-1">

              {/* Track */}

              <div
                className="
                  pointer-events-none
                  absolute
                  left-0
                  right-0
                  top-1/2
                  h-[3px]
                  -translate-y-1/2
                  rounded-full
                  bg-[#46495a]
                "
              />

              {/* Active Track */}

              <div
                className="
                  pointer-events-none
                  absolute
                  left-0
                  top-1/2
                  h-[3px]
                  -translate-y-1/2
                  rounded-full
                "
                style={{
                  width: `${sliderPercent2}%`,
                  backgroundColor: accentColor,
                }}
              />

              {/* Range */}

              <input
                type="range"
                min={MIN_CORNER_SIZE}
                max={MAX_CORNER_SIZE}
                step={1}
                value={divide2}
                onChange={handleCornerSizeChange}
                aria-label="Message corners size"
                aria-valuemin={MIN_CORNER_SIZE}
                aria-valuemax={MAX_CORNER_SIZE}
                aria-valuenow={divide2}
                aria-valuetext={`${divide2}px`}
                style={{
                  "--slider-accent": accentColor,
                }}
                className="
                  absolute
                  left-0
                  right-0
                  top-1/2
                  h-[18px]
                  w-full
                  -translate-y-1/2
                  cursor-pointer
                  appearance-none
                  bg-transparent
                  p-0

                  [&::-webkit-slider-runnable-track]:h-[3px]
                  [&::-webkit-slider-runnable-track]:rounded-full
                  [&::-webkit-slider-runnable-track]:bg-transparent

                  [&::-webkit-slider-thumb]:mt-[-4.5px]
                  [&::-webkit-slider-thumb]:h-[12px]
                  [&::-webkit-slider-thumb]:w-[12px]
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:border-0
                  [&::-webkit-slider-thumb]:bg-[var(--slider-accent)]

                  [&::-moz-range-track]:h-[3px]
                  [&::-moz-range-track]:rounded-full
                  [&::-moz-range-track]:bg-transparent

                  [&::-moz-range-thumb]:h-[12px]
                  [&::-moz-range-thumb]:w-[12px]
                  [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:bg-[var(--slider-accent)]
                "
              />
            </div>

            <span
              className={`w-[22px] select-none text-[15px] tabular-nums ${accentTextClass}`}
            >
              {divide2}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}