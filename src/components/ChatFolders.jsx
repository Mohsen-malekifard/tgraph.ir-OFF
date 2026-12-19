"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  ArrowLeft,
  Check,
  ChevronDown,
  EllipsisVertical,
  Grip,
  Link2,
  LockKeyhole,
  Pencil,
  Plus,
  SearchIcon,
  Trash2,
  X,
} from "lucide-react";

import { useTheme as useAppTheme } from "@/context/ThemeContext";

const FOLDER_STORAGE_KEY = "telegraph_chat_folders_v1";
const FOLDER_TAGS_STORAGE_KEY = "telegraph_chat_folder_tags_v1";

const DEFAULT_FOLDERS = [
  {
    id: "channels",
    name: "Channel🎉",
    includedTypes: ["channel"],
    includeUnread: false,
    excludeMuted: false,
    isShared: false,
  },
  {
    id: "provinces",
    name: "استان‌ها",
    includedTypes: ["group"],
    includeUnread: false,
    excludeMuted: false,
    isShared: true,
  },
  {
    id: "yellow",
    name: "Yellow",
    includedTypes: ["private"],
    includeUnread: false,
    excludeMuted: false,
    isShared: false,
  },
];

const CHAT_TYPES = [
  { id: "private", en: "Private chats", fa: "چت‌های خصوصی" },
  { id: "group", en: "Groups", fa: "گروه‌ها" },
  { id: "channel", en: "Channels", fa: "کانال‌ها" },
];

