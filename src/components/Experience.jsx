function Experience() {
  return (
    <section className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-emerald-500 hover:scale-[1.02] transition-transform duration-200">
      <h2 className="text-2xl font-semibold text-slate-800 mb-3">Досвід та навички</h2>
      <ul className="space-y-2 text-slate-600">
        <li><span className="font-bold text-slate-800">Мови програмування:</span> Python, C#, JavaScript, HTML/CSS</li>
        <li><span className="font-bold text-slate-800">Інструменти:</span> Git, VS Code, Vite</li>
        <li><span className="font-bold text-slate-800">Практичний досвід:</span> Навчальні проєкти з веброзробки та кібербезпеки</li>
      </ul>
    </section>
  );
}

export default Experience;