"use client";

import {
  createLucideIcon,
  CircleUserRound,
  Pencil,
  EllipsisVertical,
  Users,
  User,
  Bookmark,
  CircleQuestionMark,
  SettingsIcon,
  LucideSettings,
  MessageCircle,
  MessageCircleMore,
  MessageCirclePlus,
  UserPlus,
  PhoneCall,
  X,
  Phone,
  Camera,
  KeyRound,
  LogOut,
  Bell,
  Share2,
  LogOutIcon,
  Copy,
  SearchIcon,
  BellOff,
  Archive,
  ArchiveRestore,
  Trash2,
  Pin,
  PinOff,
  CheckCheck,
  Check,
  QrCode,
} from "lucide-react";


import {
  BottomSheet,
  FloatingButton,
} from "@/components/Motion";

import {
  getAvatarColor,
  getPhoneKey,
  normalizeDigits,
  normalizePhone,
  saveContactToDevice,
} from "@/lib/contacts";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ChatSettings from "@/components/ChatSettings";
import Account from "@/components/Account";
import PrivacySecurity from "@/components/PrivacySecurity";

import {
  byPrefixAndName,
  faAt,
  faGear,
  faLink,
  faPalette,
  faPallet,
  faPen,
} from "@fortawesome/free-solid-svg-icons";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useB } from "@/context/BContext";
import { useA } from "@/context/AContext";
import { useData } from "@/context/DataContext";
import { useTheme } from "@/context/ThemeContext";
import { useChat } from "@/context/ChatContext";
import { usePV } from "@/context/PVContext";
import { OFFLINE_CONVERSATIONS, OFFLINE_CONTACTS } from "@/lib/offlineData";

import ChatsPage from "@/components/ChatsPage";
import PanelsA from "@/components/Panels-A";
import PanelsB from "@/components/Panels-B";
import PanelsPV from "@/components/Panels-PV";

import {
  faCamera,
  faCircleUser,
  faKey,
  faVolumeHigh,
  faChartPie,
  faFolder,
  faLaptop,
  faVideo,
  faGlobe,
  faComments,
  faCircleQuestion,
  faLightbulb,
  faShield,
  faUserGroup,
  faBullhorn,
} from "@fortawesome/free-solid-svg-icons";
import { Edit2 } from "lucide-react";
import { TimerReset } from "lucide-react";
import { LucideShare } from "lucide-react";
import { Palette } from "lucide-react";
import Language from "@/components/Language";
import ChatFolders from "@/components/ChatFolders";
import Notifications from "@/components/Notifications";

const data1 = [
  {
    title: "Saved Messages",
    category: "Pv",
    dateE: "Aug 22",
    dateP: "۱۸ اسفند",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 919 005 0424",
  },
  {
    title: "گروه برنامه نویسان",
    category: "Group",
    dateE: "Sep 19",
    dateP: "۱۸ اسفند",
    isPinned: false,
    colorClasses: "from-red-600 via-red-50 to-red-600",
  },
  {
    title: "کانال آموزش برنامه نویسی",
    category: "Channel",
    dateE: "Sep 19",
    dateP: "۱۸ اسفند",
    isPinned: true,
    colorClasses: "from-yellow-600 via-yellow-50 to-yellow-600",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    dateE: "Aug 22",
    dateP: "۱۸ اسفند",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 919 005 0424",
  },
  {
    title: "گروه برنامه نویسان",
    category: "Group",
    dateE: "Sep 19",
    dateP: "۱۸ اسفند",
    isPinned: false,
    colorClasses: "from-red-600 via-red-50 to-red-600",
  },
  {
    title: "کانال آموزش برنامه نویسی",
    category: "Channel",
    dateE: "Sep 19",
    dateP: "۱۸ اسفند",
    isPinned: true,
    colorClasses: "from-yellow-600 via-yellow-50 to-yellow-600",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    dateE: "Aug 22",
    dateP: "۱۸ اسفند",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 919 005 0424",
  },
  {
    title: "گروه برنامه نویسان",
    category: "Group",
    dateE: "Sep 19",
    dateP: "۱۸ اسفند",
    isPinned: false,
    colorClasses: "from-red-600 via-red-50 to-red-600",
  },
  {
    title: "کانال آموزش برنامه نویسی",
    category: "Channel",
    dateE: "Sep 19",
    dateP: "۱۸ اسفند",
    isPinned: true,
    colorClasses: "from-yellow-600 via-yellow-50 to-yellow-600",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    dateE: "Aug 22",
    dateP: "۱۸ اسفند",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 919 005 0424",
  },
  {
    title: "گروه برنامه نویسان",
    category: "Group",
    dateE: "Sep 19",
    dateP: "۱۸ اسفند",
    isPinned: false,
    colorClasses: "from-red-600 via-red-50 to-red-600",
  },
  {
    title: "کانال آموزش برنامه نویسی",
    category: "Channel",
    dateE: "Sep 19",
    dateP: "۱۸ اسفند",
    isPinned: true,
    colorClasses: "from-yellow-600 via-yellow-50 to-yellow-600",
  },
];

const data2 = [
  {
    title: "Saved Messages",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 903 062 2977",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 903 062 2977",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 903 062 2977",
  },
  {
    title: "Saved ",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-red-600 via-red-50 to-red-600",
    mobile: "+98 903 062 2977",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 903 062 2977",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 903 062 2977",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 903 062 2977",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 903 062 2977",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 903 062 2977",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 903 062 2977",
  },
  {
    title: "Saved Messages",
    category: "Pv",
    date: "Aug 22",
    isPinned: false,
    colorClasses: "from-blue-600 via-blue-50 to-blue-600",
    mobile: "+98 903 062 2977",
  },
];

const Menu = createLucideIcon("menu", [
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 17h16", key: "g4d7ey" }],
  ["path", { d: "M4 7h16", key: "6tx8e3" }],
]);

const Search = createLucideIcon("search", [
  ["path", { d: "m20.5 21.5-5.34-5.34", key: "a9vt4m0" }],
  ["circle", { cx: "10.647", cy: "12", r: "6", key: "poptbx" }],
]);

const CHAT_FOLDERS_STORAGE_KEY = "telegraph_chat_folders_v1";
const CHAT_FOLDERS_UPDATED_EVENT = "telegraph:chat-folders-updated";

function parseChatFolders(value) {
  try {
    const parsed =
      typeof value === "string" ? JSON.parse(value) : value;

    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(
        (folder) =>
          folder &&
          typeof folder === "object" &&
          !Array.isArray(folder) &&
          folder.id &&
          String(folder.name || "").trim()
      )
      .map((folder) => ({
        ...folder,
        id: String(folder.id),
        name: String(folder.name),
      }));
  } catch {
    return [];
  }
}

function getFolderChatType(item) {
  const peer = item?.peer || item?.user || {};
  const rawType = String(
    item?.type ||
      item?.conversation?.type ||
      item?.kind ||
      item?.category ||
      ""
  ).toLowerCase();

  if (rawType.includes("noncontact")) return "nonContacts";
  if (
    rawType === "group" ||
    rawType.includes("supergroup")
  ) {
    return "groups";
  }
  if (rawType.includes("channel")) return "channels";
  if (item?.isBot || peer?.isBot || rawType.includes("bot")) {
    return "bots";
  }

  const contactFlag =
    item?.isContact ??
    peer?.isContact ??
    item?.savedContact ??
    peer?.savedContact;

  return contactFlag === false ? "nonContacts" : "contacts";
}

function getFolderChatIds(item) {
  const conversation = item?.conversation || {};
  const peer = item?.peer || {};

  return [
    item?.conversationId,
    item?.chatId,
    item?._id,
    item?.id,
    conversation?._id,
    conversation?.id,
    peer?._id,
    peer?.id,
    peer?.userId,
    item?.userId,
  ]
    .filter((id) => id !== undefined && id !== null && id !== "")
    .map(String);
}

// تنظیمات انیمیشن انتقال بین صفحات پایین (چت‌ها / مخاطبین / تنظیمات / پروفایل)
const PAGE_TRANSITION = {
  duration: 500, // مدت زمان ورود صفحه (ms)
  distance: 62, // فاصلهٔ جابه‌جایی افقی (px)
  easing: "cubic-bezier(0.22, 1, 0.36, 1)", // ease-out نرم
};

function mergeIds(list, ids) {
  return Array.from(new Set([...list, ...ids]));
}

function removeIds(list, ids) {
  return list.filter((id) => !ids.includes(id));
}

function formatConversationItem(item) {
  const conversation = item?.conversation;
  const peer = item?.peer;

  if (!conversation) {
    return null;
  }

  const type =
    conversation.type ||
    (peer ? "private" : "");

  const isPrivate = type === "private";

  if (isPrivate && !peer) {
    return null;
  }

  if (
    !isPrivate &&
    type !== "group" &&
    type !== "channel"
  ) {
    return null;
  }

  const peerId = isPrivate
    ? String(peer.id ?? peer._id ?? "")
    : "";

  const fullName = isPrivate
    ? [
        peer.firstName,
        peer.lastName,
      ]
        .filter(Boolean)
        .join(" ")
        .trim()
    : "";

  const title = isPrivate
    ? (
        fullName ||
        (peer.username
          ? `@${peer.username}`
          : "Unknown user")
      )
    : (
        conversation.title ||
        (type === "group"
          ? "گروه بدون نام"
          : "کانال بدون نام")
      );

  const lastMessage = conversation.lastMessage ?? null;

  const lastActivity =
    conversation.lastMessageAt ||
    lastMessage?.createdAt ||
    conversation.updatedAt ||
    null;

  let date = "";

  if (lastActivity) {
    const parsedDate = new Date(lastActivity);

    if (!Number.isNaN(parsedDate.getTime())) {
      date = parsedDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    }
  }

  const category =
    type === "group"
      ? "Group"
      : type === "channel"
        ? "Channel"
        : "Pv";

  const colorClasses =
    type === "group"
      ? "from-red-600 via-red-50 to-red-600"
      : type === "channel"
        ? "from-yellow-600 via-yellow-50 to-yellow-600"
        : "from-blue-600 via-blue-50 to-blue-600";

  const conversationId = String(
    conversation._id ?? conversation.id ?? ""
  );

  if (!conversationId) {
    return null;
  }

  const membership = item.membership || null;

  return {
    title,

    category,

    date,
    dateE: date,
    dateP: date,

    isPinned: false,

    isMuted: Boolean(membership?.isMuted),

    colorClasses,

    mobile: isPrivate
      ? peer.username
        ? `@${peer.username}`
        : peerId
      : conversation.username
        ? `@${conversation.username}`
        : "",

    username: isPrivate
      ? typeof peer.username === "string"
        ? peer.username
        : ""
      : typeof conversation.username === "string"
        ? conversation.username
        : "",

    conversationId,

    conversation,

    peer: peer || null,

    avatar: isPrivate
      ? peer.avatar || null
      : conversation.avatar || null,

    membershipId: item.membershipId || null,

    membership,

    role: membership?.role || "member",

    isManager:
      membership?.role === "owner" ||
      membership?.role === "admin",

    unreadCount: Number(item.unreadCount) || 0,

    lastMessage,

    lastMessageText:
      typeof lastMessage?.text === "string"
        ? lastMessage.text
        : "",
  };
}
    

function formatContactItem(user) {
  if (!user) {
    return null;
  }

  const userId = String(user.id ?? user._id ?? "");

  if (!userId) {
    return null;
  }

  const fullName = [
    user.firstName,
    user.lastName,
  ]
    .filter(Boolean)
    .join(" ")
    .trim();

  return {
    title:
      fullName ||
      (user.username ? `@${user.username}` : "Unknown user"),

    category: "Pv",

    isPinned: false,

    colorClasses:
      "from-blue-600 via-blue-50 to-blue-600",

    mobile: user.username
      ? `@${user.username}`
      : userId,

    username:
      typeof user.username === "string"
        ? user.username
        : "",

    userId,

    peer: {
      ...user,
      id: userId,
    },
  };
}


function OutlinedField({
  id,
  label,
  filled,
  startFocused = false,
  palette,
  children,
}) {
  const [focused, setFocused] = useState(startFocused);

  const floating = focused || filled;

  return (
    <div
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={`
        relative
        flex
        h-[50px]
        items-center
        rounded-xl
        border
        transition-colors
        duration-150
        ${
          focused
            ? `${palette.accentText} ${palette.accentBorder} shadow-[inset_0_0_0_1px_currentColor]`
            : `${palette.fieldBorder} ${palette.mutedText}`
        }
      `}
    >
      <label
        htmlFor={id}
        className={`
          pointer-events-none
          absolute
          z-10
          whitespace-nowrap
          transition-all
          duration-150
          ${
            floating
              ? `-top-[10px] start-[11px] px-[4px] text-[13px] leading-[18px] ${palette.sheet}`
              : "start-[16px] top-1/2 -translate-y-1/2 text-[16px]"
          }
        `}
      >
        {label}
      </label>

      {children}
    </div>
  );
}

function buildPhone(countryCode, localNumber) {
  const codeDigits = normalizeDigits(countryCode).replace(/\D/g, "");

  const numberDigits = normalizeDigits(localNumber).replace(/\D/g, "");

  if (!numberDigits) return "";

  if (!codeDigits) {
    return normalizePhone(numberDigits);
  }

  return normalizePhone(
    `+${codeDigits}${numberDigits.replace(/^0+/, "")}`
  );
}


