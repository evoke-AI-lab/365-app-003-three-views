import type { KeptButton, KeptState } from './kept-work'

// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  aiCheck: 'AI 可能會出錯，使用前請先核對。',
  noCredit: '你現在沒有可用的 AI 額度',
  creditPage: '查看你的額度和原因',
  aiOff: '這裏尚未開通 AI。',
  answerUnusable: 'AI 的回應不完整或不合用，請再試一次。',
  checkInput: '請檢查你輸入的內容：可能沒有填寫，或者太長。',
  filesLabel: '附加檔案（可以不加）',
  filesKinds: '圖片、PDF、Word、PowerPoint 和 Excel（新舊版本）、RTF、OpenDocument、Pages、Keynote、Numbers、影片、文字檔，或整個資料夾。大小和數目不限。影片只看畫面，不聽聲音。',
  filesPrivacy: '檔案內容會傳送到 AI 服務。請先遮蓋學生的姓名和其他個人資料。',
  chooseFiles: '選擇檔案',
  chooseFolder: '選擇資料夾',
  dropFiles: '也可以把檔案或資料夾拖到這裏。',
  filesChosen: '已選 {count} 個檔案。AI 只知道編號，不知道檔案名稱，除非你在問題中寫出名稱。',
  removeFile: '移除 {name}',
  removeAllFiles: '全部移除',
  readingFiles: '正在讀第 {file} 個檔案，共 {files} 個。',
  notesOnFiles: '檔案較多，AI 會分開閱讀，已讀完 {notes} 部分。',
  filesUnreadable: '所選的檔案全部未能讀取，所以沒有問 AI。原因寫在每個檔案旁邊。',
  whyEmpty: '在這個檔案裏找不到可以讀取的文字或圖片。',
  whyUnsupported: '不支援這種檔案。如果是文件，請先存成 PDF；如果是壓縮檔，請先解壓，再加入裏面的檔案。',
  whyOldOffice: '這個檔案用了 1997 年之前的 Office 格式。請先用 Word、Excel 或 PowerPoint 開啟，再另存為新的格式或 PDF。',
  whyPassword: '這個檔案有密碼。請先移除密碼。',
  whyDamaged: '檔案損壞，或未能讀完。',
  whyPicture: '這個瀏覽器打不開這種圖片。請先存成 JPEG 或 PNG。',
  whyVideo: '這個瀏覽器播放不到這段影片。請先轉成 MP4（H.264）。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
  whyNoText: '在這個檔案裏找不到文字，而這種檔案裏的圖片不會讀。如果有圖片，請先存成 PDF。',
  whyOldIwork: '這個檔案用了 2013 年之前的 Pages、Keynote 或 Numbers 格式。請先用較新的版本開啟並儲存，或者存成 PDF。',
  whySound: '這是錄音或音樂。這裏的 AI 只會讀和看，不會聽。',
  whyGoogle: '這只是 Google 文件的連結，裏面沒有內容。請先在 Google 下載為 Word、Excel、PowerPoint 或 PDF。',
  whyGoogleLink: '這只是 Google 服務的連結，裏面沒有內容。請先在 Google 開啟，再把需要的內容存成 PDF 或截圖。',
  whyTooLong: '這個檔案的文字太多，未能讀完。請先分成幾個較小的檔案。',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  aiCheck: 'AI can be wrong. Check the answer before you use it.',
  noCredit: 'You have no AI credit to use at the moment',
  creditPage: 'See your credit, and why',
  aiOff: 'AI is not switched on here yet.',
  answerUnusable: 'The AI\'s answer was incomplete or could not be used. Please try again.',
  checkInput: 'Please check what you entered: something is missing or too long.',
  filesLabel: 'Add files (optional)',
  filesKinds: 'Pictures, PDF, Word, PowerPoint and Excel (old and new), RTF, OpenDocument, Pages, Keynote, Numbers, videos, text files, or a whole folder. Any size and any number. A video is watched, not listened to.',
  filesPrivacy: 'What is in the files is sent to the AI service. Cover the names and other personal details of pupils first.',
  chooseFiles: 'Choose files',
  chooseFolder: 'Choose a folder',
  dropFiles: 'You can also drop files or a folder here.',
  filesChosen: 'Files chosen: {count}. The AI knows them by their numbers, and by name only if you write the name in your question.',
  removeFile: 'Remove {name}',
  removeAllFiles: 'Remove all',
  readingFiles: 'Reading file {file} of {files}.',
  notesOnFiles: 'There is a lot to read, so the AI reads it in parts. Parts read so far: {notes}.',
  filesUnreadable: 'None of the files could be read, so the AI was not asked. The reason is beside each file.',
  whyEmpty: 'No text or picture that can be read was found in this file.',
  whyUnsupported: 'This kind of file cannot be read. If it is a document, save it as a PDF first. If it is a zip or another archive, unpack it first and add the files in it.',
  whyOldOffice: 'This file is in a format of Office from before 1997. Open it in Word, Excel or PowerPoint first, and save it in the new format or as a PDF.',
  whyPassword: 'This file has a password. Remove the password first.',
  whyDamaged: 'The file is damaged, or could not be read to its end.',
  whyPicture: 'This browser cannot open this kind of picture. Save it as JPEG or PNG first.',
  whyVideo: 'This browser cannot play this video. Convert it to MP4 (H.264) first.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
  whyNoText: 'No text was found in this file, and pictures in this kind of file are not read. If it has some, save it as a PDF first.',
  whyOldIwork: 'This file is in a format of Pages, Keynote or Numbers from before 2013. Open and save it in a newer version first, or save it as a PDF.',
  whySound: 'This is a sound recording or music. The AI here reads and looks, but does not listen.',
  whyGoogle: 'This is only a link to a Google file, with nothing in it. Download it from Google as Word, Excel, PowerPoint or PDF first.',
  whyGoogleLink: 'This is only a link to something at Google, with nothing in it. Open it there first, and save what you need as a PDF or a screenshot.',
  whyTooLong: 'There is more text in this file than can be read. Split it into smaller files first.',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

/**
 * What an app that keeps work (lib/kept-work.ts) says of it: each state, each button with what it asks first, and the two of the choice
 * in `two`. The button is the one that `button()` gives.
 */
export const keptWords: Record<KeptState | KeptButton | `${KeptButton}Ask` | 'elsewhereAsk' | 'chooseHere' | 'chooseAccount', Record<Locale, string>> = {
  off: { 'zh-HK': '作品只留在本頁。離開前請儲存作品檔。', en: 'Work stays on this page. Save a file before leaving.' },
  unseen: {
    'zh-HK': '你的 365 帳戶內有這個 App 的作品，但暫時未能載入，本頁會再嘗試。如已在本頁開始寫，請先儲存作品檔。',
    en: 'Your 365 account has work from this app, but it could not be loaded yet. This page will try again. If you have already started writing here, save a file first.',
  },
  left: {
    'zh-HK': '你的 365 帳戶內仍有這個 App 的作品。本頁之後的更改不再保留，離開前請儲存作品檔。',
    en: 'Your 365 account still has work from this app. Changes on this page are no longer kept. Save a file before leaving.',
  },
  saving: { 'zh-HK': '正在保留…', en: 'Keeping…' },
  kept: { 'zh-HK': '已保留在這部裝置。請不時儲存作品檔作備份。', en: 'Kept on this device. Save a file now and then as a backup.' },
  both: { 'zh-HK': '已保留在這部裝置和你的 365 帳戶。請不時儲存作品檔作備份。', en: 'Kept on this device and in your 365 account. Save a file now and then as a backup.' },
  account: { 'zh-HK': '已保留在你的 365 帳戶，這部裝置沒有副本。', en: 'Kept in your 365 account, with no copy on this device.' },
  two: {
    'zh-HK': '這裏的作品與 365 帳戶內的不同。請選擇繼續使用哪一份；另一份會被取代，請先儲存作品檔。',
    en: 'The work here and the work in your 365 account differ. Choose which one to go on with. It replaces the other, so save a file first.',
  },
  failed: { 'zh-HK': '未能保留。離開前請儲存作品檔。', en: 'Your work could not be kept. Save a file before leaving.' },
  elsewhere: {
    'zh-HK': '保留的作品已在另一個分頁改動，本頁不再自動保留。請儲存作品檔，或重新載入。',
    en: 'The kept work was changed in another tab, so this page keeps no more. Save a file, or reload.',
  },
  elsewhereAsk: {
    'zh-HK': '這個瀏覽器保留的可能是另一分頁較新的作品。要刪除那份作品嗎？請先儲存本頁的作品檔。',
    en: 'This browser may have newer work from another tab. Delete that copy? Save a file of this page first.',
  },
  unreadable: {
    'zh-HK': '未能讀取之前保留的作品。如要重新保留，請先刪除它。',
    en: 'The work that was kept cannot be read. To start again, delete it first.',
  },
  keep: { 'zh-HK': '在這部裝置保留', en: 'Keep on this device' },
  keepAsk: {
    'zh-HK': '請只在自己的裝置上保留。下次在這個瀏覽器開啟時，作品會自動出現。使用同一帳戶的人會看到它，這個網站的其他 App 亦可讀取，所以不要寫下私人資料。瀏覽器可能會清除作品，請另存作品檔作備份。',
    en: 'Only on your own device. Your work will be here the next time you open this page in this browser. Anyone who uses the same account will see it, and other apps on this website can read it, so write nothing private. The browser may clear it: save a file as a backup.',
  },
  keepBoth: { 'zh-HK': '在這部裝置及 365 帳戶保留', en: 'Keep here and in my 365 account' },
  keepBothAsk: {
    'zh-HK': '作品會保留在這部裝置，並存入你的 365 帳戶，讓你在其他裝置繼續。請只在自己的裝置上這樣做。使用同一帳戶的人會看到並可更改它，這個網站的其他 App 亦可讀取，營運 365 的人員技術上亦能讀取，所以不要寫下私人資料。作品會一直保留，直至你在這裏或 365 的「設定」刪除。請另存作品檔作備份。',
    en: 'Your work is kept on this device and in your 365 account, so that you can go on with it on another one. Only on your own device. Anyone who uses the same account can see and change it, other apps on this website can read it, and so can the people who run 365, so write nothing private. It stays until you delete it here or in the settings of 365. Save a file as a backup.',
  },
  forget: { 'zh-HK': '不再保留', en: 'Stop keeping' },
  forgetAsk: {
    'zh-HK': '要刪除這部裝置上保留的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work kept on this device? What is on this page stays. Save a file before leaving.',
  },
  forgetHere: { 'zh-HK': '從這部裝置移除', en: 'Remove from this device' },
  forgetHereAsk: {
    'zh-HK': '要移除這部裝置上的副本嗎？365 帳戶內的作品會保留。',
    en: 'Remove the copy on this device? The work in your 365 account stays.',
  },
  forgetAccount: { 'zh-HK': '從 365 帳戶刪除', en: 'Delete from my 365 account' },
  forgetAccountAsk: {
    'zh-HK': '要刪除 365 帳戶內的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work in your 365 account? What is on this page stays. Save a file before leaving.',
  },
  chooseHere: { 'zh-HK': '用這裏的作品', en: 'Use the work here' },
  chooseAccount: { 'zh-HK': '用 365 帳戶的作品', en: 'Use the one in my account' },
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    leadIn: "課堂安排",
    clarify: "學生卡住時",
    exitCheck: "離堂前",
    planExtra: "按時長帶領、追問及評估",
    overlayTrial: "開啟疊圖實驗",
    notebookName: "我的練習",
    bookName: "插圖冊",
    practiceHint: "插圖冊與練習答案分開儲存。請在「我的練習」重開練習檔。",
    storyName: "紙偶故事",
    filmName: "剪接室電影",
    storySeparate: "故事和電影分開儲存。請返回相應的片場開啟作品。",
    alsoOpen: "還有另一份作品未儲存",
    lab: "探究",
    labTitle: "我的探究",
    lessonPlan: "教師教案",
    planPrint: "預覽及下載教案",
    coaching: "帶領方法",
    checkProject: "請到「下載項目」查看最新的作品檔。若已取消，請重新儲存。",
    confirmed: "已找到作品檔",
    stillWorking: "尚未儲存",
    checked: "已確認保留這個版本。",
    noAuto: "作品檔會保留挑戰、自訂砌法、扭計骰和高小練習答案。下次按「開啟舊作」繼續。",
    startHere: "開始試驗",
    typeGame: "遊戲",
    typeStudio: "創作實驗",
    typeTool: "學習工具",
    typeLab: "探究實驗室",
    again: "稍後確認",
    previewTitle: "列印預覽",
    printBack: "返回",
    saveHTML: "下載 HTML",
    noPrint: "未能開啟列印視窗。請直接下載 PDF。",
    printHint: "可直接下載圖像版 PDF。如需選取文字，請下載 HTML 或使用系統列印。",
    systemPrint: "系統列印",
    savePDF: "下載 PDF",
    pdfError: "未能建立 PDF。請下載 HTML，以瀏覽器開啟後列印。",
    moveHere: "轉至本頁",
    moveHint: "將投影移至本頁，保留步驟、計時及筆畫。",
    graphics: "繪圖方式",
    flat: "另開輕量版",
    depth: "另開立體版",
    alternate: "從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。",
    flatOn: "正在使用輕量繪圖。學習任務及計算方式維持不變。",
    chapters: "章節",
    back: "返回作品目錄",
    about: "作品資料",
    common: "課堂工具",
    actions: "學科操作",
    undo: "復原",
    redo: "重做",
    restart: "另開一次活動",
    retry: "重新開始",
    retryBody: "另開一頁由示例開始，本頁的進度會保留至關閉為止。",
    fresh: "開啟新分頁",
    files: "檔案",
    tutorial: "操作教學",
    planForTeachers: "供老師備課、列印教案及投影示範。",
    close: "關閉",
    lang: "切換課堂工具語言至英文",
    language: "EN",
    frameOnly: "課堂工具已切換為繁體中文，原有教材保留原文。",
    room: "教案與示範",
    team1: "個人",
    team2: "二人一組",
    team3: "小組",
    length: "課堂時間",
    minutes: "分鐘",
    step0: "想一想",
    step1: "動手做",
    step2: "說明發現",
    next: "下一步",
    prev: "上一步",
    board: "本頁投影",
    boardNow: "在本頁投影",
    second: "另開投影視窗",
    otherWindow: "已在本機開啟投影視窗。",
    focus: "顯示投影視窗",
    end: "結束投影",
    hide: "遮蓋題目",
    reveal: "顯示題目",
    covered: "已暫停投影",
    start: "開始計時",
    pause: "暫停計時",
    clearTime: "重新計時",
    pen: "畫筆",
    rubber: "清除筆畫",
    penHint: "在題目上畫線，或點選起點和終點。切換步驟後可返回查看。",
    presentHint: "可直接投影本頁，或在這部電腦另開視窗示範。",
    blocked: "未能開啟新視窗。請選「本頁投影」。",
    showWorkHint: "這會顯示作品現有內容。請先檢查姓名、相片和答案。",
    nativeGuide: "活動指引",
    more: "教學提示與資料",
    expected: "學習成果",
    check: "課前留意",
    invalidTask: "未能開啟題目",
    invalidTaskHelp: "請在本頁選擇另一個練習。",
    exploreInstead: "自行練習",
    filesTitle: "我的作品",
    work: "匯出作品",
    continue: "留給自己，下次繼續",
    save: "儲存進度",
    open: "開啟舊作",
    fileHint: "要繼續編輯，請保留最新的作品檔。",
    tip: "離開前請匯出想保留的內容。",
    ready: "已建立下載，請檢查下載資料夾。",
    error: "暫時未能執行此操作，請稍後再試。",
    demo: "放大示範",
    status: "投影中",
    shortcuts: "投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。",
    localHint: "各人在自己的裝置操作。投影只顯示這部裝置的示範。",
    exploreHint: "按自己的進度試一試，再比較結果。",
  },
  en: {
    leadIn: "How to run it",
    clarify: "If pupils get stuck",
    exitCheck: "Before pupils leave",
    planExtra: "Pacing, prompts and assessment",
    overlayTrial: "Open overlay experiment",
    notebookName: "My practice",
    bookName: "Diagram book",
    practiceHint: "Save diagrams and practice separately. Reopen practice files in My practice.",
    storyName: "Puppet story",
    filmName: "Edited film",
    storySeparate: "Save the story and edited film separately. Open each in the studio where you made it.",
    alsoOpen: "Another project still needs saving",
    lab: "Explore",
    labTitle: "My investigation",
    lessonPlan: "Teaching plan",
    planPrint: "Preview lesson plan",
    coaching: "How to lead",
    checkProject: "Check Downloads for the latest project. Save again if you cancelled.",
    confirmed: "I found the file",
    stillWorking: "Unsaved",
    checked: "This copy is confirmed.",
    noAuto: "The project keeps your challenges, custom builds, cube turns and practice answers. Choose Open project to continue.",
    startHere: "Try it",
    typeGame: "Game",
    typeStudio: "Creative studio",
    typeTool: "Learning tool",
    typeLab: "Learning lab",
    again: "Later",
    previewTitle: "Print preview",
    printBack: "Back",
    saveHTML: "Save HTML",
    noPrint: "Could not open a print dialog. Save the PDF instead.",
    printHint: "The PDF is an image. For selectable text, save HTML or use system print.",
    systemPrint: "Print",
    savePDF: "Save PDF",
    pdfError: "Could not create a PDF. Open the saved HTML in a browser to print it.",
    moveHere: "Move here",
    moveHint: "Move the board here with its step, timer and marks.",
    graphics: "Rendering",
    flat: "Open a lighter view",
    depth: "Open the 3D view",
    alternate: "The example opens in a new tab. The current tab stays open. 3D depends on device support.",
    flatOn: "The lighter view keeps the same task and calculations.",
    chapters: "Chapters",
    back: "Back to the collection",
    about: "About this activity",
    common: "Class tools",
    actions: "Activity controls",
    undo: "Undo",
    redo: "Redo",
    restart: "Open a fresh activity",
    retry: "Start over",
    retryBody: "A fresh example will open in a new tab. Work in this tab stays here until you close it.",
    fresh: "Open in a new tab",
    files: "Files",
    tutorial: "Tutorial",
    planForTeachers: "For teachers to plan, print and present a lesson.",
    close: "Close",
    lang: "Switch class tools to Traditional Chinese",
    language: "繁",
    frameOnly: "Class tools are now in English. The lesson retains its original language.",
    room: "Lesson plan and demonstration",
    team1: "Individual",
    team2: "Pairs",
    team3: "Groups",
    length: "Lesson time",
    minutes: "min",
    step0: "Think",
    step1: "Try",
    step2: "Explain",
    next: "Next",
    prev: "Back",
    board: "Project here",
    boardNow: "Present here",
    second: "New projection window",
    otherWindow: "The projection window is open on this computer.",
    focus: "Show board window",
    end: "End presentation",
    hide: "Cover",
    reveal: "Reveal",
    covered: "Screen covered",
    start: "Start timer",
    pause: "Pause timer",
    clearTime: "Restart timer",
    pen: "Pen",
    rubber: "Clear marks",
    penHint: "Draw, or tap two endpoints. Your marks stay with this step.",
    presentHint: "Present here or open another window on this computer.",
    blocked: "The window could not open. Choose Project here.",
    showWorkHint: "The current work will be visible. Check names, photos and answers first.",
    nativeGuide: "Activity guide",
    more: "Notes and sources",
    expected: "Outcome",
    check: "Before class",
    invalidTask: "Question unavailable",
    invalidTaskHelp: "Choose another exercise here.",
    exploreInstead: "Practise on my own",
    filesTitle: "My work",
    work: "Export work",
    continue: "Continue later",
    save: "Save progress",
    open: "Open project",
    fileHint: "Keep the latest project file to continue editing.",
    tip: "Export what you want to keep before leaving.",
    ready: "Download started. Check your Downloads.",
    error: "This action is unavailable. Please try again later.",
    demo: "Enlarge activity",
    status: "Presenting",
    shortcuts: "On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.",
    localHint: "Everyone works on their own device. Projection shows the demonstration on this device.",
    exploreHint: "Try each step at your own pace and compare the results.",
  },
}
import publication from '../lesson/release.json' with { type: 'json' }

