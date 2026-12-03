import { useState, useEffect } from 'react';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/5/comments')
      .then((res) => {
        if (!res.ok) throw new Error('Помилка завантаження');
        return res.json();
      })
      .then((data) => setReviews(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mt-6">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Відгуки роботодавців</h2>
      {error && <p className="text-red-500">{error}</p>}
      <div className="space-y-4">
        {reviews.map((r) => (
          <div key={r.id} className="p-4 rounded-lg bg-slate-50 border border-slate-100">
            <h4 className="font-semibold text-slate-800 capitalize">{r.name}</h4>
            <a href={`mailto:${r.email}`} className="text-sm text-sky-600 hover:underline block mb-1">
              {r.email}
            </a>
            <p className="text-slate-600 text-sm">{r.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;