function createFolderId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `folder-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function normalizeFolder(folder, index) {
  if (!folder || typeof folder !== "object") {
    return null;
  }

  const name = String(folder.name || "").trim();

  if (!name) {
    return null;
  }

  const validTypes = Array.isArray(folder.includedTypes)
    ? folder.includedTypes.filter((type) =>
        CHAT_TYPES.some((item) => item.id === type)
      )
    : ["private", "group", "channel"];

  return {
    id: String(folder.id || `folder-${index}-${createFolderId()}`),
    name: name.slice(0, 32),
    includedTypes: validTypes,
    includeUnread: Boolean(folder.includeUnread),
    excludeMuted: Boolean(folder.excludeMuted),
    isShared: Boolean(folder.isShared),
  };
}

const initialDraft = {
  name: "",
  includedTypes: ["private", "group", "channel"],
  includeUnread: false,
  excludeMuted: false,
};

export default function ChatFolders({
  theme,
  isDark,
  language,
  setActiveA,
}) {
  const { back } = useAppTheme();

  const [folders, setFolders] = useState(DEFAULT_FOLDERS);
  const [isStorageReady, setIsStorageReady] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFolderMenu, setActiveFolderMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const [dialogMode, setDialogMode] = useState(null);
  const [editingFolderId, setEditingFolderId] = useState(null);
  const [draft, setDraft] = useState(initialDraft);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [showFolderTags, setShowFolderTags] = useState(false);
  const [toast, setToast] = useState("");

  const [draggingId, setDraggingId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);

  const dragStateRef = useRef(null);
  const toastTimerRef = useRef(null);
  const folderNameInputRef = useRef(null);

  const isEnglish = language === "english";
  const pageBackgroundColor = back[1];
  const panelBackgroundColor = back[2];
  const accentColor = "#A66AE8";
  const primaryTextClass = isDark ? "text-white" : "text-[#252525]";
  const secondaryTextClass = isDark ? "text-gray-500" : "text-gray-600";
  const dividerColor = isDark
    ? "border-black/50"
    : "border-black/10";

  const t = useCallback(
    (english, persian) => (isEnglish ? english : persian),
    [isEnglish]
  );

  const showToast = useCallback((message) => {
    setToast(message);

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = window.setTimeout(() => {
      setToast("");
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Restore and persist folders
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    try {
      const storedFolders = localStorage.getItem(FOLDER_STORAGE_KEY);
      const storedTags = localStorage.getItem(FOLDER_TAGS_STORAGE_KEY);

      if (storedFolders !== null) {
        const parsed = JSON.parse(storedFolders);

        if (Array.isArray(parsed)) {
          setFolders(
            parsed
              .map(normalizeFolder)
              .filter(Boolean)
          );
        }
      }

      if (storedTags !== null) {
        setShowFolderTags(storedTags === "true");
      }
    } catch {
      setFolders(DEFAULT_FOLDERS);
      setShowFolderTags(false);
    } finally {
      setIsStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isStorageReady) {
      return;
    }

    try {
      localStorage.setItem(
        FOLDER_STORAGE_KEY,
        JSON.stringify(folders)
      );
    } catch {
      showToast(
        t(
          "Could not save folder settings on this device.",
          "ذخیره تنظیمات پوشه‌ها در این دستگاه انجام نشد."
        )
      );
    }
  }, [folders, isStorageReady, showToast, t]);

  useEffect(() => {
    if (!isStorageReady) {
      return;
    }

    try {
      localStorage.setItem(
        FOLDER_TAGS_STORAGE_KEY,
        String(showFolderTags)
      );
    } catch {
      // Storage restrictions should not break the settings page.
    }
  }, [showFolderTags, isStorageReady]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!dialogMode) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      folderNameInputRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [dialogMode]);

  /*
  |--------------------------------------------------------------------------
  | Search and folder dialog
  |--------------------------------------------------------------------------
  */

  const filteredFolders = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    if (!query) {
      return folders;
    }

    return folders.filter((folder) =>
      folder.name.toLocaleLowerCase().includes(query)
    );
  }, [folders, search]);

  const openCreateDialog = useCallback(() => {
    setActiveFolderMenu(null);
    setIsMenuOpen(false);
    setEditingFolderId(null);
    setDraft({ ...initialDraft });
    setDialogMode("create");
  }, []);

  const openEditDialog = useCallback((folder) => {
    setActiveFolderMenu(null);
    setEditingFolderId(folder.id);
    setDraft({
      name: folder.name,
      includedTypes: [...folder.includedTypes],
      includeUnread: folder.includeUnread,
      excludeMuted: folder.excludeMuted,
    });
    setDialogMode("edit");
  }, []);

  const closeDialog = useCallback(() => {
    setDialogMode(null);
    setEditingFolderId(null);
    setDraft({ ...initialDraft });
  }, []);

  const toggleDraftType = useCallback((typeId) => {
    setDraft((previous) => {
      const exists = previous.includedTypes.includes(typeId);

      return {
        ...previous,
        includedTypes: exists
          ? previous.includedTypes.filter((item) => item !== typeId)
          : [...previous.includedTypes, typeId],
      };
    });
  }, []);

  const saveFolder = useCallback(
    (event) => {
      event.preventDefault();

      const name = draft.name.trim();

      if (!name) {
        showToast(
          t("Enter a folder name first.", "ابتدا نام پوشه را وارد کنید.")
        );
        folderNameInputRef.current?.focus();
        return;
      }

      if (draft.includedTypes.length === 0) {
        showToast(
          t(
            "Select at least one chat type.",
            "حداقل یک نوع مکالمه انتخاب کنید."
          )
        );
        return;
      }

      if (dialogMode === "edit" && editingFolderId) {
        setFolders((previous) =>
          previous.map((folder) =>
            folder.id === editingFolderId
              ? {
                  ...folder,
                  name: name.slice(0, 32),
                  includedTypes: [...draft.includedTypes],
                  includeUnread: draft.includeUnread,
                  excludeMuted: draft.excludeMuted,
                }
              : folder
          )
        );

        showToast(t("Folder updated.", "پوشه به‌روزرسانی شد."));
      } else {
        const newFolder = {
          id: createFolderId(),
          name: name.slice(0, 32),
          includedTypes: [...draft.includedTypes],
          includeUnread: draft.includeUnread,
          excludeMuted: draft.excludeMuted,
          isShared: false,
        };

        setFolders((previous) => [...previous, newFolder]);
        showToast(t("Folder created.", "پوشه ساخته شد."));
      }

      closeDialog();
    },
    [
      closeDialog,
      dialogMode,
      draft,
      editingFolderId,
      showToast,
      t,
    ]
  );

  const deleteFolder = useCallback(() => {
    if (!deleteTarget) {
      return;
    }

    setFolders((previous) =>
      previous.filter((folder) => folder.id !== deleteTarget)
    );

    setDeleteTarget(null);
    setActiveFolderMenu(null);
    showToast(t("Folder deleted.", "پوشه حذف شد."));
  }, [deleteTarget, showToast, t]);

  const resetFolders = useCallback(() => {
    setFolders(DEFAULT_FOLDERS.map((folder) => ({
      ...folder,
      includedTypes: [...folder.includedTypes],
    })));
    setIsMenuOpen(false);
    setActiveFolderMenu(null);
    setSearch("");
    showToast(
      t("Default folders restored.", "پوشه‌های پیش‌فرض بازیابی شدند.")
    );
  }, [showToast, t]);

  /*
  |--------------------------------------------------------------------------
  | Pointer-based drag and drop
  | Works with mouse, pen and touch without an extra dependency.
  |--------------------------------------------------------------------------
  */

  const reorderFolders = useCallback((sourceId, targetId) => {
    if (!sourceId || !targetId || sourceId === targetId) {
      return;
    }

    setFolders((previous) => {
      const sourceIndex = previous.findIndex(
        (folder) => folder.id === sourceId
      );
      const targetIndex = previous.findIndex(
        (folder) => folder.id === targetId
      );

      if (
        sourceIndex < 0 ||
        targetIndex < 0 ||
        sourceIndex === targetIndex
      ) {
        return previous;
      }

      const next = [...previous];
      const [movedFolder] = next.splice(sourceIndex, 1);
      next.splice(targetIndex, 0, movedFolder);

      return next;
    });
  }, []);

  const handleDragStart = useCallback((event, folderId) => {
    if (event.button !== undefined && event.button !== 0) {
      return;
    }

    event.preventDefault();

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is not available in every embedded browser.
    }

    dragStateRef.current = {
      id: folderId,
      pointerId: event.pointerId,
    };

    setDraggingId(folderId);
    setDragOverId(null);
    setActiveFolderMenu(null);
  }, []);

  const handleDragMove = useCallback((event) => {
    const dragState = dragStateRef.current;

    if (!dragState) {
      return;
    }

    const element = document.elementFromPoint(
      event.clientX,
      event.clientY
    );

    const row = element?.closest("[data-folder-id]");
    const targetId = row?.getAttribute("data-folder-id") || null;

    setDragOverId(
      targetId && targetId !== dragState.id
        ? targetId
        : null
    );
  }, []);

  const handleDragEnd = useCallback(
    (event) => {
      const dragState = dragStateRef.current;

      if (!dragState) {
        return;
      }

      const element = document.elementFromPoint(
        event.clientX,
        event.clientY
      );

      const row = element?.closest("[data-folder-id]");
      const targetId = row?.getAttribute("data-folder-id") || null;

      if (targetId) {
        reorderFolders(dragState.id, targetId);
      }

      dragStateRef.current = null;
      setDraggingId(null);
      setDragOverId(null);
    },
    [reorderFolders]
  );

  const handleDragCancel = useCallback(() => {
    dragStateRef.current = null;
    setDraggingId(null);
    setDragOverId(null);
  }, []);

  const moveFolderByKeyboard = useCallback((folderId, direction) => {
    setFolders((previous) => {
      const currentIndex = previous.findIndex(
        (folder) => folder.id === folderId
      );
      const nextIndex = currentIndex + direction;

      if (
        currentIndex < 0 ||
        nextIndex < 0 ||
        nextIndex >= previous.length
      ) {
        return previous;
      }

      const next = [...previous];
      [next[currentIndex], next[nextIndex]] = [
        next[nextIndex],
        next[currentIndex],
      ];

      return next;
    });
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Scroll and header actions
  |--------------------------------------------------------------------------
  */

  const handleScroll = (event) => {
    setIsScrolled(event.currentTarget.scrollTop > 10);
  };

  const handleBack = () => {
    setIsMenuOpen(false);
    setActiveFolderMenu(null);
    setActiveA?.("settings");
  };

  const handleSearchToggle = () => {
    setSearchOpen((previous) => {
      if (previous) {
        setSearch("");
      }
      return !previous;
    });
  };

  const handleCopyFolderName = async (folder) => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }

      await navigator.clipboard.writeText(folder.name);
      showToast(
        t(
          "Folder name copied. Invite links require server support.",
          "نام پوشه کپی شد؛ لینک دعوت به پشتیبانی سرور نیاز دارد."
        )
      );
    } catch {
      showToast(
        t(
          "Could not access the clipboard.",
          "دسترسی به کلیپ‌بورد ممکن نیست."
        )
      );
    }

    setActiveFolderMenu(null);
  };

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setActiveFolderMenu(null);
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
        scrollbar-none
        pb-[90px]
        transition-colors
        duration-200
      `}
    >
      {/* Header */}

      <div
        className={`
          fixed
          inset-x-0
          top-0
          w-full
          h-[110px]
          z-[40]
          flex
          items-center
          justify-between
          px-[15px]
          ${primaryTextClass}
        `}
      >
        {/* Layer 1: soft blur across the whole header */}
        <div
          aria-hidden="true"
          className={`
            pointer-events-none
            absolute
            inset-0
            backdrop-blur-[7px]
            transition-opacity
            duration-300
            ease-out
            ${isScrolled ? "opacity-100" : "opacity-0"}
          `}
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)",
          }}
        />

        {/* Layer 2: stronger blur at the top */}
        <div
          aria-hidden="true"
          className={`
            pointer-events-none
            absolute
            inset-0
            backdrop-blur-[3.5px]
            transition-opacity
            duration-300
            ease-out
            ${isScrolled ? "opacity-100" : "opacity-0"}
          `}
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 0%, #000 35%, transparent 75%)",
            maskImage:
              "linear-gradient(to bottom, #000 0%, #000 35%, transparent 75%)",
          }}
        />

        {/* Layer 3: theme gradient */}
        <div
          aria-hidden="true"
          className={`
            pointer-events-none
            absolute
            inset-0
            bg-linear-to-b
            transition-opacity
            duration-300
            ease-out
            ${
              isDark
                ? "from-[#000]/55 via-[#000]/20"
                : "from-[#ffffff]/55 via-[#ffffff]/20"
            }
            to-transparent
            ${isScrolled ? "opacity-100" : "opacity-0"}
          `}
        />

        {/* Back Button */}
        <button
          type="button"
          onClick={handleBack}
          aria-label={t("Back to settings", "بازگشت به تنظیمات")}
          className={`
            w-[40px]
            h-[40px]
            rounded-full
            ${isDark ? "bg-[#151515]" : "bg-[#edebeb]"}
            z-[50]
            top-[14px]
            left-[15px]
            absolute
            outline-1
            outline-white/10
            -outline-offset-1
            flex
            items-center
            justify-center
            ${primaryTextClass}
          `}
        >
          <ArrowLeft size={20} />
        </button>

        {/* Header Title */}
        <span
          className={`
            relative
            text-[17px]
            -mt-[41px]
            font-bold
            mx-auto
            ${primaryTextClass}
            transition-opacity
            duration-300
            ${isScrolled ? "opacity-100" : "opacity-0"}
          `}
        >
          {t("Chat Folders", "دسته‌بندی مکالمه‌ها")}
        </span>

        {/* Header Actions */}
        <div
          className={`
            ${
              isMenuOpen
                ? `min-w-[160px] h-auto px-[15px] py-[10px] rounded-2xl ${
                    isDark ? "bg-[#151515]" : "bg-[#edebeb]"
                  }`
                : `w-[85px] h-[40px] rounded-3xl ${
                    isDark ? "bg-[#151515]" : "bg-[#edebeb]"
                  }`
            }
            transition-all
            duration-100
            ease-in-out
            z-[50]
            top-[14px]
            right-[15px]
            absolute
            outline-1
            outline-white/10
            -outline-offset-1
            flex
            items-center
            justify-between
            px-[12.5px]
            ${primaryTextClass}
          `}
        >
          <button
            type="button"
            onClick={handleSearchToggle}
            aria-label={t("Search folders", "جست‌وجوی پوشه‌ها")}
            className={`${isMenuOpen ? "hidden" : ""} ${
              isDark ? "text-white/80" : "text-[#252525]"
            }`}
          >
            {searchOpen ? <X size={20} /> : <SearchIcon size={20} />}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            aria-label={t("More options", "گزینه‌های بیشتر")}
            aria-expanded={isMenuOpen}
            className={`${isMenuOpen ? "hidden" : ""} ${
              isDark ? "text-white/80" : "text-[#252525]"
            }`}
          >
            <EllipsisVertical size={20} />
          </button>

          {isMenuOpen && (
            <div className="flex w-full flex-col gap-[13px]">
              <button
                type="button"
                onClick={openCreateDialog}
                className={`flex items-center gap-[10px] text-[14px] ${primaryTextClass}`}
              >
                <Plus size={19} style={{ color: accentColor }} />
                <span>{t("Create folder", "ساخت پوشه")}</span>
              </button>

              <button
                type="button"
                onClick={resetFolders}
                className={`flex items-center gap-[10px] text-[14px] ${secondaryTextClass}`}
              >
                <ChevronDown size={18} />
                <span>{t("Restore defaults", "بازیابی پیش‌فرض‌ها")}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Header backdrop / close menus */}
      {(isMenuOpen || activeFolderMenu) && (
        <button
          type="button"
          onClick={closeAllMenus}
          aria-label={t("Close menu", "بستن منو")}
          className="fixed inset-0 z-[35] cursor-default"
        />
      )}

      {/* Search field */}
      {searchOpen && (
        <div className="fixed inset-x-0 top-[68px] z-[45] px-[15px]">
          <div
            className={`flex h-[42px] items-center gap-[12px] rounded-full px-[15px] ${
              isDark ? "bg-[#282828]" : "bg-[#f0eeee]"
            }`}
          >
            <SearchIcon size={18} className={secondaryTextClass} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("Search folders", "جست‌وجوی پوشه‌ها")}
              className={`w-full bg-transparent text-[14px] outline-none ${primaryTextClass} placeholder:text-gray-500`}
              dir="auto"
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="relative mt-[80px] w-full pb-[35px]">
        {/* Intro */}
        <div className="flex flex-col items-center px-[20px] pb-[29px] pt-[8px] text-center">
          <div
            aria-hidden="true"
            className="mb-[17px] select-none text-[92px] leading-[1.1]"
          >
            📂
          </div>

          <p
            className={`max-w-[850px] text-[15.5px] leading-[1.7] ${secondaryTextClass}`}
          >
            {t(
              "Create folders for different groups of chats and quickly switch between them.",
              "برای گروه‌های مختلف مکالمه پوشه بسازید و به‌سرعت بین آن‌ها جابه‌جا شوید."
            )}
          </p>
        </div>

        {/* Chat Folders Card */}
        <div
          className={`
            ${panelBackgroundColor}
            w-full
            overflow-visible
            rounded-[18px]
            px-[20px]
            pt-[22px]
            transition-colors
            duration-200
          `}
        >
          <h2
            className="mb-[14px] text-[17px] font-semibold"
            style={{ color: accentColor }}
          >
            {t("Chat Folders", "دسته‌بندی مکالمه‌ها")}
          </h2>

          {/* All Chats - fixed built-in folder */}
          <div
            className={`flex min-h-[76px] items-center gap-[27px] border-b ${dividerColor} px-[5px]`}
          >
            <span
              aria-hidden="true"
              className="flex h-[35px] w-[35px] shrink-0 items-center justify-center text-gray-500"
            >
              <Grip size={28} strokeWidth={2.2} />
            </span>

            <div className="flex min-w-0 flex-1 items-center">
              <span className={`truncate text-[19px] font-normal ${primaryTextClass}`}>
                {t("All Chats", "همه مکالمه‌ها")}
              </span>
            </div>
          </div>

          {/* Custom folders */}
          {filteredFolders.map((folder, index) => {
            const isDragging = draggingId === folder.id;
            const isDropTarget = dragOverId === folder.id;

            return (
              <div
                key={folder.id}
                data-folder-id={folder.id}
                className={`
                  relative
                  flex
                  min-h-[76px]
                  items-center
                  gap-[27px]
                  border-b
                  ${dividerColor}
                  px-[5px]
                  transition-[background,opacity,transform]
                  duration-150
                  ${isDragging ? "z-[10] opacity-45" : "opacity-100"}
                  ${isDropTarget ? "bg-[#A66AE8]/10" : ""}
                `}
              >
                {/* Drag handle */}
                <button
                  type="button"
                  aria-label={t(
                    `Reorder ${folder.name}. Use arrow keys to move.`,
                    `جابجایی ${folder.name}؛ برای جابه‌جایی از کلیدهای جهت‌دار استفاده کنید.`
                  )}
                  title={t("Drag to reorder", "برای مرتب‌سازی بکشید")}
                  onPointerDown={(event) =>
                    handleDragStart(event, folder.id)
                  }
                  onPointerMove={handleDragMove}
                  onPointerUp={handleDragEnd}
                  onPointerCancel={handleDragCancel}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowUp") {
                      event.preventDefault();
                      moveFolderByKeyboard(folder.id, -1);
                    }

                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      moveFolderByKeyboard(folder.id, 1);
                    }
                  }}
                  className="
                    flex
                    h-[38px]
                    w-[35px]
                    shrink-0
                    touch-none
                    cursor-grab
                    items-center
                    justify-center
                    text-gray-500
                    active:cursor-grabbing
                    active:text-[#A66AE8]
                  "
                >
                  <Grip size={28} strokeWidth={2.2} />
                </button>

                {/* Folder name */}
                <button
                  type="button"
                  onClick={() => openEditDialog(folder)}
                  className={`flex min-w-0 flex-1 items-center text-start ${primaryTextClass}`}
                >
                  <span className="truncate text-[19px] font-normal">
                    {folder.name}
                  </span>
                </button>

                {/* Shared-folder indicator */}
                {folder.isShared && (
                  <span
                    title={t(
                      "Folder link needs server support",
                      "لینک پوشه به پشتیبانی سرور نیاز دارد"
                    )}
                    className="flex h-[36px] w-[36px] shrink-0 items-center justify-center text-gray-500"
                  >
                    <Link2 size={29} strokeWidth={1.9} />
                  </span>
                )}

                {/* Folder menu */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveFolderMenu((previous) =>
                      previous === folder.id ? null : folder.id
                    )
                  }
                  aria-label={t("Folder options", "گزینه‌های پوشه")}
                  aria-expanded={activeFolderMenu === folder.id}
                  className="flex h-[40px] w-[28px] shrink-0 items-center justify-center text-gray-500 transition-colors hover:text-[#A66AE8]"
                >
                  <EllipsisVertical size={23} />
                </button>

                {activeFolderMenu === folder.id && (
                  <div
                    role="menu"
                    className={`
                      absolute
                      right-[8px]
                      top-[54px]
                      z-[60]
                      flex
                      w-[190px]
                      flex-col
                      gap-[3px]
                      rounded-[12px]
                      border
                      border-white/[0.08]
                      p-[6px]
                      shadow-[0_14px_36px_rgba(0,0,0,0.34)]
                      ${isDark ? "bg-[#242124]" : "bg-[#ffffff]"}
                    `}
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => openEditDialog(folder)}
                      className={`flex min-h-[42px] items-center gap-[10px] rounded-[9px] px-[10px] text-[14px] ${primaryTextClass} hover:bg-black/5`}
                    >
                      <Pencil size={17} />
                      <span>{t("Edit folder", "ویرایش پوشه")}</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleCopyFolderName(folder)}
                      className={`flex min-h-[42px] items-center gap-[10px] rounded-[9px] px-[10px] text-[14px] ${primaryTextClass} hover:bg-black/5`}
                    >
                      <Link2 size={17} />
                      <span>{t("Copy folder name", "کپی نام پوشه")}</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setActiveFolderMenu(null);
                        setDeleteTarget(folder.id);
                      }}
                      className="flex min-h-[42px] items-center gap-[10px] rounded-[9px] px-[10px] text-[14px] text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 size={17} />
                      <span>{t("Delete folder", "حذف پوشه")}</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {filteredFolders.length === 0 && search.trim() !== "" && (
            <div className={`px-[8px] py-[25px] text-center text-[14px] ${secondaryTextClass}`}>
              {t("No folders found.", "پوشه‌ای پیدا نشد.")}
            </div>
          )}

          {/* Create New Folder */}
          <button
            type="button"
            onClick={openCreateDialog}
            className="flex min-h-[76px] w-full items-center gap-[27px] px-[5px] text-start transition-opacity hover:opacity-80"
          >
            <span
              className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: accentColor }}
            >
              <Plus size={25} strokeWidth={2.5} />
            </span>

            <span
              className="text-[19px] font-normal"
              style={{ color: accentColor }}
            >
              {t("Create New Folder", "ساخت پوشه جدید")}
            </span>
          </button>
        </div>

        {/* Show Folder Tags */}
        <div
          className={`
            ${panelBackgroundColor}
            mt-[14px]
            flex
            min-h-[76px]
            w-full
            items-center
            justify-between
            rounded-[18px]
            px-[20px]
            transition-colors
            duration-200
          `}
        >
          <span className={`text-[18px] font-normal ${primaryTextClass}`}>
            {t("Show Folder Tags", "نمایش برچسب پوشه‌ها")}
          </span>

          <button
            type="button"
            disabled
            aria-disabled="true"
            aria-label={t(
              "Show Folder Tags is a premium feature",
              "نمایش برچسب پوشه‌ها قابلیت ویژه است"
            )}
            title={t("Premium feature", "قابلیت ویژه")}
            className="relative flex h-[36px] w-[72px] cursor-not-allowed items-center justify-center opacity-75"
          >
            <span className="absolute right-[0px] top-[7px] h-[22px] w-[54px] rounded-full bg-[#666666]" />
            <span className="absolute left-[0px] top-[1px] z-[1] flex h-[34px] w-[34px] items-center justify-center rounded-full border-[3px] border-[#666666] bg-[#181818] text-[#777777]">
              <LockKeyhole size={17} strokeWidth={2.5} />
            </span>
          </button>
        </div>

        <p className={`px-[15px] pt-[15px] text-[14px] leading-[1.7] ${secondaryTextClass}`}>
          {t("Subscribe to", "برای نمایش نام پوشه‌ها در فهرست مکالمه‌ها، اشتراک")}{" "}
          <span className="font-semibold" style={{ color: accentColor }}>
            Telegraph Premium
          </span>{" "}
          {t(
            "to display folder names for each chat in the chat list.",
            "تهیه کنید."
          )}
        </p>
      </div>

      {/* Create / Edit Folder Dialog */}
      {dialogMode && (
        <div
          onClick={closeDialog}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/65 px-[18px] py-[25px]"
        >
          <form
            onSubmit={saveFolder}
            onClick={(event) => event.stopPropagation()}
            dir={isEnglish ? "ltr" : "rtl"}
            className={`w-full max-w-[430px] max-h-[85vh] overflow-y-auto rounded-[18px] border border-white/[0.08] p-[20px] shadow-[0_22px_70px_rgba(0,0,0,0.42)] ${panelBackgroundColor}`}
          >
            <div className="mb-[18px] flex items-center justify-between gap-[12px]">
              <h3 className={`text-[18px] font-semibold ${primaryTextClass}`}>
                {dialogMode === "edit"
                  ? t("Edit Folder", "ویرایش پوشه")
                  : t("Create New Folder", "ساخت پوشه جدید")}
              </h3>

              <button
                type="button"
                onClick={closeDialog}
                aria-label={t("Close", "بستن")}
                className={`flex h-[34px] w-[34px] items-center justify-center rounded-full ${isDark ? "hover:bg-white/10" : "hover:bg-black/5"}`}
              >
                <X size={20} className={primaryTextClass} />
              </button>
            </div>

            <label className={`mb-[8px] block text-[13px] font-medium ${secondaryTextClass}`}>
              {t("Folder name", "نام پوشه")}
            </label>

            <input
              ref={folderNameInputRef}
              value={draft.name}
              onChange={(event) =>
                setDraft((previous) => ({
                  ...previous,
                  name: event.target.value,
                }))
              }
              maxLength={32}
              required
              dir="auto"
              placeholder={t("For example: Work", "مثلاً: کاری")}
              className={`mb-[18px] h-[48px] w-full rounded-[11px] border border-white/10 bg-black/5 px-[13px] text-[15px] outline-none focus:border-[#A66AE8] ${primaryTextClass} placeholder:text-gray-500`}
            />

            <div className="mb-[10px] flex items-center justify-between gap-[10px]">
              <span className={`text-[14px] font-semibold ${primaryTextClass}`}>
                {t("Include chats", "شامل مکالمه‌ها")}
              </span>
              <span className={`text-[11px] ${secondaryTextClass}`}>
                {t("Choose at least one", "حداقل یک مورد")}
              </span>
            </div>

            <div className="mb-[17px] flex flex-col gap-[8px]">
              {CHAT_TYPES.map((type) => {
                const checked = draft.includedTypes.includes(type.id);

                return (
                  <label
                    key={type.id}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-between rounded-[10px] px-[11px] ${isDark ? "bg-white/[0.045]" : "bg-black/[0.035]"}`}
                  >
                    <span className={`text-[14px] ${primaryTextClass}`}>
                      {t(type.en, type.fa)}
                    </span>

                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDraftType(type.id)}
                      className="h-[17px] w-[17px] accent-[#A66AE8]"
                    />
                  </label>
                );
              })}
            </div>

            <label className={`mb-[9px] flex min-h-[43px] cursor-pointer items-center justify-between rounded-[10px] px-[11px] ${isDark ? "bg-white/[0.045]" : "bg-black/[0.035]"}`}>
              <span className={`text-[14px] ${primaryTextClass}`}>
                {t("Only unread chats", "فقط مکالمه‌های نخوانده")}
              </span>
              <input
                type="checkbox"
                checked={draft.includeUnread}
                onChange={(event) =>
                  setDraft((previous) => ({
                    ...previous,
                    includeUnread: event.target.checked,
                  }))
                }
                className="h-[17px] w-[17px] accent-[#A66AE8]"
              />
            </label>

            <label className={`mb-[20px] flex min-h-[43px] cursor-pointer items-center justify-between rounded-[10px] px-[11px] ${isDark ? "bg-white/[0.045]" : "bg-black/[0.035]"}`}>
              <span className={`text-[14px] ${primaryTextClass}`}>
                {t("Exclude muted chats", "حذف مکالمه‌های بی‌صدا")}
              </span>
              <input
                type="checkbox"
                checked={draft.excludeMuted}
                onChange={(event) =>
                  setDraft((previous) => ({
                    ...previous,
                    excludeMuted: event.target.checked,
                  }))
                }
                className="h-[17px] w-[17px] accent-[#A66AE8]"
              />
            </label>

            <div className="flex items-center justify-end gap-[10px]">
              <button
                type="button"
                onClick={closeDialog}
                className={`rounded-full px-[15px] py-[9px] text-[14px] font-medium ${secondaryTextClass}`}
              >
                {t("Cancel", "انصراف")}
              </button>

              <button
                type="submit"
                className="flex items-center gap-[7px] rounded-full px-[17px] py-[9px] text-[14px] font-semibold text-white"
                style={{ backgroundColor: accentColor }}
              >
                <Check size={17} />
                {dialogMode === "edit"
                  ? t("Save changes", "ذخیره تغییرات")
                  : t("Create", "ایجاد")}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div
          onClick={() => setDeleteTarget(null)}
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/65 px-[20px]"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            dir={isEnglish ? "ltr" : "rtl"}
            className={`w-full max-w-[340px] rounded-[18px] border border-white/[0.08] p-[21px] shadow-[0_22px_70px_rgba(0,0,0,0.42)] ${panelBackgroundColor}`}
          >
            <h3 className={`text-[17px] font-semibold ${primaryTextClass}`}>
              {t("Delete folder?", "حذف پوشه؟")}
            </h3>

            <p className={`mt-[9px] text-[14px] leading-[1.7] ${secondaryTextClass}`}>
              {t(
                "This removes the folder and its saved filter settings from this device. Your chats will not be deleted.",
                "این کار پوشه و تنظیمات فیلتر آن را از این دستگاه حذف می‌کند؛ خود مکالمه‌ها حذف نمی‌شوند."
              )}
            </p>

            <div className="mt-[20px] flex justify-end gap-[10px]">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className={`rounded-full px-[14px] py-[8px] text-[14px] font-semibold ${secondaryTextClass}`}
              >
                {t("Cancel", "انصراف")}
              </button>

              <button
                type="button"
                onClick={deleteFolder}
                className="rounded-full px-[14px] py-[8px] text-[14px] font-semibold text-red-500"
              >
                {t("Delete", "حذف")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-[28px] left-1/2 z-[150] max-w-[calc(100%-32px)] -translate-x-1/2 rounded-full border border-white/10 bg-[#242124] px-[17px] py-[11px] text-center text-[13px] text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}

