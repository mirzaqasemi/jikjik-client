export type Language = 'en' | 'fa'

export interface Copy {
  skip: string
  nav: [string, string, string]
  source: string
  hero: [string, string]
  intro: string
  explore: string
  heroNote: string
  preview: string
  overview: string
  overviewText: string
  conversation: { title: string; body: string; points: string[] }
  groups: { title: string; body: string; points: string[] }
  profile: { title: string; body: string }
  responsive: { title: string; body: string; note: string }
  engineering: { title: string; body: string; items: { title: string; body: string }[]; scope: string }
  creator: { title: string; name: string; body: string; contact: string }
  footer: string
  imageLabels: Record<string, string>
  imageAlts: Record<string, string>
  close: string
  zoom: string
  zoomIn: string
  zoomOut: string
  zoomReset: string
  zoomHint: string
  scopeSummary: string
  scopeDetails: string
  skills: { id: string; label: string; title: string; body: string; examples: string[] }[]
  galleryPrevious: string
  galleryNext: string
  galleryBrowse: string
  galleryTitles: Record<string, string>
  skillsInstruction: string
  caption: string
  imageError: string
}

export const en: Copy = {
  skip: 'Skip to content',
  nav: ['The app', 'Behind the build', 'Meet the developer'],
  source: 'View source',
  hero: ['A little chat.', 'A real connection.'],
  intro: 'Meet JikJik. A responsive chat client for everyday conversations, built with React and connected through Matrix.',
  explore: 'Take a closer look',
  heroNote: 'A frontend project by Diana Qasemian',
  preview: 'Explore the real app',
  overview: 'Your conversations.\nAll in one place.',
  overviewText: 'From a quick hello to a shared group chat, explore the interface one conversation at a time.',
  conversation: {
    title: 'Private chats.\nMessages in real time.',
    body: 'Keep your conversations close. Find a contact, start a private chat and pick up where you left off.',
    points: ['Live text conversations', 'Contact search and chat previews', 'Sending states and manual retry'],
  },
  groups: {
    title: 'Bring your\npeople together.',
    body: 'Give the conversation a place of its own. Create a group, invite people and make the details yours.',
    points: ['Public and private groups', 'Member invitations and room discovery', 'Editable group names, descriptions and avatars'],
  },
  profile: {
    title: 'Make your\nprofile yours.',
    body: 'Update your name and avatar, manage blocked contacts and keep your profile feeling like you.',
  },
  responsive: {
    title: 'Built for desktop.\nAt home on mobile.',
    body: 'A split view on a bigger screen. A focused conversation on your phone. The layout adapts so the conversation stays in view.',
    note: 'Desktop and mobile web, built with the same React components.',
  },
  engineering: {
    title: 'Inside the\nReact frontend.',
    body: 'Designed to feel simple. Built to handle the details. Here is what went into the React client.',
    items: [
      { title: 'Component architecture', body: 'Reusable React and TypeScript components for conversations, dialogs, forms and profiles.' },
      { title: 'State that stays in sync', body: 'TanStack Query, local UI state and Matrix events connect the interface to live conversation data.' },
      { title: 'Responsive interaction', body: 'Tailwind styling, adaptive layouts and focused mobile views bring the same flows to different screens.' },
      { title: 'The in-between states', body: 'Loading, empty, sending and error states, with optimistic updates and a way to retry failed messages.' },
    ],
    scope: 'Frontend development by Diana Qasemian: React implementation, components, responsive layouts, state management and Matrix integration. Matrix provides the backend; backend.ts is excluded from the code authorship claim.',
  },
  creator: {
    title: 'Let’s build something\npeople enjoy using.',
    name: 'Diana Qasemian',
    body: 'Frontend developer. Creator of the JikJik interface. I care about the small details that make a product feel good to use.',
    contact: 'Get in touch',
  },
  footer: 'JikJik · A React frontend project',
  imageLabels: { desktop: 'Explore the conversation', conversation: 'See a private chat', mobile: 'See the mobile view', group: 'Explore group creation', profile: 'See profile settings' },
  imageAlts: {
    desktop: 'The real JikJik desktop interface, with the conversation list and an open sample chat.',
    conversation: 'A real private conversation with Noah, showing everyday sample messages and the chat list.',
    mobile: 'The real JikJik mobile interface showing a sample conversation.',
    group: 'The real JikJik group creation dialog with a group name and private or public options.',
    profile: 'The real JikJik profile settings dialog with name and avatar controls.',
  },
  close: 'Close preview',
  zoom: 'Enlarge screenshot',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  zoomReset: 'Fit to view',
  zoomHint: 'Use + and − to zoom. Drag or scroll to explore the enlarged image.',
  scopeSummary: 'A React frontend by Diana Qasemian, powered by Matrix for messaging.',
  scopeDetails: 'Development scope and attribution',
  galleryPrevious: 'Previous image',
  galleryNext: 'Next image',
  galleryBrowse: 'Feature screenshots',
  skillsInstruction: 'Choose a skill to see how it is used in this project.',
  galleryTitles: { desktop: 'Live text conversations', conversation: 'Private chat and previews', mobile: 'Mobile conversation', contact: 'Contact search', pending: 'Sending in progress', retry: 'Failed send and manual retry', group: 'Public and private group options', groupMembers: 'Group members', groupInvite: 'Invite members', groupEdit: 'Edit group details', groupSearch: 'Discover a public room', profile: 'Edit profile and avatar', profileOverview: 'Profile details', blocked: 'Blocked contacts' },
  skills: [
    { id: 'react', label: 'React', title: 'React: reusable interface components', body: 'The client is composed of reusable chat, message, profile and group components. Local state controls dialogs, drafts and selections, while effects connect the interface to Matrix events.', examples: ['Conversation and message components', 'Controlled forms and dialog flows', 'Live updates through subscriptions'] },
    { id: 'typescript', label: 'TypeScript', title: 'TypeScript: explicit data contracts', body: 'Typed props, message models and form values make the relationships between the interface and Matrix data clear, including pending and failed message states.', examples: ['Typed component props and query results', 'Separate pending, failed and successful message states', 'Typed room forms and profile updates'] },
    { id: 'tailwind', label: 'Tailwind CSS', title: 'Tailwind CSS: responsive layouts', body: 'Utility classes and component CSS create the layout, spacing and visual states. Breakpoints switch the desktop split view to a focused conversation on mobile.', examples: ['Responsive chat list and conversation views', 'Consistent spacing and typography', 'Hover, focus, loading and error styling'] },
    { id: 'query', label: 'TanStack Query', title: 'TanStack Query: server state and mutations', body: 'Queries load conversations, contacts and profiles. Mutations handle changes such as editing a profile or creating a room, with loading and error feedback.', examples: ['Conversation, message and profile queries', 'Mutations for profile and room actions', 'Refetching when Matrix events arrive'] },
    { id: 'matrix', label: 'Matrix', title: 'Matrix: messaging infrastructure', body: 'The React client connects to Matrix for sign-in, rooms, profiles and text messages. Matrix supplies the backend; the frontend translates its data and events into the interface.', examples: ['Live room and message events', 'Direct and group conversations', 'Profile data and room membership'] },
    { id: 'shadcn', label: 'shadcn/ui', title: 'shadcn/ui: adaptable UI building blocks', body: 'The app uses shadcn/ui components built on Radix primitives for dialogs, sheets, fields and other controls, styled to match JikJik.', examples: ['Profile and group dialogs', 'Account sheet and context menus', 'Form controls, avatars and notifications'] },
  ],
  caption: 'Real app screenshots · Sample conversations',
  imageError: 'The screenshot could not load. Please refresh the page.',
}