export default function Home() {
  const [isSearch, setIsSearch] = useState(false);
  const [isSearch2, setIsSearch2] = useState(false);
  const { activeB, setActiveB, des, setDes } = useB();
  const { activeA, setActiveA, setIsS, isS } = useA();
  const { setActivePV } = usePV();
  const { theme, setTheme, isDark, setIsDark, back, fore } = useTheme();
  const { selectedData, setSelectedData } = useChat();

  const [conversations, setConversations] = useState(OFFLINE_CONVERSATIONS);
  const [conversationsError, setConversationsError] = useState("");

  const [contacts, setContacts] = useState(OFFLINE_CONTACTS);
  const [contactsLoading, setContactsLoading] = useState(false);
  const [contactsError, setContactsError] = useState("");
const isBlueTheme = theme === "blue";
const isPurpleTheme = theme === "purple";

const chatAccentTextClass = isBlueTheme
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

const accentTextClass = chatAccentTextClass;

const chatAccentColor = isBlueTheme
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

const chatAccentSoftColor = `${chatAccentColor}1A`;



const mutedTabTextClass = isDark
  ? "text-[#c6c5c5]"
  : "text-[#88838D]";
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);
  const [isOpen6, setIsOpen6] = useState(false);
  const [isOpen7, setIsOpen7] = useState(false);
  const [isOpen8, setIsOpen8] = useState(false);

  const [activeCategory, setActiveCategory] = useState(0);
  const [activeFolderId, setActiveFolderId] = useState(null);
  const [chatFolders, setChatFolders] = useState([]);
  const [activeCategory2, setActiveCategory2] = useState(0); 
  const [activeCategory3, setActiveCategory3] = useState(0); 
  
  const searchCategories = [
    {
      id: "0",
      title: "گفتگوها",
      folderId: null,
      color: null,
    },
    {
      id: "1",
      title: "عناوین",
      folderId: null,
      color: null,
    },
    {
      id: "2",
      title: "شخصی",
      folderId: null,
      color: null,
    },
    {
      id: "3",
      title: "عمومی",
      folderId: null,
      color: null,
    },
    {
      id: "4",
      title: "سراسری",
      folderId: null,
      color: null,
    }
  ];

  const chatCategories = useMemo(
    () => [
      {
        id: "all-chats",
        title: "همه",
        folderId: null,
        color: null,
      },
      ...chatFolders.map((folder) => ({
        id: `folder-${folder.id}`,
        title: folder.emoji
          ? `${folder.name} ${folder.emoji}`
          : folder.name,
        folderId: String(folder.id),
        color: folder.color,
      })),
    ],
    [chatFolders]
  );

  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrolled2, setIsScrolled2] = useState(false);
  const [isScrolled3, setIsScrolled3] = useState(false);
  const [isScrolled4, setIsScrolled4] = useState(false);
  const [isScrolled5, setIsScrolled5] = useState(false);

  const [sorted, setSorted] = useState(false);

  // انتخاب چندگانه و مدیریت مکالمه‌ها
  const [selectedChatIds, setSelectedChatIds] = useState([]);
  const [mutedChatIds, setMutedChatIds] = useState([]);
  const [pinnedChatIds, setPinnedChatIds] = useState([]);
  const [archivedChatIds, setArchivedChatIds] = useState([]);
  const [deletedChatIds, setDeletedChatIds] = useState([]);
  const [showArchived, setShowArchived] = useState(false);
  const [isSelectionMenuOpen, setIsSelectionMenuOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState(5);
  const [isDayMode, setIsDayMode] = useState(false);

  const THEME_STORAGE_KEY = "chat_color_theme";
  const DAY_MODE_STORAGE_KEY = "chat_day_mode";
  const THEME_VERSION_KEY = "chat_theme_default_version";

  // مقدار search قبل از استفاده در useEffect تعریف می‌شود.
  const [search, setSearch] = useState("");

  const {
    name,
    lastName,
    userName,
    mobile,
    bio,
    language,
    setLanguage,
  } = useData();

  // The temporary demo build never waits for or checks an authenticated session.
  const loading = false;
  
const [lowPerformanceMode, setLowPerformanceMode] = useState(false);

 const firstNameRef = useRef(null);

const [isAddContactOpen, setIsAddContactOpen] = useState(false);

const [firstName, setFirstName] = useState("");
const [contactLastName, setContactLastName] = useState("");

const [countryCode, setCountryCode] = useState("+");
const [phoneNumber, setPhoneNumber] = useState("");

const [syncToPhone, setSyncToPhone] = useState(false);

const [addContactError, setAddContactError] = useState("");
const [contactSaving, setContactSaving] = useState(false);

// مخاطبین ساخته‌شده در نسخه آفلاین Home
const [addedContacts, setAddedContacts] = useState([]);

const isPurpleContactTheme = theme === "purple";

const contactAccentTextClass = isBlueTheme
  ? isDark
    ? "text-[#91a8ef]"
    : "text-[#1278e6]"
  : isPurpleContactTheme
    ? isDark
      ? "text-[#c084fc]"
      : "text-[#7e22ce]"
    : isDark
      ? "text-[#f08080]"
      : "text-[#d93636]";

const contactAccentBorderClass = isBlueTheme
  ? isDark
    ? "border-[#91a8ef]"
    : "border-[#1278e6]"
  : isPurpleContactTheme
    ? isDark
      ? "border-[#c084fc]"
      : "border-[#7e22ce]"
    : isDark
      ? "border-[#f08080]"
      : "border-[#d93636]";

const contactAccentFillClass = isBlueTheme
  ? isDark
    ? "bg-[#91a8ef]"
    : "bg-[#1278e6]"
  : isPurpleContactTheme
    ? isDark
      ? "bg-[#c084fc]"
      : "bg-[#7e22ce]"
    : isDark
      ? "bg-[#f08080]"
      : "bg-[#d93636]";

const contactMainTextClass = isDark
  ? "text-white"
  : "text-[#252525]";

const contactMutedTextClass = isDark
  ? "text-gray-500"
  : "text-gray-700";

const contactFieldBorderClass = isDark
  ? "border-white/15"
  : "border-[#252525]/20";

const contactDividerClass = isBlueTheme
  ? isDark
    ? "bg-[#303346]"
    : "bg-[#b8cfee]"
  : isPurpleContactTheme
    ? isDark
      ? "bg-[#403447]"
      : "bg-[#e4d3f2]"
    : isDark
      ? "bg-[#3a3030]"
      : "bg-[#efbcbc]";

const contactPalette = {
  accentText: contactAccentTextClass,
  accentBorder: contactAccentBorderClass,
  mutedText: contactMutedTextClass,
  fieldBorder: contactFieldBorderClass,
  sheet: back[2],
};

useEffect(() => {
  const nav = window.navigator;

  const lowCPU =
    typeof nav.hardwareConcurrency === "number" &&
    nav.hardwareConcurrency <= 4;

  const lowMemory =
    typeof nav.deviceMemory === "number" &&
    nav.deviceMemory <= 4;

  const saveData = nav.connection?.saveData === true;

  setLowPerformanceMode(
    lowCPU || lowMemory || saveData
  );
}, []);
  
const headerIconClass = isDark
    ? "text-white/80"
    : accentTextClass;

  const textPrimaryClass = isDark
    ? "text-white"
    : isBlueTheme
      ? "text-[#253651]"
      : "text-[#4b2929]";

  const displayName = [
    name,
    lastName,
  ]
    .filter(Boolean)
    .join(" ");

  const [selectedConversation, setSelectedConversation] = useState(null);
  const [selectedConversation2, setSelectedConversation2] = useState(null);
  const [isO, setIsO] = useState(false);

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
  });

  const [indicator3, setIndicator3] = useState({
    left: 0,
    width: 0,
  });

  const [indicator2, setIndicator2] = useState({
    left: 0,
    width: 0,
  });

  const tabsRef = useRef([]);
  const tabs2Ref = useRef([]);
  const tabsContainerRef = useRef(null);
  const tabs2ContainerRef = useRef(null);
  const chatsRef = useRef(null);

  const tabsRef2 = useRef([]);
  const tabsContainerRef2 = useRef(null);

  const contactsRef = useRef([]);

  const [search2, setSearch2] = useState("");

  // انیمیشن انتقال صفحات پایین
  const categoryPanelRef = useRef(null);
  const categoryTransitionDirection = useRef(1); // جهت بصری ورود: +1 از راست، -1 از چپ
  const categoryAnimationRef = useRef(null); // انیمیشن در حال اجرا
  const prevCategory2Ref = useRef(0); // صفحهٔ قبلی برای تشخیص تغییر واقعی

  const loadConversations = useCallback(async () => {
    setConversations(OFFLINE_CONVERSATIONS);
    setConversationsError("");
    return OFFLINE_CONVERSATIONS;
  }, []);

  useEffect(() => {
    setConversations(OFFLINE_CONVERSATIONS);
    setContacts(OFFLINE_CONTACTS);
    setConversationsError("");
    setContactsError("");
    setContactsLoading(false);
  }, []);

  useEffect(() => {
    const syncFolders = (value) => {
      setChatFolders(parseChatFolders(value));
    };

    const handleFolderUpdate = (event) => {
      syncFolders(event.detail);
    };

    const handleStorageUpdate = (event) => {
      if (event.key === CHAT_FOLDERS_STORAGE_KEY) {
        syncFolders(event.newValue || "[]");
      }
    };

    try {
      syncFolders(
        localStorage.getItem(CHAT_FOLDERS_STORAGE_KEY) || "[]"
      );
    } catch {
      syncFolders([]);
    }

    window.addEventListener(
      CHAT_FOLDERS_UPDATED_EVENT,
      handleFolderUpdate
    );
    window.addEventListener("storage", handleStorageUpdate);

    return () => {
      window.removeEventListener(
        CHAT_FOLDERS_UPDATED_EVENT,
        handleFolderUpdate
      );
      window.removeEventListener("storage", handleStorageUpdate);
    };
  }, []);

  useEffect(() => {
    if (!activeFolderId) return;

    const folderIndex = chatFolders.findIndex(
      (folder) => String(folder.id) === activeFolderId
    );

    if (folderIndex === -1) {
      setActiveFolderId(null);
      setActiveCategory(0);
      return;
    }

    const nextCategory = folderIndex + 1;

    setActiveCategory((current) =>
      current === nextCategory ? current : nextCategory
    );
  }, [chatFolders, activeFolderId]);

  // Search is performed only against the local demo contacts.
  useEffect(() => {
  const query = normalizeDigits(search.trim()).toLowerCase();

  setContactsLoading(false);
  setContactsError("");

  const sourceContacts = [
    ...addedContacts,
    ...OFFLINE_CONTACTS,
  ];

  if (query.length < 2) {
    setContacts(sourceContacts);
    return;
  }

  setContacts(
    sourceContacts.filter((contact) =>
      [
        contact.firstName,
        contact.lastName,
        contact.username,
        contact.phone,
        contact.mobile,
        contact.title,
      ].some((value) =>
        normalizeDigits(String(value || ""))
          .toLowerCase()
          .includes(query)
      )
    )
  );
}, [search, addedContacts]);

  async function handleLogout() {
    // Sign-in and sign-out are disabled in the temporary offline demo.
    setIsOpen(false);
  }

  const categoriesE = [
    { title: "Chats", icon: <MessageCircle size={19.5} /> },
    { title: "Contacts", icon: <CircleUserRound size={22} /> },
    { title: "Settings", icon: <SettingsIcon size={21.5} /> },
    { title: "Profile" },
  ];

  const categoriesP = [
    { title: "چت ها", icon: <MessageCircle size={19.5} /> },
    { title: "مخاطبین", icon: <CircleUserRound size={22} /> },
    { title: "تنظیمات", icon: <SettingsIcon size={21.5} /> },
    { title: "پروفایل" },
  ];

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

  

const pageBackgroundClass = back[1];

const chatListBackgroundClass = isDark ? "bg-[#181818]" : "bg-[#fff]";

