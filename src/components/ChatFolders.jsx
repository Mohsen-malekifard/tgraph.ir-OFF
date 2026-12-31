"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ContactRound,
  FolderOpen,
  Grip,
  Link2,
  LockKeyhole,
  MessageCircle,
  MoreVertical,
  EllipsisVertical,
  Plus,
  Search,
  Smile,
  Users,
  UserRoundX,
  RadioTower,
  Bot,
  X,
  FolderPlus,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { CheckIcon } from "lucide-react";

const STORAGE_KEY = "telegraph_chat_folders_v1";
const FOLDERS_UPDATED_EVENT = "telegraph:chat-folders-updated";

const EMPTY_ARRAY = [];
const MAX_FOLDER_NAME_LENGTH = 12;
const MAX_SELECTED_CHATS = 100;

const FOLDER_COLORS = [
  { id: "blue", value: "#5ba9ee" },
  { id: "green", value: "#7ecb73" },
  { id: "orange", value: "#eeb45d" },
  { id: "coral", value: "#e78378" },
  { id: "purple", value: "#9188e8" },
  { id: "teal", value: "#50c4ba" },
  { id: "pink", value: "#df76a1" },
];

const FOLDER_EMOJIS = [
  "📁",
  "💬",
  "⭐",
  "❤️",
  "📚",
  "💼",
  "🎮",
  "🎵",
  "📰",
  "🔔",
];

const CHAT_TYPE_OPTIONS = [
  { key: "contacts", icon: ContactRound, color: "#9b70d8" },
  { key: "nonContacts", icon: UserRoundX, color: "#9b70d8" },
  { key: "groups", icon: Users, color: "#70c66b" },
  { key: "channels", icon: RadioTower, color: "#e8a64e" },
  { key: "bots", icon: Bot, color: "#df8272" },
];

const DEFAULT_FOLDER = {
  id: "",
  name: "",
  emoji: "",
  color: FOLDER_COLORS[4].value,
  includedTypes: [],
  excludedTypes: [],
  includedChats: [],
  excludedChats: [],
};

const HEADER_TRANSITION =
  "transition-[opacity,transform] duration-250 ease-out";