export const fa: Copy = {
  skip: 'رفتن به محتوای اصلی',
  nav: ['آشنایی با اپ', 'پشت ساخت جیک‌جیک', 'آشنایی با سازنده'],
  source: 'مشاهده کد',
  hero: ['یک گفت‌وگوی ساده.', 'یک ارتباط واقعی.'],
  intro: 'جیک‌جیک، پیام‌رسان وب برای چت‌های خصوصی و گروهی؛ ساخته‌شده با React و متصل به Matrix، با چیدمانی مناسب موبایل و دسکتاپ.',
  explore: 'از نزدیک ببین',
  heroNote: 'یک پروژه فرانت‌اند از دیانا قاسمیان',
  preview: 'تصاویر واقعی اپ را ببین',
  overview: 'گفت‌وگوهای تو.\nهمه در یک‌جا.',
  overviewText: 'از یک سلام کوتاه تا گپ‌های گروهی؛ با بخش‌های مختلف رابط جیک‌جیک آشنا شو.',
  conversation: {
    title: 'چت خصوصی،\nبا پیام‌های زنده.',
    body: 'گفت‌وگوهایت را نزدیک نگه دار. مخاطبت را پیدا کن، یک چت خصوصی شروع کن و حرف‌ها را از همان‌جا ادامه بده.',
    points: ['پیام‌های متنی زنده', 'جست‌وجوی مخاطب و پیش‌نمایش گفت‌وگوها', 'نمایش وضعیت ارسال و امکان تلاش مجدد'],
  },
  groups: {
    title: 'آدم‌های خودت را\nدور هم جمع کن.',
    body: 'برای حرف‌های مشترک، یک جای مشترک بساز. گروه ایجاد کن، دوستانت را دعوت کن و جزئیاتش را تغییر بده.',
    points: ['گروه‌های عمومی و خصوصی', 'دعوت اعضا و جست‌وجوی گروه‌های عمومی', 'ویرایش نام، توضیحات و تصویر گروه'],
  },
  profile: {
    title: 'پروفایلت را\nبه سلیقه خودت بساز.',
    body: 'نام و تصویرت را عوض کن، مخاطبان مسدودشده را مدیریت کن و پروفایلت را مطابق سلیقه خودت نگه دار.',
  },
  responsive: {
    title: 'برای دسکتاپ.\nراحت در موبایل.',
    body: 'در نمایشگر بزرگ، فهرست چت‌ها و مکالمه کنار هم هستند. در موبایل، هر گفت‌وگو فضای خودش را دارد. چیدمان با اندازه صفحه هماهنگ می‌شود.',
    note: 'وب در دسکتاپ و موبایل، با کامپوننت‌های مشترک React.',
  },
  engineering: {
    title: 'نگاهی به\nفرانت‌اند React.',
    body: 'تجربه‌ای ساده، با توجه به جزئیات پیاده‌سازی. نگاهی به آنچه در ساخت کلاینت React انجام شده است.',
    items: [
      { title: 'معماری کامپوننت‌ها', body: 'کامپوننت‌های قابل استفاده مجدد با React و TypeScript برای گفت‌وگوها، فرم‌ها، دیالوگ‌ها و پروفایل‌ها.' },
      { title: 'وضعیت هماهنگ با داده‌ها', body: 'اتصال رابط به داده‌های زنده مکالمه با TanStack Query، وضعیت محلی و رویدادهای Matrix.' },
      { title: 'تعامل واکنش‌گرا', body: 'استایل با Tailwind، چیدمان تطبیقی و نمای متمرکز موبایل برای استفاده در اندازه‌های مختلف صفحه.' },
      { title: 'حالت‌های بین راه', body: 'مدیریت بارگذاری، حالت خالی، ارسال و خطا؛ به‌روزرسانی خوش‌بینانه و امکان تلاش مجدد برای پیام ناموفق.' },
    ],
    scope: 'توسعه فرانت‌اند توسط دیانا قاسمیان: پیاده‌سازی React، کامپوننت‌ها، واکنش‌گرایی، مدیریت وضعیت و اتصال به Matrix. بک‌اند را Matrix فراهم می‌کند و فایل backend.ts از ادعای مالکیت کد مستثناست.',
  },
  creator: {
    title: 'چیزی بسازیم که\nاستفاده از آن لذت‌بخش باشد.',
    name: 'دیانا قاسمیان',
    body: 'توسعه‌دهنده فرانت‌اند و سازنده رابط جیک‌جیک. به جزئیات کوچکی اهمیت می‌دهم که تجربه استفاده از یک محصول را بهتر می‌کنند.',
    contact: 'در ارتباط باشیم',
  },
  footer: 'جیک‌جیک · یک پروژه فرانت‌اند React',
  imageLabels: { desktop: 'نمای گفت‌وگو را ببین', conversation: 'یک چت خصوصی را ببین', mobile: 'نمای موبایل را ببین', group: 'ساخت گروه را ببین', profile: 'تنظیمات پروفایل را ببین' },
  imageAlts: {
    desktop: 'رابط واقعی جیک‌جیک در دسکتاپ، شامل فهرست مکالمه‌ها و یک گفت‌وگوی نمونه باز.',
    conversation: 'گفت‌وگوی خصوصی واقعی با نوآ در جیک‌جیک، با پیام‌های نمونه روزمره و فهرست چت‌ها.',
    mobile: 'رابط واقعی جیک‌جیک در موبایل با یک گفت‌وگوی نمونه.',
    group: 'فرم واقعی ساخت گروه در جیک‌جیک، شامل نام گروه و انتخاب عمومی یا خصوصی بودن آن.',
    profile: 'دیالوگ واقعی تنظیمات پروفایل در جیک‌جیک با کنترل‌های نام و تصویر.',
  },
  close: 'بستن پیش‌نمایش',
  zoom: 'بزرگ‌نمایی تصویر',
  zoomIn: 'بزرگ‌تر کردن',
  zoomOut: 'کوچک‌تر کردن',
  zoomReset: 'اندازه مناسب صفحه',
  zoomHint: 'با دکمه‌های + و − بزرگ‌نمایی کن؛ برای دیدن بخش‌های تصویر، آن را بکش یا اسکرول کن.',
  scopeSummary: 'فرانت‌اند React از دیانا قاسمیان، با استفاده از Matrix برای پیام‌رسانی.',
  scopeDetails: 'جزئیات توسعه و سهم سازنده',
  galleryPrevious: 'تصویر قبلی',
  galleryNext: 'تصویر بعدی',
  galleryBrowse: 'تصاویر قابلیت‌ها',
  skillsInstruction: 'یک مهارت را انتخاب کن تا کاربردش را در این پروژه ببینی.',
  galleryTitles: { desktop: 'گفت‌وگو با پیام‌های زنده', conversation: 'چت خصوصی و پیش‌نمایش‌ها', mobile: 'نمای مکالمه در موبایل', contact: 'جست‌وجوی مخاطب', pending: 'پیام در حال ارسال', retry: 'ارسال ناموفق و تلاش مجدد', group: 'انتخاب گروه عمومی یا خصوصی', groupMembers: 'اعضای گروه', groupInvite: 'دعوت عضو جدید', groupEdit: 'ویرایش اطلاعات گروه', groupSearch: 'پیداکردن یک گروه عمومی', profile: 'ویرایش نام و تصویر پروفایل', profileOverview: 'اطلاعات پروفایل', blocked: 'مخاطبان مسدودشده' },
  skills: [
    { id: 'react', label: 'React', title: 'React؛ ساخت رابط با کامپوننت‌ها', body: 'رابط اپ از کامپوننت‌های قابل استفاده مجدد برای چت، پیام، پروفایل و گروه ساخته شده است. وضعیت محلی، فرم‌ها و انتخاب‌ها را کنترل می‌کند و افکت‌ها رابط را به رویدادهای Matrix وصل می‌کنند.', examples: ['کامپوننت‌های مکالمه و پیام', 'فرم‌های کنترل‌شده و مراحل دیالوگ‌ها', 'به‌روزرسانی رابط با دریافت رویدادها'] },
    { id: 'typescript', label: 'TypeScript', title: 'TypeScript؛ مدل‌های داده روشن', body: 'نوع‌دهی پراپ‌ها، مدل پیام‌ها و مقادیر فرم، ارتباط رابط با داده‌های Matrix را مشخص می‌کند؛ از جمله تفاوت پیام در حال ارسال، ناموفق و ارسال‌شده.', examples: ['پراپ‌ها و نتیجه کوئری‌های نوع‌دهی‌شده', 'تفکیک وضعیت‌های مختلف پیام', 'مدل فرم گروه و ویرایش پروفایل'] },
    { id: 'tailwind', label: 'Tailwind CSS', title: 'Tailwind CSS؛ چیدمان واکنش‌گرا', body: 'کلاس‌های کاربردی در کنار CSS کامپوننت‌ها برای چیدمان، فاصله‌ها و حالت‌های بصری استفاده شده‌اند. در موبایل، نمای دو بخشی دسکتاپ به نمای متمرکز مکالمه تبدیل می‌شود.', examples: ['نمای واکنش‌گرای فهرست چت و مکالمه', 'فاصله‌گذاری و تایپوگرافی هماهنگ', 'استایل حالت‌های فوکوس، بارگذاری و خطا'] },
    { id: 'query', label: 'TanStack Query', title: 'TanStack Query؛ مدیریت داده سرور', body: 'کوئری‌ها مکالمه‌ها، مخاطبان و پروفایل را بارگذاری می‌کنند. میوتیشن‌ها تغییراتی مثل ویرایش پروفایل و ساخت گروه را همراه با نمایش بارگذاری و خطا انجام می‌دهند.', examples: ['کوئری‌های مکالمه، پیام و پروفایل', 'میوتیشن‌های پروفایل و مدیریت گروه', 'دریافت دوباره داده با رویدادهای Matrix'] },
    { id: 'matrix', label: 'Matrix', title: 'Matrix؛ زیرساخت پیام‌رسانی', body: 'کلاینت React برای ورود، گروه‌ها، پروفایل و پیام متنی به Matrix وصل می‌شود. Matrix بک‌اند را فراهم می‌کند و فرانت‌اند، داده‌ها و رویدادهای آن را در رابط نمایش می‌دهد.', examples: ['رویدادهای زنده پیام و گروه', 'گفت‌وگوهای خصوصی و گروهی', 'اطلاعات پروفایل و عضویت در گروه'] },
    { id: 'shadcn', label: 'shadcn/ui', title: 'shadcn/ui؛ اجزای پایه رابط', body: 'دیالوگ‌ها، پنل حساب، فیلدها و کنترل‌های اپ از کامپوننت‌های shadcn/ui بر پایه Radix استفاده می‌کنند و با هویت بصری جیک‌جیک هماهنگ شده‌اند.', examples: ['دیالوگ‌های پروفایل و گروه', 'پنل حساب و منوهای زمینه‌ای', 'کنترل‌های فرم، آواتار و اعلان‌ها'] },
  ],
  caption: 'تصاویر واقعی اپ · گفت‌وگوهای نمونه',
  imageError: 'تصویر بارگذاری نشد. لطفاً صفحه را دوباره بارگذاری کن.',
}
