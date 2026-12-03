import { useState, useEffect } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000); // 1 хвилина

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full relative shadow-xl">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 font-bold text-xl"
        >
          ✕
        </button>
        <h2 className="text-xl font-bold text-slate-800 mb-4">Зворотний зв'язок</h2>
        <form action="https://formspree.io/f/mdeepwgb" method="POST" className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700">Ім'я</label>
            <input type="text" name="name" required className="w-full mt-1 p-2 border rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input type="email" name="email" required className="w-full mt-1 p-2 border rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Номер телефону</label>
            <input type="tel" name="phone" required className="w-full mt-1 p-2 border rounded-md" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Повідомлення</label>
            <textarea name="message" rows="3" required className="w-full mt-1 p-2 border rounded-md"></textarea>
          </div>
          <button type="submit" className="w-full bg-sky-600 text-white py-2 rounded-md font-semibold hover:bg-sky-700">
            Надіслати
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;