function createId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `folder_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function getChatType(chat) {
  const peer =
    chat?.user ||
    chat?.contact ||
    chat?.peer ||
    chat?.member ||
    chat?.otherUser ||
    chat?.targetUser ||
    chat?.data ||
    {};

  const rawType = String(
    chat?.type ||
      chat?.kind ||
      chat?.chatType ||
      chat?.category ||
      chat?.conversation?.type ||
      chat?.conversation?.category ||
      peer?.type ||
      ""
  ).toLowerCase();

  if (rawType.includes("noncontact")) return "nonContacts";
  if (rawType === "contact" || rawType === "contacts") return "contacts";

  if (chat?.isBot || peer?.isBot || rawType.includes("bot")) {
    return "bots";
  }

  if (
    chat?.isChannel ||
    peer?.isChannel ||
    rawType.includes("channel")
  ) {
    return "channels";
  }

  if (
    chat?.isGroup ||
    chat?.isSupergroup ||
    peer?.isGroup ||
    rawType.includes("group") ||
    rawType.includes("supergroup")
  ) {
    return "groups";
  }

  const contactFlag =
    chat?.isContact ??
    peer?.isContact ??
    chat?.savedContact ??
    peer?.savedContact;

  return contactFlag === false ? "nonContacts" : "contacts";
}

function normalizeChat(chat, index) {
  const peer =
    chat?.user ||
    chat?.contact ||
    chat?.peer ||
    chat?.member ||
    chat?.otherUser ||
    chat?.targetUser ||
    chat?.data ||
    chat ||
    {};

  const idValue =
    chat?.conversationId ??
    chat?.conversation?._id ??
    chat?.conversation?.id ??
    chat?.chatId ??
    chat?._id ??
    chat?.id ??
    peer?._id ??
    peer?.id ??
    peer?.userId ??
    chat?.phone ??
    `chat-${index}`;

  const name =
    chat?.title ||
    chat?.name ||
    chat?.fullName ||
    peer?.title ||
    peer?.name ||
    peer?.fullName ||
    [peer?.firstName, peer?.lastName].filter(Boolean).join(" ") ||
    peer?.username ||
    chat?.username ||
    chat?.phone ||
    "Unknown chat";

  const avatar =
    chat?.avatar ||
    chat?.photo ||
    chat?.profilePicture ||
    chat?.image ||
    peer?.avatar ||
    peer?.photo ||
    peer?.profilePicture ||
    peer?.image ||
    "";

  return {
    id: String(idValue),
    name: String(name),
    avatar: typeof avatar === "string" ? avatar : avatar?.url || "",
    type: getChatType(chat),
    username: peer?.username || chat?.username || "",
    phone: peer?.phone || chat?.phone || "",
  };
}

function getInitials(name) {
  const value = String(name || "").trim();
  return value ? [...value][0] : "?";
}

function getTypeLabel(type, isEnglish) {
  const labels = {
    contacts: isEnglish ? "Contacts" : "مخاطبین",
    nonContacts: isEnglish ? "Non-Contacts" : "غیرمخاطبین",
    groups: isEnglish ? "Groups" : "گروه‌ها",
    channels: isEnglish ? "Channels" : "کانال‌ها",
    bots: isEnglish ? "Bots" : "ربات‌ها",
  };

  return labels[type] || (isEnglish ? "Chats" : "گفت‌وگوها");
}

function sanitizeFolders(value) {
  if (!Array.isArray(value)) return [];

  return value
    .filter(
      (folder) =>
        folder &&
        typeof folder === "object" &&
        !Array.isArray(folder)
    )
    .map((folder) => ({
      ...DEFAULT_FOLDER,
      ...folder,
      id: String(folder.id || createId()),
      name: String(folder.name || "").slice(
        0,
        MAX_FOLDER_NAME_LENGTH
      ),
      emoji: String(folder.emoji || ""),
      color: String(folder.color || DEFAULT_FOLDER.color),
      includedTypes: Array.isArray(folder.includedTypes)
        ? folder.includedTypes
        : [],
      excludedTypes: Array.isArray(folder.excludedTypes)
        ? folder.excludedTypes
        : [],
      includedChats: Array.isArray(folder.includedChats)
        ? folder.includedChats.map(String)
        : [],
      excludedChats: Array.isArray(folder.excludedChats)
        ? folder.excludedChats.map(String)
        : [],
    }))
    .filter((folder) => folder.name.trim());
}

export default function ChatFolders({
  setActiveB,
  theme,
  isDark,
  language,
  isB,
  setIsS,
  setDes,
  availableChats = EMPTY_ARRAY,
  chats = EMPTY_ARRAY,
  conversations = EMPTY_ARRAY,
  contacts = EMPTY_ARRAY,
}) {
  const { back } = useTheme();

  const [folders, setFolders] = useState([]);
  const [isFoldersLoaded, setIsFoldersLoaded] = useState(false);

  const [view, setView] = useState("list");
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const [draft, setDraft] = useState(DEFAULT_FOLDER);
  const [editingId, setEditingId] = useState(null);
  const [pickerMode, setPickerMode] = useState("include");
  const [searchValue, setSearchValue] = useState("");

  // اسکرول هر صفحه مستقل است.
  const [isMainScrolled, setIsMainScrolled] = useState(false);
  const [isPanelScrolled, setIsPanelScrolled] = useState(false);
  const [isPickerScrolled, setIsPickerScrolled] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [folderMenuId, setFolderMenuId] = useState(null);
  const [emojiPickerOpen, setEmojiPickerOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [draggedFolderId, setDraggedFolderId] = useState(null);
  const [validationMessage, setValidationMessage] = useState("");

  const isEnglish = language === "english";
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
        : "#d93636";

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

  const mainTextClass = isDark
    ? "text-white"
    : "text-[#252525]";

  const grayTextClass = isDark
    ? "text-gray-500"
    : "text-gray-600";

  const mutedTextClass = isDark
    ? "text-white/45"
    : "text-black/45";

  const pageBackgroundColor =
    back?.[1] || (isDark ? "bg-black" : "bg-[#f5f5f5]");

  const panelBackgroundColor =
    back?.[2] || (isDark ? "bg-[#181818]" : "bg-white");

  const menuTextClass = isDark
    ? "text-white"
    : "text-[#252525]";

  const borderClass = isDark
    ? "border-white/[0.07]"
    : "border-black/[0.08]";

  const subtleBackgroundClass = isDark
    ? "bg-white/[0.055]"
    : "bg-black/[0.045]";

  const normalizedChats = useMemo(() => {
    const source =
      Array.isArray(availableChats) && availableChats.length
        ? availableChats
        : Array.isArray(chats) && chats.length
          ? chats
          : [
              ...(Array.isArray(conversations)
                ? conversations
                : []),
              ...(Array.isArray(contacts) ? contacts : []),
            ];

    const seen = new Set();

    return source
      .filter(Boolean)
      .map(normalizeChat)
      .filter((chat) => {
        if (seen.has(chat.id)) return false;

        seen.add(chat.id);
        return true;
      });
  }, [availableChats, chats, conversations, contacts]);

  const chatById = useMemo(
    () =>
      new Map(
        normalizedChats.map((chat) => [chat.id, chat])
      ),
    [normalizedChats]
  );

  const filteredChats = useMemo(() => {
    const query = searchValue.trim().toLocaleLowerCase();

    if (!query) return normalizedChats;

    return normalizedChats.filter((chat) =>
      [chat.name, chat.username, chat.phone]
        .filter(Boolean)
        .some((value) =>
          String(value).toLocaleLowerCase().includes(query)
        )
    );
  }, [normalizedChats, searchValue]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        setFolders(sanitizeFolders(JSON.parse(stored)));
      }
    } catch {
      setFolders([]);
    } finally {
      setIsFoldersLoaded(true);
    }
  }, []);

  // ذخیره و اطلاع‌رسانی فوری تغییرات پوشه‌ها به page.jsx
  useEffect(() => {
    if (!isFoldersLoaded) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(folders)
      );
    } catch {
      // Storage restrictions must not break the folders screen.
    }

    window.dispatchEvent(
      new CustomEvent(FOLDERS_UPDATED_EVENT, {
        detail: folders,
      })
    );
  }, [folders, isFoldersLoaded]);

  const handleMainScroll = (event) => {
    setIsMainScrolled(event.currentTarget.scrollTop > 10);
  };

  const handlePanelScroll = (event) => {
    setIsPanelScrolled(event.currentTarget.scrollTop > 10);
  };

  const handlePickerScroll = (event) => {
    setIsPickerScrolled(event.currentTarget.scrollTop > 10);
  };

  const updateDraft = (changes) => {
    setDraft((previous) => ({
      ...previous,
      ...changes,
    }));

    setValidationMessage("");
  };

  const startNewFolder = () => {
    setDraft({
      ...DEFAULT_FOLDER,
      id: createId(),
    });

    setEditingId(null);
    setValidationMessage("");
    setEmojiPickerOpen(false);
    setSearchValue("");
    setFolderMenuId(null);
    setIsMenuOpen(false);
    setIsPanelScrolled(false);

    setView("editor");
    setIsPanelOpen(true);
  };

  const startEditingFolder = (folder) => {
    setDraft({
      ...DEFAULT_FOLDER,
      ...folder,
      includedTypes: [...(folder.includedTypes || [])],
      excludedTypes: [...(folder.excludedTypes || [])],
      includedChats: [...(folder.includedChats || [])],
      excludedChats: [...(folder.excludedChats || [])],
    });

    setEditingId(folder.id);
    setValidationMessage("");
    setFolderMenuId(null);
    setEmojiPickerOpen(false);
    setSearchValue("");
    setIsPanelScrolled(false);

    setView("editor");
    setIsPanelOpen(true);
  };

  const saveDraft = () => {
    const cleanName = draft.name.trim();

    if (!cleanName) {
      setValidationMessage(
        isEnglish
          ? "Enter a folder name first."
          : "ابتدا نام پوشه را وارد کنید."
      );

      return false;
    }

    const savedFolder = {
      ...draft,
      id: draft.id || createId(),
      name: cleanName.slice(0, MAX_FOLDER_NAME_LENGTH),
      includedTypes: [
        ...new Set(draft.includedTypes || []),
      ],
      excludedTypes: [
        ...new Set(draft.excludedTypes || []),
      ],
      includedChats: [
        ...new Set(draft.includedChats || []),
      ],
      excludedChats: [
        ...new Set(draft.excludedChats || []),
      ],
    };

    setFolders((previous) => {
      const exists = previous.some(
        (folder) => folder.id === savedFolder.id
      );

      return exists
        ? previous.map((folder) =>
            folder.id === savedFolder.id
              ? savedFolder
              : folder
          )
        : [...previous, savedFolder];
    });

    setDraft(savedFolder);
    setEditingId(savedFolder.id);
    setValidationMessage("");
    setIsPanelOpen(false);

    return true;
  };

  const handleEditorBack = () => {
    setEmojiPickerOpen(false);

    if (draft.name.trim()) {
      saveDraft();
    } else {
      setIsPanelOpen(false);
    }
  };

  const handleBack = () => {
    if (view === "picker") {
      setSearchValue("");
      setIsPickerScrolled(false);
      setView("editor");
      return;
    }

    if (view === "editor") {
      handleEditorBack();
      return;
    }

    setIsMenuOpen(false);
    setFolderMenuId(null);
    setInviteOpen(false);

    if (typeof setDes === "function") {
      setDes(null);
    }

    if (typeof setIsS === "function") {
      setIsS(false);
    }

    if (typeof setActiveB === "function") {
      setActiveB("settings");
    }
  };

  const openChatPicker = () => {
    setPickerMode("include");
    setSearchValue("");
    setIsPickerScrolled(false);
    setView("picker");
  };

  const closeChatPicker = () => {
    setSearchValue("");
    setIsPickerScrolled(false);
    setView("editor");
  };

  const toggleChatType = (type) => {
    const field =
      pickerMode === "include"
        ? "includedTypes"
        : "excludedTypes";

    const current = draft[field] || [];

    const next = current.includes(type)
      ? current.filter((item) => item !== type)
      : [...current, type];

    updateDraft({
      [field]: next,
    });
  };

  const toggleChat = (chatId) => {
    const field =
      pickerMode === "include"
        ? "includedChats"
        : "excludedChats";

    const current = draft[field] || [];
    const isSelected = current.includes(chatId);

    if (
      !isSelected &&
      current.length >= MAX_SELECTED_CHATS
    ) {
      return;
    }

    updateDraft({
      [field]: isSelected
        ? current.filter((id) => id !== chatId)
        : [...current, chatId],
    });
  };

  const removeSelectedChat = (mode, chatId) => {
    const field =
      mode === "include"
        ? "includedChats"
        : "excludedChats";

    updateDraft({
      [field]: (draft[field] || []).filter(
        (id) => id !== chatId
      ),
    });
  };

  const removeSelectedType = (mode, type) => {
    const field =
      mode === "include"
        ? "includedTypes"
        : "excludedTypes";

    updateDraft({
      [field]: (draft[field] || []).filter(
        (item) => item !== type
      ),
    });
  };

  const confirmDeleteFolder = () => {
    if (!deleteTarget) return;

    const targetId = deleteTarget.id;

    setFolders((previous) =>
      previous.filter((folder) => folder.id !== targetId)
    );

    setDeleteTarget(null);
    setFolderMenuId(null);

    if (editingId === targetId) {
      setEditingId(null);
      setIsPanelOpen(false);
    }
  };

  const handleCreateInviteLink = () => {
    setInviteOpen(true);
  };

  const moveFolder = (targetId) => {
    if (
      !draggedFolderId ||
      draggedFolderId === targetId
    ) {
      return;
    }

    setFolders((previous) => {
      const next = [...previous];

      const fromIndex = next.findIndex(
        (folder) => folder.id === draggedFolderId
      );

      const toIndex = next.findIndex(
        (folder) => folder.id === targetId
      );

      if (fromIndex < 0 || toIndex < 0) {
        return previous;
      }

      const [moved] = next.splice(fromIndex, 1);

      next.splice(toIndex, 0, moved);

      return next;
    });

    setDraggedFolderId(null);
  };

  // پایان انیمیشن فقط روی محتوای صفحات کنترل می‌شود.
  const handlePanelTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "transform") return;

    if (!isPanelOpen) {
      setView("list");
      setSearchValue("");
      setEmojiPickerOpen(false);
    }
  };

  const renderAvatar = (
    chat,
    size = "h-[42px] w-[42px]"
  ) => (
    <div
      className={`${size} flex shrink-0 items-center justify-center overflow-hidden rounded-full text-[16px] font-semibold text-white`}
      style={{
        backgroundColor: chat.avatar
          ? "transparent"
          : "#777777",
        backgroundImage: chat.avatar
          ? `url("${chat.avatar}")`
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {!chat.avatar && getInitials(chat.name)}
    </div>
  );

  const renderSelectedEntries = (mode) => {
    const chatField =
      mode === "include"
        ? "includedChats"
        : "excludedChats";

    const typeField =
      mode === "include"
        ? "includedTypes"
        : "excludedTypes";

    const selectedIds = draft[chatField] || [];
    const selectedTypes = draft[typeField] || [];

    if (!selectedIds.length && !selectedTypes.length) {
      return null;
    }

    return (
      <div className={`mt-[7px] border-t ${borderClass}`}>
        {selectedTypes.map((type) => {
          const option = CHAT_TYPE_OPTIONS.find(
            (item) => item.key === type
          );

          const Icon = option?.icon || MessageCircle;

          return (
            <div
              key={`${mode}-type-${type}`}
              className={`flex min-h-[48px] items-center gap-[10px] border-b ${borderClass} py-[7px]`}
            >
              <div
                className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full text-white"
                style={{
                  backgroundColor:
                    option?.color || accentColor,
                }}
              >
                <Icon size={18} />
              </div>

              <span
                className={`min-w-0 flex-1 text-[14px] ${mainTextClass}`}
              >
                {getTypeLabel(type, isEnglish)}
              </span>

              <button
                type="button"
                onClick={() =>
                  removeSelectedType(mode, type)
                }
                aria-label={
                  isEnglish
                    ? "Remove chat type"
                    : "حذف نوع چت"
                }
                className={`rounded-full p-[7px] ${mutedTextClass} transition-colors hover:bg-white/10`}
              >
                <X size={16} />
              </button>
            </div>
          );
        })}

        {selectedIds.map((id) => {
          const chat = chatById.get(id) || {
            id,
            name: id,
            avatar: "",
            type: "contacts",
          };

          return (
            <div
              key={`${mode}-chat-${id}`}
              className={`flex min-h-[54px] items-center gap-[10px] border-b ${borderClass} py-[6px] last:border-b-0`}
            >
              {renderAvatar(chat, "h-[38px] w-[38px]")}

              <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                <span
                  className={`truncate text-[14px] ${mainTextClass}`}
                >
                  {chat.name}
                </span>

                <span
                  className={`text-[11px] ${grayTextClass}`}
                >
                  {getTypeLabel(chat.type, isEnglish)}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  removeSelectedChat(mode, id)
                }
                aria-label={
                  isEnglish
                    ? "Remove chat"
                    : "حذف چت"
                }
                className={`rounded-full p-[7px] ${mutedTextClass} transition-colors hover:bg-white/10`}
              >
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    );
  };

  const renderListView = () => (
    <div className="mt-[88px] px-[15px] pb-[22px]">
      <div className="mb-[17px] flex flex-col items-center px-[10px] pt-[12px] text-center">
        <div
          className={`mb-[13px] flex h-[82px] w-[82px] items-center justify-center rounded-[25px] ${subtleBackgroundClass}`}
        >
          <FolderOpen
            size={54}
            strokeWidth={1.5}
            className={accentTextClass}
          />
        </div>

        <p
          className={`max-w-[520px] text-[13px] leading-[22px] ${grayTextClass}`}
        >
          {isEnglish
            ? "Create folders for different groups of chats and quickly switch between them."
            : "برای گروه‌های مختلف گفت‌وگو پوشه بسازید و به‌سرعت بین آن‌ها جابه‌جا شوید."}
        </p>
      </div>

      <section
        className={`${panelBackgroundColor} overflow-hidden rounded-2xl px-[18px] py-[14px] border-y border-white/6 shadow-lg`}
      >
        <div
          className={`mb-[8px] text-[14px] font-semibold ${accentTextClass}`}
        >
          {isEnglish ? "Chat Folders" : "پوشه‌های چت"}
        </div>

        <div
          className={`flex min-h-[50px] items-center gap-[13px] border-b ${borderClass} px-[3px]`}
        >
          <Grip
            size={20}
            className="shrink-0 text-gray-500"
          />

          <div className="flex min-w-0 flex-1 items-center gap-[10px]">
            <MessageCircle
              size={19}
              className={mutedTextClass}
            />

            <span className={`text-[15px] ${mainTextClass}`}>
              {isEnglish
                ? "All Chats"
                : "همه گفت‌وگوها"}
            </span>
          </div>

          <span className={`text-[11px] ${grayTextClass}`}>
            {isEnglish ? "Default" : "پیش‌فرض"}
          </span>
        </div>

        {folders.map((folder) => (
          <div
            key={folder.id}
            draggable
            onDragStart={() =>
              setDraggedFolderId(folder.id)
            }
            onDragOver={(event) =>
              event.preventDefault()
            }
            onDrop={() => moveFolder(folder.id)}
            onDragEnd={() =>
              setDraggedFolderId(null)
            }
            onClick={() =>
              startEditingFolder(folder)
            }
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" ||
                event.key === " "
              ) {
                event.preventDefault();
                startEditingFolder(folder);
              }
            }}
            className={`group flex min-h-[59px] cursor-pointer items-center gap-[13px] border-b ${borderClass} px-[3px] transition-colors hover:bg-white/[0.035] ${
              draggedFolderId === folder.id
                ? "opacity-40"
                : ""
            }`}
          >
            <Grip
              size={20}
              className="shrink-0 cursor-grab text-gray-500"
            />

            <div className="flex min-w-0 flex-1 items-center gap-[10px]">
              <span
                className="flex h-[8px] w-[8px] shrink-0 rounded-full"
                style={{
                  backgroundColor:
                    folder.color || accentColor,
                }}
              />

              <span
                className={`truncate text-[15px] ${mainTextClass}`}
              >
                {folder.emoji
                  ? `${folder.name} ${folder.emoji}`
                  : folder.name}
              </span>
            </div>

            <span
              className={`hidden text-[11px] sm:block ${grayTextClass}`}
            >
              {(folder.includedChats?.length || 0) +
                (folder.includedTypes?.length || 0)}{" "}
              {isEnglish ? "filters" : "مورد"}
            </span>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();

                setFolderMenuId((current) =>
                  current === folder.id
                    ? null
                    : folder.id
                );
              }}
              aria-label={
                isEnglish
                  ? "Folder options"
                  : "گزینه‌های پوشه"
              }
              className={`relative z-[2] rounded-full p-[8px] ${mutedTextClass} transition-colors hover:bg-white/10`}
            >
              <MoreVertical size={18} />
            </button>

            {folderMenuId === folder.id && (
              <div
                onClick={(event) =>
                  event.stopPropagation()
                }
                className={`absolute ${
                  isEnglish
                    ? "right-[8px]"
                    : "left-[8px]"
                } top-[48px] z-[60] flex min-w-[145px] flex-col overflow-hidden rounded-xl py-[5px] shadow-xl ring-1 ring-black/10 ${panelBackgroundColor}`}
              >
                <button
                  type="button"
                  onClick={() =>
                    startEditingFolder(folder)
                  }
                  className={`px-[13px] py-[10px] text-start text-[13px] ${menuTextClass} hover:bg-white/10`}
                >
                  {isEnglish
                    ? "Edit Folder"
                    : "ویرایش پوشه"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDeleteTarget(folder);
                    setFolderMenuId(null);
                  }}
                  className="px-[13px] py-[10px] text-start text-[13px] text-red-400 hover:bg-white/10"
                >
                  {isEnglish
                    ? "Remove Folder"
                    : "حذف پوشه"}
                </button>
              </div>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={startNewFolder}
          className={`flex min-h-[48px] w-full items-center gap-[12px] px-[2px] pt-[5px] text-start transition-opacity hover:opacity-80 ${accentTextClass}`}
        >
          <span
            className="flex h-[23px] w-[23px] items-center justify-center rounded-full"
            style={{
              backgroundColor: accentColor,
            }}
          >
            <Plus size={17} className="text-white" />
          </span>

          <span className="text-[15px] font-medium">
            {isEnglish
              ? "Create New Folder"
              : "ساخت پوشه جدید"}
          </span>
        </button>
      </section>

      <section
        className={`${panelBackgroundColor} mt-[14px] flex min-h-[58px] items-center justify-between gap-[12px] rounded-2xl px-[18px] py-[12px] border-y border-white/6 shadow-lg`}
      >
        <div className="flex min-w-0 items-center gap-[9px]">
          <span className={`text-[14px] ${mainTextClass}`}>
            {isEnglish
              ? "Show Folder Tags"
              : "نمایش برچسب پوشه‌ها"}
          </span>

          <LockKeyhole
            size={15}
            className={grayTextClass}
          />
        </div>

        <button
          type="button"
          disabled
          aria-label={
            isEnglish
              ? "Folder tags require Premium"
              : "نمایش برچسب‌ها نیازمند پریمیوم است"
          }
          className={`relative h-[22px] w-[42px] shrink-0 cursor-not-allowed rounded-full ${
            isDark
              ? "bg-[#454545]"
              : "bg-[#c9c9c9]"
          }`}
        >
          <span
            className={`absolute top-[3px] ${
              isEnglish
                ? "left-[3px]"
                : "right-[3px]"
            } flex h-[16px] w-[16px] items-center justify-center rounded-full bg-white`}
          >
            <LockKeyhole
              size={9}
              className="text-gray-500"
            />
          </span>
        </button>
      </section>

      <p
        className={`px-[13px] pt-[9px] text-[11.5px] leading-[19px] ${grayTextClass}`}
      >
        {isEnglish
          ? "Subscribe to Telegraph Premium to display folder names beside each chat in the chat list."
          : "برای نمایش نام پوشه در کنار هر گفت‌وگو در فهرست چت‌ها، به اشتراک Telegraph Premium نیاز دارید."}
      </p>
    </div>
  );

  const renderEditorView = () => (
    <div
      className="mt-[88px] px-[15px] pb-[35px]"
      dir={isEnglish ? "ltr" : "rtl"}
    >
      <section
        className={`${panelBackgroundColor} rounded-2xl px-[18px] py-[14px] border-y border-white/6 shadow-lg`}
      >
        <div
          className={`mb-[8px] text-[13px] font-semibold ${accentTextClass}`}
        >
          {isEnglish ? "Folder name" : "نام پوشه"}
        </div>

        <div className="flex items-center gap-[10px]">
          <input
            type="text"
            value={draft.name}
            maxLength={MAX_FOLDER_NAME_LENGTH}
            onChange={(event) =>
              updateDraft({
                name: event.target.value,
              })
            }
            placeholder={
              isEnglish ? "Folder name" : "نام پوشه"
            }
            className={`min-w-0 flex-1 bg-transparent py-[5px] text-[16px] outline-none placeholder:text-gray-500 ${mainTextClass}`}
          />

          <span
            className={`shrink-0 text-[12px] ${grayTextClass}`}
          >
            {[...draft.name].length}/
            {MAX_FOLDER_NAME_LENGTH}
          </span>

          <button
            type="button"
            onClick={() =>
              setEmojiPickerOpen((value) => !value)
            }
            aria-label={
              isEnglish
                ? "Choose folder emoji"
                : "انتخاب ایموجی پوشه"
            }
            className={`rounded-full p-[5px] ${grayTextClass} hover:bg-white/10`}
          >
            <Smile size={21} />
          </button>
        </div>

        {emojiPickerOpen && (
          <div
            className={`mt-[10px] flex flex-wrap gap-[7px] border-t ${borderClass} pt-[10px]`}
          >
            <button
              type="button"
              onClick={() => {
                updateDraft({ emoji: "" });
                setEmojiPickerOpen(false);
              }}
              className={`flex h-[35px] w-[35px] items-center justify-center rounded-lg ${subtleBackgroundClass} text-[12px] ${mainTextClass}`}
            >
              <X size={15} />
            </button>

            {FOLDER_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  updateDraft({ emoji });
                  setEmojiPickerOpen(false);
                }}
                className={`flex h-[35px] w-[35px] items-center justify-center rounded-lg text-[20px] transition-colors hover:bg-white/10 ${
                  draft.emoji === emoji
                    ? "ring-1 ring-current"
                    : ""
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
      </section>

      <section
        className={`${panelBackgroundColor} mt-[14px] overflow-hidden rounded-2xl px-[18px] py-[14px] border-y border-white/6 shadow-lg`}
      >
        <div
          className={`mb-[7px] text-[13px] font-semibold ${accentTextClass}`}
        >
          {isEnglish
            ? "Included Chats"
            : "چت‌های اضافه‌شده"}
        </div>

        <button
          type="button"
          onClick={openChatPicker}
          className={`flex min-h-[48px] w-full items-center gap-[12px] text-start ${accentTextClass}`}
        >
          <MessageCircle
            size={22}
            strokeWidth={1.7}
          />

          <span className="text-[15px] font-medium">
            {isEnglish ? "Add Chats" : "افزودن چت‌ها"}
          </span>

          <Plus size={17} className="ms-auto" />
        </button>

        {renderSelectedEntries("include")}
      </section>

      <p
        className={`px-[13px] pt-[8px] text-[11.5px] leading-[19px] ${grayTextClass}`}
      >
        {isEnglish
          ? "Choose chats or chat types that will appear in this folder."
          : "چت‌ها یا نوع گفت‌وگوهایی را انتخاب کنید که در این پوشه نمایش داده می‌شوند."}
      </p>

      <section
        className={`${panelBackgroundColor} mt-[14px] rounded-2xl px-[18px] py-[14px] border-y border-white/6 shadow-lg`}
      >
        <div className="mb-[13px] flex items-center justify-between gap-[10px]">
          <div
            className={`text-[13px] font-semibold ${accentTextClass}`}
          >
            {isEnglish
              ? "Folder color in chat list"
              : "رنگ پوشه در فهرست چت‌ها"}
          </div>

          <span
            className={`text-[11px] ${grayTextClass}`}
          >
            {isEnglish
              ? "Premium expired"
              : "اشتراک پریمیوم منقضی شده"}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-[12px]">
          {FOLDER_COLORS.map((color) => (
            <button
              key={color.id}
              type="button"
              onClick={() =>
                updateDraft({
                  color: color.value,
                })
              }
              aria-label={`${
                isEnglish ? "Choose" : "انتخاب"
              } ${color.id}`}
              aria-pressed={
                draft.color === color.value
              }
              className={`flex h-[43px] w-[43px] items-center justify-center rounded-full transition-transform hover:scale-105 ${
                draft.color === color.value
                  ? "ring-2 ring-current ring-offset-[3px]"
                  : ""
              }`}
              style={{
                backgroundColor: color.value,
                color: isDark ? "#fff" : "#222",
                outlineOffset: "3px",
              }}
            >
              {draft.color === color.value && (
                <Check
                  size={18}
                  className="text-white drop-shadow"
                />
              )}
            </button>
          ))}

          <div className="relative flex h-[43px] w-[43px] items-center justify-center rounded-full border-2 border-double border-gray-400 bg-gray-500/20">
            <LockKeyhole
              size={18}
              className={grayTextClass}
            />
          </div>
        </div>
      </section>

      <p
        className={`px-[13px] pt-[8px] text-[11.5px] leading-[19px] ${grayTextClass}`}
      >
        {isEnglish
          ? "Choose a color for this folder tag."
          : "یک رنگ برای برچسب این پوشه انتخاب کنید."}
      </p>

      <section
        className={`${panelBackgroundColor} mt-[14px] rounded-2xl px-[18px] py-[14px] border-y border-white/6 shadow-lg`}
      >
        <div
          className={`mb-[9px] flex items-center gap-[8px] text-[13px] font-semibold ${accentTextClass}`}
        >
          <span>
            {isEnglish
              ? "Share folder"
              : "اشتراک‌گذاری پوشه"}
          </span>

          <span
            className="rounded-md px-[6px] py-[2px] text-[9px] font-bold text-white"
            style={{
              backgroundColor: accentColor,
            }}
          >
            NEW
          </span>
        </div>

        <button
          type="button"
          onClick={handleCreateInviteLink}
          className={`flex min-h-[42px] w-full items-center gap-[12px] text-start ${accentTextClass}`}
        >
          <Link2 size={22} />

          <span className="text-[15px]">
            {isEnglish
              ? "Create an Invite Link"
              : "ساخت پیوند دعوت"}
          </span>
        </button>
      </section>

      <p
        className={`px-[13px] pt-[8px] text-[11.5px] leading-[19px] ${grayTextClass}`}
      >
        {isEnglish
          ? "Share access to selected groups and channels with others."
          : "با این قابلیت می‌توانید دسترسی به گروه‌ها و کانال‌های انتخاب‌شده را با دیگران به اشتراک بگذارید."}
      </p>

      {validationMessage && (
        <p className="px-[12px] pt-[12px] text-[12px] text-red-400">
          {validationMessage}
        </p>
      )}

      {editingId && (
        <button
          type="button"
          onClick={() => setDeleteTarget(draft)}
          className="mt-[22px] flex min-h-[54px] w-full items-center rounded-2xl px-[18px] text-start text-[15px] text-[#e27688] transition-colors hover:bg-red-500/10"
          style={{
            backgroundColor: isDark
              ? "#181818"
              : "#ffffff",
          }}
        >
          {isEnglish
            ? "Remove Folder"
            : "حذف پوشه"}
        </button>
      )}
    </div>
  );

  const renderPickerContent = () => {
    const selectedTypeField =
      pickerMode === "include"
        ? "includedTypes"
        : "excludedTypes";

    const selectedChatField =
      pickerMode === "include"
        ? "includedChats"
        : "excludedChats";

    const selectedTypes = draft[selectedTypeField] || [];
    const selectedChats = draft[selectedChatField] || [];

    return (
      <div
        className="px-[15px] pb-[30px] pt-[120px]"
        dir={isEnglish ? "ltr" : "rtl"}
      >
        {/* Search */}
        <div
          className={`mb-[22px] flex h-[54px] items-center gap-[11px] rounded-2xl border ${borderClass} px-[15px] shadow-sm transition-all focus-within:ring-2`}
          style={{
            backgroundColor: isDark
              ? "rgba(255,255,255,0.045)"
              : "#ffffff",
            "--tw-ring-color": `${accentColor}55`,
          }}
        >
          <Search
            size={20}
            className={grayTextClass}
          />

          <input
            type="search"
            value={searchValue}
            onChange={(event) =>
              setSearchValue(event.target.value)
            }
            placeholder={
              isEnglish
                ? "Search people, groups and channels..."
                : "جست‌وجوی افراد، گروه‌ها و کانال‌ها..."
            }
            className={`min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-gray-500 ${mainTextClass}`}
            autoFocus={view === "picker"}
          />

          {searchValue && (
            <button
              type="button"
              onClick={() => setSearchValue("")}
              aria-label={
                isEnglish
                  ? "Clear search"
                  : "پاک کردن جست‌وجو"
              }
              className={`flex h-[28px] w-[28px] items-center justify-center rounded-full ${subtleBackgroundClass} ${grayTextClass}`}
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Chat types */}
        <div className="mb-[22px]">
          <div className="mb-[10px] flex items-center justify-between px-[3px]">
            <div className="flex flex-col gap-[3px]">
              <span
                className={`text-[14px] font-semibold ${mainTextClass}`}
              >
                {isEnglish ? "Chat types" : "نوع گفت‌وگو"}
              </span>

              <span
                className={`text-[11px] ${grayTextClass}`}
              >
                {isEnglish
                  ? "Choose the types to include"
                  : "نوع گفت‌وگوهای موردنظر را انتخاب کنید"}
              </span>
            </div>

            {selectedTypes.length > 0 && (
              <span
                className="rounded-full px-[10px] py-[5px] text-[11px] font-semibold"
                style={{
                  color: accentColor,
                  backgroundColor: `${accentColor}18`,
                }}
              >
                {selectedTypes.length}{" "}
                {isEnglish ? "selected" : "انتخاب‌شده"}
              </span>
            )}
          </div>

          <section
            className={`${panelBackgroundColor} overflow-hidden rounded-2xl border ${borderClass} px-[13px] shadow-sm`}
          >
            {CHAT_TYPE_OPTIONS.map((option, index) => {
              const Icon = option.icon;
              const selected = selectedTypes.includes(
                option.key
              );

              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() =>
                    toggleChatType(option.key)
                  }
                  aria-pressed={selected}
                  className={`flex min-h-[61px] w-full items-center gap-[12px] text-start transition-colors ${
                    index !== CHAT_TYPE_OPTIONS.length - 1
                      ? `border-b ${borderClass}`
                      : ""
                  }`}
                  style={{
                    backgroundColor: selected
                      ? `${accentColor}0c`
                      : "transparent",
                  }}
                >
                  <span
                    className="flex h-[39px] w-[39px] shrink-0 items-center justify-center rounded-[13px] text-white shadow-sm"
                    style={{
                      backgroundColor: option.color,
                    }}
                  >
                    <Icon size={19} />
                  </span>

                  <span
                    className={`min-w-0 flex-1 text-[14px] font-medium ${mainTextClass}`}
                  >
                    {getTypeLabel(
                      option.key,
                      isEnglish
                    )}
                  </span>

                  <span
                    className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border transition-all ${
                      selected
                        ? "border-transparent text-white"
                        : isDark
                          ? "border-white/20 text-transparent"
                          : "border-black/15 text-transparent"
                    }`}
                    style={
                      selected
                        ? {
                            backgroundColor: accentColor,
                          }
                        : undefined
                    }
                  >
                    <Check
                      size={13}
                      strokeWidth={3}
                    />
                  </span>
                </button>
              );
            })}
          </section>
        </div>

        {/* Chats */}
        <div>
          <div className="mb-[10px] flex items-center justify-between px-[3px]">
            <div className="flex flex-col gap-[3px]">
              <span
                className={`text-[14px] font-semibold ${mainTextClass}`}
              >
                {isEnglish ? "Chats" : "گفت‌وگوها"}
              </span>

              <span
                className={`text-[11px] ${grayTextClass}`}
              >
                {isEnglish
                  ? "Select up to 100 chats"
                  : "حداکثر ۱۰۰ گفت‌وگو انتخاب کنید"}
              </span>
            </div>

            <span
              className="rounded-full px-[10px] py-[5px] text-[11px] font-semibold tabular-nums"
              style={{
                color: accentColor,
                backgroundColor: `${accentColor}18`,
              }}
            >
              {selectedChats.length}/{MAX_SELECTED_CHATS}
            </span>
          </div>

          <section
            className={`${panelBackgroundColor} overflow-hidden rounded-2xl border ${borderClass} px-[13px] shadow-sm`}
          >
            {filteredChats.length ? (
              filteredChats.map((chat, index) => {
                const selected = selectedChats.includes(
                  chat.id
                );

                const isLimitReached =
                  !selected &&
                  selectedChats.length >=
                    MAX_SELECTED_CHATS;

                return (
                  <button
                    key={chat.id}
                    type="button"
                    disabled={isLimitReached}
                    aria-pressed={selected}
                    onClick={() =>
                      toggleChat(chat.id)
                    }
                    className={`flex min-h-[68px] w-full items-center gap-[12px] text-start transition-colors ${
                      index !== filteredChats.length - 1
                        ? `border-b ${borderClass}`
                        : ""
                    } ${
                      isLimitReached
                        ? "cursor-not-allowed opacity-35"
                        : "hover:bg-white/[0.035] active:bg-white/[0.06]"
                    }`}
                    style={{
                      backgroundColor: selected
                        ? `${accentColor}0c`
                        : "transparent",
                    }}
                  >
                    {renderAvatar(
                      chat,
                      "h-[44px] w-[44px]"
                    )}

                    <span className="flex min-w-0 flex-1 flex-col gap-[4px]">
                      <span
                        className={`truncate text-[14px] font-medium ${mainTextClass}`}
                      >
                        {chat.name}
                      </span>

                      <span
                        className={`truncate text-[11px] ${grayTextClass}`}
                      >
                        {getTypeLabel(
                          chat.type,
                          isEnglish
                        )}
                        {chat.username
                          ? ` · @${chat.username}`
                          : chat.phone
                            ? ` · ${chat.phone}`
                            : ""}
                      </span>
                    </span>

                    <span
                      className={`flex h-[23px] w-[23px] shrink-0 items-center justify-center rounded-full border transition-all ${
                        selected
                          ? "border-transparent text-white"
                          : isDark
                            ? "border-white/20 text-transparent"
                            : "border-black/15 text-transparent"
                      }`}
                      style={
                        selected
                          ? {
                              backgroundColor: accentColor,
                            }
                          : undefined
                      }
                    >
                      <Check
                        size={14}
                        strokeWidth={3}
                      />
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="flex min-h-[190px] flex-col items-center justify-center px-[20px] text-center">
                <div
                  className={`mb-[12px] flex h-[55px] w-[55px] items-center justify-center rounded-2xl ${subtleBackgroundClass}`}
                >
                  <Search
                    size={25}
                    className={grayTextClass}
                  />
                </div>

                <p
                  className={`text-[14px] font-medium ${mainTextClass}`}
                >
                  {normalizedChats.length
                    ? isEnglish
                      ? "No chats found"
                      : "گفت‌وگویی پیدا نشد"
                    : isEnglish
                      ? "No chat data available"
                      : "اطلاعات گفت‌وگوها در دسترس نیست"}
                </p>

                <p
                  className={`mt-[6px] max-w-[260px] text-[11px] leading-[19px] ${grayTextClass}`}
                >
                  {normalizedChats.length
                    ? isEnglish
                      ? "Try another name, username or phone number."
                      : "نام، نام کاربری یا شماره دیگری را جست‌وجو کنید."
                    : isEnglish
                      ? "Pass your conversations or contacts through the availableChats prop."
                      : "آرایه گفت‌وگوها یا مخاطبین را از طریق prop به نام availableChats ارسال کنید."}
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    );
  };

  const editorTitle = editingId
    ? draft.name ||
      (isEnglish ? "Edit Folder" : "ویرایش پوشه")
    : isEnglish
      ? "New Folder"
      : "پوشه جدید";

  const pickerTitle =
    pickerMode === "include"
      ? isEnglish
        ? "Add Chats"
        : "افزودن چت‌ها"
      : isEnglish
        ? "Exclude Chats"
        : "چت‌های مستثنا";

  const isEditorView = view === "editor";
  const isPickerView = view === "picker";

  // وضعیت فعال هدر مستقل از موقعیت صفحات است.
  const isEditorHeaderActive =
    isPanelOpen && isEditorView;

  const isPickerHeaderActive =
    isPanelOpen && isPickerView;

  const activeHeaderScrolled =
    isPickerView
      ? isPickerScrolled
      : isPanelScrolled;

  const headerControlClass = (active) =>
    `absolute z-[50] flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full ${HEADER_TRANSITION} ${
      active
        ? "pointer-events-auto scale-100 opacity-100"
        : "pointer-events-none scale-[0.72] opacity-0"
    }`;

  // هدر مستقل از صفحات متحرک است و هیچ translateX نمی‌گیرد.
  const renderPanelHeader = () => (
    <header
      className={`absolute left-0 right-0 top-0 z-[50] flex h-[110px] items-center justify-between px-[15px] ${mainTextClass}`}
    >
      {/* Main blur */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 backdrop-blur-[7px] transition-opacity duration-300 ease-out ${
          activeHeaderScrolled && isPanelOpen
            ? "opacity-100"
            : "opacity-0"
        }`}
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 50%, transparent 100%)",
        }}
      />

      {/* Secondary blur */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 backdrop-blur-[3.5px] transition-opacity duration-300 ease-out ${
          activeHeaderScrolled && isPanelOpen
            ? "opacity-100"
            : "opacity-0"
        }`}
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, #000 35%, transparent 75%)",
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000 35%, transparent 75%)",
        }}
      />

      {/* Gradient */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-linear-to-b transition-opacity duration-300 ease-out ${
          isDark
            ? "from-[#000]/55 via-[#000]/20"
            : "from-[#ffffff]/55 via-[#ffffff]/20"
        } to-transparent ${
          activeHeaderScrolled && isPanelOpen
            ? "opacity-100"
            : "opacity-0"
        }`}
      />

      {/* Editor back icon */}
      <button
        type="button"
        onClick={handleBack}
        disabled={!isEditorHeaderActive}
        aria-hidden={!isEditorHeaderActive}
        aria-label={
          isEnglish
            ? "Back"
            : "بازگشت"
        }
        tabIndex={isEditorHeaderActive ? 0 : -1}
        className={`${headerControlClass(isEditorHeaderActive)} w-[50px]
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
              justify-center shadow-lg`}
      >
        <X
          size={22.5}
        />
      </button>

      {/* Picker back icon */}
      <button
        type="button"
        onClick={handleBack}
        disabled={!isPickerHeaderActive}
        aria-hidden={!isPickerHeaderActive}
        aria-label={
          isEnglish
            ? "Back"
            : "بازگشت"
        }
        tabIndex={isPickerHeaderActive ? 0 : -1}
        className={`${headerControlClass(isPickerHeaderActive)} w-[50px]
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
              justify-center shadow-lg`}
      >
        <X
          size={22.5}
        />
      </button>

      {/* Editor title */}
      <div
        className={`absolute left-1/2 -mt-[41px] flex h-[25px] w-[calc(100%-145px)] -translate-x-1/2 items-center justify-center ${HEADER_TRANSITION} ${
          isEditorHeaderActive
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-[0.85] opacity-0"
        }`}
      >
        <span className="max-w-full truncate text-center text-[17px] font-bold">
          {editorTitle}
        </span>
      </div>

      {/* Picker title */}
      <div
        className={`absolute left-1/2 -mt-[41px] flex h-[25px] w-[calc(100%-145px)] -translate-x-1/2 items-center justify-center ${HEADER_TRANSITION} ${
          isPickerHeaderActive
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-[0.85] opacity-0"
        }`}
      >
        <span className="max-w-full truncate text-center text-[17px] font-bold">
          {pickerTitle}
        </span>
      </div>

      {/* Editor save icon */}
      <button
        type="button"
        onClick={saveDraft}
        disabled={!isEditorHeaderActive}
        aria-hidden={!isEditorHeaderActive}
        aria-label={
          isEnglish
            ? "Save folder"
            : "ذخیره پوشه"
        }
        tabIndex={isEditorHeaderActive ? 0 : -1}
        className={`${headerControlClass(isEditorHeaderActive)} 
              transition-all
              duration-250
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
              justify-center shadow-lg`}
      >
        <CheckIcon size={22.5} />
      </button>

      {/* Picker confirm icon */}
      <button
        type="button"
        onClick={closeChatPicker}
        disabled={!isPickerHeaderActive}
        aria-hidden={!isPickerHeaderActive}
        aria-label={
          isEnglish
            ? "Done"
            : "تأیید"
        }
        tabIndex={isPickerHeaderActive ? 0 : -1}
        className={`${headerControlClass(isPickerHeaderActive)} transition-all
              duration-250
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
              justify-center shadow-lg`}
      >
        <CheckIcon size={22.5} />
      </button>
    </header>
  );

  return (
    <div
      className={`relative h-screen w-full min-w-0 max-w-full overflow-hidden ${pageBackgroundColor}`}
    >
      {/* Main page header */}
      <header
        className={`absolute left-0 right-0 top-0 z-[40] flex h-[110px] items-center justify-between px-[15px] ${
          isB
            ? "w-full min-md:w-2/3"
            : "w-full"
        } ${mainTextClass}`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 backdrop-blur-[7px] transition-opacity duration-300 ease-out ${
            isMainScrolled ? "opacity-100" : "opacity-0"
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
            isMainScrolled ? "opacity-100" : "opacity-0"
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
          } to-transparent ${
            isMainScrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        <button
          type="button"
          onClick={() => setDes(null)}
          aria-label={
            isEnglish
              ? "Back"
              : "بازگشت"
          }
          className={`
              w-[50px]
              h-[50px]
              rounded-full
              ${isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"}
              z-[10]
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
        </button>

        <span className="relative mx-auto -mt-[41px] max-w-[calc(100%-145px)] truncate text-center text-[17px] font-bold">
          {isEnglish
            ? "Chat Folders"
            : "پوشه‌های چت"}
        </span>

        <div
          className={`
            ${
              isMenuOpen
                ? `pl-[12.5px] pr-[20px] py-[15px] rounded-2xl ${
                    isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"
                  }`
                : `rounded-3xl ${
                    isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"
                  }`
            }
            transition-all
            duration-300
            overflow-hidden
            ease-[cubic-bezier(0.16,1,0.3,1)]
            z-[100]
            top-[14px]
            right-[15px]
            fixed
            border-y border-white/6
            flex
            items-center
            justify-between shadow-lg
            px-[13.5px] ${isMenuOpen ? "w-[260px] h-auto" : "w-[50px] h-[50px]"}
          `}
        >
          {!isMenuOpen && (
            <span
              onClick={() => setIsMenuOpen(true)}
              className={`
                transition-all
                duration-300
                cursor-pointer
                ${isMenuOpen ? "opacity-0" : "opacity-100"}
              `}
            >
              <EllipsisVertical size={22} />
            </span>
          )}

          <div className={`overflow-hidden text-nowrap flex flex-col gap-[27px] font-normal text-[17px] ml-[7px] transition-all duration-750 w-full ${isMenuOpen ? "opacity-100" : "opacity-0"}`}>
            <div
              onClick={startNewFolder}
              className="
                flex items-center
                gap-[19px]
                w-full
              "
            >
              <FolderPlus size={22.5} />

              <span className="tracking-wide">
                ساخت پوشه جدید
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main page scroll content */}
      <div
        onScroll={handleMainScroll}
        className={`absolute inset-0 z-[1] h-screen w-full overflow-x-hidden overflow-y-auto scrollbar-none overscroll-contain pb-[30px] transition-colors duration-200 ${pageBackgroundColor}`}
      >
        {renderListView()}
      </div>

      {/* Main header menu backdrop */}
      {isMenuOpen && (
        <button
          type="button"
          aria-label={
            isEnglish
              ? "Close menu"
              : "بستن منو"
          }
          onClick={() => setIsMenuOpen(false)}
          className={`${isDark ? "bg-black/17" : "bg-black/3"} fixed inset-0 z-[35] cursor-default`}
        />
      )}

      {/*
        Main create/edit panel

        نکته اصلی:
        این والد دیگر transform یا translateX ندارد.
        فقط opacity آن تغییر می‌کند؛ بنابراین موقعیت هدر ثابت می‌ماند.
      */}
      <div
        aria-hidden={!isPanelOpen}
        className={`
          fixed
          inset-0
          z-[70]
          h-screen
          w-full
          overflow-hidden
          transition-opacity
          duration-200
          ease-out
          ${
            isPanelOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }
        `}
      >
        <div
          className={`relative h-screen w-full overflow-hidden ${pageBackgroundColor}`}
        >
          {/* Editor content */}
          <div
            onTransitionEnd={handlePanelTransitionEnd}
            aria-hidden={!isPanelOpen || view !== "editor"}
            className={`
              absolute
              inset-0
              z-[1]
              h-screen
              w-full
              overflow-hidden
              transform-gpu
              will-change-transform
              transition-transform
              duration-300
              ease-[cubic-bezier(0.22,1,0.36,1)]
              ${pageBackgroundColor}
              ${
                isPanelOpen && isEditorView
                  ? "translate-x-0 pointer-events-auto"
                  : isPanelOpen && isPickerView
                    ? "-translate-x-full pointer-events-none"
                    : "translate-x-full pointer-events-none"
              }
            `}
          >
            <div
              onScroll={handlePanelScroll}
              className={`absolute inset-0 h-screen w-full overflow-x-hidden overflow-y-auto scrollbar-none overscroll-contain pb-[30px] ${pageBackgroundColor}`}
            >
              {renderEditorView()}
            </div>
          </div>

          {/* Picker content */}
          <div
            onTransitionEnd={handlePanelTransitionEnd}
            aria-hidden={!isPanelOpen || view !== "picker"}
            className={`
              absolute
              inset-0
              z-[2]
              h-screen
              w-full
              overflow-hidden
              transform-gpu
              will-change-transform
              transition-transform
              duration-300
              ease-[cubic-bezier(0.22,1,0.36,1)]
              ${pageBackgroundColor}
              ${
                isPanelOpen && isPickerView
                  ? "translate-x-0 pointer-events-auto"
                  : "translate-x-full pointer-events-none"
              }
            `}
          >
            <div
              onScroll={handlePickerScroll}
              className={`absolute inset-0 h-screen w-full overflow-x-hidden overflow-y-auto scrollbar-none overscroll-contain pb-[115px] ${pageBackgroundColor}`}
            >
              {renderPickerContent()}
            </div>

            {/* Picker bottom bar */}
            <div
              className={`absolute bottom-0 left-0 right-0 z-[45] flex ${
                isB ? "w-full min-md:w-2/3" : "w-full"
              } items-center justify-between gap-[12px] border-t px-[18px] py-[12px] ${
                isDark
                  ? "border-white/10 bg-[#111111]/95"
                  : "border-black/10 bg-white/95"
              } backdrop-blur-xl`}
            >
              <div className="flex min-w-0 flex-col gap-[3px]">
                <span
                  className={`text-[13px] font-semibold ${mainTextClass}`}
                >
                  {(draft.includedChats?.length || 0) +
                    (draft.includedTypes?.length || 0)}{" "}
                  {isEnglish
                    ? "items selected"
                    : "مورد انتخاب‌شده"}
                </span>

                <span
                  className={`text-[11px] ${grayTextClass}`}
                >
                  {draft.includedChats?.length || 0}{" "}
                  {isEnglish
                    ? "chats"
                    : "گفت‌وگو"}
                  {(draft.includedTypes?.length || 0) > 0
                    ? ` · ${draft.includedTypes.length} ${
                        isEnglish ? "types" : "نوع"
                      }`
                    : ""}
                </span>
              </div>

              <button
                type="button"
                onClick={closeChatPicker}
                aria-label={
                  isEnglish ? "Done" : "تأیید"
                }
                className="flex h-[45px] shrink-0 items-center justify-center gap-[8px] rounded-full px-[19px] text-[13px] font-semibold text-white shadow-lg transition-transform active:scale-95"
                style={{
                  backgroundColor: accentColor,
                }}
              >
                <Check
                  size={18}
                  strokeWidth={2.8}
                />

                {isEnglish ? "Done" : "تأیید"}
              </button>
            </div>
          </div>

          {/* Fixed shared header */}
          {renderPanelHeader()}
        </div>
      </div>

      {/* Delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 px-[22px] backdrop-blur-[3px]">
          <div
            className={`w-full max-w-[360px] rounded-2xl p-[20px] shadow-2xl ${panelBackgroundColor}`}
          >
            <div
              className={`mb-[9px] text-[16px] font-semibold ${mainTextClass}`}
            >
              {isEnglish
                ? "Remove folder?"
                : "حذف پوشه؟"}
            </div>

            <p
              className={`text-[13px] leading-[21px] ${grayTextClass}`}
            >
              {isEnglish
                ? `The folder “${deleteTarget.name}” will be removed. Your chats will not be deleted.`
                : `پوشه «${deleteTarget.name}» حذف می‌شود؛ خود گفت‌وگوهای شما حذف نخواهند شد.`}
            </p>

            <div className="mt-[20px] flex items-center justify-end gap-[10px]">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className={`rounded-xl px-[14px] py-[9px] text-[13px] ${mainTextClass} ${subtleBackgroundClass}`}
              >
                {isEnglish
                  ? "Cancel"
                  : "انصراف"}
              </button>

              <button
                type="button"
                onClick={confirmDeleteFolder}
                className="rounded-xl bg-red-500 px-[14px] py-[9px] text-[13px] font-medium text-white"
              >
                {isEnglish
                  ? "Remove"
                  : "حذف"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invite link dialog */}
      {inviteOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 px-[22px] backdrop-blur-[3px]">
          <div
            className={`w-full max-w-[360px] rounded-2xl p-[20px] shadow-2xl ${panelBackgroundColor}`}
          >
            <div
              className={`mb-[9px] flex items-center gap-[8px] text-[16px] font-semibold ${mainTextClass}`}
            >
              <Link2
                size={19}
                className={accentTextClass}
              />

              {isEnglish
                ? "Folder invite link"
                : "پیوند دعوت پوشه"}
            </div>

            <p
              className={`text-[13px] leading-[21px] ${grayTextClass}`}
            >
              {isEnglish
                ? "Creating a real invite link requires the Telegraph server API. This screen is ready for that integration, but no link has been generated."
                : "ساخت پیوند دعوت واقعی به API سرور تلگراف نیاز دارد. رابط کاربری آماده اتصال است، اما هنوز پیوندی ایجاد نشده است."}
            </p>

            <div className="mt-[20px] flex justify-end">
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                className="rounded-xl px-[16px] py-[9px] text-[13px] font-medium text-white"
                style={{
                  backgroundColor: accentColor,
                }}
              >
                {isEnglish
                  ? "Got it"
                  : "متوجه شدم"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}