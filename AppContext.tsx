import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'zh';
type Theme = 'dark' | 'light';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const translations = {
  zh: {
    // Navigation
    browse: '瀏覽',
    sell: '出售',
    favorites: '收藏',
    messages: '訊息',
    orders: '訂單',
    profile: '我的',

    // Home Page
    searchPlaceholder: '搜尋商品、品牌...',
    noCutAllYours: 'NO CUT, ALL YOURS!',
    zeroCommission: '零佣金交易',
    allYoursToKeep: '賺到的每一分都是你的',
    startSelling: '開始出售',
    trending: '熱門推介',
    viewAll: '查看全部',
    contactSeller: '聯絡賣家',
    reviews: '評價',

    // Sell Page
    postListing: '刊登商品',
    postSubtitle: '零佣金，賺到的全部都係你嘅',
    photos: '相片',
    addPhoto: '新增',
    maxPhotos: '最多6張相片',
    title: '標題',
    titlePlaceholder: '例：Nike Dunk Low Panda',
    brand: '品牌',
    brandPlaceholder: '例：Nike、Supreme、Rolex',
    priceHKD: '價格 (港幣)',
    stockQuantity: '庫存數量',
    category: '類別',
    selectCategory: '選擇類別',
    condition: '狀況',
    selectCondition: '選擇狀況',
    size: '尺寸 (選填)',
    sizePlaceholder: '例：US 10、M、均碼',
    deliveryMethod: '交收方式',
    faceToFace: '面交',
    delivery: '送貨',
    both: '均可',
    paymentMethods: '接受的付款方式',
    paymentWarning: '請先在設定頁面新增你的付款帳號 (FPS、PayMe 等)，才可在此選擇相關方式。',
    fps: 'FPS 轉數快',
    payme: 'PayMe',
    bankTransfer: '銀行轉帳',
    card: 'Visa / Mastercard',
    cash: '現金交收',
    description: '描述',
    descriptionPlaceholder: '描述你的物品...',
    postItem: '刊登物品',

    // Messages Page
    messagesTitle: '訊息',
    unreadMessages: '個未讀訊息',
    searchConversations: '搜尋對話...',
    customerService: 'Dealer Sync 客服',
    haveQuestions: '有問題？聯絡我們',
    noConversations: '暫無對話',
    noConversationsDesc: '當你開始與賣家或買家聊天時，對話會顯示在這裡',

    // Orders Page
    myOrders: '我的訂單',
    ongoing: '進行中',
    completed: '已完成',
    seller: '賣家',
    buyer: '買家',
    noOrders: '暫無訂單',
    noOrdersDesc: '你的購買和銷售訂單會顯示在這裡',

    // Profile Page
    memberID: '會員編號',
    goldSeller: '金牌賣家',
    verified: '已驗證身份',
    phoneVerified: '已驗證電話',
    sold: '已售',
    rating: '評分',
    positiveRate: '好評率',
    myItems: '我的物品',
    reviewsTab: '評價',
    noItems: '暫無物品',
    noItemsDesc: '你還未刊登任何物品',
    noReviews: '暫無評價',
    noReviewsDesc: '你還未收到任何評價',
    editDescription: '點擊編輯個人簡介',
    save: '保存',
    cancel: '取消',
    accountSettings: '帳戶設定',
    personalInfo: '個人資料',
    notifications: '通知設定',
    privacySecurity: '隱私與安全',
    more: '更多',
    helpCenter: '幫助中心',
    terms: '條款與細則',
    settings: '設定',
    logout: '登出',

    // Favorites Page
    myFavorites: '我的收藏',
    items: '件商品',
    noFavorites: '暫無收藏',
    noFavoritesDesc: '瀏覽商品時點擊心形圖標即可收藏',

    // Sign In Required Page
    signInTitle: '請先登入帳戶',
    signInSubtitle: '要使用出售物品、查看訂單、個人頁面或與賣家聊天等功能，請先登入或註冊',
    signInNow: '立即登入',
    signUpNew: '註冊新帳戶',
    skipForNow: '稍後再說',

    // Consent Page
    consentTitle: '登入前請先閱讀並同意',
    consentSubtitle: '請閱讀以下條款，並勾選方格表示同意後方可繼續。',
    termsOfService: '服務條款',
    privacyPolicy: '隱私政策',
    businessCode: '商業守則',
    mainConsent: '我已閱讀並同意服務條款、隱私政策及商業守則。',
    continueLoginSignup: '繼續登入 / 註冊',
  },
  en: {
    // Navigation
    browse: 'Browse',
    sell: 'Sell',
    favorites: 'Favorites',
    messages: 'Messages',
    orders: 'Orders',
    profile: 'Profile',

    // Home Page
    searchPlaceholder: 'Search products, brands...',
    noCutAllYours: 'NO CUT, ALL YOURS!',
    zeroCommission: 'Zero Commission',
    allYoursToKeep: 'All your earnings are yours',
    startSelling: 'Start Selling',
    trending: 'Trending Now',
    viewAll: 'View All',
    contactSeller: 'Contact Seller',
    reviews: 'reviews',

    // Sell Page
    postListing: 'Post Listing',
    postSubtitle: 'Zero commission, all earnings are yours',
    photos: 'Photos',
    addPhoto: 'Add',
    maxPhotos: 'Max 6 photos',
    title: 'Title',
    titlePlaceholder: 'e.g.: Nike Dunk Low Panda',
    brand: 'Brand',
    brandPlaceholder: 'e.g.: Nike, Supreme, Rolex',
    priceHKD: 'Price (HKD)',
    stockQuantity: 'Stock Quantity',
    category: 'Category',
    selectCategory: 'Select category',
    condition: 'Condition',
    selectCondition: 'Select condition',
    size: 'Size (Optional)',
    sizePlaceholder: 'e.g.: US 10, M, One Size',
    deliveryMethod: 'Delivery Method',
    faceToFace: 'Meet-up',
    delivery: 'Delivery',
    both: 'Both',
    paymentMethods: 'Accepted Payment Methods',
    paymentWarning: 'Please add your payment accounts (FPS, PayMe, etc.) in settings first before selecting payment methods here.',
    fps: 'FPS',
    payme: 'PayMe',
    bankTransfer: 'Bank Transfer',
    card: 'Visa / Mastercard',
    cash: 'Cash',
    description: 'Description',
    descriptionPlaceholder: 'Describe your item...',
    postItem: 'Post Item',

    // Messages Page
    messagesTitle: 'Messages',
    unreadMessages: 'unread messages',
    searchConversations: 'Search conversations...',
    customerService: 'Dealer Sync Support',
    haveQuestions: 'Questions? Contact us',
    noConversations: 'No conversations',
    noConversationsDesc: 'Your chats with buyers and sellers will appear here',

    // Orders Page
    myOrders: 'My Orders',
    ongoing: 'Ongoing',
    completed: 'Completed',
    seller: 'Seller',
    buyer: 'Buyer',
    noOrders: 'No orders',
    noOrdersDesc: 'Your purchase and sales orders will appear here',

    // Profile Page
    memberID: 'Member ID',
    goldSeller: 'Gold Seller',
    verified: 'Verified ID',
    phoneVerified: 'Phone Verified',
    sold: 'Sold',
    rating: 'Rating',
    positiveRate: 'Positive Rate',
    myItems: 'My Items',
    reviewsTab: 'Reviews',
    noItems: 'No items',
    noItemsDesc: 'You haven\'t posted any items yet',
    noReviews: 'No reviews',
    noReviewsDesc: 'You haven\'t received any reviews yet',
    editDescription: 'Click to edit bio',
    save: 'Save',
    cancel: 'Cancel',
    accountSettings: 'Account Settings',
    personalInfo: 'Personal Info',
    notifications: 'Notifications',
    privacySecurity: 'Privacy & Security',
    more: 'More',
    helpCenter: 'Help Center',
    terms: 'Terms & Conditions',
    settings: 'Settings',
    logout: 'Logout',

    // Favorites Page
    myFavorites: 'My Favorites',
    items: 'items',
    noFavorites: 'No favorites',
    noFavoritesDesc: 'Tap the heart icon when browsing to save items',

    // Sign In Required Page
    signInTitle: 'Sign In Required',
    signInSubtitle: 'To sell items, view orders, access your profile, or chat with sellers, please sign in or create an account',
    signInNow: 'Sign In Now',
    signUpNew: 'Create Account',
    skipForNow: 'Skip for now',

    // Consent Page
    consentTitle: 'Please Read and Agree Before Sign In',
    consentSubtitle: 'Please read the following terms and check the boxes to indicate your consent before proceeding.',
    termsOfService: 'Terms of Service',
    privacyPolicy: 'Privacy Policy',
    businessCode: 'Business Code of Conduct',
    mainConsent: 'I have read and agree to the Terms of Service, Privacy Policy, and Business Code of Conduct.',
    continueLoginSignup: 'Continue to Login / Sign Up',
  }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('zh');
  const [theme, setTheme] = useState<Theme>('dark');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.zh] || key;
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, theme, setTheme, isAuthenticated, setIsAuthenticated, t }}>
      <div className={theme === 'dark' ? 'dark' : 'light'}>
        {children}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
