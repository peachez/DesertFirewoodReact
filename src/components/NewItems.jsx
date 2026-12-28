// Blank means ask. A bare number such as 10 gets a dollar sign.
function formatPrice(price) {
  const text = String(price || '').trim();
  if (!text) return 'Ask for price';
  return /^\d+(\.\d{1,2})?$/.test(text) ? `$${text}` : text;
}

export default function NewItems({ items, status, onAsk }) {
  return (
    <section id="new" className="section">
      <h2>New &amp; available</h2>
      {status === 'loading' && <p className="note">Loading the latest wood…</p>}
      {status === 'error' && <p className="note">Listings couldn’t load. Please refresh, or send a message below.</p>}
      {status === 'ready' && items.length === 0 && <p className="note">No wood is listed for sale right now. Please check back soon.</p>}

      <div className="grid">
        {items.map((item, i) => {
          const soldOut = /sold/i.test(item.status);
          return (
            <article className="card" key={`${item.title}-${i}`}>
              <img
                src={item.image || './images/hero.jpg'}
                alt={item.title}
                loading="lazy"
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = './images/hero.jpg'; }}
              />
              {item.status && <span className={`badge${soldOut ? ' sold' : ''}`}>{item.status}</span>}
              <div className="card-body">
                <h3>{item.title}</h3>
                <p>{item.length && <>12&quot; &times; 12&quot; bundle, {item.length} long<br /></>}{item.description}</p>
                <div className="card-foot">
                  <strong>{formatPrice(item.price)}</strong>
                  <button className="btn small" disabled={soldOut} onClick={() => onAsk(item.title)}>
                    {soldOut ? 'Sold out' : 'Ask about this'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
