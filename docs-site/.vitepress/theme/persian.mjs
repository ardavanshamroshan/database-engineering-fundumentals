// Keep destinations, package commands, section ids and ordering in the shared catalog.
const library={
  title:'کتابخانهٔ توسعه‌دهنده',
  description:'اینجا دوره‌های رایگان، بسته‌های متن‌باز و راهنماهای عملی‌ام را به اشتراک می‌گذارم. با یک تمرین شروع کنید.',
  heading:'منابع برنامه‌نویسی',action:'مشاهدهٔ دوره‌ها',
  quick:[['پایگاه داده','انتقال وجه'],['طراحی سیستم','اجرای مجدد وظیفه'],['الگوهای طراحی','اصول SOLID'],['مهارت‌های AI','کاهش تعداد کوئری‌ها']],
  tabs:{learning:'دوره‌ها',packages:'بسته‌ها',docs:'راهنماها'},
  items:{
    'Database Engineering':['مهندسی پایگاه داده','یک انتقال وجه را لغو کنید و موجودی هر دو حساب را بسنجید. سپس ایندکس‌گذاری، رزرو هم‌زمان و تأخیر در تکثیر داده را بررسی کنید.','۴ تمرین · انگلیسی'],
    'System Design':['طراحی سیستم','با اجرای ۹ تست ببینید چطور از کار افتادن یک پردازشگر می‌تواند باعث ارسال دوبارهٔ یادآوری شود. مسیر رویداد را بین سرویس‌ها دنبال کنید.','Python · SQLite'],
    'Design Patterns':['الگوهای طراحی','آیا می‌توان مربع را جایگزین مستطیل کرد؟ با اجرای پنج مثال پایتون، فرض‌های کد فراخوان را بیازمایید.','۵ مثال پایتون'],
    'AI Skills':['مهارت‌های هوش مصنوعی','تغییرات کد لاراول را بازبینی کنید، تعداد کوئری‌ها را بسنجید و با گردش کار Codex و Cursor آشنا شوید.','Laravel · AI'],
    'Filament File Explorer':['Filament File Explorer','با کتابخانهٔ Spatie Media Library فایل‌ها را در فیلامنت مرور، بارگذاری و پیوست کنید.','فیلامنت · انگلیسی'],
    pydd:['pydd','هنگام پردازش درخواست در Django، Flask یا FastAPI، یک شیء پایتون را در مرورگر بررسی کنید.','وب · پایتون'],
    pydump:['pydump','متغیرهای تودرتو را در ترمینال بررسی کنید و اجرای برنامه را متوقف کنید.','ترمینال · پایتون'],
    'Laravel Quality':['Laravel Quality','مثال سفارش‌ها را با Eloquent اجرا کنید و هنگام بازبینی تغییرات کد، کوئری‌های تکراری را پیدا کنید.','مهارت هوش مصنوعی'],
    'iSib Store':['iSib Store','مسیر تلاش دوباره برای پرداخت را در یک فروشگاه توزیع‌شده دنبال کنید.','مطالعهٔ موردی'],
    'Laravel for Go':['Laravel for Go','پیشنهاد من برای مدیریت تأخیر در همگام‌سازی نسخه‌های پایگاه داده پس از نوشتن را بخوانید.','مشارکت متن‌باز'],
    'Model Routing':['Model Routing','برای یک کار برنامه‌نویسی، مدل و سطح استدلال را انتخاب کنید و پیشنهاد را بسنجید.','مهارت هوش مصنوعی']
  }
}
const patterns={
  title:'الگوهای طراحی',heading:'درس‌های طراحی',action:'شروع مطالعه',
  description:'تصمیم‌های طراحی سیستم را بررسی کنید و با اجرای پنج مثال پایتون ببینید اصول SOLID چگونه کد را تغییر می‌دهند.',
  quick:[['اصول طراحی','بررسی مزایا و معایب'],['SOLID','تفکیک مسئولیت‌ها'],['روش کارخانه','ساخت اشیا'],['پایتون','اجرای پنج مثال']],
  tabs:{principles:'اصول طراحی',patterns:'الگوها',practice:'تمرین'},
  items:{
    'Design principles':['اصول طراحی','مشخص کنید کدام مسئولیت‌ها باید کنار هم باشند.','طراحی سیستم'],
    'Single responsibility':['اصل مسئولیت واحد','دلیل‌های مستقل تغییر یک کلاس را پیدا کنید.','SOLID'],
    'Design patterns':['الگوهای طراحی','ببینید چه زمانی یک الگوی طراحی کد را ساده‌تر می‌کند.','مرور کلی'],
    'Gang of Four':['گروه چهار نفره','با خانواده‌های الگوها و کاربرد هر کدام آشنا شوید.','مرجع'],
    'Factory Method':['روش کارخانه','ساخت شیء را به یک زیرکلاس بسپارید.','الگوهای سازنده'],
    'Five SOLID examples':['پنج مثال از اصول SOLID','مثال‌های پایتون را اجرا و رفتار آن‌ها را مقایسه کنید.','GitHub']
  }
}
const local=url=>url.replace(/^\/(system-design|designpatterns|ai-skills|pydd|pydump)\//,'/$1/fa/')
export function persian(source,repo) {
  const copy=repo?patterns:library
  return {
    fa:true,title:copy.title,description:copy.description,heading:copy.heading,
    cta:[copy.action,local(source.cta[1])],
    quick:source.quick.map(([, ,url,icon],i)=>[...copy.quick[i],local(url),icon]),
    sections:source.sections.map(({id,items})=>({
      id,tab:copy.tabs[id],
      items:items.map(([name,,,url,...rest])=>[...copy.items[name],local(url),...rest])
    }))
  }
}