const chatListBackgroundColor = isDark ? "bg-[#202020]" : "bg-[#fff]";

  // تغییر صفحهٔ پایین: state بلافاصله عوض می‌شود (بدون انتظار برای انیمیشن خروج
  // و بدون نادیده‌گرفتن کلیک‌های سریع)؛ خود انیمیشن در useLayoutEffect اجرا می‌شود.
  const handleCategoryChange = (index) => {
    if (index === activeCategory2) {
      return;
    }
    if (index == "3"){
      setIsO(true);
    }else {
      setIsO(false);
    }
    // صفحهٔ جدید از سمتی وارد می‌شود که تب آن در نوار پایین قرار دارد.
    // در حالت انگلیسی تب‌ها چپ‌به‌راست‌اند و در حالت فارسی راست‌به‌چپ.
    const movingForward = index > activeCategory2;
    const rtl = language !== "english";

    categoryTransitionDirection.current =
      (movingForward ? 1 : -1) * (rtl ? -1 : 1);

    setActiveCategory2(index);
  };

  useLayoutEffect(() => {
    // فقط وقتی صفحه واقعاً تغییر کرده باشد انیمیشن اجرا شود (نه در اولین رندر)
    if (prevCategory2Ref.current === activeCategory2) {
      return;
    }

    prevCategory2Ref.current = activeCategory2;

    const panel = categoryPanelRef.current;

    if (!panel || typeof panel.animate !== "function") {
      return;
    }

    // اگر انیمیشن قبلی هنوز در حال اجراست (کلیک سریع)، قطعش کن و از نو شروع کن
    if (categoryAnimationRef.current) {
      categoryAnimationRef.current.cancel();
      categoryAnimationRef.current = null;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    // در دستگاه‌های ضعیف یا با تنظیم کاهش حرکت، بدون انیمیشن عوض شود
    if (lowPerformanceMode || prefersReducedMotion) {
      return;
    }

    const direction = categoryTransitionDirection.current;
    const offset = direction * PAGE_TRANSITION.distance;

    const animation = panel.animate(
      [
        {
          opacity: 0,
          transform: `translate3d(${offset}px, 0, 0)`,
        },
        {
          // محو شدن زودتر از حرکت کامل می‌شود تا صفحه سریع‌تر خوانا شود
          opacity: 1,
          offset: 0.55,
        },
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0)",
        },
      ],
      {
        duration: PAGE_TRANSITION.duration,
        easing: PAGE_TRANSITION.easing,
        fill: "none",
      }
    );

    categoryAnimationRef.current = animation;

    const cleanup = () => {
      if (categoryAnimationRef.current === animation) {
        categoryAnimationRef.current = null;
      }
    };

    animation.onfinish = cleanup;
    animation.oncancel = cleanup;
  }, [activeCategory2, lowPerformanceMode]);

  // پاکسازی انیمیشن هنگام unmount
  useEffect(() => {
    return () => {
      categoryAnimationRef.current?.cancel();
    };
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const activeTab = tabsRef.current[activeCategory];
      const container = tabsContainerRef.current;

      if (!activeTab || !container) {
        return;
      }

      setIndicator({
        left: activeTab.offsetLeft,
        width: activeTab.offsetWidth,
      });
    };

    updateIndicator();

    window.addEventListener("resize", updateIndicator);

    return () => {
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeCategory, chatCategories]);

  useEffect(() => {
    const updateIndicator = () => {
      const activeTab = tabs2Ref.current[activeCategory3];
      const container = tabs2ContainerRef.current;

      if (!activeTab || !container) {
        return;
      }

      setIndicator3({
        left: activeTab.offsetLeft,
        width: activeTab.offsetWidth,
      });
    };

    updateIndicator();

    window.addEventListener("resize", updateIndicator);

    return () => {
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeCategory3, searchCategories]);







  useEffect(() => {
    const updateIndicator = () => {
      const activeTab = tabsRef2.current[activeCategory2];
      const container = tabsContainerRef2.current;

      if (!activeTab || !container) {
        return;
      }

      const tabRect = activeTab.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();

      setIndicator2({
        left: tabRect.left - containerRect.left,
        width: tabRect.width,
      });
    };

    updateIndicator();

    window.addEventListener("resize", updateIndicator);

    return () => {
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeCategory2]);

  const privateChatItems = useMemo(
  () =>
    conversations
      .map(formatConversationItem)
      .filter(Boolean),
  [conversations]
);

useEffect(() => {
  const activeId = String(selectedData?.conversationId || "");
  if (!activeId) return;

  const latest = conversations
    .map(formatConversationItem)
    .find((item) => item?.conversationId === activeId);

  if (!latest) return;

  setSelectedData((previous) => {
    if (!previous || String(previous.conversationId || "") !== activeId) return previous;

    const membershipChanged =
      previous.membership?.role !== latest.membership?.role ||
      Boolean(previous.membership?.isMuted) !== Boolean(latest.membership?.isMuted);
    const titleChanged = previous.title !== latest.title;
    const avatarChanged = previous.conversation?.avatar !== latest.conversation?.avatar;
    const descriptionChanged = previous.conversation?.description !== latest.conversation?.description;
    const usernameChanged = previous.conversation?.username !== latest.conversation?.username;
    const visibilityChanged = previous.conversation?.isPublic !== latest.conversation?.isPublic;

    if (!membershipChanged && !titleChanged && !avatarChanged && !descriptionChanged && !usernameChanged && !visibilityChanged) {
      return previous;
    }

    return {
      ...previous,
      ...latest,
      conversationId: activeId,
      membership: latest.membership || previous.membership,
    };
  });
}, [conversations, selectedData?.conversationId, setSelectedData]);

const searchedContactItems = useMemo(
  () =>
    contacts
      .map(formatContactItem)
      .filter(Boolean),
  [contacts]
);

const recentContactItems = useMemo(
  () =>
    privateChatItems
      .filter((item) => item.category === "Pv")
      .map((item) => ({
        ...item,
        peer: item.peer,
        userId: String(
          item.peer?.id ??
            item.peer?._id ??
            ""
        ),
      })),
  [privateChatItems]
);

const chatListItems = useMemo(() => {
  const decorated = privateChatItems
    .filter((item) => !deletedChatIds.includes(item.conversationId))
    .map((item) => ({
      ...item,
      isPinned: pinnedChatIds.includes(item.conversationId),
      isMuted: mutedChatIds.includes(item.conversationId),
      isArchived: archivedChatIds.includes(item.conversationId),
    }));

  return [
    ...decorated.filter((item) => item.isPinned),
    ...decorated.filter((item) => !item.isPinned),
  ];
}, [
  privateChatItems,
  deletedChatIds,
  pinnedChatIds,
  mutedChatIds,
  archivedChatIds,
]);

const archivedCount = useMemo(
  () => chatListItems.filter((item) => item.isArchived).length,
  [chatListItems]
);

const filteredChats = useMemo(() => {
  const source = chatListItems.filter((item) =>
    showArchived
      ? item.isArchived
      : !item.isArchived
  );

  if (!activeFolderId) {
    return source;
  }

  const folder = chatFolders.find(
    (item) => String(item.id) === String(activeFolderId)
  );

  if (!folder) {
    return source;
  }

  const includedTypes = Array.isArray(folder.includedTypes)
    ? folder.includedTypes
    : [];
  const excludedTypes = Array.isArray(folder.excludedTypes)
    ? folder.excludedTypes
    : [];
  const includedChats = new Set(
    Array.isArray(folder.includedChats)
      ? folder.includedChats.map(String)
      : []
  );
  const excludedChats = new Set(
    Array.isArray(folder.excludedChats)
      ? folder.excludedChats.map(String)
      : []
  );

  const hasInclusionRules =
    includedTypes.length > 0 || includedChats.size > 0;

  return source.filter((item) => {
    const chatType = getFolderChatType(item);
    const chatIds = getFolderChatIds(item);

    const matchesIncluded =
      includedTypes.includes(chatType) ||
      chatIds.some((id) => includedChats.has(id));

    const matchesExcluded =
      excludedTypes.includes(chatType) ||
      chatIds.some((id) => excludedChats.has(id));

    return (
      (!hasInclusionRules || matchesIncluded) &&
      !matchesExcluded
    );
  });
}, [
  activeFolderId,
  chatFolders,
  chatListItems,
  showArchived,
]);

  const isSelectionMode = selectedChatIds.length > 0;

  const selectedCountLabel =
    language == "english"
      ? String(selectedChatIds.length)
      : selectedChatIds.length.toLocaleString("fa-IR");

  const selectedChatItems = useMemo(
    () =>
      filteredChats.filter((item) =>
        selectedChatIds.includes(item.conversationId)
      ),
    [filteredChats, selectedChatIds]
  );

  const allSelectedMuted =
    selectedChatItems.length > 0 &&
    selectedChatItems.every((item) => item.isMuted);

  const allSelectedPinned =
    selectedChatItems.length > 0 &&
    selectedChatItems.every((item) => item.isPinned);

  // با تغییر صفحهٔ پایین، انتخاب‌ها پاک می‌شوند.
  useEffect(() => {
    setSelectedChatIds([]);
  }, [activeCategory2]);

  // مکالمه‌هایی که دیگر در لیست نمایش داده نمی‌شوند از انتخاب خارج می‌شوند.
  useEffect(() => {
    setSelectedChatIds((previous) => {
      const next = previous.filter((id) =>
        filteredChats.some((item) => item.conversationId === id)
      );

      return next.length === previous.length ? previous : next;
    });
  }, [filteredChats]);

  useEffect(() => {
    if (selectedChatIds.length === 0) {
      setIsSelectionMenuOpen(false);
    }
  }, [selectedChatIds.length]);

  useEffect(() => {
    if (showArchived && archivedCount === 0) {
      setShowArchived(false);
    }
  }, [showArchived, archivedCount]);

  const clearSelection = useCallback(() => {
    setSelectedChatIds([]);
    setIsSelectionMenuOpen(false);
  }, []);

  const toggleChatSelection = useCallback((conversationId) => {
    if (!conversationId) {
      return;
    }

    setSelectedChatIds((previous) =>
      previous.includes(conversationId)
        ? previous.filter((id) => id !== conversationId)
        : [...previous, conversationId]
    );
  }, []);

  const handleSelectAll = () => {
    setSelectedChatIds(
      filteredChats.map((item) => item.conversationId)
    );

    setIsSelectionMenuOpen(false);
  };

  const handleToggleMute = () => {
    const ids = selectedChatItems.map((item) => item.conversationId);

    setMutedChatIds((previous) =>
      allSelectedMuted
        ? removeIds(previous, ids)
        : mergeIds(previous, ids)
    );

    clearSelection();
  };

  const handleTogglePin = () => {
    const ids = selectedChatItems.map((item) => item.conversationId);

    setPinnedChatIds((previous) =>
      allSelectedPinned
        ? removeIds(previous, ids)
        : mergeIds(previous, ids)
    );

    clearSelection();
  };

  const handleToggleArchive = () => {
    const ids = selectedChatItems.map((item) => item.conversationId);

    setArchivedChatIds((previous) =>
      showArchived
        ? removeIds(previous, ids)
        : mergeIds(previous, ids)
    );

    clearSelection();
  };

  const handleDeleteSelected = () => {
    const ids = selectedChatItems.map((item) => item.conversationId);

    setDeletedChatIds((previous) => mergeIds(previous, ids));

    if (
      selectedData?.conversationId &&
      ids.includes(String(selectedData.conversationId))
    ) {
      setSelectedData(null);
      setSelectedConversation(null);
      setActiveB(null);
    }

    setIsDeleteDialogOpen(false);
    clearSelection();
  };

  const openPrivateConversation = useCallback(
    async (peer, index = 0) => {
      const userId = String(peer?.id ?? peer?._id ?? "");
      if (!userId) return;

      const entry = OFFLINE_CONVERSATIONS.find(
        (item) => String(item?.peer?.id ?? item?.peer?._id ?? "") === userId
      );

      if (!entry) return;

      const chat = formatConversationItem(entry);
      if (!chat) return;

      setSelectedConversation(index);
      setSelectedData(chat);
      setActiveB("chat");
      setContactsError("");
    },
    [setActiveB, setSelectedData]
  );

  const handleChatSelectedData = useCallback(
    (nextData) => {
      const value =
        typeof nextData === "function"
          ? nextData(selectedData)
          : nextData;

      if (!value || typeof value !== "object") {
        setSelectedData(value);
        return;
      }

      const match = privateChatItems.find(
        (item) =>
          value.conversationId &&
          String(value.conversationId) === item.conversationId
      );

      setSelectedData(
        match
          ? {
              ...match,
              ...value,
              conversationId: match.conversationId,
              conversation: match.conversation,
              peer: match.peer,
              username: value.username || match.username || match.peer?.username || "",
              membershipId: match.membershipId,
              membership: value.membership || match.membership,
              unreadCount: match.unreadCount,
            }
          : value
      );
    },
    [privateChatItems, selectedData, setSelectedData]
  );

  useEffect(() => {
    const savedVersion = localStorage.getItem(
      THEME_VERSION_KEY
    );

    let nextTheme = "purple";
    let nextIsDark = true;
    let nextThemeId = 5;

    // Replace the previous red default once, then preserve user selections.
    if (savedVersion !== "purple_v2") {
      localStorage.setItem(THEME_STORAGE_KEY, "5");
      localStorage.setItem(DAY_MODE_STORAGE_KEY, "false");
      localStorage.setItem(THEME_VERSION_KEY, "purple_v2");
    } else {
      const savedTheme = localStorage.getItem(
        THEME_STORAGE_KEY
      );

      const parsedTheme = Number(savedTheme);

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

      if (
        savedDayMode === "true" ||
        savedDayMode === "false"
      ) {
        nextIsDark = savedDayMode !== "true";
      }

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

    localStorage.setItem(
      THEME_VERSION_KEY,
      "purple_v2"
    );
  }, []);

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

  function openAddContact() {
  setFirstName("");
  setContactLastName("");
  setCountryCode("+");
  setPhoneNumber("");
  setSyncToPhone(false);
  setAddContactError("");
  setIsAddContactOpen(true);
}

function closeAddContact() {
  if (contactSaving) return;

  setIsAddContactOpen(false);
  setAddContactError("");
}

function handleCountryCodeChange(event) {
  const digits = normalizeDigits(event.target.value)
    .replace(/\D/g, "")
    .slice(0, 4);

  setCountryCode(`+${digits}`);
}

function handlePhoneNumberChange(event) {
  setPhoneNumber(
    normalizeDigits(event.target.value).replace(/[^\d\s-]/g, "")
  );
}

function handleAddViaQr() {
  setAddContactError(
    language === "english"
      ? "Adding a contact via QR code is not available yet."
      : "افزودن مخاطب با کد QR هنوز در دسترس نیست."
  );
}

async function handleCreateContact(event) {
  event.preventDefault();

  setAddContactError("");

  const first = firstName.trim();
  const last = contactLastName.trim();

  const title = [first, last].filter(Boolean).join(" ");

  const newMobile = buildPhone(countryCode, phoneNumber);

  const phoneKey = getPhoneKey(newMobile);

  if (!first) {
    setAddContactError(
      language === "english"
        ? "Enter the first name."
        : "نام مخاطب را وارد کن."
    );
    return;
  }

  if (
    !phoneKey ||
    phoneKey.length < 7 ||
    phoneKey.length > 15
  ) {
    setAddContactError(
      language === "english"
        ? "Enter a valid phone number."
        : "یک شماره تلفن معتبر وارد کن."
    );
    return;
  }

  if (mobile && phoneKey === getPhoneKey(mobile)) {
    setAddContactError(
      language === "english"
        ? "You cannot add your own number as a contact."
        : "نمی‌توانی شماره خودت را به‌عنوان مخاطب اضافه کنی."
    );
    return;
  }

  const existingContact = [
    ...OFFLINE_CONTACTS,
    ...addedContacts,
  ].find(
    (item) => getPhoneKey(item.mobile || item.phone) === phoneKey
  );

  if (existingContact) {
    setAddContactError(
      language === "english"
        ? "A contact with this phone number already exists."
        : "مخاطبی با این شماره تلفن از قبل وجود دارد."
    );
    return;
  }

  const contactId = `manual-${phoneKey}`;

  const contact = {
    id: contactId,
    _id: contactId,
    userId: contactId,
    contactId,

    firstName: first,
    lastName: last,
    title,

    username: "",

    phone: newMobile,
    mobile: newMobile,

    category: "Pv",

    colorClasses: getAvatarColor(phoneKey),

    isManual: true,

    peer: {
      id: contactId,
      _id: contactId,
      firstName: first,
      lastName: last,
      username: "",
      phone: newMobile,
      mobile: newMobile,
    },
  };

  setContactSaving(true);

  try {
    setAddedContacts((previous) => [
      contact,
      ...previous,
    ]);

    if (syncToPhone) {
      try {
        await saveContactToDevice({
          firstName: first,
          lastName: last,
          mobile: newMobile,
        });
      } catch (error) {
        console.error("Failed to sync contact:", error);
      }
    }

    setSearch("");
    setIsAddContactOpen(false);
  } finally {
    setContactSaving(false);
  }
}

  if (loading) {
    return (
      <>
        <div
          className="
            fixed inset-0
            z-[9999]
            flex flex-col
            items-center justify-center
            gap-[18px]
            bg-black/30
            backdrop-blur-2xl
          "
          role="status"
          aria-live="polite"
          aria-label="منتظر بمانید"
        >
          <div
            className="
              h-[42px]
              w-[42px]
              animate-spin
              rounded-full
              border-[3px]
              border-white/25
              border-t-white
            "
          />

          <span
            className="
              text-[15px]
              font-medium
              tracking-tight
              text-white
              drop-shadow-md
            "
          >
            منتظر بمانید
          </span>
        </div>
      </>
    );
  }

  

  return (
  <div
    data-performance={lowPerformanceMode ? "low" : "normal"}
    className="contents"
  >

    {isOpen7 && (
                  <div
                    onClick={() => setIsOpen7(false)}
                    className={`bg-black/10 z-40 w-full h-screen absolute`}
                  />
    )}

     <div
  className={`
    fixed
    right-0
    min-md:w-2/3
    max-md:inset-x-0
    z-[70]
    h-screen
    overflow-hidden
    max-md:transform-gpu
    max-md:will-change-transform
    max-md:transition-[transform,opacity]
    max-md:duration-300
    max-md:ease-[cubic-bezier(0.22,1,0.36,1)]
    ${
      des
        ? "opacity-100 pointer-events-auto"
        : "opacity-0 pointer-events-none"
    }
  `}
  style={{
    transform: des
      ? "translateX(0)"
      : "translateX(100%)",
  }}
>

 
  {des == "chat-settings" && (
            <ChatSettings
              theme={theme}
              setDes={setDes}
              setTheme={setTheme}
              isDark={isDark}
              setIsDark={setIsDark}
              language={language}
              setActiveB={setActiveB}
            />
          )}
  
          {des == "account" && (
            <Account
              des={des}
              setDes={setDes}
              theme={theme}
              setIsOpen2={setIsOpen2}
              setTheme={setTheme}
              isDark={isDark}
              setIsDark={setIsDark}
              language={language}
              setActiveB={setActiveB}
            />
          )}
  
          {des == "privacy-security" && (
            <PrivacySecurity
              setDes={setDes}
              theme={theme}
              setIsOpen2={setIsOpen2}
              setTheme={setTheme}
              isDark={isDark}
              setIsDark={setIsDark}
              language={language}
              setActiveB={setActiveB}
            />
          )}
  
          {des == "notifications" && (
            <Notifications
              setDes={setDes}
              theme={theme}
              setIsOpen2={setIsOpen2}
              setTheme={setTheme}
              isDark={isDark}
              setIsDark={setIsDark}
              language={language}
              setActiveB={setActiveB}
            />
          )}
  
          {des == "chat-folders" && (
            <ChatFolders
              setDes={setDes}
              theme={theme}
              setIsOpen2={setIsOpen2}
              setTheme={setTheme}
              isDark={isDark}
              setIsDark={setIsDark}
              language={language}
              setActiveB={setActiveB}
            />
          )}
  
  
           {des == "language" && (
            <Language
              setDes={setDes}
              theme={theme}
              setIsOpen2={setIsOpen2}
              setTheme={setTheme}
              isDark={isDark}
              setIsDark={setIsDark}
              language={language}
              setActiveB={setActiveB}
            />
           )}
</div>
    <PanelsA />

    <PanelsPV data={selectedData} />

 

         

    <div
      data-app-theme={isDark ? "dark" : "light"}
      data-app-color={theme}
      style={{
        "--app-theme-accent": chatAccentColor,
        "--app-theme-hover": chatAccentSoftColor,
        "--app-theme-surface": chatAccentSoftColor,
      }}
        className={`w-full h-screen  flex flex-row m-0 p-0 overflow-hidden min-w-0 transition-colors duration-200`}
      >

        
        <div
          className={`w-full h-screen min-w-0 flex ${
            language == "english" ? "flex-row" : "flex-row"
          } origin-top scale-100 translate-y-0 blur-0 overflow-hidden`}
        >
          {/* Chat List */}
          <div
            className={`${pageBackgroundClass} order-1 h-screen min-w-0 max-w-full w-1/3 shrink-0 backdrop-blur-md flex flex-col max-md:w-full overflow-hidden transition-colors duration-200`}
          >


            
            
              <div className={`absolute pointer-events-none bottom-[0px] inset-x-0 h-[130px] z-30 bg-linear-to-t ${isDark ? "from-[#101010] via-[#101010]/70" : "from-[#ffffff] via-[#ffffff]/70 "} to-transparent `}/>
          


            {/* Animated Page Content — bottom tab menu stays outside */}
            <div
              ref={categoryPanelRef}
              className="flex flex-1 min-h-0 min-w-0 flex-col overflow-hidden"
            >
              {/* Header */}
              <div
                className={`
                  ${chatListBackgroundClass}
                  absolute top-0
                  w-full
                  overflow-hidden
                  
                  backdrop-blur-sm
                  z-60
                  transition-[height]
                  duration-300
                  ease-out 
                  ${!activeCategory2 == 0 ? "hidden" : ""}
                  ${isScrolled || isSearch ? "h-[10%]" : "h-[15%]"}
                `}
              >
                
              
                {isSelectionMode ? (
                  /* Selection Header */
                  <div
                    data-selection-header="true"
                    dir="ltr"
                    className="flex h-[58px] w-full items-center justify-between border-b border-white/[0.06] px-[12px] shadow-[0_3px_14px_rgba(0,0,0,0.10)]"
            
                  >
                    <div className="flex min-w-0 flex-row items-center gap-[10px]">
                      <button
                        type="button"
                        onClick={clearSelection}
                        aria-label={
                          language == "english"
                            ? "Cancel selection"
                            : "لغو انتخاب"
                        }
                        title={
                          language == "english"
                            ? "Cancel selection"
                            : "لغو انتخاب"
                        }
                        className="group inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/75 transition-colors duration-150 hover:bg-white/[0.09] hover:text-white active:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                      >
                        <X size={23} strokeWidth={2.2} />
                      </button>

                      <span
                        aria-live="polite"
                        className="min-w-[12px] select-none text-[20px] font-semibold leading-none tracking-[-0.35px] tabular-nums text-white"
                      >
                        {selectedCountLabel}
                      </span>
                    </div>

                     

                    <div className="flex shrink-0 flex-row items-center gap-[2px] text-white/75">
                      <button
                        type="button"
                        onClick={handleToggleMute}
                        aria-label={
                          allSelectedMuted
                            ? language == "english"
                              ? "Unmute"
                              : "فعال‌سازی اعلان"
                            : language == "english"
                              ? "Mute"
                              : "بی‌صدا کردن"
                        }
                        title={
                          allSelectedMuted
                            ? language == "english"
                              ? "Unmute"
                              : "فعال‌سازی اعلان"
                            : language == "english"
                              ? "Mute"
                              : "بی‌صدا کردن"
                        }
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-150 hover:bg-white/[0.09] hover:text-white active:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                      >
                        {allSelectedMuted ? (
                          <Bell size={22} strokeWidth={2.05} />
                        ) : (
                          <BellOff size={22} strokeWidth={2.05} />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleToggleArchive}
                        aria-label={
                          showArchived
                            ? language == "english"
                              ? "Unarchive"
                              : "خارج کردن از بایگانی"
                            : language == "english"
                              ? "Archive"
                              : "بایگانی"
                        }
                        title={
                          showArchived
                            ? language == "english"
                              ? "Unarchive"
                              : "خارج کردن از بایگانی"
                            : language == "english"
                              ? "Archive"
                              : "بایگانی"
                        }
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-150 hover:bg-white/[0.09] hover:text-white active:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                      >
                        {showArchived ? (
                          <ArchiveRestore size={22} strokeWidth={2.05} />
                        ) : (
                          <Archive size={22} strokeWidth={2.05} />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsDeleteDialogOpen(true)}
                        aria-label={language == "english" ? "Delete" : "حذف"}
                        title={language == "english" ? "Delete" : "حذف"}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/75 transition-colors duration-150 hover:bg-red-400/[0.12] hover:text-red-200 active:bg-red-400/[0.18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300/40"
                      >
                        <Trash2 size={22} strokeWidth={2.05} />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setIsSelectionMenuOpen((previous) => !previous)
                        }
                        aria-label={language == "english" ? "More" : "بیشتر"}
                        title={language == "english" ? "More" : "بیشتر"}
                        aria-haspopup="menu"
                        aria-expanded={isSelectionMenuOpen}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-150 hover:bg-white/[0.09] hover:text-white active:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                      >
                        <EllipsisVertical size={22} strokeWidth={2.05} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Header Top */}
                    <div
                      className={`flex ${
                        language == "english" ? "flex-row" : "flex-row"
                      } items-center justify-between ${isSearch && "hidden"} pl-[20px] pr-[7px] pt-[10px] pb-2 z-[99]`}
                    >
                      {language == "english" ? (
                        <h1 className="text-[19px] font-semibold tracking-tight text-white">
                          Telegraph
                        </h1>
                      ) : (
                        <h1 className="text-[20px] font-semibold tracking-tight text-white">
                          تلگراف
                        </h1>
                      )}

                      <span className={`${isDark ? "text-white" : "text-black"} p-1 flex gap-[7.5px] items-center`}>
                        <span className={`${isScrolled ? "opacity-100 scale-100" : "opacity-0 scale-0"}   transition-all duration-500 cursor-pointer w-[42.5px] h-[42.5px] rounded-full flex items-center justify-center ${isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"} border-x
            border-white/10 shadow-lg`}>
                          <SearchIcon size={20} />
                        </span>
                        <div onClick={()=>setIsOpen4(true)} className={`flex items-center justify-center w-[42.5px] h-[42.5px] rounded-full ${isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"} border-y
            border-white/10 shadow-lg`}>
                          <EllipsisVertical size={20} />
                        </div>
                      </span>
                    </div>


                    
                    
                  </>
                )}
              </div>

             

              {/* Selection More Menu */}
              {isSelectionMode && (
                <div className="relative z-[70] h-0 w-full">
                  {isSelectionMenuOpen && (
                    <button
                      type="button"
                      onClick={() => setIsSelectionMenuOpen(false)}
                      aria-label={language == "english" ? "Close menu" : "بستن منو"}
                      className="fixed inset-0 z-[65] cursor-default"
                    />
                  )}

                  <div
                    role="menu"
                    aria-hidden={!isSelectionMenuOpen}
                    className={`absolute right-[12px] top-[8px] z-[70] flex w-[220px] origin-top-right flex-col gap-[3px] overflow-hidden rounded-[14px] border border-white/[0.09] p-[6px] shadow-[0_14px_36px_rgba(0,0,0,0.34)] backdrop-blur-xl transition-all duration-200 ease-out ${
                      isDark ? "bg-[#282c3f]" : "bg-[var(--app-theme-panel)]"
                    } ${
                      isSelectionMenuOpen
                        ? "translate-y-0 scale-100 opacity-100 pointer-events-auto"
                        : "pointer-events-none translate-y-[-5px] scale-[0.98] opacity-0"
                    }`}
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSelectAll}
                      className={`flex min-h-[44px] w-full items-center gap-[12px] rounded-[10px] px-[12px] text-[14px] font-medium transition-colors duration-150 hover:bg-white/[0.08] active:bg-white/[0.13] ${
                        isDark ? "text-white/90" : "text-[var(--app-theme-text)]"
                      } ${
                        language == "english" ? "flex-row" : "flex-row-reverse"
                      }`}
                    >
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center ${
                        isDark ? "text-white/65" : "text-[var(--app-theme-muted)]"
                      }`}>
                        <CheckCheck size={19} strokeWidth={2.1} />
                      </span>
                      <span>{language == "english" ? "Select all" : "انتخاب همه"}</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleTogglePin}
                      className={`flex min-h-[44px] w-full items-center gap-[12px] rounded-[10px] px-[12px] text-[14px] font-medium transition-colors duration-150 hover:bg-white/[0.08] active:bg-white/[0.13] ${
                        isDark ? "text-white/90" : "text-[var(--app-theme-text)]"
                      } ${
                        language == "english" ? "flex-row" : "flex-row-reverse"
                      }`}
                    >
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center ${
                        isDark ? "text-white/65" : "text-[var(--app-theme-muted)]"
                      }`}>
                        {allSelectedPinned ? (
                          <PinOff size={19} strokeWidth={2.1} />
                        ) : (
                          <Pin size={19} strokeWidth={2.1} />
                        )}
                      </span>
                      <span>
                        {allSelectedPinned
                          ? language == "english"
                            ? "Unpin"
                            : "برداشتن سنجاق"
                          : language == "english"
                            ? "Pin"
                            : "سنجاق کردن"}
                      </span>
                    </button>
                  </div>
                </div>
              )}

            

              {/* Contacts */}
              <div
                onScroll={(e) => {
                  setIsScrolled2(e.currentTarget.scrollTop > 10);
                }}
                className={`overflow-y-scroll scrollbar-none pb-[90px] ${
                  activeCategory2 == 1 ? `${back[1]}` : "hidden"
                }`}
              >
                

                {activeCategory2 == 1 && (
                  <>
                    <div
                      className={`z-20 transition-all duration-200 pt-[15px] ${
                        search.length == 0
                          ? "opacity-0 scale-75 hidden"
                          : "opacity-100 scale-100"
                      }`}
                    >
                      <div className="flex flex-col items-start w-full min-w-0">
                        {contactsLoading ? (
                          <div
                            className="w-full py-5 text-center text-gray-400"
                            dir="rtl"
                          >
                            در حال جست‌وجو...
                          </div>
                        ) : contactsError ? (
                          <div
                            className="w-full py-5 text-center text-red-400"
                            dir="rtl"
                          >
                            {contactsError}
                          </div>
                        ) : search.trim().length < 2 ? (
                          <div
                            className="w-full py-5 text-center text-gray-400"
                            dir="rtl"
                          >
                            برای جست‌وجو حداقل دو حرف وارد کنید.
                          </div>
                        ) : searchedContactItems.length === 0 ? (
                          <div
                            className="w-full py-5 text-center text-gray-500"
                            dir="rtl"
                          >
                            مخاطبی با این مشخصات یافت نشد.
                          </div>
                        ) : (
                          searchedContactItems.map((item, index) => (
                            <div
                              ref={contactsRef}
                              onClick={() =>
                                void openPrivateConversation(
                                  item.peer,
                                  index
                                )
                              }
                              key={item.userId}
                              className={`transition-all duration-300 active:bg-white/20 hover:bg-white/20 py-[10px] pl-[20px] flex min-w-full gap-[10px] items-center ${
                                selectedConversation === index
                                  ? "bg-white/[0.08]"
                                  : ""
                              }`}
                            >
                              <div
                                className={`bg-conic-180 w-[42.5px] h-[42.5px] rounded-full ${item.colorClasses}`}
                              />

                              <div className="flex flex-col leading-[18px] min-w-0">
                                <span className="text-white text-[15px]">
                                  {item.title}
                                </span>

                                <span className="text-gray-500 text-[14px]">
                                  {item.peer?.username
                                    ? `@${item.peer.username}`
                                    : ""}
                                </span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      <div
                        className="flex items-center justify-center mt-[15px]"
                        dir="rtl"
                      >
                        {data2.filter((item) =>
                          item.title
                            .toLowerCase()
                            .includes(search.toLocaleLowerCase())
                        ).length == 0 && (
                          <span className="text-gray-500 font-medium text-[17px]">
                            مخاطبی با این نام یافت نشد.
                          </span>
                        )}
                      </div>
                    </div>

                    <div
            onClick={isSearch2 ? () => setIsSearch2(null) : undefined}
            className={`fixed inset-0 z-[40] ${
              isSearch2 ? "panels-a-backdrop-enter" : "panels-a-backdrop-exit"
            }`}
          />    

                    <div className="fixed inset-x-0 h-[110px] z-[50] flex flex-row-reverse items-center justify-between px-[15px]">
  {/* Layer 1: soft blur across the whole header */}
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 backdrop-blur-[7px] transition-opacity duration-300 ease-out ${
      isScrolled2 ? "opacity-100" : "opacity-0"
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
      isScrolled2 ? "opacity-100" : "opacity-0"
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
      isScrolled2 ? "opacity-100" : "opacity-0"
    }`}
  />

  <div className="invisible " />

  <span className="absolute text-[17px] -mt-[42.5px] font-bold mx-auto text-center left-1/2 -translate-x-1/2 text-white">
    Contacts
  </span>

  <span onClick={()=>setIsSearch2(true)} className={`${isSearch2 ? "w-3/3" : "w-[42.5px]"} origin-right opacity-100 scale-100 transition-all -mt-[43.5px] ml-[100%] shrink-0 duration-300 cursor-pointer h-[42.5px] rounded-full flex z-[90] items-center ml-[15px] justify-center ${isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"} border-x
            border-white/10 shadow-lg`}>
                          <span className={`transition-all absolute duration-300 ${isSearch2 ? "opacity-0" : "opacity-100"}`}><SearchIcon size={20} /></span>

                          <div className={`transition-all duration-400 w-full h-[42.5px] rounded-full flex flex-row-reverse items-center justify-between ${isSearch2 ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-auto"}`}>
                            <input
                maxLength={35}
                required dir="rtl"
                type="text"
                autoComplete="off"
                autoFocus={isSearch2}
                value={search2}
                onChange={(e) => setSearch2(e.target.value)}
                placeholder="جستجوی مخاطبین"
                className={`
                  ${language == "english" ? "text-left" : "text-right"}
                  border-0 pr-[20px]
                  bg-transparent
                  text-white ${isDark ? "placeholder:text-[#89848e]" : "placeholder:text-[#88838d]"} placeholder:font-normal placeholder:text-[16px]
                  font-medium
                  w-full
                  
                  h-[42.5px]
                  appearance-none
                  outline-0
                `}
              />
              <div onClick={(e) => {
    e.stopPropagation();
    setIsSearch2(false);
  }} className={`${isSearch2 ? "scale-100 opacity-100" : "scale-0 opacity-0"} transition-all duration-400 ${isDark ? "text-[#89848e]" : "text-[#88838d]"} ml-[10px]`} >
                <X size={22.5} />
              </div>
                          </div>
                        </span>
</div>


<div
            onClick={isSearch2 ? () => setIsSearch2(null) : undefined}
            className={`fixed inset-0 z-[40] ${
              isSearch2 ? "panels-a-backdrop-enter" : "panels-a-backdrop-exit"
            }`}
          />                    
                    
                    <div
            onClick={isOpen5 ? () => setIsOpen5(null) : undefined}
            className={`fixed inset-0 z-[40] ${
              isOpen5 ? "panels-a-backdrop-enter" : "panels-a-backdrop-exit"
            }`}
          />

                    <div
                      className={`z-10 transition-all duration-200 ${
                        search.length == 0
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-75"
                      }`}
                    >
                      <div
                        className={`${
                          back[2]
                        } max-w-full rounded-2xl h-[100px] flex flex-col items-start justify-center mt-[62.5px] mx-[15px] box-border`}
                      >
                        <div
                          onClick={() => setActiveA("new-group")}
                          className={`w-full transition-all duration-300 rounded-t-2xl active:bg-white/20 px-[20px] py-[10px] flex ${
                            language == "english"
                              ? "flex-row"
                              : "flex-row-reverse"
                          } items-center gap-[25px]`}
                        >
                          <div className="w-[27px] h-[27px] rounded-lg bg-blue-400 outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white">
                            <FontAwesomeIcon icon={faUserGroup} />
                          </div>

                          {language == "english" ? (
                            <span className="text-white text-[17px] font-normal">
                              New Group
                            </span>
                          ) : (
                            <span className="text-white text-[17px] font-normal">
                              گروه جدید
                            </span>
                          )}
                        </div>

                        <div
                          onClick={() => setActiveA("new-message")}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setActiveA("new-message");
                            }
                          }}
                          className={`w-full cursor-pointer transition-all duration-300 rounded-b-2xl active:bg-white/20 px-[20px] py-[10px] flex ${
                            language == "english"
                              ? "flex-row"
                              : "flex-row-reverse"
                          } items-center gap-[25px]`}
                        >
                          <div className="w-[27px] h-[27px] rounded-lg bg-green-500 outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white">
                            <FontAwesomeIcon icon={faBullhorn} />
                          </div>

                          {language == "english" ? (
                            <span className="text-white text-[17px] font-normal">
                              New Channel
                            </span>
                          ) : (
                            <span className="text-white text-[17px] font-normal">
                              کانال جدید
                            </span>
                          )}
                        </div>
                      </div>

                      <div
                        className={`${
                          back[2]
                        } max-w-full rounded-2xl h-auto pt-[12px] pb-[10px] flex flex-col gap-[15px] ${
                          language == "english" ? "items-start" : "items-end"
                        } mt-[15px] mx-[15px] box-border`}
                      >
                        {language == "english" ? (
                          <span className="text-left text-blue-300 font-semibold text-[15px] ml-[20px]">
                            Sorted by last seen time
                          </span>
                        ) : (
                          <span className={`${accentTextClass} font-semibold text-[13px] mr-[20px] `}>
                            مرتب شده بر اساس آخرین بازدید
                          </span>
                        )}

                        <div className="flex flex-col items-start w-full">
                          {recentContactItems.map((item, index) => (
                            <div
                              ref={contactsRef}
                              onClick={() =>
                                void openPrivateConversation(
                                  item.peer,
                                  index
                                )
                              }
                              key={item.conversationId}
                              className={`transition-all duration-300 active:bg-white/20 hover:bg-white/20 py-[10px] flex ${
                                language == "english"
                                  ? "flex-row pl-[20px]"
                                  : "flex-row-reverse pr-[15px]"
                              } min-w-full gap-[10px] items-center ${
                                selectedConversation === index
                                  ? "bg-white/[0.08]"
                                  : ""
                              }`}
                            >
                              <div
                                className={`bg-conic-180 w-[42.5px] h-[42.5px] rounded-full ${item.colorClasses}`}
                              />

                              <div className="flex flex-col leading-[18px]">
                                <span
                                  className={`text-white text-[15px] ${
                                    language == "english"
                                      ? "text-left"
                                      : "text-right"
                                  }`}
                                >
                                  {item.title}
                                </span>

                                <span className="text-gray-500 text-[14px]">
                                  {item.peer?.isOnline
                                    ? language === "english"
                                      ? "Online"
                                      : "آنلاین"
                                    : item.peer?.lastSeen
                                      ? new Date(
                                          item.peer.lastSeen
                                        ).toLocaleString(
                                          language === "english"
                                            ? "en-US"
                                            : "fa-IR"
                                        )
                                      : language === "english"
                                        ? "Last seen recently"
                                        : "آخرین بازدید نامشخص"}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}

              </div>

              {/* Settings */}
              <div
                onScroll={(e) => {
                  setIsScrolled3(e.currentTarget.scrollTop > 45);
                }}
                className={`overflow-y-scroll scrollbar-none ${back[1]} pb-[90px] ${
                  activeCategory2 == 2 ? "" : "hidden"
                }`}
              >
                <div className="fixed inset-x-0 h-[110px] z-[40] flex items-center justify-between px-[15px]">
  {/* Layer 1: soft blur across the whole header */}
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 backdrop-blur-[7px] transition-opacity duration-300 ease-out ${
      isScrolled3 ? "opacity-100" : "opacity-0"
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
      isScrolled3 ? "opacity-100" : "opacity-0"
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
      isScrolled3 ? "opacity-100" : "opacity-0"
    }`}
  />

  <div
          onClick={()=>setActiveB(null)}
            className={`
              hidden w-[50px]
              h-[50px]
              rounded-full
              ${isDark ? "bg-[#181818]" : "bg-[#edebeb]"}
              z-[50]
              top-[14px]
              left-[15px]
              absolute
              border-y
              border-white/6
              flex
              items-center
              justify-center
              text-white
            `}
          ><X size={22.5}/></div>

  <span className={`relative text-[17px] -mt-[41px] font-bold mx-auto text-white ${isScrolled3 ? "opacity-100" : "opacity-0"}`}>
    Settings
  </span>

  <div
            className={`
              ${
                isOpen7
                  ? `min-w-[200px] h-[57.5px] px-[15px] py-[10px] rounded-3xl ${
                      isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"
                    }`
                  : `w-[95px] h-[50px] rounded-3xl ${
                      isDark ? "bg-[#181818] text-white" : "bg-[#edebeb] text-black"
                    }`
              }
              transition-all
              duration-350
              ease-out
              z-[50]
              top-[14px]
              right-[15px]
              absolute
              border-y border-white/6
              flex
              items-center
              justify-between
              px-[13.5px]
              shadow-lg
            `}
          >
            {!isOpen7 && (
              <span
                onClick={()=>setDes("account")}
                className={`
                  transition-opacity
                  duration-100
                  ${isOpen7 ? "opacity-0" : "opacity-100"}
                
                `}
              >
                <Edit2 size={20} />
              </span>
            )}

            {!isOpen7 && (
              <span
                onClick={() => setIsOpen7(true)}
                className={`
                  transition-opacity
                  duration-100
                  cursor-pointer
                  ${isOpen7 ? "opacity-0" : "opacity-100"}
                
                `}
              >
                <EllipsisVertical size={22} />
              </span>
            )}

            {isOpen7 && (
              <div
                className={`
                  flex items-center font-normal text-[17px]
                  gap-[16px]
                  transition-opacity
                  duration-100
                  w-full ml-[6px]
                  ${isOpen7 ? "opacity-100" : "opacity-0"}
                  text-red-400
                `}
              >
                <LogOut size={22} />

                <span className="tracking-wide">
                  Log Out
                </span>
              </div>
            )}
          </div>
</div>

<div
            onClick={isOpen6 ? () => setIsOpen6(null) : undefined}
            className={`fixed inset-0 z-[40] ${
              isOpen6 ? "panels-a-backdrop-enter" : "panels-a-backdrop-exit"
            }`}
          />

                {activeCategory2 == 2 && (
                  <div className={`  relative pb-10`}>
                   
                    {isOpen && (
                      <div
                        onClick={() => setIsOpen(false)}
                        className="pointer-events-none fixed inset-0 z-[40]"
                      />
                    )}

                    <div
                      className={`fixed z-[50] px-[12.5px] py-[12.5px] w-[200px] rounded-[5px] top-[25px] right-[20px] flex flex-col gap-[25px] origin-top-right transition-all duration-200 ease-out ${
                        isOpen
                          ? "opacity-100 scale-100 translate-x-0 translate-y-0 pointer-events-auto"
                          : "opacity-0 scale-0 translate-x-[-10px] translate-y-[10px] pointer-events-none"
                      }`}
                    >
                      {language == "english" ? (
                        <div
                          onClick={handleLogout}
                          className="flex cursor-pointer gap-[10px]"
                        >
                          <span className="text-red-400">
                            <LogOut size={22.5} />
                          </span>

                          <span className="text-red-400">
                            Log Out
                          </span>
                        </div>
                      ) : (
                        <div
                          onClick={handleLogout}
                          className="flex cursor-pointer flex-row-reverse gap-[10px]"
                        >
                          <span className="text-red-400">
                            <LogOut size={22.5} />
                          </span>

                          <span className="text-red-400">
                            خروج از حساب
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-[70px] flex flex-col items-center justify-center w-full">
                      <div className="relative w-[110px] h-[110px] rounded-full object-cover bg-[url(/icon.png)] bg-cover bg-center">
                        <div className="absolute -bottom-[3px] -right-[3px] flex items-center justify-center text-white w-[30px] h-[30px] border-[2.5px] box-content border-black rounded-full bg-blue-600">
                          <FontAwesomeIcon icon={faCamera} />
                        </div>
                      </div>

                      <div className="flex flex-col items-center mt-[20px] leading-[25px]">
                        <span className="text-[20px] font-semibold text-white">
                          {displayName}
                        </span>

                        <div className="flex items-center gap-[10px] text-[13.5px] font-normal text-gray-400">
                          <span>{mobile}</span>
                          <span className="w-[5px] h-[5px] bg-gray-500 rounded-full"></span>
                          <span>{userName}</span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`${
                        back[2]
                      } border-y border-white/6 shadow-lg max-w-full rounded-2xl h-auto py-[7px] flex flex-col items-start mt-[15px] mx-[15px] box-border`}
                    >
                      <div
                        onClick={() => setDes("account")}
                        className={`flex ${
                          language == "english"
                            ? "flex-row"
                            : "flex-row-reverse"
                        } gap-[17px] items-center h-[57px] w-full px-[20px]`}
                      >
                        <div className="w-[27px] h-[27px] rounded-lg bg-blue-400 outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white">
                          <FontAwesomeIcon icon={faCircleUser} />
                        </div>

                        {language == "english" ? (
                          <div className="flex flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              Account
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              Number, Username, Bio
                            </span>
                          </div>
                        ) : (
                          <div className="flex text-right flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              حساب کاربری
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              شماره همراه, نام کاربری, بیو
                            </span>
                          </div>
                        )}
                      </div>

                      <div
                        onClick={() => setDes("chat-settings")}
                        className={`flex ${
                          language == "english"
                            ? "flex-row"
                            : "flex-row-reverse"
                        } gap-[17px] items-center h-[57px] w-full px-[20px]`}
                      >
                        <div className="w-[27px] h-[27px] rounded-lg bg-yellow-400 outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white">
                          <MessageCircleMore
                            size={18}
                            className="fill-current"
                          />
                        </div>

                        {language == "english" ? (
                          <div className="flex flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              Chat Settings
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              Wallpaper, Night Mode, Animations
                            </span>
                          </div>
                        ) : (
                          <div className="flex text-right flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              تنظیمات ظاهری
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              پس زمینه, تم, حالت شب
                            </span>
                          </div>
                        )}
                      </div>

                      <div
                      onClick={() => setDes("privacy-security")}
                        className={`flex ${
                          language == "english"
                            ? "flex-row"
                            : "flex-row-reverse"
                        } gap-[17px] items-center h-[57px] w-full px-[20px]`}
                      >
                        <div className="w-[27px] h-[27px] rounded-lg bg-green-500 outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white">
                          <FontAwesomeIcon icon={faKey} />
                        </div>

                        {language == "english" ? (
                          <div className="flex flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              Privacy & Security
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              Last Seen, Devices, Passkeys
                            </span>
                          </div>
                        ) : (
                          <div className="flex text-right flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              امنیت
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              آخرین بازدید, دستگاه ها
                            </span>
                          </div>
                        )}
                      </div>

                      <div
                      onClick={() => setDes("notifications")}
                        className={`flex ${
                          language == "english"
                            ? "flex-row"
                            : "flex-row-reverse"
                        } gap-[17px] items-center h-[57px] w-full px-[20px]`}
                      >
                        <div className="w-[27px] h-[27px] rounded-lg bg-red-400 outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white">
                          <FontAwesomeIcon icon={faVolumeHigh} />
                        </div>

                        {language == "english" ? (
                          <div className="flex flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              Notifications
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              Sounds, Calls, Badges
                            </span>
                          </div>
                        ) : (
                          <div className="flex text-right flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              اعلان ها
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              صدا
                            </span>
                          </div>
                        )}
                      </div>

                      <div
                      onClick={() => setDes("chat-folders")}
                        className={`flex ${
                          language == "english"
                            ? "flex-row"
                            : "flex-row-reverse"
                        } gap-[17px] items-center h-[57px] w-full px-[20px]`}
                      >
                        <div className="w-[27px] h-[27px] rounded-lg bg-blue-400 outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white">
                          <FontAwesomeIcon icon={faFolder} />
                        </div>

                        {language == "english" ? (
                          <div className="flex flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              Chat Folders
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              Sort chats into folders
                            </span>
                          </div>
                        ) : (
                          <div className="flex text-right flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              دسته بندی مکالمه ها
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              مرتب سازی چت ها با فولدر ها
                            </span>
                          </div>
                        )}
                      </div>

                      <div
                        className={`flex ${
                          language == "english"
                            ? "flex-row"
                            : "flex-row-reverse"
                        } gap-[17px] items-center h-[57px] w-full px-[20px]`}
                      >
                        <div className="w-[27px] h-[27px] rounded-lg bg-blue-400 outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white">
                          <FontAwesomeIcon icon={faLaptop} />
                        </div>

                        {language == "english" ? (
                          <div className="flex flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              Devices
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              Manage connected devices
                            </span>
                          </div>
                        ) : (
                          <div className="flex text-right flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              دستگاه ها
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              مدیریت دستگاه های متصل
                            </span>
                          </div>
                        )}
                      </div>

                      <div
                        onClick={()=>setDes("language")}
                        className={`flex ${
                          language == "english"
                            ? "flex-row"
                            : "flex-row-reverse"
                        } gap-[17px] items-center h-[57px] w-full px-[20px]`}
                      >
                        <div className={`w-[27px] h-[27px] rounded-lg ${contactAccentFillClass} outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white`}>
                          <FontAwesomeIcon icon={faGlobe} />
                        </div>

                        {language == "english" ? (
                          <div className="flex flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              Language
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              English
                            </span>
                          </div>
                        ) : (
                          <div className="flex text-right flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              زبان
                            </span>

                            <span className="text-gray-500 font-normal text-[12.5px]">
                              انگلیسی, فارسی
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      className={`${
                         back[2]
                      } border-y border-white/6 shadow-lg max-w-full rounded-2xl h-auto py-[7px] flex flex-col ${
                        language == "english" ? "items-start" : "items-end"
                      } mt-[15px] mx-[15px] box-border`}
                    >
                      {language == "english" ? (
                        <span className="text-left text-blue-300 font-semibold text-[15px] ml-[20px] mt-[5px]">
                          Help
                        </span>
                      ) : (
                        <span className="text-right text-blue-300 font-semibold text-[15px] mr-[20px] mt-[5px]">
                          کمک
                        </span>
                      )}

                      <div
                        className={`flex ${
                          language == "english"
                            ? "flex-row"
                            : "flex-row-reverse"
                        } gap-[17px] items-center h-[57px] w-full px-[20px]`}
                      >
                        <div className="w-[27px] h-[27px] rounded-lg bg-blue-400 outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white">
                          <FontAwesomeIcon icon={faCircleQuestion} />
                        </div>

                        {language == "english" ? (
                          <div className="flex flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              Telegraph FAQ
                            </span>
                          </div>
                        ) : (
                          <div className="flex text-right flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              سوالات متداول تلگراف
                            </span>
                          </div>
                        )}
                      </div>

                      <div
                        className={`flex ${
                          language == "english"
                            ? "flex-row"
                            : "flex-row-reverse"
                        } gap-[17px] items-center h-[57px] w-full px-[20px]`}
                      >
                        <div className="w-[27px] h-[27px] rounded-lg bg-green-400 outline-[0.5px] outline-white/60 -outline-offset-1 flex items-center justify-center text-white">
                          <FontAwesomeIcon icon={faShield} />
                        </div>

                        {language == "english" ? (
                          <div className="flex flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              Privacy Policy
                            </span>
                          </div>
                        ) : (
                          <div className="flex text-right flex-col leading-[22.5px]">
                            <span className="text-white font-medium text-[15px]">
                              گزارش امنیتی
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <div
                onScroll={(e) => {
                  setIsScrolled4(e.currentTarget.scrollTop > 10);
                }}
                className={`min-h-screen scrollbar-none pb-[90px] ${
                  activeCategory2 == 3 ? `${back[1]}` : "hidden"
                }`}
              >

               


                {isOpen1 && (
                  <div
                    onClick={() => setIsOpen1(false)}
                    className={`${isDark ? "bg-black/17" : "bg-black/3"} z-40 w-full h-screen absolute`}
                  />
                )}

          

                {isOpen2 && (
                  <div
                    onClick={() => setIsOpen2(false)}
                    className={`${isDark ? "bg-black/17" : "bg-black/3"} z-40 w-full h-screen absolute`}
                  />
                )}

                {isOpen3 && (
                  <div
                    onClick={() => setIsOpen3(false)}
                    className={`${isDark ? "bg-black/17" : "bg-black/3"} z-40 w-full h-screen absolute`}
                  />
                )}

                

                <div className="relative w-full overflow-hidden z-30 transition-[height] duration-300 ease-out h-[58px]">
                  <div
                    className={` ${back[1]} fixed z-[60] w-full flex items-center justify-between px-4 pt-3 pb-3`}
                  >
                    <h1
                      className={`text-[19px] font-semibold text-white tracking-tight ${
                        !isScrolled4 ? "invisible" : ""
                      }`}
                    >
                      Connecting...
                    </h1>

                    {isOpen && (
                      <div
                        onClick={() => setIsOpen(false)}
                        className={`${isDark ? "bg-black/17" : "bg-black/7"} fixed inset-0 z-[40]`}
                      />
                    )}

                    <div
  className={`
    ${
      isOpen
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
    px-[13.5px] ${isOpen ? "w-[260px] h-auto" : "w-[50px] h-[50px]"}
  `}
  
>
  {!isOpen && (
    <span
      onClick={() => setIsOpen(true)}
      className={`
        transition-all
        duration-300
        cursor-pointer
        ${isOpen ? "opacity-0" : "opacity-100"}
      `}
    >
      <EllipsisVertical size={22} />
    </span>
  )}


    <div className={`overflow-hidden text-nowrap flex flex-col gap-[27px] font-normal text-[17px] ml-[7px] transition-all duration-750 ${isOpen ? "opacity-100" : "opacity-0"}`}>

      

      <div
        className={`
          flex items-center
          gap-[19px]
          w-full
          
        `}
      >
        <div className="shrink-0"><Palette size={22.5} /></div>

        <span className="tracking-wide">
          Change profile color
        </span>
      </div>

      <div
      onClick={()=>setActiveA("username-s-a")}
        className={`
          flex items-center 
          gap-[19px]
    
          w-full shrink-0
          
        `}
      >
        <div className="shrink-0"><FontAwesomeIcon icon={faAt} size="22.5" /></div>

        <span className="tracking-wide">
          Change username
        </span>
      </div>

      <div onClick={()=>setActiveA("test")}
        className={`
          flex items-center
          gap-[19px]
    
          w-full
      
        `}
      >
        <div className="shrink-0"><FontAwesomeIcon icon={faLink} size="22.5"/></div>

        <span className="tracking-wide">
          Copy link to profile
        </span>
      </div>

    </div>
  
</div>
                  </div>
                </div>

                {activeCategory2 == 3 && (
                  <div className={`${back[1]} relative`}>
                    

                    

                    <div className="mt-[5px] flex flex-col items-center justify-center w-full">
                      <div className="relative w-[110px] h-[110px] rounded-full object-cover bg-[url(/icon.png)] bg-cover bg-center" />

                      <div className="flex flex-col items-center mt-[14px] leading-[25px]">
                        <span className="text-[20px] font-semibold text-white">
                          {displayName}
                        </span>

                        <div className="flex items-center gap-[10px] text-[13.5px] font-normal text-gray-400">
                          <span>online</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between max-w-full gap-[15px] mx-[15px] mt-[15px]">
                      <span
                        className={`basis-1/3 ${
                          back[2]
                        } h-[55px] rounded-2xl flex flex-col items-center justify-center text-white gap-[1.7px] border-y border-white/6 shadow-lg`}
                      >
                        <span>
                          <FontAwesomeIcon icon={faCamera} />
                        </span>

                        <span className="text-[12.5px] font-semibold">
                          Set Photo
                        </span>
                      </span>

                      <span
                        onClick={() => setActiveA("account")}
                        className={`basis-1/3 ${
                          back[2]
                        } h-[55px] rounded-2xl flex flex-col items-center justify-center text-white gap-[1.7px] border-y border-white/6 shadow-lg`}
                      >
                        <span>
                          <FontAwesomeIcon icon={faPen} />
                        </span>

                        <span className="text-[12.5px] font-semibold">
                          Edit Info
                        </span>
                      </span>

                      <span
                        onClick={() => {setActiveA("settings");}}
                        className={`basis-1/3 ${
                          back[2]
                        } h-[55px] rounded-2xl flex flex-col items-center justify-center text-white gap-[1.7px] border-y border-white/6 shadow-lg`}
                      >
                        <span>
                          <FontAwesomeIcon icon={faGear} />
                        </span>

                        <span className="text-[12.5px] font-semibold">
                          Settings
                        </span>
                      </span>
                    </div>

                    <div
                      className={`${
                        back[2]
                      }  rounded-2xl h-auto py-[7px] flex flex-col items-start mt-[20px] mx-[15px] box-border border-y border-white/6 shadow-lg`}
                    >
                      <div className=" flex gap-[17px] items-center h-[57px] w-full px-[20px]">
                        <div
                          onClick={() => setIsOpen1(true)}
                          className="relative flex flex-col leading-[22.5px] min-w-full"
                        >
                          <span className="text-white font-medium text-[15px]">
                            {mobile}
                          </span>

                          <span className="text-gray-500 font-normal text-[12.5px]">
                            Mobile
                          </span>

                          <div
                            className={`z-50 absolute ${
                              isDark ? "bg-[#212121]" : "bg-[#ffffff]"
                            } px-[12.5px] py-[12.5px] w-[200px] h-auto rounded-[5px] top-[10px] ${
                              language == "english"
                                ? "left-[170px] origin-top-right"
                                : "right-[1px] origin-top-left"
                            } flex flex-col gap-[25px] transition-all duration-100 ease-out ${
                              isOpen1
                                ? "opacity-100 scale-100 translate-x-0 translate-y-0 pointer-events-auto"
                                : "opacity-0 scale-0 translate-x-[-10px] translate-y-[10px] pointer-events-none"
                            }`}
                          >
                            {language == "english" ? (
                              <div
                                onClick={() => {
                                  setIsOpen1(false);
                                }}
                                className="flex gap-[10px]"
                              >
                                <span className="text-gray-500">
                                  <Copy />
                                </span>

                                <span className="text-white">
                                  Copy mobile
                                </span>
                              </div>
                            ) : (
                              <div
                                onClick={() => {
                                  setIsOpen1(false);
                                }}
                                className="flex flex-row-reverse gap-[10px]"
                              >
                                <span className="text-gray-500">
                                  <Copy />
                                </span>

                                <span className="text-white">
                                  کپی شماره همراه
                                </span>
                              </div>
                            )}

                            {language == "english" ? (
                              <div className="flex gap-[10px]">
                                <span className="text-gray-500">
                                  <Pencil />
                                </span>

                                <span className="text-white">
                                  Change mobile
                                </span>
                              </div>
                            ) : (
                              <div className="flex flex-row-reverse gap-[10px]">
                                <span className="text-gray-500">
                                  <Pencil />
                                </span>

                                <span className="text-white">
                                  تغییر شماره همراه
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-[17px] items-center h-[57px] w-full px-[20px]">
                        <div
                          onClick={() => setIsOpen2(true)}
                          className="relative flex flex-col leading-[22.5px] min-w-full"
                        >
                          <span className="text-white font-medium text-[15px]">
                            {userName}
                          </span>

                          <span className="text-gray-500 font-normal text-[12.5px]">
                            Username
                          </span>

                          <div
                            className={`z-50 absolute ${
                              
                              isDark ? "bg-[#212121]" : "bg-[#ffffff]"
                            
                            } px-[12.5px] py-[12.5px] w-[200px] h-auto rounded-[5px] top-[10px] ${
                              language == "english"
                                ? "left-[170px] origin-top-right"
                                : "right-[1px] origin-top-left"
                            } flex flex-col gap-[25px] transition-all duration-100 ease-out ${
                              isOpen2
                                ? "opacity-100 scale-100 translate-x-0 translate-y-0 pointer-events-auto"
                                : "opacity-0 scale-0 translate-x-[-10px] translate-y-[10px] pointer-events-none"
                            }`}
                          >
                            {language == "english" ? (
                              <div
                                onClick={() => {
                                  setIsOpen2(false);
                                }}
                                className="flex gap-[10px]"
                              >
                                <span className="text-gray-500">
                                  <Copy />
                                </span>

                                <span className="text-white">
                                  Copy username
                                </span>
                              </div>
                            ) : (
                              <div
                                onClick={() => {
                                  setIsOpen2(false);
                                }}
                                className="flex flex-row-reverse gap-[10px]"
                              >
                                <span className="text-gray-500">
                                  <Copy />
                                </span>

                                <span className="text-white">
                                  کپی نام کاربری
                                </span>
                              </div>
                            )}

                            {language == "english" ? (
                              <div
                                onClick={() => setActiveA("username-t-a")}
                                className="flex gap-[10px]"
                              >
                                <span className="text-gray-500">
                                  <Pencil />
                                </span>

                                <span className="text-white">
                                  Change username
                                </span>
                              </div>
                            ) : (
                              <div
                                onClick={() => setActiveA("username-s-a")}
                                className="flex flex-row-reverse gap-[10px]"
                              >
                                <span className="text-gray-500">
                                  <Pencil />
                                </span>

                                <span className="text-white">
                                  تغییر نام کاربری
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-[17px] items-center h-[57px] w-full px-[20px]">
                        <div
                          onClick={() => setIsOpen3(true)}
                          className="relative flex flex-col leading-[22.5px] min-w-full"
                        >
                          <span className="text-white font-medium text-[15px]">
                            Apr 16, 2010 (16 years old)
                          </span>

                          <span className="text-gray-500 font-normal text-[12.5px]">
                            Birthday
                          </span>

                          <div
                            className={`z-50 absolute ${
                              isDark ? "bg-[#212121]" : "bg-[#ffffff]"
                            } px-[12.5px] py-[12.5px] w-[200px] h-auto rounded-[5px] top-[10px] ${
                              language == "english"
                                ? "left-[170px] origin-top-right"
                                : "right-[1px] origin-top-left"
                            } flex flex-col gap-[25px] transition-all duration-100 ease-out ${
                              isOpen3
                                ? "opacity-100 scale-100 translate-x-0 translate-y-0 pointer-events-auto"
                                : "opacity-0 scale-0 translate-x-[-10px] translate-y-[10px] pointer-events-none"
                            }`}
                          >
                            {language == "english" ? (
                              <div className="flex gap-[10px]">
                                <span className="text-gray-500">
                                  <Pencil />
                                </span>

                                <span className="text-white">
                                  Change birthday
                                </span>
                              </div>
                            ) : (
                              <div className="flex flex-row-reverse gap-[10px]">
                                <span className="text-gray-500">
                                  <Pencil />
                                </span>

                                <span className="text-white">
                                  تغییر تاریخ تولد
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {activeCategory2 == 0 && (
                <div className={`absolute mt-[90px] w-full h-screen ${isDark ? "bg-[#181818]" : "bg-white"} transition-all duration-400 z-[100]  ${isSearch ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} />
              )}
              
              {/* Chats */}
              {activeCategory2 == 0  && (
                
                <ChatsPage
                  data={filteredChats}
                  chatsRef={chatsRef}
                  isScrolled={isScrolled}
                  setIsScrolled={setIsScrolled}
                  selectedConversation={selectedConversation}
                  selectedConversationId={
                    selectedData?.conversationId
                      ? String(selectedData.conversationId)
                      : null
                  }
                  setSelectedConversation={setSelectedConversation}
                  setSelectedData={handleChatSelectedData}
                  setActiveMenu={setActiveB}
                  language={language}
                  isSelectionMode={isSelectionMode}
                  selectedChatIds={selectedChatIds}
                  onToggleSelect={toggleChatSelection}
                  accentColor={chatAccentColor}
                  checkBorderColor={chatListBackgroundColor}
                  archivedRow={{
                    visible: archivedCount > 0,
                    active: showArchived,
                    count: archivedCount,
                    onClick: () => {
                      clearSelection();
                      setShowArchived((previous) => !previous);
                    },
                  }}
                  isDark={isDark}
                  isSearch={isSearch}
                /> 
              )}
              
              {activeCategory2 == 0 && (
                <div
                  onClick={() => setActiveA("new-message")}
                  className={`fixed z-40 bottom-[120px] ${
                    language == "english" ? "right-[20px]" : "left-[20px]"
                  } transition-all duration-400 items-center ${
                    isScrolled ? "opacity-0 translate-y-20" : "opacity-100"
                  }`}
                >
                 <div
  className="w-[45px] h-[45px] rounded-full text-white flex items-center justify-center shadow-lg"
  style={{
    backgroundColor: chatAccentColor,
  }}
>
                    <MessageCirclePlus />
                  </div>
                </div>
              )}
            </div>

            

            {/* Fixed Bottom Page Selector */}
             {language == "english" ? (
              <div
                className={`
                  absolute
                  w-[300px]
                  right-1/2
                  translate-x-1/2
                  z-40
                  bottom-[20px]
                `}
              >
                <div
                  ref={tabsContainerRef2}
                  className={`relative ml-[10px] mr-[10px] h-[55px] rounded-full backdrop-blur-xl backdrop-saturate-150 border border-white/[0.04]  flex flex-row items-center justify-between flex-nowrap overflow-x-scroll scrollbar-none px-[5px]`}
                >
                  {categoriesE.map((category, index) => (
                    <button
                      key={index}
                      ref={(el) => {
                        tabsRef2.current[index] = el;
                      }}
                      type="button"
                      onClick={() => handleCategoryChange(index)}
                      className={`
                        relative isolate
                        h-[40px]
                        flex-1 min-w-0
                        px-[14px]
                        flex items-center justify-center
                        border-none
                        outline-none
                        bg-transparent
                        rounded-full
                        font-sans
                        whitespace-nowrap
                        cursor-pointer
                        ${
                          activeCategory2 === index
                            ? `${index === 0 ? chatAccentTextClass : accentTextClass} font-medium`
                            : mutedTabTextClass
                        }
                      `}
                    >
                      <span
                        className={`absolute inset-0 -z-10 rounded-full pointer-events-none transition-all duration-300 ease-out ${
                          activeCategory2 === index
                            ? `opacity-100 scale-100 `
                            : "opacity-0 scale-0"
                        }`}
                      />

                      <div className="flex flex-col gap-[2.5px] items-center">
                        <span className={`${!category.icon && "hidden"}`}>
                          {category.icon}
                        </span>

                        <div
                          className={`${
                            category.icon && "hidden"
                          } w-[20px] h-[20px] rounded-full object-cover bg-[url(/icon.png)] bg-cover bg-center`}
                        />

                        <span
                          className={`text-[11px] font-extrabold ${
                            category.icon ? "" : "-mb-[2.5px]"
                          }`}
                        >
                          {category.title}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div
                className={`
                  absolute
                  w-[350px]
                  right-1/2
                  translate-x-1/2
                  z-40
                  bottom-[40px]
                  max-md:bottom-[25px]
                `}
              >
                <div
                  ref={tabsContainerRef2}
                  className={`relative ml-[10px] mr-[10px] h-[57.5px] rounded-full backdrop-blur-xl backdrop-saturate-150 border border-white/[0.04] flex flex-row-reverse items-center justify-between flex-nowrap overflow-x-hidden scrollbar-none px-[5px]`}
                >
                  {categoriesP.map((category, index) => (
                    <button
                      key={index}
                      ref={(el) => {
                        tabsRef2.current[index] = el;
                      }}
                      type="button"
                      onClick={() => handleCategoryChange(index)}
                      className={`
                        relative isolate
                        h-[37.5px]
                        flex-1 min-w-0
                        px-[14px]
                        flex items-center justify-center
                        border-none
                        outline-none
                        bg-transparent
                        rounded-full
                        font-sans
                        whitespace-nowrap
                        cursor-pointer
                        ${
                          activeCategory2 === index
                            ? `${index === 0 ? chatAccentTextClass : accentTextClass} font-medium`
                            : mutedTabTextClass
                        }
                      `}
                    >
                       <span
                        className={`py-[23.8px] my-auto absolute inset-0 -z-10 rounded-full pointer-events-none transition-all duration-300 ease-out ${
                          activeCategory2 === index
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-0"
                        }`}
                        style={
                          activeCategory2 === index
                            ? { backgroundColor: chatAccentSoftColor }
                            : undefined
                        }
                      />

                      <div className="flex flex-col gap-[2.5px] items-center">
                        <span className={`${!category.icon && "hidden"}`}>
                          {category.icon}
                        </span>

                        <div
                          className={`${
                            category.icon && "hidden"
                          } w-[20px] h-[20px] rounded-full object-cover bg-[url(/icon.png)] bg-cover bg-center`}
                        />

                        <span
                          className={`text-[11px] font-extrabold ${
                            category.icon ? "" : "-mb-[2.5px]"
                          }`}
                        >
                          {category.title}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          

          <div
                      className={` ${!activeCategory2==0 && "hidden"}
                      z-[10]
                        absolute
                        ${isSearch ? "top-[12.5px]" : "top-[70px]"}
                        left-0
                        max-md:w-3/3 min-md:w-1/3
                        px-[10px]
                        flex
                        flex-col
                        gap-[10px]
                        overflow-hidden
                        transition-all
                        duration-300
                        ease-in-out 
                        max-h-[50px]
                        ${
                          isScrolled && !isSearch
                            ? "opacity-0 scale-x-0 pointer-events-none"
                            : "opacity-100 scale-x-100 translate-y-0"
                        }
                      `}
                    >
                      <div
                        className={`px-[15px] justify-between w-full h-[40px] rounded-full outline-none bg-white/10 flex ${
                          language == "english" ? "flex-row" : "flex-row"
                        } items-center  relative`}
                      >
                        <div onClick={()=>setIsSearch(false)} className={`text-center transition-all duration-300 ${isSearch ? "scale-100 opacity-100" : "scale-0 opacity-0"} ${isDark ? "text-gray-400" : "text-gray-600"}`}><X size={20}/></div>
                        <div className="min-w-full pr-[18px] flex flex-row-reverse gap-[10px] items-center">
                        <span className="text-gray-400 text-center">
                          <Search size={20} />
                        </span>

                        {language == "english" ? (
                          <input
                            className="outline-none w-full text-white placeholder:text-gray-400 placeholder:font-normal placeholder:text-[16px]"
                            placeholder="Search Chats"
                            onFocus={() => handleCategoryChange(0)}
                          />
                        ) : (
                          <input
                            className="outline-none text-right min-w-full text-white placeholder:text-gray-400 placeholder:font-normal placeholder:text-[16px]"
                            placeholder="جستجو در تلگراف"
                            //onFocus={() => handleCategoryChange(0)}
                            onFocus={()=>setIsSearch(true)}
                          />
                        )}
                        </div>
                      </div>
                    </div>
         

           {/* Categories */}
          <div
        
            className={`
              ${isSearch ? " opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
              ${isDark ? "bg-[#181818]" : "bg-[#ffffff]"} 
              absolute
              inset-x-0 min-md:w-1/3 mt-[12.5px]
              z-[5]
              transition-all
              duration-500
              ease-out
              overscroll-y-none top-[45px]
              ${!activeCategory2 == 0 ? "hidden" : ""}
          
            `}
          >
             

                <div
            onClick={isOpen4 ? () => setIsOpen4(null) : undefined}
            className={`fixed inset-0 z-[40] ${
              isOpen4 ? "panels-a-backdrop-enter" : "panels-a-backdrop-exit"
            }`}
          />
            <div
              ref={tabs2ContainerRef} 
              className={`relative ml-[10px] mr-[10px] h-[35px] rounded-full border shadow-md border ${!isDark ? "border-black/10" : "border-white/7"} flex ${
                language == "english" ? "flex-row" : "flex-row-reverse"
              } items-center justify-between flex-nowrap overflow-x-scroll scrollbar-none px-[3px]`}
            >
              <span
                className="absolute top-1/2 -translate-y-1/2 h-[27px] rounded-full backdrop-blur-md bg-[#ffffff]/10 transition-all duration-300 ease-out pointer-events-none"
                style={{
                  left: indicator3.left,
                  width: indicator3.width,
                }}
              />

              {searchCategories.map((category, index) => (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabs2Ref.current[index] = el;
                  }}
                  type="button"
                  onClick={() => {
                    setActiveFolderId(category.folderId);
                    setActiveCategory3(index);
                  }}
                  className={`
                    relative z-10
                    h-[34px]
                    px-[12px]
                    flex items-center justify-center
                    border-none
                    outline-none
                    bg-transparent
                    rounded-full
                    font-sans
                    text-[14px]
                    whitespace-nowrap
                    cursor-pointer
                    transition-colors duration-300
                    ${
                      activeCategory3 === index
                        ? `${accentTextClass} font-medium`
                        : mutedTabTextClass
                    }
                  `}
                >
                  <span className="flex items-center gap-[6px]">
                    {category.folderId && (
                      <span
                        className="h-[7px] w-[7px] shrink-0 rounded-full"
                        style={{
                          backgroundColor: category.color || accentColor,
                        }}
                      />
                    )}
                    {category.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
    

           {/* Categories */}
          <div
        
            className={`
              ${isSearch && "translate-y-[500px] opacity-0 ease-in-out scale-x-50"}
              bg-transparent 
              absolute
              inset-x-0 min-md:w-1/3 mt-[12.5px]
              z-40
              transition-all
              duration-500
              ease-out
              overscroll-y-none
              ${!activeCategory2 == 0 ? "hidden" : ""}
              ${isScrolled || isSelectionMode ? "top-[55px]" : "top-[13.85%]"}
            `}
          >
             <div className={`shadow-lg transition-all duration-100 ${isOpen4 ? "scale-100 origin-right opacity-100" : "scale-90 origin-right opacity-0 pointer-events-none"} absolute ${isScrolled ? "-top-[51.5px]" : "-top-[99px]"} right-2.5 w-auto min-w-[200px] tracking-wide h-auto ${isDark ? "bg-[#202020]" : back[2]} rounded-[12.5px]   z-[999] flex flex-col gap-[12.5px] py-[10.5px]`}>
                <div onClick={handleDayMode} className="flex gap-[10px] items-center w-full text-white mx-[10px]">
                  <User size={22}/>
                  {isDark ? <span>Day Mode</span> : <span>Dark Mode</span>}
                </div>
                <div className={`-mt-[1.5px] w-full h-[10px] ${isDark ? "bg-[#272727]" : "bg-[#cfcece]"}`}/>
                
                <div className="-mt-[1.5px] flex flex-col gap-[15px]">
                <div className="flex gap-[10px] items-center w-full text-white mx-[10px]">
                  <User size={22}/>
                  <span>New Group</span>
                </div>
                <div className="flex gap-[10px] items-center w-full text-white mx-[10px]">
                  <User size={22}/>
                  <span>Saved Messages</span>
                </div>
                </div>
             </div>

                <div
            onClick={isOpen4 ? () => setIsOpen4(null) : undefined}
            className={`fixed inset-0 z-[40] ${
              isOpen4 ? "panels-a-backdrop-enter" : "panels-a-backdrop-exit"
            }`}
          />
            <div
              ref={tabsContainerRef}
              className={`relative ml-[10px] mr-[10px] h-[35px] rounded-full backdrop-blur-xl backdrop-saturate-150 border shadow-md border border-white flex ${
                language == "english" ? "flex-row" : "flex-row-reverse"
              } items-center justify-between flex-nowrap overflow-x-scroll scrollbar-none px-[3px]`}
            >
              <span
                className="absolute top-1/2 -translate-y-1/2 h-[27px] rounded-full backdrop-blur-md bg-[#ffffff]/10 transition-all duration-300 ease-out pointer-events-none"
                style={{
                  left: indicator.left,
                  width: indicator.width,
                }}
              />

              {chatCategories.map((category, index) => (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabsRef.current[index] = el;
                  }}
                  type="button"
                  onClick={() => {
                    setActiveFolderId(category.folderId);
                    setActiveCategory(index);
                  }}
                  className={`
                    relative z-10
                    h-[34px]
                    px-[12px]
                    flex items-center justify-center
                    border-none
                    outline-none
                    bg-transparent
                    rounded-full
                    font-sans
                    text-[14px]
                    whitespace-nowrap
                    cursor-pointer
                    transition-colors duration-300
                    ${
                      activeCategory === index
                        ? `${accentTextClass} font-medium`
                        : mutedTabTextClass
                    }
                  `}
                >
                  <span className="flex items-center gap-[6px]">
                    {category.folderId && (
                      <span
                        className="h-[7px] w-[7px] shrink-0 rounded-full"
                        style={{
                          backgroundColor: category.color || accentColor,
                        }}
                      />
                    )}
                    {category.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          

          {/* Chat Content */}
          <div
  className={`
    order-2 
    h-screen
      min-md:w-2/3
    max-md:inset-x-0
    shrink-0 grow-0
    overflow-hidden
    ${!activeB ? "hidden" : ""}
    max-md:absolute
    max-md:inset-x-0
    max-md:z-[60]
    max-md:w-full
    max-md:basis-full
  `}
  style={{
    background: isDark
      ? "#050407"
      : "linear-gradient(125deg, #E5A5B2 0%, #F3B28A 52%, #ECA2B5 100%)",
  }}
>
            <PanelsB
              language={language}
              selectedData={selectedData}
            />
          </div>
        </div>

        {/* Delete Chats Dialog */}
        {isDeleteDialogOpen && (
          <div
            onClick={() => setIsDeleteDialogOpen(false)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 px-[20px]"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              dir={language == "english" ? "ltr" : "rtl"}
              role="dialog"
              aria-modal="true"
              className={`${
                isDark
                  ? "bg-[#282c3f]"
                  : "bg-[var(--app-theme-panel)]"
              } flex w-full max-w-[340px] flex-col gap-[12px] rounded-[18px] border border-white/[0.09] p-[22px] shadow-[0_22px_70px_rgba(0,0,0,0.42)]`}
            >
              <span className="text-white text-[18px] font-semibold">
                {language == "english"
                  ? selectedChatIds.length > 1
                    ? "Delete chats?"
                    : "Delete chat?"
                  : selectedChatIds.length > 1
                    ? "حذف مکالمه‌ها؟"
                    : "حذف مکالمه؟"}
              </span>

              <span className="text-gray-400 text-[15px]">
                {language == "english"
                  ? selectedChatIds.length > 1
                    ? `Are you sure you want to delete ${selectedChatIds.length} chats?`
                    : "Are you sure you want to delete this chat?"
                  : selectedChatIds.length > 1
                    ? `آیا از حذف ${selectedChatIds.length.toLocaleString(
                        "fa-IR"
                      )} مکالمه مطمئن هستید؟`
                    : "آیا از حذف این مکالمه مطمئن هستید؟"}
              </span>

              <div className="flex justify-end gap-[10px] mt-[10px]">
                <button
                  type="button"
                  onClick={() => setIsDeleteDialogOpen(false)}
                  className={`px-[14px] py-[8px] rounded-full text-[15px] font-semibold cursor-pointer ${accentTextClass}`}
                >
                  {language == "english" ? "Cancel" : "انصراف"}
                </button>

                <button
                  type="button"
                  onClick={handleDeleteSelected}
                  className="px-[14px] py-[8px] rounded-full text-[15px] font-semibold cursor-pointer text-red-400"
                >
                  {language == "english" ? "Delete" : "حذف"}
                </button>
              </div>
            </div>
          </div>
        )}

        
      </div>

      {activeCategory2 === 1 && (
        <FloatingButton
          language={language}
          onClick={openAddContact}
          label={language === "english" ? "New contact" : "مخاطب جدید"}
          className={`${contactAccentFillClass} mb-[108px]`}
          delay={150}
        >
          <UserPlus size={24} fill="currentColor" />
        </FloatingButton>
      )}

     

      <style jsx global>{`
  /* =====================================
     TELEGRAPH - THEME SYSTEM
  ===================================== */

  [data-app-theme="dark"] {
    --app-theme-page: #ffffff;
    --app-theme-panel: #181818;
    --app-theme-text: #f5f3f7;
    --app-theme-muted: #89848e;
    --app-theme-surface: #282828;
    --app-theme-nav: #181818;
    --app-theme-border: rgba(255, 255, 255, 0.07);
  }

  [data-app-theme="light"] {
    --app-theme-page: #e2e0e0;
    --app-theme-panel: #edebeb;
    --app-theme-text: #202020;
    --app-theme-muted: #88838d;
    --app-theme-nav: #ffffff;
    --app-theme-border: rgba(40, 30, 50, 0.08);
  }


  /* =====================================
     MAIN BACKGROUNDS
  ===================================== */

  [data-app-theme="dark"] {
    background-color: #000;
  }

  [data-app-theme="light"] {
    background-color: #f0b5ba;
  }

  /* =====================================
     TEXT COLORS
  ===================================== */

  [data-app-theme="light"] .text-white {
    color: var(--app-theme-text) !important;
  }

  [data-app-theme="light"] [class*="text-white/70"],
  [data-app-theme="light"] [class*="text-white/80"],
  [data-app-theme="light"] [class*="text-white/45"],
  [data-app-theme="light"] [class*="text-white/75"] {
    color: var(--app-theme-muted) !important;
  }

  [data-app-theme="light"] [class*="text-gray-300"],
  [data-app-theme="light"] [class*="text-gray-400"],
  [data-app-theme="light"] [class*="text-gray-500"] {
    color: var(--app-theme-muted) !important;
  }

  [data-app-theme="light"] [class*="text-blue-300"] {
    color: var(--app-theme-accent) !important;
  }

  /* =====================================
     ICONS ON COLORED BACKGROUNDS
  ===================================== */

  [data-app-theme="light"]
    [class*="text-white"][class*="bg-blue-400"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-blue-500"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-blue-600"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-red-400"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-red-800"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-yellow-400"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-green-400"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-green-500"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-[#91a8ef]"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-[#1278e6]"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-[#c084fc]"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-[#7e22ce]"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-[#f08080]"],
  [data-app-theme="light"]
    [class*="text-white"][class*="bg-[#d93636]"],
  [data-app-theme="light"]
    [class*="text-white"][style*="background-color"] {
    color: #ffffff !important;
  }

  /* =====================================
     LIGHT MODE - CARDS
  ===================================== */

  [data-app-theme="light"] [class*="rounded-2xl"],
  [data-app-theme="light"] [class*="rounded-3xl"] {
    background-color: var(--app-theme-panel);
    border-color: var(--app-theme-border);
  }

  /* =====================================
     DARK MODE - CARDS
  ===================================== */

  [data-app-theme="dark"] [class*="bg-[#252525]"],
  [data-app-theme="dark"] [class*="bg-[#282C3F]"],
  [data-app-theme="dark"] [class*="bg-[#282c3f]"] {
    background-color: #202020 !important;
  }

  /* =====================================
     SEARCH INPUTS
  ===================================== */

  [data-app-theme="light"] [class*="bg-white/10"] {
    background-color: #f2f2f2 !important;
  }

  [data-app-theme="dark"] [class*="bg-white/10"] {
    background-color: #282828 !important;
  }

  [data-app-theme] input {
    color: var(--app-theme-text) !important;
  }

  [data-app-theme] input::placeholder {
    color: var(--app-theme-muted) !important;
    opacity: 1;
  }

  [data-app-theme] [class*="bg-white/10"] span:has(svg) {
    color: var(--app-theme-muted) !important;
  }
  /* =====================================
     NAVIGATION BARS
  ===================================== */

  [data-app-theme="light"] [class*="backdrop-blur-xl"] {
    background-color: rgba(255, 255, 255, 0.3) !important;
    border-color: var(--app-theme-border) !important;
  }

  [data-app-theme="dark"] [class*="rounded-full backdrop-blur-xl"] {
    background-color: rgba(60, 60, 60, 0.2) !important;
    border-color: rgba(255, 255, 255, 0.05) !important;
  }

  

  
  /* =====================================
     CATEGORY INDICATORS
  ===================================== */

  [data-app-theme] [class*="bg-[#ffffff]/10"],
  [data-app-theme] [class*="bg-blue-600/15"],
  [data-app-theme] [class*="bg-[#1278e6]/10"],
  [data-app-theme] [class*="bg-[#d93636]/10"] {
    background-color: var(--app-theme-hover) !important;
  }

  [data-app-theme="light"] [class*="bg-white/[0.08]"],
  [data-app-theme="light"] [class*="hover:bg-white/20"]:hover,
  [data-app-theme="light"] [class*="active:bg-white/20"]:active {
    background-color: var(--app-theme-hover) !important;
  }

  [data-app-theme="dark"] [class*="bg-white/[0.08]"],
  [data-app-theme="dark"] [class*="hover:bg-white/20"]:hover,
  [data-app-theme="dark"] [class*="active:bg-white/20"]:active {
    background-color: var(--app-theme-hover) !important;
  }

  /* =====================================
     SELECTION HEADER
  ===================================== */

  [data-selection-header] {
    background-color: var(--app-theme-nav) !important;
    border-color: var(--app-theme-border) !important;
  }

  /* =====================================
     SELECTION MENU
  ===================================== */

  [data-app-theme="light"] [role="menu"] {
    background-color: #ffffff !important;
    border-color: var(--app-theme-border) !important;
  }

  [data-app-theme="dark"] [role="menu"] {
    background-color: #242124 !important;
    border-color: var(--app-theme-border) !important;
  }

  /* =====================================
     PROFILE HEADER
  ===================================== */

  [data-app-theme="light"] [class*="bg-[#31364d]"] {
    background-color: transparent !important;
  }

  /* =====================================
     PROFILE MENU ICONS
  ===================================== */

  [data-app-theme="light"]
    [class*="rounded-[5px]"]
    span:has(svg) {
    color: var(--app-theme-accent);
  }


  /* =====================================
     REDUCED MOTION
  ===================================== */

  @keyframes panelsAEnter {
          from {
            opacity: 0;
            scale: 0.94;
          }

          to {
            opacity: 1;
            scale: 1;
          }
        }

        @keyframes panelsAExit {
          from {
            opacity: 1;
            scale: 1;
          }

          to {
            opacity: 0;
            scale: 0.94;
          }
        }

        @keyframes panelsABackdropEnter {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        @keyframes panelsABackdropExit {
          from {
            opacity: 1;
          }

          to {
            opacity: 0;
          }
        }

        .panels-a-enter {
          animation: panelsAEnter 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
          transform-origin: center center;
          will-change: opacity, scale;
        }

        .panels-a-exit {
          animation: panelsAExit 240ms cubic-bezier(0.4, 0, 1, 1) both;
          transform-origin: center center;
          pointer-events: none;
          will-change: opacity, scale;
        }

        .panels-a-backdrop-enter {
          animation: panelsABackdropEnter 240ms ease-out both;
        }

        .panels-a-backdrop-exit {
          animation: panelsABackdropExit 240ms ease-in both;
          pointer-events: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .panels-a-enter,
          .panels-a-exit,
          .panels-a-backdrop-enter,
          .panels-a-backdrop-exit {
            animation-duration: 1ms;
          }
        }
`}</style>

{/* New Contact Sheet */}

<BottomSheet
  open={isAddContactOpen}
  onClose={closeAddContact}
  className={`${back[2]} !max-w-none !rounded-t-2xl border-y border-white/6 !shadow-lg md:!rounded-2xl md:!left-1/2 md:!right-auto md:!-ml-[240px] md:!w-[480px]`}
  label={language === "english" ? "New Contact" : "مخاطب جدید"}
  onEntered={() =>
    firstNameRef.current?.focus({ preventScroll: true })
  }
>
  <form
    onSubmit={handleCreateContact}
    dir={language === "english" ? "ltr" : "rtl"}
    className="px-[16px] pb-[max(16px,env(safe-area-inset-bottom))] pt-[18px]"
  >
    <h2
      className={`
        mb-[17px]
        px-[5px]
        text-[20px]
        font-semibold
        leading-[28px]
        ${contactMainTextClass}
      `}
    >
      {language === "english" ? "New Contact" : "مخاطب جدید"}
    </h2>

    <div className="mb-[18px]">
      <OutlinedField
        id="new-contact-first-name"
        label={
          language === "english"
            ? "First name (required)"
            : "نام (الزامی)"
        }
        filled={firstName.length > 0}
        startFocused
        palette={contactPalette}
      >
        <input
          ref={firstNameRef}
          id="new-contact-first-name"
          autoComplete="given-name"
          type="text"
          maxLength={40}
          value={firstName}
          onChange={(event) => setFirstName(event.target.value)}
          className={`
            h-full
            w-full
            bg-transparent
            px-[16px]
            text-[16px]
            ${contactMainTextClass}
            outline-none
          `}
        />
      </OutlinedField>
    </div>

    <div className="mb-[20px]">
      <OutlinedField
        id="new-contact-last-name"
        label={
          language === "english"
            ? "Last name (optional)"
            : "نام خانوادگی (اختیاری)"
        }
        filled={contactLastName.length > 0}
        palette={contactPalette}
      >
        <input
          id="new-contact-last-name"
          autoComplete="family-name"
          type="text"
          maxLength={40}
          value={contactLastName}
          onChange={(event) => setContactLastName(event.target.value)}
          className={`
            h-full
            w-full
            bg-transparent
            px-[16px]
            text-[16px]
            ${contactMainTextClass}
            outline-none
          `}
        />
      </OutlinedField>
    </div>

    <OutlinedField
      id="new-contact-phone"
      label={
        language === "english"
          ? "Phone number"
          : "شماره تلفن"
      }
      filled
      palette={contactPalette}
    >
      <div
        className="flex h-full w-full items-center"
        dir="ltr"
      >
        <input
          aria-label="Country code"
          inputMode="tel"
          type="tel"
          value={countryCode}
          onChange={handleCountryCodeChange}
          className={`
            h-full
            w-[105px]
            shrink-0
            bg-transparent
            text-center
            text-[16px]
            ${contactMainTextClass}
            outline-none
          `}
        />

        <span className={`h-[20px] w-px shrink-0 ${contactDividerClass}`} />

        <input
          id="new-contact-phone"
          autoComplete="tel-national"
          inputMode="tel"
          type="tel"
          maxLength={20}
          value={phoneNumber}
          onChange={handlePhoneNumberChange}
          className={`
            h-full
            min-w-0
            flex-1
            bg-transparent
            px-[14px]
            text-left
            text-[16px]
            ${contactMainTextClass}
            outline-none
          `}
        />
      </div>
    </OutlinedField>

    {/* Sync Contact */}

    <button
      type="button"
      role="checkbox"
      aria-checked={syncToPhone}
      onClick={() =>
        setSyncToPhone((previous) => !previous)
      }
      className={`
        mt-[6px]
        flex
        h-[40px]
        w-full
        cursor-pointer
        items-center
        gap-[10px]
        px-[13px]
        text-start
      `}
    >
      <span
        className={`
          flex
          h-[20px]
          w-[20px]
          shrink-0
          items-center
          justify-center
          rounded-full
          border-[1.5px]
          text-white
          transition-colors
          duration-150
          ${
            syncToPhone
              ? `border-transparent ${contactAccentFillClass}`
              : isDark
                ? "border-white/45"
                : "border-[#252525]/35"
          }
        `}
      >
        {syncToPhone && (
          <Check size={13} strokeWidth={3} />
        )}
      </span>

      <span
        className={`text-[16px] ${
          isDark ? "text-white" : "text-[#4b2929]"
        }`}
      >
        {language === "english"
          ? "Sync Contact to Phone"
          : "همگام‌سازی مخاطب با گوشی"}
      </span>
    </button>

    <div className={`mt-[21px] h-px w-full ${contactDividerClass}`} />

    {/* Add via QR */}

    <button
      type="button"
      onClick={handleAddViaQr}
      className={`
        mt-[9px]
        flex
        h-[40px]
        w-full
        cursor-pointer
        items-center
        justify-center
        gap-[10px]
        text-[16px]
        font-medium
        ${contactAccentTextClass}
      `}
    >
      <QrCode size={21} />

      <span>
        {language === "english"
          ? "Add via QR Code"
          : "افزودن با کد QR"}
      </span>
    </button>

    {addContactError && (
      <div
        role="alert"
        className={`
          mt-[10px]
          rounded-xl
          bg-red-500/10
          px-[12px]
          py-[10px]
          text-[13px]
          ${contactMutedTextClass}
        `}
      >
        {addContactError}
      </div>
    )}

    {/* Submit */}

    <button
      type="submit"
      disabled={contactSaving}
      className={`
        mt-[17px]
        flex
        h-[48px]
        w-full
        cursor-pointer
        items-center
        justify-center
        gap-[8px]
        rounded-full
        ${contactAccentFillClass}
        text-[16px]
        font-semibold
        text-white
        transition-[opacity,transform]
        duration-150
        active:scale-[0.98]
        disabled:opacity-60
      `}
    >
      {contactSaving ? (
        <>
          <span className="h-[16px] w-[16px] animate-spin rounded-full border-2 border-white/30 border-t-white" />

          <span>
            {language === "english"
              ? "Checking..."
              : "در حال بررسی..."}
          </span>
        </>
      ) : language === "english" ? (
        "Create Contact"
      ) : (
        "ایجاد مخاطب"
      )}
    </button>
  </form>
</BottomSheet>
    </div>
  );
}