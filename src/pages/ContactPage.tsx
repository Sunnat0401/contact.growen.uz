import { useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import type { Language } from "../lib/i18n";
import { translations } from "../lib/i18n";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";

const ContactPage = () => {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const t = translations[currentLang];

  // Telefon raqamini tekshirish funksiyasi
  const validatePhone = (phone: string) => {
    if (!phone) return false;
    const cleaned = phone.replace(/\s+/g, "");
    return /^\+?\d{9,16}$/.test(cleaned);
  };

  // Telegram botga yuborish funksiyasi
  const sendToTelegram = async (data: typeof formData) => {
    const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;
    
    if (!BOT_TOKEN || !CHAT_ID) {
      throw new Error("Telegram bot konfiguratsiyasi to'liq emas");
    }
    
    const text = `📱 Yangi Xabar\n👤 Ism: ${data.name}\n📞 Telefon: ${data.phone}\n💭 Xabar: ${data.message}`;
    
    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          chat_id: CHAT_ID, 
          text: text,
          parse_mode: "HTML"
        }),
      }
    );
    
    const result = await response.json();
    if (!response.ok || !result.ok) {
      throw new Error(result.description || "Telegramda xatolik yuz berdi");
    }
    return result;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validatsiya
    if (!formData.name.trim()) {
      toast.error(t.contact.error, {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }
    
    if (!validatePhone(formData.phone)) {
      toast.error(t.contact.phoneError || "Telefon raqamini to'g'ri kiriting", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }
    
    if (!formData.message.trim()) {
      toast.error(t.contact.messageError || "Xabarni kiriting", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Telegram botga yuborish
      await sendToTelegram(formData);
      
      // Muvaffaqiyatli toast
      toast.success(t.contact.success, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      
      // Formani tozalash
      setFormData({ name: "", phone: "", message: "" });
      
    } catch (error) {
      // Xato toast
      toast.error(t.contact.telegramError || "Xabar yuborishda xatolik", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      
      console.error("Xatolik:", error);
      
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      
      <Header 
        currentLang={currentLang} 
        onLanguageChange={setCurrentLang}
      />
      
      <main className="pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.nav.home}
          </Link>

          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent mb-4">
              {t.contact.title}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                    {t.contact.name} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2 text-foreground">
                    {t.contact.phone} *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    required
                    placeholder="+998901234567"
                    disabled={isSubmitting}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {currentLang === 'en' && 'Format: +998901234567'}
                    {currentLang === 'ru' && 'Формат: +998901234567'}
                    {currentLang === 'uz' && 'Format: +998901234567'}
                  </p>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                    {t.contact.message} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-colors"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-xl font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                      {t.contact.sending}
                    </>
                  ) : (
                    t.contact.send
                  )}
                </button>
                
                <p className="text-xs text-muted-foreground text-center">
                  {currentLang === 'en' && '* Required fields'}
                  {currentLang === 'ru' && '* Обязательные поля'}
                  {currentLang === 'uz' && '* Majburiy maydonlar'}
                </p>
              </form>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6 text-foreground">
                  {currentLang === 'en' && 'Get in Touch'}
                  {currentLang === 'ru' && 'Свяжитесь с нами'}
                  {currentLang === 'uz' && 'Bog\'lanish'}
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-xl">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {currentLang === 'en' && 'Email'}
                        {currentLang === 'ru' && 'Эл. почта'}
                        {currentLang === 'uz' && 'Elektron pochta'}
                      </p>
                      <p className="text-muted-foreground">support@growen.ai</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-xl">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {currentLang === 'en' && 'Phone'}
                        {currentLang === 'ru' && 'Телефон'}
                        {currentLang === 'uz' && 'Telefon'}
                      </p>
                      <p className="text-muted-foreground">+998 90 123 45 67</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-xl">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {currentLang === 'en' && 'Address'}
                        {currentLang === 'ru' && 'Адрес'}
                        {currentLang === 'uz' && 'Manzil'}
                      </p>
                      <p className="text-muted-foreground">
                        {currentLang === 'en' && 'Tashkent, Uzbekistan'}
                        {currentLang === 'ru' && 'Ташкент, Узбекистан'}
                        {currentLang === 'uz' && 'Toshkent, O\'zbekiston'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-muted/50 rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-lg mb-3 text-foreground">
                  {currentLang === 'en' && 'Working Hours'}
                  {currentLang === 'ru' && 'Рабочее время'}
                  {currentLang === 'uz' && 'Ish vaqtlari'}
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {currentLang === 'en' && 'Monday - Friday'}
                      {currentLang === 'ru' && 'Понедельник - Пятница'}
                      {currentLang === 'uz' && 'Dushanba - Juma'}
                    </span>
                    <span className="text-foreground">9:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {currentLang === 'en' && 'Saturday'}
                      {currentLang === 'ru' && 'Суббота'}
                      {currentLang === 'uz' && 'Shanba'}
                    </span>
                    <span className="text-foreground">10:00 - 16:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {currentLang === 'en' && 'Sunday'}
                      {currentLang === 'ru' && 'Воскресенье'}
                      {currentLang === 'uz' && 'Yakshanba'}
                    </span>
                    <span className="text-foreground">
                      {currentLang === 'en' && 'Closed'}
                      {currentLang === 'ru' && 'Закрыто'}
                      {currentLang === 'uz' && 'Yopiq'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer lang={currentLang} />
    </div>
  );
};

export default ContactPage;