// id identifies saved work. day is the public number on the calendar.
export const dd365Lessons = {
  main: {
    id: '003',
    day: publication.day,
    view: 'main',
    slug: 'three-views',
    area: 'explore',
    subject: { 'zh-HK': '數學', en: 'Mathematics' },
    team: 2,
    doIt: {
      'zh-HK': '在 2×2×2 模型選「只看投影」。取出一粒積木，逐一檢查三幅投影。',
      en: 'Choose Projections on a 2×2×2 cube. Remove a cube and inspect all three views.',
    },
    explain: {
      'zh-HK': '哪幾粒積木遮擋了空位？用兩個不同的積木總數證明你的答案。',
      en: 'Which other cubes hide the gap? Use two different block counts as evidence.',
    },
    expect: {
      'zh-HK': '找出兩種三面投影相同、總數不同的砌法。',
      en: 'Build two matching projections with different counts.',
    },
    limit: {
      'zh-HK':
        '拖動色格可向兩邊扭動任一層。「隨機一步」和「自動扭動」會改變排列，「自動旋轉」只轉換視角。按一下模型即可暫停。',
      en: 'Drag a tile to turn any layer either way. Random turn and Auto twist change the arrangement. Spin changes only the viewing angle. Tap the cube to pause.',
    },
    ask: {
      'zh-HK': '正面、上面和側面都一樣，積木數目也一定相同嗎？',
      en: 'If the three views match, must the block counts match?',
    },
    title: { 'zh-HK': '三面砌圖', en: 'Three Views' },
    start: '#B01',
    dark: false,
    accent: '#1d60ad',
    feature: false,
    type: 'lab',
    code: 'B01',
    topic: { 'zh-HK': '看不見的積木', en: 'Hidden cubes' },
    coach: [
      {
        'zh-HK': '先投票，請一位學生用手勢指出三個觀看方向。',
        en: 'Vote first. Ask a pupil to point out the three viewing directions.',
      },
      {
        'zh-HK': '由完整的八粒開始，逐次取出一粒。若投影改變，復原並換位置。',
        en: 'Start with eight. Remove one at a time. Undo if a view changes and try another position.',
      },
      {
        'zh-HK': '比較六粒和八粒，從正面指出同一視線上的另一粒，再驗證另外兩面。',
        en: 'Compare six with eight. Point to the other cube on the same line of sight and verify the other views.',
      },
    ],
    choices: {
      B02: {
        code: 'B02',
        start: '#B02',
        topic: { 'zh-HK': '上面有個洞', en: 'A Gap in the Top View' },
        ask: {
          'zh-HK': '2 × 2 底板。哪一格應該留空？ 先在上面圖找出必須放積木的位置。',
          en: '2 × 2 board. Which cell should stay empty? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「上面有個洞」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B03: {
        code: 'B03',
        start: '#B03',
        topic: { 'zh-HK': '兩級樓梯', en: 'Two Steps' },
        ask: {
          'zh-HK': '2 × 2 底板。從右邊看，後排要有多高？ 先在上面圖找出必須放積木的位置。',
          en: '2 × 2 board. How tall must the back row be when you look from the right? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「兩級樓梯」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B04: {
        code: 'B04',
        start: '#B04',
        topic: { 'zh-HK': '隔空對望', en: 'Across the Gap' },
        ask: {
          'zh-HK': '2 × 2 底板。留意兩根柱之間的空位。 先在上面圖找出必須放積木的位置。',
          en: '2 × 2 board. Which two cells must stay empty between the towers? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「隔空對望」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B05: {
        code: 'B05',
        start: '#B05',
        topic: { 'zh-HK': '高低拍檔', en: 'Tall and Short' },
        ask: {
          'zh-HK': '2 × 2 底板。需要多少根高柱？ 先在上面圖找出必須放積木的位置。',
          en: '2 × 2 board. How many tall stacks do you need? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「高低拍檔」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B06: {
        code: 'B06',
        start: '#B06',
        topic: { 'zh-HK': '兩座高塔', en: 'Twin Towers' },
        ask: {
          'zh-HK': '2 × 2 底板。正面圖和右面圖都要闊兩格、高三格。最少要用多少塊積木？ 先在上面圖找出必須放積木的位置。',
          en: '2 × 2 board. Both front and right views are two squares wide and three high. How few cubes can you use? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「兩座高塔」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B07: {
        code: 'B07',
        start: '#B07',
        topic: { 'zh-HK': '一個轉角', en: 'Around the Corner' },
        ask: {
          'zh-HK': '3 × 3 底板。沿着地上的足印向上砌。 先在上面圖找出必須放積木的位置。',
          en: '3 × 3 board. Build up from the footprint. Where does the row turn the corner? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「一個轉角」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B08: {
        code: 'B08',
        start: '#B08',
        topic: { 'zh-HK': '穿過山谷', en: 'Through the Valley' },
        ask: {
          'zh-HK': '3 × 3 底板。中間要留空，哪裏需要加高？ 先在上面圖找出必須放積木的位置。',
          en: '3 × 3 board. Leave the centre empty. Which stacks need to be taller? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「穿過山谷」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B09: {
        code: 'B09',
        start: '#B09',
        topic: { 'zh-HK': '行人天橋', en: 'Footbridge' },
        ask: {
          'zh-HK': '3 × 3 底板。留意正面和右面的最高點。 先在上面圖找出必須放積木的位置。',
          en: '3 × 3 board. Where are the highest points in the front and right views? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「行人天橋」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B10: {
        code: 'B10',
        start: '#B10',
        topic: { 'zh-HK': '三重奏', en: 'Three in a Row' },
        ask: {
          'zh-HK': '3 × 3 底板。每行和每列都要看見三層。 先在上面圖找出必須放積木的位置。',
          en: '3 × 3 board. How can you make a stack of three visible in every row and column? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「三重奏」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B11: {
        code: 'B11',
        start: '#B11',
        topic: { 'zh-HK': '一級一級', en: 'Step by Step' },
        ask: {
          'zh-HK': '3 × 3 底板。看清右面圖的前後方向。 先在上面圖找出必須放積木的位置。',
          en: '3 × 3 board. Which end of the right view shows the front row? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「一級一級」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B12: {
        code: 'B12',
        start: '#B12',
        topic: { 'zh-HK': '庭院', en: 'Courtyard' },
        ask: {
          'zh-HK': '3 × 3 底板。四角必須一樣高嗎？ 先在上面圖找出必須放積木的位置。',
          en: '3 × 3 board. Do all four corners have to be the same height? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「庭院」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B13: {
        code: 'B13',
        start: '#B13',
        topic: { 'zh-HK': '燈塔', en: 'Lighthouse' },
        ask: {
          'zh-HK': '3 × 3 底板。先砌出腳印，最後挑戰最少。 先在上面圖找出必須放積木的位置。',
          en: '3 × 3 board. Build the footprint. How few cubes can you use to match all three views? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「燈塔」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B14: {
        code: 'B14',
        start: '#B14',
        topic: { 'zh-HK': '雙峰', en: 'Twin Peaks' },
        ask: {
          'zh-HK': '3 × 3 底板。兩邊都要有高塔。 先在上面圖找出必須放積木的位置。',
          en: '3 × 3 board. Where should the tall towers stand so that a peak appears on each side? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「雙峰」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B15: {
        code: 'B15',
        start: '#B15',
        topic: { 'zh-HK': '積木字母', en: 'A Letter in Blocks' },
        ask: {
          'zh-HK': '3 × 3 底板。保持三個視圖不變，最多可用多少塊積木？ 先在上面圖找出必須放積木的位置。',
          en: '3 × 3 board. What is the greatest number of cubes you can use without changing any of the three views? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「積木字母」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最多的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the maximum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B16: {
        code: 'B16',
        start: '#B16',
        topic: { 'zh-HK': '空中花園', en: 'Roof Garden' },
        ask: {
          'zh-HK': '4 × 4 底板。避開中間空地，從外圍開始。 先在上面圖找出必須放積木的位置。',
          en: '4 × 4 board. Keep the four middle cells empty and start around the edge. First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「空中花園」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B17: {
        code: 'B17',
        start: '#B17',
        topic: { 'zh-HK': '棋盤', en: 'Chequerboard' },
        ask: {
          'zh-HK': '4 × 4 底板。相鄰的方格都有空位。 先在上面圖找出必須放積木的位置。',
          en: '4 × 4 board. Alternate occupied and empty cells. Which neighbours of a stack must stay empty? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「棋盤」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B18: {
        code: 'B18',
        start: '#B18',
        topic: { 'zh-HK': '碼頭', en: 'Pier' },
        ask: {
          'zh-HK': '4 × 4 底板。找出必須達到三層的位置。 先在上面圖找出必須放積木的位置。',
          en: '4 × 4 board. Which stacks must reach three cubes high? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「碼頭」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B19: {
        code: 'B19',
        start: '#B19',
        topic: { 'zh-HK': '斜陽', en: 'Sunset' },
        ask: {
          'zh-HK': '4 × 4 底板。從最矮的一行砌起。 先在上面圖找出必須放積木的位置。',
          en: '4 × 4 board. Which row has the shortest stacks? Start there. First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「斜陽」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B20: {
        code: 'B20',
        start: '#B20',
        topic: { 'zh-HK': '小城', en: 'Small Town' },
        ask: {
          'zh-HK': '4 × 4 底板。嘗試把高柱分散。 先在上面圖找出必須放積木的位置。',
          en: '4 × 4 board. Try spreading the tall stacks across the town. Which rows and columns do they cover? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「小城」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B21: {
        code: 'B21',
        start: '#B21',
        topic: { 'zh-HK': '天際線', en: 'Skyline' },
        ask: {
          'zh-HK': '5 × 5 底板。用高度表快速輸入實物模型。 先在上面圖找出必須放積木的位置。',
          en: '5 × 5 board. Use the height table to record the height of each stack in your model. First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「天際線」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B22: {
        code: 'B22',
        start: '#B22',
        topic: { 'zh-HK': '十字廣場', en: 'Crossroads' },
        ask: {
          'zh-HK': '5 × 5 底板。中間的柱至少要有多高？ 先在上面圖找出必須放積木的位置。',
          en: '5 × 5 board. How tall must the centre stack be at a minimum? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「十字廣場」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B23: {
        code: 'B23',
        start: '#B23',
        topic: { 'zh-HK': '港灣', en: 'Harbour' },
        ask: {
          'zh-HK': '5 × 5 底板。先比較兩個方向最高的柱。 先在上面圖找出必須放積木的位置。',
          en: '5 × 5 board. Compare the tallest stacks in the front and right views. Could one stack account for both? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「港灣」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
      B24: {
        code: 'B24',
        start: '#B24',
        topic: { 'zh-HK': '五層迷宮', en: 'Five-Level Maze' },
        ask: {
          'zh-HK': '5 × 5 底板。試用兩種砌法得出相同的三視圖。 先在上面圖找出必須放積木的位置。',
          en: '5 × 5 board. Can you build two different models with the same three views? First check the top view to see which cells need a cube.',
        },
        doIt: {
          'zh-HK': '在「五層迷宮」砌出三個指定視圖。點選一個投影格，找出同一視線上有哪些積木。',
          en: 'Match the three views. Trace one cell to find every cube on its line of sight.',
        },
        explain: {
          'zh-HK': '只改一根積木柱，哪一個方向的投影最先改變？指圖說明。',
          en: 'After changing one stack, which projection changes? Point to the evidence.',
        },
        expect: {
          'zh-HK': '對照三個方向的投影，說明為甚麼一根柱必須達到這個高度。',
          en: 'Explain the height of one stack from the three views.',
        },
        coach: [
          {
            'zh-HK': '先分辨上面圖和右面圖的閱讀方向。請同學指出一個不能放積木的位置或必須放積木的位置。',
            en: 'Align plan and side views. Identify an empty or compulsory cell.',
          },
          {
            'zh-HK': '一人砌，一人從正面和右面核對。先用底層滿足上面圖，再調整柱高。',
            en: 'One pupil builds, one checks front and right. Place the footprint before changing heights.',
          },
          {
            'zh-HK': '交換角色，挑戰用最少的積木砌成同樣視圖，讓另一組提出反例。',
            en: 'Swap roles. Challenge another group to improve on the minimum count.',
          },
        ],
        limit: {
          'zh-HK': '先看三個視圖，再逐格比較高度。自訂挑戰只保留在自己的作品中。',
          en: 'Compare the three views one cell at a time. Custom challenges stay in your project.',
        },
      },
    },
    facilitation: {
      byCode: {
        B01: 'cubes',
        B02: 'build',
        B03: 'build',
        B04: 'build',
        B05: 'build',
        B06: 'build',
        B07: 'build',
        B08: 'build',
        B09: 'build',
        B10: 'build',
        B11: 'build',
        B12: 'build',
        B13: 'build',
        B14: 'build',
        B15: 'build',
        B16: 'build',
        B17: 'build',
        B18: 'build',
        B19: 'build',
        B20: 'build',
        B21: 'build',
        B22: 'build',
        B23: 'build',
        B24: 'build',
      },
      library: {
        cubes: {
          '5': {
            'zh-HK': '先展示三幅投影，不展示總數。投票後，比較六粒和八粒的砌法。',
            en: 'Show only the three views. Vote before comparing six cubes with eight.',
          },
          '10': {
            'zh-HK': '兩人一組，一人移除積木，另一人逐面核對。交換角色，再尋找一個例子。',
            en: 'One removes a cube while the other checks each view. Switch roles and find another example.',
          },
          '20': {
            'zh-HK': '學生先獨立砌出反例，兩人再用「追同一格」核對。換一個觀看方向，讓另一組嘗試推翻結論。',
            en: 'Build a counterexample alone. In pairs trace the same cell. Ask a second pair to challenge the claim from another view.',
          },
          probe: {
            'zh-HK': '若認為投影每格代表一粒，追問「沿這一格看過去，前後可以有多少粒？」',
            en: 'If each square is counted as one cube, ask how many may lie on that sightline.',
          },
          exit: {
            'zh-HK': '展示兩個總數不同的模型，指出哪一粒仍遮住空位，並說明三面是否都相同。',
            en: 'Show two different counts. Point out what covers the gap and verify all three views.',
          },
        },
        build: {
          '5': {
            'zh-HK': '只投影指定關卡，學生先用手指指出底層必須放積木的位置。',
            en: 'Project the current level. Point to the footprint before building.',
          },
          '10': {
            'zh-HK': '一人報出每柱高度，一人按三幅視圖核對。出現矛盾時，只改一柱。',
            en: 'One calls heights, the other checks all views. Change one column after a mismatch.',
          },
          '20': {
            'zh-HK': '兩組分別尋找砌法，交換高度表驗算。保留原有三幅視圖，再試能否改善題目要求的總數。',
            en: 'Exchange height tables and check the target views. Try to improve the count without changing any view.',
          },
          probe: {
            'zh-HK': '若正面相同便判為正確，請學生指出哪一格必須從另一面核實。',
            en: 'If the front view seems sufficient, ask which square needs a second view.',
          },
          exit: {
            'zh-HK': '說明一柱不能再改的原因，指出會受影響的視圖和方格。',
            en: 'Justify why one column cannot change. Name the affected view and cell.',
          },
        },
      },
    },
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '比較砌法與挑戰圖',
    en: 'Compare builds and export',
  },
  main_primary_2: {
    'zh-HK': '練習檔與列印',
    en: 'Practice files and printing',
  },
}

export const twistTexts = {
  'zh-HK': {
    name: '扭計骰',
    heading: '挑戰 01 / 24　·　小息玩扭計骰',
    size: '扭計骰尺寸',
    motion: '自由試扭和旋轉視角',
    step: '隨機一步',
    auto: ['自動扭動', '暫停扭動'],
    spin: ['自動旋轉', '暫停旋轉'],
    stepHint: '隨機選一層向其中一個方向扭 90°。',
    autoHint: '每次扭動一層，轉 90° 後停一停。留意哪些色格改變了，星星又在哪一面？',
    spinHint: '現在從不同角度看同一個排列。貼紙有沒有移位？比較旁邊的三面圖。',
    bothHint: '扭計骰正在轉動，色格的排列也在改變。暫停扭動，只轉換視角，三面圖還會變嗎？',
    takeOver: '按一下模型即可暫停',
    title: '星星會轉到哪一面？',
    middleTitle: '只扭中間層，星星會在哪一面？',
    after: '星星在{face}，投影會變嗎？',
    instruction: '小息時，你在扭計骰的正面左上角貼了一顆星。先選一面，再把正面最上一行向右拖動。',
    bigger: '先選一面，再把正面中間一行向右拖動。留意星星和中間一行的顏色。',
    middleMoved: '中間的 9 塊一起轉動，角落的星星留在原位。按「只看投影」，看看每幅圖有多少格。',
    moved: '這一層的 {pieces} 塊一起轉動。試試向相反方向拖動，或按「只看投影」遮去顏色。',
    hidden: '星星轉到{face}了。拖動背景，找出星星。為甚麼在正面、右面和上面都看不到它？',
    solved: '每一面又只有一種顏色了。換一層試試，或按「只看投影」觀察輪廓。',
    panels: ['先選一面', '扭動後的三面'],
    sides: {
      front: '正面',
      right: '右面',
      top: '上面',
      back: '背面',
      left: '左面',
      bottom: '底面',
    },
    layers: [
      ['左層', '中間直層', '右層'],
      ['下層', '中間橫層', '上層'],
      ['後層', '中間層', '前層'],
    ],
    prediction: '你的預測',
    correct: '猜對了！',
    picked: '你選了',
    oneTurn: '已扭 1 次',
    moves: '已扭 {moves} 次',
    turn: ['扭一扭', '扭回去'],
    demo: '把上層向右扭 90°',
    middleDemo: '把中間一層向右扭 90°',
    undo: '復原上一次扭動',
    redo: '重做上一次扭動',
    view: '只看投影',
    gesture: '拖動色格自由試扭',
    orbit: '拖動背景轉換視角',
    model:
      '{size} 扭計骰，星星在{face}。拖動色格可向兩邊扭動。按 Enter 示範或復原。按 L、R、U、D、F、B 扭動左、右、上、下、前、後層，按住 Shift 可反向扭動。',
    middle: '按 M、E、S 可扭動三個中間層。',
    extension: '扭計骰　·　3 × 3 × 3',
    task: '移除一塊，三幅圖都不變嗎？',
    bridge: '三幅投影各有 {cells} 格。星星在 {pos} 的{layer}。移除這一柱最上面的一塊，三幅圖會變嗎？',
    uncovered: '從正面看，{front} 仍有積木。從右面看，{right} 仍有積木。從上面看，{pos} 還有 {remaining} 塊。',
  },
  en: {
    name: 'Twist cube',
    heading: 'Challenge 01 / 24　·　Break time',
    size: 'Cube size',
    motion: 'Try turns and spin the view',
    step: 'Random turn',
    auto: ['Auto twist', 'Pause twists'],
    spin: ['Spin', 'Pause spin'],
    stepHint: 'Turn a randomly chosen layer 90° in either direction.',
    autoHint: 'Each layer turns 90° and pauses. Which tiles changed? Where is the star now?',
    spinHint: 'Look at the same arrangement from different angles. Do the stickers move in the three fixed views?',
    bothHint: 'The layers are turning as the view spins. Pause the twists. Do the three views still change?',
    takeOver: 'Tap the model to pause',
    title: 'Where will the star go?',
    middleTitle: 'Turn the middle layer. Where will the star be?',
    after: 'Star on the {face}. Do the views change?',
    instruction:
      'At break time, you put a star at the top left of the front face. Pick a face, then drag the top row of the front face to the right.',
    bigger:
      'Pick a face, then drag the middle row of the front face to the right. Watch the star and the colours in that row.',
    middleMoved:
      'The nine middle pieces turned together. The star stayed on the corner. Choose Projections. How many squares are in each view?',
    moved:
      'All {pieces} pieces in this layer moved together. Drag the other way, or choose Projections to hide the colours.',
    hidden: 'The star is on the {face}. Drag the background to find it. Why is it missing from all three views?',
    solved: 'Each face is a single colour again. Try another layer or choose Projections to look at the outlines.',
    panels: ['Pick a face', 'After the turn'],
    sides: {
      front: 'Front',
      right: 'Right',
      top: 'Top',
      back: 'Back',
      left: 'Left',
      bottom: 'Bottom',
    },
    layers: [
      ['Left', 'Middle (M)', 'Right'],
      ['Bottom', 'Middle (E)', 'Top'],
      ['Back', 'Middle (S)', 'Front'],
    ],
    prediction: 'Your prediction',
    correct: 'You got it!',
    picked: 'You chose ',
    oneTurn: '1 turn',
    moves: '{moves} turns',
    turn: ['Twist', 'Undo'],
    demo: 'Turn the top layer 90° to the right',
    middleDemo: 'Turn the middle layer 90° to the right',
    undo: 'Undo the last turn',
    redo: 'Redo the last turn',
    view: 'Projections',
    gesture: 'Drag a tile to twist',
    orbit: 'Drag outside to orbit',
    model:
      '{size} twist cube with a star on the {face}. Drag a tile either way. Press Enter to demonstrate or undo. Use L, R, U, D, F and B to turn the left, right, top, bottom, front and back layers. Hold Shift to reverse.',
    middle: 'Use M, E and S to turn the middle layers.',
    extension: 'Twist cube　·　3 × 3 × 3',
    task: 'Remove a block. Do the three views change?',
    bridge:
      'Each view has {cells} squares. The star is on the {layer} block at {pos}. Take off the top block in this stack. Do the views change?',
    uncovered:
      'From the front, {front} still fills the square. From the right, {right} still fills it. From above, {pos} still has {remaining} below.',
  },
}
export const groundTexts = {
  'zh-HK': {
    board: '底板',
    title: '底板大小',
    keep: '保留原題',
    free: '自由創作',
    anchor: 'A1 在左前方。原有積木留在原位，底板向右和向後延伸。',
    target: '三面目標不變，新增的方格要留空。',
    draft: '可在每格疊放最多 5 塊積木，三面圖會隨砌法改變。',
    copy: '複製目前的積木，按「返回」可回到原題。',
    cube: '更換底板後會顯示積木。儲存作品可保留扭計骰的排列。',
    occupied: '要縮小底板，請先移走範圍外的積木。',
    required: '底板須容納原題的目標圖。',
    chosen: '目前的底板',
    cells: '{n} 格',
    close: '關閉',
  },
  en: {
    board: 'Base',
    title: 'Base size',
    keep: 'Keep challenge',
    free: 'Free build',
    anchor: 'A1 stays at the front left. Existing stacks stay in place. New squares go to the right and back.',
    target: 'The three targets stay the same. Leave the new squares empty to match them.',
    draft: 'Stack up to 5 blocks on each square. The three views follow your build.',
    copy: 'Start with a copy. Choose Back to return to the challenge.',
    cube: 'Changing the base shows building blocks. Save your project to keep the sticker positions.',
    occupied: 'To shrink the base, remove blocks outside the smaller area first.',
    required: 'The base must fit the original challenge.',
    chosen: 'Current base',
    cells: '{n} squares',
    close: 'Close',
  },
}
export const primaryQuestions = {
  'zh-HK': {
    heading: '高小題庫',
    short: '小四至小六',
    practice: '配套練習',
    sourceTab: '原題索引',
    front: '正面',
    heights: '各柱高度',
    intro: '先在立體模型試做，再按「核對答案」。提示會跟着你的砌法和答案改變。',
    sourceNote: '以下是公開題目的摘要。按題名開啟原頁，部分原頁附有答案。只有開啟連結才需要上網。',
    course: '香港教育局《小學數學課程闡釋》5M2 體積（一）及 5S2 立體圖形（三）',
    note: '體積和正方體可配合小五課程。追蹤貼紙和反推最少塊數屬延伸探究。',
    solution: '答案與解釋',
    answer: '原題解答',
    close: '收起題目',
    jump: '在模型試做',
    model: '配套模型',
    more: '原題參考',
    board: '第 {n} 關',
    restored: '這關會保留進度。如要回到起點，按「重新開始」。',
    reset: '請先按「重新開始」，還原扭計骰。',
    mark25: '評卷參考',
    official: '官方答案',
    student: '學生題目',
    urls: {
      timss: 'https://timssandpirls.bc.edu/timss2007/PDF/T07_AF.pdf#page=142',
      puzzle: 'https://nrich.maths.org/problems/puzzling-cube',
      paint: 'https://nrich.maths.org/problems/painted-faces',
      hk17: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2017priPaper/P6Math/TSA2017_6MC3.pdf#page=10',
      hk25: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2025priPaper/P6Math/TSA2025_6MC2.pdf#page=10',
      mark25: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2025priMarking/P6/TSA2025_6MC2_MS.pdf#page=2',
      naplan:
        'https://www.acara.edu.au/docs/default-source/assessment-and-reporting-publications/naplan-2014-final-test-numeracy-year-5.pdf#page=15',
      official:
        'https://www.acara.edu.au/docs/default-source/assessment-and-reporting-publications/naplan-2014-yr-5-paper-test-answers.pdf#page=2',
      primary5:
        'https://www.tkokt.edu.hk/CustomPage/66/5%20%E4%B8%8B%20%E9%9A%8E%E6%AE%B5%E8%A9%95%E4%BC%B0%20%EF%B9%99%E5%9B%9B%EF%B9%9A.pdf#page=3',
      views: 'https://newzealandcurriculum.tahurangi.education.govt.nz/different-viewpoints/5637200187.p',
      student: 'https://meaningfulmaths.nt.edu.au/mmws/nz/sites/default/files/2020-06/DifferentViewpoints.pdf#page=1',
      castle: 'https://newzealandcurriculum.tahurangi.education.govt.nz/the-castle/5637166491.p',
      edb: 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/ma/curr/EN_KS2_tc.pdf#page=34',
    },
    questions: [
      {
        kind: 'spin',
        fields: ['star', 'colours'],
        level: 1,
        size: 2,
        refs: ['timss', 'puzzle'],
        grade: '小四起',
        title: '轉到背面，星星去了哪裏？',
        ask: '選 2×2×2。只開「自動旋轉」，看到背面時暫停。星星還在正面嗎？三面圖的顏色變了嗎？',
        why: '星星仍在正面，三面圖的顏色都不變。正面以底板的標示為準。從背面看不見星星，因為扭計骰擋住了它。',
        tip: '看清底板上的「正面」標示，再對照三幅圖。這一次只轉換視角。',
      },
      {
        kind: 'path',
        fields: ['first', 'second', 'turns'],
        level: 1,
        size: 2,
        refs: ['puzzle'],
        grade: '小四起',
        title: '追蹤同一顆星',
        ask: '由 2×2×2 的起點開始。把正面最上一行向右扭 90°，再向右扭 90°。星星每次到了哪一面？同方向共扭多少次才回到起點？',
        why: '第一次到右面，第二次到背面。正面、右面和上面都看不到背面的貼紙。第三次到左面，第四次回到正面原位，因為 4 × 90° = 360°。',
        tip: '每次都從底板的正面向右拖動最上一行。用「自動旋轉」尋找看不見的星星。',
      },
      {
        kind: 'stickers',
        fields: ['moved', 'pieces', 'changed'],
        level: 1,
        size: 3,
        refs: ['paint'],
        grade: '小五起',
        title: '哪幾塊有兩面貼紙？',
        ask: '選 3×3×3。只扭中間橫層，星星會移動嗎？整個模型有多少塊恰好有兩面貼紙？開「自動扭動」再暫停，這個數會變嗎？',
        why: '星星在角上，不屬於中間層。每條稜的中間有一塊恰好有兩面貼紙。上、下各 4 條稜，再加 4 條直稜，共 12 塊。扭動不會增減每塊的貼紙。',
        tip: '試找出一塊有兩面貼紙的積木。它在角上、稜上，還是在一個面的中央？',
      },
      {
        kind: 'measure',
        fields: ['area', 'areaUnit', 'volume', 'volumeUnit', 'small', 'smallUnit'],
        side: 4,
        level: 1,
        size: 2,
        refs: ['hk17'],
        grade: '小五',
        title: '16 還是 64？',
        ask: '把 2×2×2 看作邊長 4 cm 的實心正方體。正面面積和整體體積各是多少？每個小正方體的體積是多少？寫上單位。',
        why: '正面面積是 4 × 4 = 16 cm²。整體體積是 4 × 4 × 4 = 64 cm³。它由 8 塊組成，每塊的體積是 64 ÷ 8 = 8 cm³。',
        tip: '先量度一個面要用多少平方厘米，再想想整個正方體可以放多少個 1 cm³ 的小方塊。',
      },
      {
        kind: 'steps',
        fields: ['front', 'right', 'top', 'volume'],
        side: 5,
        level: 3,
        refs: ['views', 'primary5'],
        grade: '小五',
        title: '兩級樓梯',
        ask: '前排兩柱各高 1 層，後排兩柱各高 2 層。畫出正面、右面和上面圖，再到第 03 關核對。每塊的邊長是 5 cm，整座樓梯的體積是多少？',
        why: '正面兩列都高 2 格。右面由前至後高 1、2 格。上面是 2 × 2 的正方形。底層 4 塊，上層 2 塊，共 6 塊。體積是 6 × 5 × 5 × 5 = 750 cm³。',
        tip: '',
      },
      {
        kind: 'bridge',
        fields: ['volume', 'hidden'],
        level: 9,
        plan: ['131', '020', '121'],
        refs: ['hk25', 'naplan'],
        grade: '小五至小六',
        title: '天橋有多大？',
        ask: '每塊積木的體積是 1 cm³。按高度表逐層數，算出天橋的體積，再到第 09 關核對。為甚麼只數上面圖會漏算？',
        why: '底層有 7 塊，第二層有 3 塊，第三層有 1 塊。共 11 塊，體積是 11 cm³。上面圖每格只顯示一柱，有 4 塊被遮住。',
        tip: '',
      },
      {
        kind: 'diagonals',
        fields: ['removed'],
        level: 1,
        size: 2,
        refs: ['views'],
        grade: '小五至小六',
        title: '少了積木也看不出來？',
        ask: '選 2×2×2，按「只看投影」。保留三幅完整的正方形，最多可移走多少塊？在高度表找兩種不同的砌法。',
        why: '最多移走 2 塊，最少剩 6 塊。底層 4 格都要有積木。上層至少要有 2 塊，分佔不同的行和列。留下 A1 和 B2 的上層，或留下 B1 和 A2 的上層，都可行。',
        tip: '按「只看投影」，每次只移除最上面的一塊。三面都吻合才算成功。',
      },
      {
        kind: 'bounds',
        fields: ['min', 'max', 'reason'],
        level: 10,
        refs: ['castle'],
        grade: '小六延伸',
        title: '三幅圖一樣，塊數呢？',
        ask: '第 10 關的三幅圖都是填滿的 3 × 3 正方形。積木不可懸空。最少和最多各要多少塊？怎樣證明不能再少？',
        why: '最少 15 塊，最多 27 塊。底層必須有 9 塊。正面每一列都高 3 格，所以至少有 3 根三層高的柱。沿對角線在 A1、B2、C3 各加 2 塊，右面也符合。全部疊至 3 層就是 27 塊。',
        tip: '',
      },
    ],
    sources: [
      {
        id: 'hk17',
        name: '香港小六 TSA 2017 · 6MC3 第 22 題',
        summary: '第 10 頁。根據正方體邊長，辨別數值和體積單位。',
        answer: 'D。邊長 4 cm，體積是 64 cm³。',
        code: '',
        url: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2017priPaper/P6Math/TSA2017_6MC3.pdf#page=10',
        extra: null,
      },
      {
        id: 'hk25',
        name: '香港小六 TSA 2025 · 6MC2 第 23、24 題',
        summary: '第 10 頁。第 23 題數單位正方體，第 24 題求兩塊相同積木中每塊的體積。',
        answer: '第 23 題是 11 cm³，須寫單位。第 24 題每塊是 60 cm³。第 6 題的天橋是另一個模型。',
        code: '',
        url: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2025priPaper/P6Math/TSA2025_6MC2.pdf#page=10',
        extra: {
          url: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2025priMarking/P6/TSA2025_6MC2_MS.pdf#page=2',
          name: '評卷參考',
        },
      },
      {
        id: 'primary5',
        name: '《現代小學數學》第二版 · 五下階段評估（四）',
        summary: '第 3 頁第 9、12 題。由小正方體的邊長求組合體積，再用分數計算切去一部分後的體積。',
        answer: '第 9 題有 6 塊，體積是 750 cm³。第 12 題餘下八分之五，體積是 1 080 cm³。',
        code: 'B4-2112-2000-1BEO',
        url: 'https://www.tkokt.edu.hk/CustomPage/66/5%20%E4%B8%8B%20%E9%9A%8E%E6%AE%B5%E8%A9%95%E4%BC%B0%20%EF%B9%99%E5%9B%9B%EF%B9%9A.pdf#page=3',
        extra: null,
      },
      {
        id: 'naplan',
        name: '澳洲小五 NAPLAN 2014 · 數學第 40 題',
        summary: '第 15 頁。從正面、左面和上面圖推算積木總數。這裏顯示右面圖，須把左面圖左右反轉。',
        answer: '底層有 5 塊。左前方再加 3 塊，左後方再加 2 塊，合共 10 塊。右面圖由前至後高 4、1、3 格。',
        code: 'B4-4110-4130-S5C',
        url: 'https://www.acara.edu.au/docs/default-source/assessment-and-reporting-publications/naplan-2014-final-test-numeracy-year-5.pdf#page=15',
        extra: {
          url: 'https://www.acara.edu.au/docs/default-source/assessment-and-reporting-publications/naplan-2014-yr-5-paper-test-answers.pdf#page=2',
          name: '官方答案',
        },
      },
      {
        id: 'timss',
        name: 'TIMSS 2007 · 四年級示例第 2 題',
        summary: '評估框架附錄 B。比較幾個積木模型，辨認整體轉向後的形狀。',
        answer: 'A。整體轉向後，積木之間的相對位置不變。',
        code: '',
        url: 'https://timssandpirls.bc.edu/timss2007/PDF/T07_AF.pdf#page=142',
        extra: null,
      },
      {
        id: 'puzzle',
        name: '劍橋大學 NRICH · A Puzzling Cube',
        summary: '7 至 11 歲。利用三張圖推斷哪些圖案相鄰，再填寫正方體的摺紙圖樣。',
        answer: '例如紫色星形和黃色圓形所在的兩面相對。可沿着綠色正方形所在的面，依次找出四個鄰面。',
        code: '',
        url: 'https://nrich.maths.org/problems/puzzling-cube',
        extra: null,
      },
      {
        id: 'paint',
        name: '劍橋大學 NRICH · Painted Faces',
        summary: '7 至 11 歲。把 3 × 3 × 3 的外面塗色，找出恰有兩面着色的小正方體及其位置。',
        answer: '12 塊，每條稜的中間各一塊。角上的每塊有三面着色。',
        code: '',
        url: 'https://nrich.maths.org/problems/painted-faces',
        extra: null,
      },
      {
        id: 'views',
        name: '新西蘭教育部 · Different viewpoints',
        summary: '《Figure It Out》幾何第 3 級，第 8 頁第 2(a) 題。按高度圖畫出左面、正面和右面。',
        answer:
          '由左至右，左面高 3、2 格，正面高 2、3、2 格，右面高 2、3 格。原圖有 8 塊。前排中央再加 1 塊，三幅投影不變。',
        code: 'B3-232-230-CW',
        url: 'https://newzealandcurriculum.tahurangi.education.govt.nz/different-viewpoints/5637200187.p',
        extra: {
          url: 'https://meaningfulmaths.nt.edu.au/mmws/nz/sites/default/files/2020-06/DifferentViewpoints.pdf#page=1',
          name: '學生題目',
        },
      },
      {
        id: 'castle',
        name: '新西蘭教育部 · The castle',
        summary: '延伸參考。原教材標為 Years 7-8。從城堡三面圖找出最少及最多塊數。',
        answer: '原題底層佔滿 9 格，最少 14 塊、最多 22 塊。配套第 8 題改用三幅完整的正方形。',
        code: 'B3-323-323-E7',
        url: 'https://newzealandcurriculum.tahurangi.education.govt.nz/the-castle/5637166491.p',
        extra: null,
      },
    ],
    coach: {
      board: {
        buttons: {
          space: '立體',
          matrix: '高度表',
          spread: '拆層',
          less: '移除一塊',
          more: '加一塊',
          origin: '重設視角',
          restart: '重新開始',
          undo: '復原',
          redo: '重做',
          cubepng: '儲存此視角',
        },
        legend: ['吻合', '欠缺', '多出'],
        target: '三面目標',
        matches: '吻合',
        side: '側望',
        front: '正面',
        right: '右面',
        top: '上面',
        height: '{cell}　{height} 層',
        stack: '{cell} 高 {height}',
        turn: '點選方格 · 拖動旋轉',
        set: '先選方格，再選高度',
        enlarge: '放大{side}，再選一格',
        cubes: '塊',
        code: '題碼',
        base: '只能從底層疊起，每格最多 5 塊。',
      },
      answer: '我的答案',
      check: '核對答案',
      retry: '再核對',
      help: '提示',
      more: '再想一想',
      prev: '上一題',
      next: '下一題',
      finish: '返回題庫',
      done: '已完成',
      pass: '答對了！',
      partial: '已記下第一種砌法',
      keep: '繼續試試',
      fix: '再看這一項',
      progress: '已完成 {done} / 8 題',
      related: '相關練習',
      jump: '作答',
      return: '返回模型',
      choose: '請選擇',
      unit: '單位',
      cubes: '塊',
      times: '次',
      drawing: '點選方格，畫出三面圖',
      tile: '由上數第 {row} 行，左起第 {column} 格',
      proof1: '砌法一',
      proof2: '砌法二',
      shortMin: '最少',
      shortMax: '最多',
      two: '每次砌好一種，按「核對答案」記下來。',
      ready: '模型已符合題意',
      matched: '三面吻合',
      viewTitle: '三面圖',
      turns: '扭動 {n} 次',
      noTurn: '觀察模型',
      look: '先試做',
      solve: '再作答',
      backSeen: '已看到背面',
      pathSeen: '已向右扭動上層兩次',
      tested: '已試扭中層及自動扭動',
      measure: '大正方體的邊長是 4 cm。',
      model: '對照題目砌出立體。',
      labels: {
        star: '星星仍在正面嗎？',
        colours: '三面圖的顏色',
        first: '第一次扭動後',
        second: '第二次扭動後',
        turns: '共扭多少次回到起點？',
        moved: '只扭中層時，星星移動了嗎？',
        pieces: '恰好有兩面貼紙',
        changed: '自動扭動後，這個數目',
        area: '正面面積',
        volume: '整體體積',
        small: '每小塊的體積',
        front: '正面',
        right: '右面',
        top: '上面',
        hidden: '從上面看，被遮住的積木',
        removed: '最多可移走',
        min: '最少要用',
        max: '最多可用',
        reason: '為甚麼不能再少？',
      },
      options: {
        yes: '是',
        no: '否',
        same: '不變',
        different: '改變',
        one: '只要一根三層柱就可以',
        column: '正面每列都要有三層柱',
        every: '每一格都要有三層柱',
      },
      actions: {
        restore: '還原模型',
        undo: '復原一步',
        back: '看背面',
        right: '上層向右扭 90°',
        middle: '扭動中層',
        auto: '自動扭動',
        pause: '暫停',
        shadows: '只看投影',
        locate: '選取 {cell}',
        front: '看正面',
        home: '看立體',
      },
      guide: {
        restore: '請還原扭計骰，從起點試做。',
        spinOnly: '只轉換視角，先復原扭動。',
        back: '轉換視角，找出背面。',
        topOnce: '把最上一行向右拖動。',
        topTwice: '已扭一次。再向右扭一次。',
        wrongLayer: '剛才扭動了其他層。',
        direction: '再看看扭動的方向。',
        middle: '先扭動中間的橫層。',
        wrongMiddle: '先從中間的橫層開始。',
        auto: '現在試試自動扭動，再暫停。',
        shadows: '先隱去貼紙，再移走積木。',
        steps: '試砌樓梯，再畫出三面圖。',
        bridge: '對照高度表砌出天橋。',
        diagonals: '試砌兩種移走最多積木的砌法。',
        bounds: '分別試砌最少和最多積木的砌法。',
      },
      hints: {
        checkNow: '這一步已完成。按「核對答案」記下你的結果。',
        restore: '這題要用完整的扭計骰。按「還原模型」再試，輸入的答案會保留。',
        spinOnly: '扭動一層會改變貼紙的位置。先復原扭動，再拖動背景或按「自動旋轉」。',
        back: '拖動背景，直至看見紅色的一面。也可以按「看背面」。',
        topOnce: '找出正面左上角的星星。把這一行向右拖動，看看哪幅圖出現了星星。',
        topTwice: '記下星星第一次停在哪一面。再把同一行向右拖動一次。',
        direction: '這一步向左扭了。復原至起點，從標示的正面向右拖動最上一行。',
        wrongLayer: '先逐步復原。只有最上面的橫層應該轉動，底層要保持原位。',
        middle: '從正面第二行開始橫向拖動，留意角上的星星有沒有跟着轉動。',
        wrongMiddle: '請還原模型，先只扭動第二行。留意上層的星星，再試自動扭動。',
        auto: '先記下中間橫層轉動時星星的位置。開啟「自動扭動」，再暫停數一數。',
        shadows: '按「只看投影」後，點選一根柱，再按「移除一塊」。留意哪幅圖會改變。',
        outside: '{cell} 在題目的底面以外，這格應該留空。',
        empty: '從上面看，{cell} 空了。正方形要填滿，每格最少要有多少塊？',
        high: '{cell} 現有 {height} 層，比題目所示的高。試從頂部移走一塊。',
        low: '{cell} 現有 {height} 層，還不夠高。先看清楚底板的正面在哪一邊。',
        tooTall: '{cell} 有 {height} 層，已超出目標。找找斜紋格，試把這根柱降低。',
        column: '正面圖的 {line} 列還未到 {n} 層。試在 {cell} 加一塊，再看右面圖。',
        row: '從右面看，第 {line} 排還未到 {n} 層。試在 {cell} 加一塊。',
        takeOne: '三面都吻合。試移走 {cell} 最上面的一塊，看看同一行和同一列還有沒有高柱。',
        otherDiagonal: '第一種成功了。把兩根高柱換到另一條對角線，再核對一次。',
        repeatDiagonal: '已記下這個排列。把高柱和矮柱的位置對調，再核對一次。',
        needMin: '已記下最多積木的砌法。保留底層，看看哪些柱可以降低而不影響行和列的最高點。',
        needMax: '已記下最少積木的砌法。找出還可以加高的柱，讓每格都達到三面圖容許的上限。',
        middleHeight: '三面都吻合，但 {cell} 有兩層。這根柱是必須的最高柱嗎？試移走最上面的一塊。',
        spreadTall: '三面都吻合。試讓每行和每列各有一根高柱，或把所有柱加至上限。',
        raise: '在 {cell} 還可以加一塊嗎？每加一塊，都看看三幅圖有沒有改變。',
        blank: '請先填寫或選擇答案。',
        whole: '請填寫整數，數值和單位分開。',
        star: '看不見星星，是否等於它移了位？正面以底板的標示為準。',
        colours: '對照旋轉前後的三面圖。只轉換視角時，有沒有扭動任何一層？',
        first: '復原至第一次扭動的狀態。星星離開正面後，出現在哪一幅圖？',
        second: '第二次扭動後，三幅圖都看不到星星。拖動背景，找出被擋住的一面。',
        turns: '轉一整圈是 360°。每次扭 90°，要扭多少次？',
        moved: '只看最初扭中層的一步。星星在角上，它屬於哪一層？',
        pieces: '每條稜的中間有一塊。數數上面、下面和直立的稜，記得包括背面的。',
        corners: '角上的一塊有三面貼紙。要找恰好兩面貼紙的積木，試看每條稜的中間。',
        changed: '跟着同一塊積木看。扭動時，貼紙會離開那塊積木嗎？',
        area: '正面是一個正方形。面積要用幾個 4 相乘？',
        squareUnit: '面積量度可以鋪多少個小正方形。單位要用平方還是立方？',
        volume: '先算底面面積，再想想有多少層 1 cm 厚的正方形。',
        cubeUnit: '體積量度可以容納多少個單位正方體。看看單位的右上角。',
        small: '大正方體每條邊分成兩等份。先求一小塊的邊長，再把三個邊長相乘。',
        front: '從正面看，後排有沒有高出前排？逐列畫出最高的柱。',
        right: '右面圖左邊是前排，右邊是後排。比較兩排的高度。',
        top: '從上面看有多少格放了積木？一根柱只畫一格。',
        scale: '你填的是積木數量。每塊邊長 5 cm，先求一塊的體積，再乘積木數量。',
        stairVolume: '每塊的體積是 5 × 5 × 5 立方厘米。底層和上層共有多少塊？',
        topOnly: '你數了從上面看到的柱。逐柱數出頂部以下的積木，或按「拆層」再數一次。',
        bridgeVolume: '先數底層有多少塊，再數高度至少是 2 和 3 的格子，把各層的數量相加。',
        hidden: '每根柱只有最上面的一塊看得見。試用積木總數減去上面圖有顏色的格數。',
        remaining: '你填的是剩下的塊數。要找移走的數量，試用起初的塊數減去餘下的塊數。',
        removed: '比較完整正方體和目前砌法的塊數。問題問的是兩者相差多少。',
        min: '先鋪滿底層。每列只留一根三層柱，每根要在底層上多加多少塊？',
        max: '底板有 3 × 3 格。三幅圖容許每根柱最高有多少層？',
        reason: '如果其中一列沒有三層柱，正面圖最上面的一行還能填滿嗎？',
      },
      further: {
        spin: '把手指放在正面圖的星星上，再轉換模型的視角。星星還在手指下嗎？',
        path: '想像自己站在底板的正面。沿着四條邊，每扭一次就走到下一面，再找回起點。',
        stickers: '把稜分成三組。先沿頂面走一圈，再沿底面走一圈，最後數連接頂面和底面的直稜。',
        measure: '在正面鋪滿 1 cm² 的小方格。再想像每格向後延伸 4 cm，算出整個立體的體積。',
        small: '也可以用大正方體的體積，除以模型中小正方體的數量。',
        steps: '先從右面望向樓梯。靠近正面的第一排較矮，後一排較高。再從另外兩面看。',
        stairVolume: '試列式。每塊的體積 ×（底層塊數 ＋ 上層塊數）。',
        bridge: '高度表最下面一行是第 1 排。把每個數字當作一根柱的高度，由 A1 向右逐格對照。',
        bridgeVolume: '在高度表中，把每個 2 當作 1 ＋ 1，每個 3 當作 1 ＋ 1 ＋ 1。重新數一次。',
        hidden: '高 1 層的柱沒有積木被遮住。高 2 層的柱遮住 1 塊。高 3 層的柱呢？',
        diagonals: '在高度表圈出兩層高的柱。每行、每列都需要至少一個圈。兩個圈可以排在同一行嗎？',
        removed: '先算 2 × 2 × 2，再減去現在模型下方顯示的塊數。',
        bounds: '試把最高的柱分散，每行、每列各一根。其餘位置只鋪底層，再看看三幅圖。',
        max: '最上層填滿後，下面每一層也要填滿。試把一層的格數乘層數。',
        reason: '把正面圖想成三條直行。最上面一格有顏色，表示這一列至少有一根柱達到多高？',
      },
      success: {
        spin: '視角改變了，星星和三面圖都保持原位。',
        path: '你追蹤到星星由正面轉到右面，再到背面。四次剛好轉一圈。',
        stickers: '每條稜的中間都有一塊。扭動前後都是 12 塊。',
        measure: '面積用 cm²，體積用 cm³。八小塊剛好填滿大正方體。',
        steps: '樓梯和三面圖都正確。6 塊積木，每塊 125 cm³，共 750 cm³。',
        bridge: '三層分別有 7、3、1 塊。從上面看有 4 塊被遮住。',
        diagonals: '兩條對角線都能保留三面圖，每次最多可移走 2 塊。',
        bounds: '兩個極端都砌到了。底層 9 塊加 3 根柱各多 2 塊，最少 15 塊。填滿則有 27 塊。',
      },
    },
  },
  en: {
    heading: 'Primary questions',
    short: 'P4 to P6',
    practice: 'Try the model',
    sourceTab: 'Original questions',
    front: 'Front',
    heights: 'Stack heights',
    intro: 'Try each task on the 3D model, then choose Check answer. Hints change with your model and your answers.',
    sourceNote:
      'These are summaries. Select a title to open the original. Some pages include answers. Only the links need an internet connection.',
    course: 'Hong Kong EDB · Primary Mathematics, 5M2 Volume (I) and 5S2 3-D Shapes (III)',
    note: 'Cubes and volume connect to P5. Tracking stickers and finding minimum builds are extensions.',
    solution: 'Answer and reasoning',
    answer: 'Original answer',
    close: 'Hide question',
    jump: 'Open model',
    model: 'Model',
    more: 'Related questions',
    board: 'Challenge {n}',
    restored: 'Progress is kept. Choose Restart for a fresh start.',
    reset: 'Choose Restart to restore the cube first.',
    mark25: 'Marking scheme',
    official: 'Official answers',
    student: 'Student page',
    urls: {
      timss: 'https://timssandpirls.bc.edu/timss2007/PDF/T07_AF.pdf#page=142',
      puzzle: 'https://nrich.maths.org/problems/puzzling-cube',
      paint: 'https://nrich.maths.org/problems/painted-faces',
      hk17: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2017priPaper/P6Math/TSA2017_6MC3.pdf#page=10',
      hk25: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2025priPaper/P6Math/TSA2025_6MC2.pdf#page=10',
      mark25: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2025priMarking/P6/TSA2025_6MC2_MS.pdf#page=2',
      naplan:
        'https://www.acara.edu.au/docs/default-source/assessment-and-reporting-publications/naplan-2014-final-test-numeracy-year-5.pdf#page=15',
      official:
        'https://www.acara.edu.au/docs/default-source/assessment-and-reporting-publications/naplan-2014-yr-5-paper-test-answers.pdf#page=2',
      primary5:
        'https://www.tkokt.edu.hk/CustomPage/66/5%20%E4%B8%8B%20%E9%9A%8E%E6%AE%B5%E8%A9%95%E4%BC%B0%20%EF%B9%99%E5%9B%9B%EF%B9%9A.pdf#page=3',
      views: 'https://newzealandcurriculum.tahurangi.education.govt.nz/different-viewpoints/5637200187.p',
      student: 'https://meaningfulmaths.nt.edu.au/mmws/nz/sites/default/files/2020-06/DifferentViewpoints.pdf#page=1',
      castle: 'https://newzealandcurriculum.tahurangi.education.govt.nz/the-castle/5637166491.p',
      edb: 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/ma/curr/EN_KS2_tc.pdf#page=34',
    },
    questions: [
      {
        kind: 'spin',
        fields: ['star', 'colours'],
        level: 1,
        size: 2,
        refs: ['timss', 'puzzle'],
        grade: 'P4+',
        title: 'The view from behind',
        ask: 'Choose 2×2×2. Use Spin alone and pause when you see the back. Is the star still on the front? Have the colours in the three views changed?',
        why: 'The star stays on the front. The colours in the three views stay the same. The labels on the base fix the directions. From behind, the cube hides the star.',
        tip: 'Use the Front label on the base to check the three views. Change just the viewing angle.',
      },
      {
        kind: 'path',
        fields: ['first', 'second', 'turns'],
        level: 1,
        size: 2,
        refs: ['puzzle'],
        grade: 'P4+',
        title: 'Follow the star',
        ask: 'Start with the original 2×2×2. Turn the front’s top row 90° to the right twice. Where is the star after each turn? How many such turns in all will bring it home?',
        why: 'The star goes to the right, then the back. None of the three views can show it there. The third turn takes it to the left and the fourth back to the front, since 4 × 90° = 360°.',
        tip: 'Drag the top row to the right from the labelled front each time. Use Spin to find a hidden star.',
      },
      {
        kind: 'stickers',
        fields: ['moved', 'pieces', 'changed'],
        level: 1,
        size: 3,
        refs: ['paint'],
        grade: 'P5+',
        title: 'Exactly two stickers',
        ask: 'Turn just the middle horizontal layer of the 3×3×3. Does the star move? How many pieces in the whole cube have exactly two stickers? Try Auto twist and pause. Has that number changed?',
        why: 'The star is on a corner, outside this layer. Each edge has one two-sticker piece in the middle. Four top edges, four bottom edges and four vertical edges make 12. Twisting leaves the stickers on each piece.',
        tip: 'Find a piece with exactly two stickers. Is it at a corner, along an edge or at the centre of a face?',
      },
      {
        kind: 'measure',
        fields: ['area', 'areaUnit', 'volume', 'volumeUnit', 'small', 'smallUnit'],
        side: 4,
        level: 1,
        size: 2,
        refs: ['hk17'],
        grade: 'P5',
        title: '16 or 64?',
        ask: 'Imagine the 2×2×2 as a solid cube with side length 4 cm. Find its front area, its total volume and the volume of one small cube. Include the units.',
        why: 'The front area is 4 × 4 = 16 cm². The volume is 4 × 4 × 4 = 64 cm³. The eight equal pieces each occupy 64 ÷ 8 = 8 cm³.',
        tip: 'How many square centimetres cover one face? How many 1 cm³ blocks would fill the cube?',
      },
      {
        kind: 'steps',
        fields: ['front', 'right', 'top', 'volume'],
        side: 5,
        level: 3,
        refs: ['views', 'primary5'],
        grade: 'P5',
        title: 'Two steps',
        ask: 'Two front stacks are one cube high. Two back stacks are two cubes high. Draw the front, right and top views, then check Challenge 03. If each cube has side length 5 cm, what is the volume?',
        why: 'Front heights are 2, 2. Right heights are 1, 2 from front to back. The top is a 2 × 2 square. Four cubes below and two above make six. The volume is 6 × 5 × 5 × 5 = 750 cm³.',
        tip: '',
      },
      {
        kind: 'bridge',
        fields: ['volume', 'hidden'],
        level: 9,
        plan: ['131', '020', '121'],
        refs: ['hk25', 'naplan'],
        grade: 'P5-P6',
        title: 'A footbridge',
        ask: 'Each cube occupies 1 cm³. Use the height table to find the volume by layers, then build the bridge in Challenge 09. Why does the top view alone give too small a count?',
        why: 'There are 7 cubes in the bottom layer, 3 in the next and 1 on top. The volume is 11 cm³. Each square in the top view represents one stack, so four cubes are hidden underneath.',
        tip: '',
      },
      {
        kind: 'diagonals',
        fields: ['removed'],
        level: 1,
        size: 2,
        refs: ['views'],
        grade: 'P5-P6',
        title: 'What can you remove?',
        ask: 'Select 2×2×2 and Projections. How many cubes can you remove while keeping all three squares full? Show two arrangements using the height table.',
        why: 'Remove at most two, leaving six. All four bottom squares need cubes. Two cubes above them must cover both rows and both columns. Keep the upper cubes at A1 and B2 or at B1 and A2.',
        tip: 'Use Projections. Remove one top block at a time, checking for a match in all three views.',
      },
      {
        kind: 'bounds',
        fields: ['min', 'max', 'reason'],
        level: 10,
        refs: ['castle'],
        grade: 'P6 extension',
        title: 'Same views, different totals',
        ask: 'All three views in Challenge 10 are full 3 × 3 squares. No cube can float. Find the smallest and largest possible totals. Prove that a smaller total cannot work.',
        why: 'The minimum is 15 and the maximum is 27. Nine cubes cover the base. Each front column needs a stack of height three. Add two cubes at each of A1, B2 and C3 to cover the right view too. Filling all nine stacks gives 27.',
        tip: '',
      },
    ],
    sources: [
      {
        id: 'hk17',
        name: 'Hong Kong P6 TSA 2017 · 6MC3 Q22',
        summary: 'Page 10. Use the side length to identify the value and unit for the volume of a cube.',
        answer: 'D. Side length 4 cm gives a volume of 64 cm³.',
        code: '',
        url: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2017priPaper/P6Math/TSA2017_6MC3.pdf#page=10',
        extra: null,
      },
      {
        id: 'hk25',
        name: 'Hong Kong P6 TSA 2025 · 6MC2 Q23 and Q24',
        summary: 'Page 10. Count unit cubes, then find the volume of one of two identical blocks.',
        answer:
          'Q23 is 11 cm³, including the unit. Q24 is 60 cm³ per block. Our bridge in task 6 is a different model.',
        code: '',
        url: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2025priPaper/P6Math/TSA2025_6MC2.pdf#page=10',
        extra: {
          url: 'https://www.bca.hkeaa.edu.hk/web/Common/res/2025priMarking/P6/TSA2025_6MC2_MS.pdf#page=2',
          name: 'Marking scheme',
        },
      },
      {
        id: 'primary5',
        name: 'Modern Primary Mathematics, 2nd ed. · P5, assessment 4',
        summary:
          'Page 3, Q9 and Q12. Use the edge length of the small cubes, then find the volume remaining after a fraction is cut away.',
        answer:
          'Q9 has six cubes totalling 750 cm³. Q12 leaves five eighths, or 1,080 cm³.',
        code: 'B4-2112-2000-1BEO',
        url: 'https://www.tkokt.edu.hk/CustomPage/66/5%20%E4%B8%8B%20%E9%9A%8E%E6%AE%B5%E8%A9%95%E4%BC%B0%20%EF%B9%99%E5%9B%9B%EF%B9%9A.pdf#page=3',
        extra: null,
      },
      {
        id: 'naplan',
        name: 'Australia · NAPLAN 2014 Year 5 Numeracy Q40',
        summary:
          'Page 15. Infer the total from the front, left and top views. Mirror the left view to get the right view shown here.',
        answer:
          'Start with 5 cubes on the base. Add 3 at the front left and 2 at the back left for a total of 10. The right view has heights 4, 1, 3 from front to back.',
        code: 'B4-4110-4130-S5C',
        url: 'https://www.acara.edu.au/docs/default-source/assessment-and-reporting-publications/naplan-2014-final-test-numeracy-year-5.pdf#page=15',
        extra: {
          url: 'https://www.acara.edu.au/docs/default-source/assessment-and-reporting-publications/naplan-2014-yr-5-paper-test-answers.pdf#page=2',
          name: 'Official answers',
        },
      },
      {
        id: 'timss',
        name: 'TIMSS 2007 · Grade 4 example 2',
        summary: 'Framework, Appendix B. Identify the same block model in a different orientation.',
        answer: 'A. The positions of the cubes relative to each other stay the same.',
        code: '',
        url: 'https://timssandpirls.bc.edu/timss2007/PDF/T07_AF.pdf#page=142',
        extra: null,
      },
      {
        id: 'puzzle',
        name: 'Cambridge NRICH · A Puzzling Cube',
        summary: 'Ages 7 to 11. Use three pictures to identify neighbours and complete a cube net.',
        answer:
          'For example, the purple star is opposite the yellow circle. Follow the neighbours around the face with the green square.',
        code: '',
        url: 'https://nrich.maths.org/problems/puzzling-cube',
        extra: null,
      },
      {
        id: 'paint',
        name: 'Cambridge NRICH · Painted Faces',
        summary: 'Ages 7 to 11. Locate and count pieces with two painted faces in a painted 3 × 3 × 3 cube.',
        answer: '12, one in the middle of each edge. Each corner has three painted faces.',
        code: '',
        url: 'https://nrich.maths.org/problems/painted-faces',
        extra: null,
      },
      {
        id: 'views',
        name: 'New Zealand Ministry of Education · Different viewpoints',
        summary:
          'Figure It Out, Geometry Level 3, p. 8, Q2(a). Use a height plan to draw the left, front and right views.',
        answer:
          'Reading across each view, the left shows 3, 2, the front 2, 3, 2 and the right 2, 3. The plan has 8 cubes. One more on the front middle stack leaves all three projections unchanged.',
        code: 'B3-232-230-CW',
        url: 'https://newzealandcurriculum.tahurangi.education.govt.nz/different-viewpoints/5637200187.p',
        extra: {
          url: 'https://meaningfulmaths.nt.edu.au/mmws/nz/sites/default/files/2020-06/DifferentViewpoints.pdf#page=1',
          name: 'Student page',
        },
      },
      {
        id: 'castle',
        name: 'New Zealand Ministry of Education · The castle',
        summary:
          'Extension only. The source is labelled Years 7-8. Find the smallest and largest totals for the given views of a castle.',
        answer:
          'With all nine base squares filled, the original ranges from 14 to 22. Task 8 uses three complete squares.',
        code: 'B3-323-323-E7',
        url: 'https://newzealandcurriculum.tahurangi.education.govt.nz/the-castle/5637166491.p',
        extra: null,
      },
    ],
    coach: {
      board: {
        buttons: {
          space: '3D',
          matrix: 'Heights',
          spread: 'Layers',
          less: 'Remove',
          more: 'Add',
          origin: 'Reset view',
          restart: 'Restart',
          undo: 'Undo',
          redo: 'Redo',
          cubepng: 'Save this view',
        },
        legend: ['Match', 'Missing', 'Extra'],
        target: 'Target views',
        matches: 'match',
        side: 'Side',
        front: 'Front',
        right: 'Right',
        top: 'Top',
        height: '{cell} · Height {height}',
        stack: '{cell} height {height}',
        turn: 'Tap to select · Drag to rotate',
        set: 'Pick a square, then a height',
        enlarge: 'Enlarge the {side} view and select a square',
        cubes: 'cubes',
        code: 'Code',
        base: 'Build from the ground up. Each stack holds up to 5 cubes.',
      },
      answer: 'My answer',
      check: 'Check answer',
      retry: 'Check again',
      help: 'Hint',
      more: 'Another hint',
      prev: 'Previous question',
      next: 'Next question',
      finish: 'Question list',
      done: 'Completed',
      pass: 'Correct!',
      partial: 'First build recorded',
      keep: 'Keep trying',
      fix: 'Check this part',
      progress: 'Completed · {done} / 8',
      related: 'Related practice',
      jump: 'Answer',
      return: 'Back to model',
      choose: 'Choose',
      unit: 'Unit',
      cubes: 'cubes',
      times: 'turns',
      drawing: 'Tap squares to draw the three views',
      tile: 'Row {row} from the top, column {column} from the left',
      proof1: 'Build 1',
      proof2: 'Build 2',
      shortMin: 'Minimum',
      shortMax: 'Maximum',
      two: 'Use Check answer to record each build.',
      ready: 'Model ready',
      matched: 'All three views match',
      viewTitle: 'Three views',
      turns: 'Turns · {n}',
      noTurn: 'Observe',
      look: 'Try it',
      solve: 'Your answer',
      backSeen: 'You saw the back',
      pathSeen: 'Two right turns completed',
      tested: 'Middle turn and Auto twist tested',
      measure: 'The large cube has 4 cm edges.',
      model: 'Build the shape in the question.',
      labels: {
        star: 'Star still on the front?',
        colours: 'Colours in the views',
        first: 'After one turn',
        second: 'After two turns',
        turns: 'Turns to get home',
        moved: 'Did the middle turn move the star?',
        pieces: 'Exactly two stickers',
        changed: 'Count after Auto twist',
        area: 'Front area',
        volume: 'Total volume',
        small: 'One small cube',
        front: 'Front',
        right: 'Right',
        top: 'Top',
        hidden: 'Hidden from above',
        removed: 'Most you can remove',
        min: 'Smallest total',
        max: 'Largest total',
        reason: 'Why can’t it be smaller?',
      },
      options: {
        yes: 'Yes',
        no: 'No',
        same: 'Same',
        different: 'Changed',
        one: 'Only one tall stack is needed',
        column: 'Each column needs a tall stack',
        every: 'Every stack must be tall',
      },
      actions: {
        restore: 'Reset model',
        undo: 'Undo turn',
        back: 'View back',
        right: 'Top 90° right',
        middle: 'Turn middle',
        auto: 'Auto twist',
        pause: 'Pause',
        shadows: 'Projections',
        locate: 'Select {cell}',
        front: 'View front',
        home: '3D view',
      },
      guide: {
        restore: 'Restore the full cube to start.',
        spinOnly: 'Undo the twist. Move just the camera.',
        back: 'Find the back of the cube.',
        topOnce: 'Drag the top row to the right.',
        topTwice: 'One turn. Turn right again.',
        wrongLayer: 'You turned a different layer.',
        direction: 'Check the direction of the turn.',
        middle: 'Turn the middle row first.',
        wrongMiddle: 'Start with the middle row.',
        auto: 'Now try Auto twist and pause.',
        shadows: 'Hide stickers before removing cubes.',
        steps: 'Build the stairs, then draw each view.',
        bridge: 'Build the bridge from the height table.',
        diagonals: 'Find two ways to remove the most cubes.',
        bounds: 'Build the smallest and largest totals.',
      },
      hints: {
        checkNow: 'This step is ready. Choose Check answer to record your result.',
        restore: 'This task needs a full cube. Reset the model to try it. Your answers will stay here.',
        spinOnly: 'Twisting a layer moves stickers. Undo the turns, then drag the background or use Spin.',
        back: 'Drag the background until you can see the red face, or choose View back.',
        topOnce:
          'Find the star at the top left of the front face. Drag its row right. Which view shows the star now?',
        topTwice: 'Note where the star stopped. Now drag the same row to the right once more.',
        direction: 'A turn went left. Undo back to the start. From the labelled front, drag the top row right.',
        wrongLayer: 'Undo the turns one at a time. Only the top row should turn. Keep the bottom layer still.',
        middle: 'Drag the second row sideways. Watch the corner with the star as the row moves.',
        wrongMiddle: 'Reset the model. Turn only the second row first. Watch the star before trying Auto twist.',
        auto: 'Note the star’s position after the middle turn. Start Auto twist and pause to count again.',
        shadows: 'Choose Projections, select a stack, then remove one cube. Which views change?',
        outside: '{cell} is outside the footprint. Leave it empty.',
        empty: 'The top view has a gap at {cell}. How many cubes must each square have to fill the outline?',
        high: '{cell} is {height} high. That is taller than the plan. Try removing a cube from the top.',
        low: '{cell} is {height} high. It needs more cubes. Check which edge is the front.',
        tooTall: '{cell} is {height} high, above the target. Look for stripes and lower this stack.',
        column: 'Column {line} in the front view is below {n}. Add a cube at {cell} and check the right view.',
        row: 'Row {line} in the right view is below {n}. Try adding a cube at {cell}.',
        takeOne:
          'All views match. Try removing the top cube at {cell}. Is there still a tall stack in its row and column?',
        otherDiagonal: 'First build recorded. Move the two tall stacks onto the other diagonal and check again.',
        repeatDiagonal: 'That arrangement is already recorded. Swap the tall and short stacks, then check again.',
        needMin:
          'The largest build is recorded. Keep the base full. Which stacks can you lower without losing a row or column?',
        needMax: 'The smallest build is recorded. Which stacks could grow taller without going above the outlines?',
        middleHeight:
          'The views match. Is the two-high stack at {cell} needed to set a maximum? Try removing the top cube.',
        spreadTall:
          'All views match. Try leaving just one tall stack per row and column, or raise every stack to its limit.',
        raise: 'Can {cell} hold one more cube? Check whether the three views stay the same.',
        blank: 'Enter or select an answer here.',
        whole: 'Use a whole number. Keep the unit separate.',
        star: 'Does being out of sight mean the star moved? The Front label on the base stays fixed.',
        colours: 'Compare the three views before and after spinning. Did you turn any layers?',
        first: 'Undo to the first turn. Which view shows the star after it leaves the front?',
        second:
          'The star is missing from all three views after turn two. Drag the background to find the hidden face.',
        turns: 'A full turn is 360°. How many 90° turns fit in it?',
        moved: 'Think only about the first middle turn. Which layer holds the corner with the star?',
        pieces:
          'Each edge has a middle piece. Count the top, bottom and vertical edges, including those at the back.',
        corners: 'Each corner has three stickers. Look at the middle of each edge for exactly two.',
        changed: 'Follow one piece through a twist. Does it gain or lose any stickers?',
        area: 'The front is a square. How many factors of 4 give its area?',
        squareUnit: 'Area counts the little squares covering a face. Do you need square or cubic units?',
        volume: 'Start with the base area. How many 1 cm thick layers fill the cube?',
        cubeUnit: 'Volume counts the unit cubes that fit inside. Check the small raised number in the unit.',
        small: 'Each large edge is split in half. Find a small edge length, then multiply three lengths.',
        front: 'Does the back row rise above the front? Draw the highest stack in each column.',
        right:
          'In the right view, the front row is on the left and the back row is on the right. Compare their heights.',
        top: 'Look down at the base. Draw one square for every occupied stack.',
        scale: 'You counted cubes. Each cube has 5 cm edges. Find the volume of one cube and multiply by the count.',
        stairVolume: 'Each cube takes up 5 × 5 × 5 cubic centimetres. How many cubes are in both layers together?',
        topOnly: 'You counted the stacks from above. Count the cubes below each top cube, or separate the layers.',
        bridgeVolume:
          'Count the bottom layer, then squares at least 2 high and at least 3 high. Add the layer counts.',
        hidden:
          'Only the top cube of each stack is visible. Subtract occupied top squares from the total cube count.',
        remaining: 'That is how many are left. Subtract the remaining cubes from the number you started with.',
        removed: 'Compare the full cube with your build. How many cubes are missing?',
        min: 'Cover the base. Leave one stack of height three per column. How many extra cubes does each need?',
        max: 'The base has 3 × 3 squares. How tall can each stack be without changing any view?',
        reason: 'If one front column had no stack of height three, would the top row of that view be full?',
      },
      further: {
        spin: 'Put a finger on the star in the front view, then move the camera around the model. Is the star still under your finger?',
        path: 'Stand at the labelled front. Imagine walking around the four sides, one side for each turn, until you return to the start.',
        stickers:
          'Separate the edges into three groups. Trace the top rim, then the bottom rim, then the upright edges joining them.',
        measure:
          'Tile the front with 1 cm² squares. Imagine extending each square 4 cm to the back to fill the solid.',
        small: 'Another way is to divide the whole volume by the number of small cubes in the model.',
        steps:
          'Look at the stairs from the right. The row nearest the front is lower than the back row. Then look from the other two directions.',
        stairVolume: 'Multiply the volume of one cube by the sum of the bottom and top layer counts.',
        bridge:
          'The bottom row of the plan is row 1. Read each number as a stack height. Compare from A1 to the right.',
        bridgeVolume: 'In the plan, rewrite each 2 as 1 + 1 and each 3 as 1 + 1 + 1. Count again.',
        hidden: 'A stack of height one hides no cubes. A stack of height two hides one. What about height three?',
        diagonals:
          'Circle the stacks of height two on the plan. Each row and column needs a circle. Can both circles be in the same row?',
        removed: 'Start with 2 × 2 × 2, then subtract the number shown below your model.',
        bounds:
          'Spread the tallest stacks out with one in each row and column. Try a single bottom cube everywhere else and check the views.',
        max: 'Every full top layer needs full layers below it. Multiply squares per layer by the number of layers.',
        reason:
          'Think of the front view as three columns. If a top square is filled, how tall must at least one stack in that column be?',
      },
      success: {
        spin: 'The viewpoint changed. The star and the colours in all three views stayed put.',
        path: 'You tracked the star from front to right to back. Four quarter turns bring it home.',
        stickers: 'One piece in the middle of each edge makes 12, before and after twisting.',
        measure: 'Area uses cm². Volume uses cm³. Eight small cubes fill the large cube.',
        steps: 'All three drawings match. Six cubes at 125 cm³ each make 750 cm³.',
        bridge: 'The layers hold 7, 3 and 1 cubes. Four cubes are hidden from above.',
        diagonals: 'Both diagonals keep all three views full. You can remove two cubes each time.',
        bounds:
          'Both limits work. Nine base cubes plus two extra on each of three stacks give 15. All nine full stacks give 27.',
      },
    },
  },
}

// Only authored interface instructions. The guide stores no form values.
export const dd365Tutorial = {
  "zh-HK": {
    "name": "操作教學",
    "next": "下一步",
    "prev": "上一步",
    "locate": "定位",
    "locateLabel": "移至提示所指的位置",
    "finish": "完成",
    "exit": "退出操作教學",
    "fold": "收起操作教學",
    "resume": "繼續教學",
    "unavailable": [
      "回到操作畫面",
      "如果已轉到其他工具，可先返回作品，或按「下一步」繼續。"
    ],
    "tips": {
      "read": [
        "讀題找線索",
        "先看看題目要你觀察哪一面，再看模型。按題目下方的箭嘴，可跳到作答區。"
      ],
      "question": [
        "看清楚題目",
        "看看題目要你選答案、填數字還是畫出一面。"
      ],
      "study": [
        "轉動視角",
        "拖動模型旁的空位，找出題目提到的那一面。試着數一行有多少格。"
      ],
      "answer": [
        "試答一題",
        "按照題目選答案、輸入數字或點按方格。要改答案，可以先在這裏修改。"
      ],
      "hint": [
        "需要提示嗎？",
        "未有把握時，按這裏看提示，再回到模型找線索。"
      ],
      "check": [
        "檢查答案",
        "按這裏檢查，跟着回應修改答案。答對後可以去下一題。"
      ],
      "more": [
        "繼續練習",
        "按這裏進入下一題，或在最後一題結束練習。"
      ],
      "again": [
        "挑另一題",
        "在這排題號中選一題，再看看模型有甚麼不同。"
      ],
      "star": [
        "找出星星",
        "看看星星貼在哪個色格。拖動空白處可以轉換視角，拖動色格會扭動一層。"
      ],
      "pick": [
        "預測星星的位置",
        "先看題目指定扭動哪一層。轉動後，哪一面會看見星星？點選正面、右面或上面。"
      ],
      "twist": [
        "試扭一次",
        "按「扭一扭」看指定的一層轉動。觀察星星有沒有跟着移動。"
      ],
      "undo": [
        "回看上一步",
        "想再看一次？按「扭回去」退回一手。也可以保留現況，按教學的「下一步」。"
      ],
      "look": [
        "對照三面",
        "逐一比較正面、右面和上面的色格。哪幅圖看得見星星？"
      ],
      "compare": [
        "核對剛才的猜想",
        "讀取三面圖下的提示。若星星被遮住，試拖動背景，從另一邊找它。"
      ],
      "size": [
        "換一個大小",
        "試選另一個大小。看清楚要扭上層還是中間層，再猜一次。"
      ],
      "shadow": [
        "看看輪廓",
        "按「只看投影」隱去顏色，看看同一個立體的三個輪廓。"
      ],
      "next": [
        "換一道挑戰",
        "按右箭嘴到下一題。開始砌積木後，教學會帶你選格和調整高度。"
      ],
      "choose": [
        "選題",
        "按「選題」，選擇想試的挑戰。"
      ],
      "save": [
        "保留進度",
        "要下次繼續，可在「檔案」儲存自己的作品。"
      ],
      "grid": [
        "選一格",
        "點一下高度表中的方格。留意下方的「正面」，用它辨認前後方向。"
      ],
      "select": [
        "選一格",
        "點選底板或積木，看看格號和層數。想用數字調整層數，可以按上方的「高度表」。"
      ],
      "digits": [
        "填入高度",
        "按數字設定這一格有多少層。按 0 可以清空這一格。"
      ],
      "adjust": [
        "加減一塊",
        "按「＋」疊高一層，或按「−」移走頂層。看看哪個視圖跟着改變。"
      ],
      "tools": [
        "切換砌法",
        "在「立體」和「高度表」之間切換。同一個位置可以用加減按鈕或數字調整。"
      ],
      "position": [
        "核對位置",
        "在這裏核對剛選的格號和層數，再選另一格調整。"
      ],
      "preview": [
        "看看三面預覽",
        "選另一格加一塊，看看哪一幅圖的輪廓有改變。"
      ],
      "start": [
        "用自己的砌法出題",
        "先砌至少一塊。按「開始挑戰」會清空底板，讓你看着三面圖重砌。"
      ],
      "target": [
        "先看三面目標",
        "對照正面、右面和上面。看圖例找出欠缺或多出的格，挑一處開始修改。"
      ],
      "goal": [
        "讀取砌圖目標",
        "先看這題要求，再找一格試砌。"
      ],
      "result": [
        "看看還差哪一面",
        "按照這段提示回看相應方向，逐格修改。三面吻合後，再看看積木數量是否合乎題目要求。"
      ],
      "matched": [
        "核對吻合數目",
        "這裏顯示有多少面已吻合。調整積木後，看看能否達到 3 / 3。"
      ],
      "review": [
        "回看砌法",
        "按這裏查看已吻合的砌法。如果有幾種，可以比較所用積木的數量。"
      ],
      "doneModel": [
        "核對三面和總數",
        "看看結果，核對三面是否吻合，再數一數用了多少塊。你能解釋每一塊的作用嗎？"
      ]
    }
  },
  "en": {
    "name": "Tutorial",
    "next": "Next",
    "prev": "Back",
    "locate": "Locate",
    "locateLabel": "Go to the highlighted control",
    "finish": "Finish",
    "exit": "Exit tutorial",
    "fold": "Collapse tutorial",
    "resume": "Resume",
    "unavailable": [
      "Return to the activity",
      "Go back to the activity to see this control, or choose Next to continue."
    ],
    "tips": {
      "read": [
        "Find the clue",
        "Read which face to observe. The arrow below the question takes you to the answer area."
      ],
      "question": [
        "Read the question",
        "Check whether the task asks you to choose, enter a number or draw a face."
      ],
      "study": [
        "Find the face",
        "Drag the background beside the model to find the face you need. Count the cells in one row."
      ],
      "answer": [
        "Try an answer",
        "Choose an option, enter a number or tap the grid as the question asks. You can still change your answer."
      ],
      "hint": [
        "Need a hint?",
        "Open a hint here, then look at the model for the clue."
      ],
      "check": [
        "Check your answer",
        "Check your work here. Use the feedback to revise your answer or continue."
      ],
      "more": [
        "Continue",
        "Move on to the next question or finish the set at the end."
      ],
      "again": [
        "Pick another question",
        "Choose a question number in this row. Notice what changes in the model."
      ],
      "star": [
        "Find the star",
        "Find the square with the star. Drag empty space to change your view. Drag a coloured square to turn a layer."
      ],
      "pick": [
        "Predict the star’s position",
        "Read which layer will turn. Choose the front, right or top view to predict where the star will appear."
      ],
      "twist": [
        "Try one turn",
        "Press Twist to turn the indicated layer. Watch whether the star moves with it."
      ],
      "undo": [
        "Look back one turn",
        "Choose Undo to step back one turn, or keep your current model and continue the tutorial."
      ],
      "look": [
        "Compare three faces",
        "Compare the front, right and top pictures. Which one shows the star?"
      ],
      "compare": [
        "Check your prediction",
        "Read the note below the three views. If the star is hidden, drag the background to look from another side."
      ],
      "size": [
        "Try a different size",
        "Select another cube size. Check whether you will turn the top or middle layer, then make another prediction."
      ],
      "shadow": [
        "See the outlines",
        "Switch to projections to see the three outlines without colour."
      ],
      "next": [
        "Try another challenge",
        "Press the right arrow for the next puzzle. The building guide will show you how to select a cell and set its height."
      ],
      "choose": [
        "Choose a puzzle",
        "Open the list and choose a challenge."
      ],
      "save": [
        "Keep your progress",
        "Use Files to save your work for later."
      ],
      "grid": [
        "Choose a cell",
        "Tap a cell in the height table. Use the front label below the grid to orient yourself."
      ],
      "select": [
        "Select a stack",
        "Select a square or a stack and find its label and height. To set a number, switch to the height grid above."
      ],
      "digits": [
        "Set the height",
        "Tap a number for the height of this stack. Choose 0 to clear the cell."
      ],
      "adjust": [
        "Adjust a stack",
        "Use plus to add a block or minus to remove the top block. Watch which view changes."
      ],
      "tools": [
        "Switch views",
        "Switch between the model and the height table. Adjust the same stack with plus and minus or with numbers."
      ],
      "position": [
        "Check your position",
        "Check the selected position and height here, then choose another cell."
      ],
      "preview": [
        "Preview all three views",
        "Add one block in another cell and watch which outline changes."
      ],
      "start": [
        "Try your own puzzle",
        "Add at least one block. Starting the challenge clears the board so you can rebuild it from the three views."
      ],
      "target": [
        "Read the three views",
        "Compare the front, right and top. Use the legend to find a missing or extra cell to work on."
      ],
      "goal": [
        "Read the challenge",
        "Read the target for this puzzle and choose a cell to work on."
      ],
      "result": [
        "Check the result",
        "Use the feedback to identify which view still differs. Once all three match, check the block count against the goal."
      ],
      "matched": [
        "Count the matches",
        "This shows how many faces match. Adjust a stack and see whether you can reach 3 out of 3."
      ],
      "review": [
        "Review a solution",
        "Open your matching builds. If you have more than one, compare their block counts."
      ],
      "doneModel": [
        "Check the views and count",
        "Check the three views and how many blocks you used. Can you explain why each block is needed?"
      ]
    }
  }
} as const

// Built-in controls for the launch activity. Numbered fields keep measurements
// and counters live without duplicating any of the model's calculations.
const activityLabels: Record<string, string> = {
  "六塊和八塊的投影相同嗎？": "Six or eight. Same views?",
  "高度表": "Heights",
  "追同一格": "Trace a square",
  "追下一格": "Next square",
  "選題": "Challenges",
  "自訂": "Create",
  "挑戰 {0} / {1}　·　消失的一塊": "Challenge {0} / {1} · The missing cube",
  "消失的一塊": "The missing cube",
  "移除一塊，三幅圖都不變嗎？": "Remove a cube. Can all three views stay the same?",
  "還能移除哪一塊？": "Which other cube can you remove?",
  "先砌出符合三幅投影圖的立體。": "Match all three views first.",
  "保持三幅圖不變，五塊夠嗎？": "Can five cubes still match all three views?",
  "只能從底層疊起，每格最多 5 塊。": "Build from the base. Each stack can hold up to five cubes.",
  "{0} 塊": "{0} cubes",
  "{0} 層": "Height {0}",
  "立體": "3D",
  "點選方格 · 拖動旋轉": "Tap to select · Drag to turn",
  "先選方格，再選高度": "Pick a square, then its height",
  "重設視角": "Reset view",
  "重新開始": "Restart",
  "移除一塊": "Remove one",
  "加一塊": "Add one",
  "三面目標": "Target views",
  "{0} / {1} 吻合": "{0} / {1} match",
  "正面": "Front",
  "右面": "Right",
  "上面": "Top",
  "吻合": "Match",
  "欠缺": "Missing",
  "多出": "Extra",
  "三面吻合。你已記錄過這種砌法。": "All three match. This build is saved in this session.",
  "又找到一種砌法！試用更少的積木。": "A new solution! Can you use fewer cubes?",
  "你用了最少的積木！": "You found the minimum!",
  "請再看正面。": "Check the front view.",
  "請再看右面。": "Check the right view.",
  "查看砌法及匯出": "View and export",
  "提示": "Hint",
  "為甚麼不能再少？": "Why is this the minimum?",
  "比較砌法 · {0}": "Compare · {0}",
  "並排比較砌法": "Compare builds",
  "留意每根柱的高度。兩種砌法的三視圖都符合相同的目標。": "Check each height. Both builds match all three views.",
  "砌法 {0}　·　{1} 塊": "Build {0} · {1} cubes",
  "使用這種砌法": "Use this build",
  "返回": "Back",
  "下載挑戰圖": "Download challenge",
  "兩種砌法，三面相同嗎？": "Two builds. Do all three views match?",
  "最少和最多": "Min and max",
  "同樣 {0} 塊": "Both use {0}",
  "甲": "A",
  "乙": "B",
  "金色代表另一邊沒有的積木。拖動可同步旋轉。": "Gold marks cubes missing from the other build. Drag to turn both.",
  "正面的輪廓相同": "The front views match",
  "右面的輪廓相同": "The right views match",
  "上面的輪廓相同": "The top views match",
  "只看是否有積木，不考慮顏色和深度。": "Look for occupied squares. Ignore colour and depth.",
  "兩邊都能遮擋，位置有何不同？": "Both cover the square. Which positions are different?",
  "前一題": "Previous",
  "上一題": "Previous",
  "下一題": "Next",
  "復原": "Undo",
  "重做": "Redo",
  "關閉": "Close",
  "重試": "Retry",
  "儲存": "Save",
  "取消": "Cancel",
  "確定": "OK",
  "A{0}　{1} 層": "A{0} · Height {1}",
  "A{0} 高 {1}": "A{0}, height {1}",
  "A{0} 最上方的積木投影在三個圓圈內。點選方格追蹤。": "The top cube at A{0} fills the circled squares. Select a square to trace it.",
  "正面 A 列 · 第 {0} 層": "Front · column A, level {0}",
  "上面 A{0}": "Top · A{0}",
  "從正面看，A{0} 仍有積木。從右面看，A{1} 仍有積木。從上面看，A{2} 還有 {3} 塊。": "Front covered by A{0}. Right covered by A{1}. Height at A{2} is {3}.",
  "從正面看，A{0} 仍有積木。從右面看，A{1} 仍有積木。從上面看，B{2} 還有 {3} 塊。": "Front covered by A{0}. Right covered by A{1}. Height at B{2} is {3}.",
  "從正面看，A{0} 仍有積木。從右面看，B{1} 仍有積木。從上面看，A{2} 還有 {3} 塊。": "Front covered by A{0}. Right covered by B{1}. Height at A{2} is {3}.",
  "從正面看，A{0} 仍有積木。從右面看，B{1} 仍有積木。從上面看，B{2} 還有 {3} 塊。": "Front covered by A{0}. Right covered by B{1}. Height at B{2} is {3}.",
  "B{0}　{1} 層": "B{0} · Height {1}",
  "B{0} 高 {1}": "B{0}, height {1}",
  "B{0} 最上方的積木投影在三個圓圈內。點選方格追蹤。": "The top cube at B{0} fills the circled squares. Select a square to trace it.",
  "正面 B 列 · 第 {0} 層": "Front · column B, level {0}",
  "上面 B{0}": "Top · B{0}",
  "從正面看，B{0} 仍有積木。從右面看，A{1} 仍有積木。從上面看，A{2} 還有 {3} 塊。": "Front covered by B{0}. Right covered by A{1}. Height at A{2} is {3}.",
  "從正面看，B{0} 仍有積木。從右面看，A{1} 仍有積木。從上面看，B{2} 還有 {3} 塊。": "Front covered by B{0}. Right covered by A{1}. Height at B{2} is {3}.",
  "從正面看，B{0} 仍有積木。從右面看，B{1} 仍有積木。從上面看，A{2} 還有 {3} 塊。": "Front covered by B{0}. Right covered by B{1}. Height at A{2} is {3}.",
  "從正面看，B{0} 仍有積木。從右面看，B{1} 仍有積木。從上面看，B{2} 還有 {3} 塊。": "Front covered by B{0}. Right covered by B{1}. Height at B{2} is {3}.",
  "右面 {0} 排 · 第 {1} 層": "Right · row {0}, level {1}",
  "塊": "cubes",
  "看看哪個方向少了一格。": "Which view has lost a square?",
  "怎樣證明已是最少？": "Prove the minimum",
  "{0} × {1} 底板　·　所有合法高度表": "{0} × {1} base · Possible heights",
  "{0} 至 {1} 塊": "{0} to {1} cubes",
  "共 {0} 種砌法，三視圖保持不變。": "{0} arrangements have the same three views.",
  "目前 {0} 塊": "{0} cubes here",
  "同步旋轉兩種砌法": "Turn both solids together",
  "會變": "changes",
  "不變": "unchanged",
  "只有這塊積木投影到該格。": "Only this cube fills the square.",
  "下方還有 {0} 塊。": "{0} below it.",
  "逐層數，為甚麼至少要 {0} 塊？": "Why at least {0} cubes? Count by layer.",
  "第 {0} 層": "Layer {0}",
  "上面圖有 {0} 個底格。": "The top view has {0} base squares.",
  "正面要 {0} 列，右面要 {1} 排。": "Front needs {0} columns, right needs {1} rows.",
  "每塊積木只能佔一列和一排。上層取兩者中較大的數，逐層相加便得到一個下限。": "One cube occupies one row and one column. Take the larger count at each level and add the results for a lower bound.",
  "按下方「6 塊」可查看剛好達到下限的砌法。在四個底格上加兩塊積木。第二層要放在對角位置，才能同時覆蓋兩列和兩排。": "Choose six cubes below. Add two cubes to the four on the base. They must be diagonally opposite to cover both rows and both columns.",
  "選擇數量並驗證": "Choose a total and check",
  "{0} 塊有 {1} 種砌法。": "{1} arrangements with {0} cubes.",
  "已砌成": "Built",
  "怎樣數出所有砌法？": "How do we count them all?",
  "繼續挑戰": "Continue",
  "空": "Empty",
  "退出透視": "Exit line of sight",
  "目標圖有積木，目前這一格仍空着。": "The target has a cube here. This square is empty.",
  "立體積木。方向鍵選擇位置，加減鍵調整高度，按 R 旋轉。": "3D model. Use arrow keys to select, plus and minus to change height, and R to rotate.",
  "放大正面，再選一格": "Enlarge the front view and select a square",
  "放大右面，再選一格": "Enlarge the right view and select a square",
  "放大上面，再選一格": "Enlarge the top view and select a square",
  "已要求下載，請核對檔案。": "Check your downloads for the file.",
  "已開啟工作檔": "Project opened",
  "正面 A 列 · 第 {0} 層，目標有積木，現時沿線 {1} 塊": "Front, column A, level {0}. Target filled. Cubes on this line: {1}.",
  "上面 A{0}，目標有積木，現時沿線 {1} 塊": "Top, A{0}. Target filled. Cubes on this line: {1}.",
  "正面 B 列 · 第 {0} 層，目標有積木，現時沿線 {1} 塊": "Front, column B, level {0}. Target filled. Cubes on this line: {1}.",
  "上面 B{0}，目標有積木，現時沿線 {1} 塊": "Top, B{0}. Target filled. Cubes on this line: {1}.",
  "正面 C 列 · 第 {0} 層，目標有積木，現時沿線 {1} 塊": "Front, column C, level {0}. Target filled. Cubes on this line: {1}.",
  "上面 C{0}，目標有積木，現時沿線 {1} 塊": "Top, C{0}. Target filled. Cubes on this line: {1}.",
  "正面 D 列 · 第 {0} 層，目標有積木，現時沿線 {1} 塊": "Front, column D, level {0}. Target filled. Cubes on this line: {1}.",
  "上面 D{0}，目標有積木，現時沿線 {1} 塊": "Top, D{0}. Target filled. Cubes on this line: {1}.",
  "正面 E 列 · 第 {0} 層，目標有積木，現時沿線 {1} 塊": "Front, column E, level {0}. Target filled. Cubes on this line: {1}.",
  "上面 E{0}，目標有積木，現時沿線 {1} 塊": "Top, E{0}. Target filled. Cubes on this line: {1}.",
  "右面 {0} 排 · 第 {1} 層，目標有積木，現時沿線 {2} 塊": "Right, row {0}, level {1}. Target filled. Cubes on this line: {2}.",
  "正面 A 列 · 第 {0} 層，目標沒有積木，現時沿線 {1} 塊": "Front, column A, level {0}. Target empty. Cubes on this line: {1}.",
  "上面 A{0}，目標沒有積木，現時沿線 {1} 塊": "Top, A{0}. Target empty. Cubes on this line: {1}.",
  "正面 B 列 · 第 {0} 層，目標沒有積木，現時沿線 {1} 塊": "Front, column B, level {0}. Target empty. Cubes on this line: {1}.",
  "上面 B{0}，目標沒有積木，現時沿線 {1} 塊": "Top, B{0}. Target empty. Cubes on this line: {1}.",
  "正面 C 列 · 第 {0} 層，目標沒有積木，現時沿線 {1} 塊": "Front, column C, level {0}. Target empty. Cubes on this line: {1}.",
  "上面 C{0}，目標沒有積木，現時沿線 {1} 塊": "Top, C{0}. Target empty. Cubes on this line: {1}.",
  "正面 D 列 · 第 {0} 層，目標沒有積木，現時沿線 {1} 塊": "Front, column D, level {0}. Target empty. Cubes on this line: {1}.",
  "上面 D{0}，目標沒有積木，現時沿線 {1} 塊": "Top, D{0}. Target empty. Cubes on this line: {1}.",
  "正面 E 列 · 第 {0} 層，目標沒有積木，現時沿線 {1} 塊": "Front, column E, level {0}. Target empty. Cubes on this line: {1}.",
  "上面 E{0}，目標沒有積木，現時沿線 {1} 塊": "Top, E{0}. Target empty. Cubes on this line: {1}.",
  "右面 {0} 排 · 第 {1} 層，目標沒有積木，現時沿線 {2} 塊": "Right, row {0}, level {1}. Target empty. Cubes on this line: {2}.",
  "抽走 A{0} 最上方的一塊，哪幅圖會改變？": "Which views change if you remove the top cube at A{0}?",
  "抽走 B{0} 最上方的一塊，哪幅圖會改變？": "Which views change if you remove the top cube at B{0}?",
  "抽走 C{0} 最上方的一塊，哪幅圖會改變？": "Which views change if you remove the top cube at C{0}?",
  "抽走 D{0} 最上方的一塊，哪幅圖會改變？": "Which views change if you remove the top cube at D{0}?",
  "抽走 E{0} 最上方的一塊，哪幅圖會改變？": "Which views change if you remove the top cube at E{0}?"
}

export function activityText(locale: Locale, value: string): string {
  if (locale !== 'en' || !value || !/[\u3400-\u9fff]/u.test(value)) return value
  const key = value.trim()
  const numbers: string[] = []
  const pattern = key.replace(/[0-9]+(?:\.[0-9]+)?/g, n => '{' + (numbers.push(n) - 1) + '}')
  const format = activityLabels[key] ?? activityLabels[pattern]
  if (typeof format !== 'string') return value
  return value.replace(key, () => format.replace(/\{(\d+)\}/g, (_, i) => numbers[Number(i)] || ''))
}

export const keepPanel = {
  title: { 'zh-HK': '保留作品', en: 'Keep work' },
  cancel: { 'zh-HK': '取消', en: 'Cancel' },
  restored: { 'zh-HK': '已取回上次保留的作品。', en: 'Restored your work from last time.' },
  scope: { 'zh-HK': "保留積木、關卡進度和設計。", en: "Keeps your cubes, challenge progress and designs." },
}
