import { useState } from 'react';
import NewItems from './components/NewItems.jsx';
import Details from './components/Details.jsx';
import ContactForm from './components/ContactForm.jsx';
import useItems from './useItems.js';

export default function App() {
  const { items, status } = useItems();
  const [interest, setInterest] = useState('');

  function ask(title) {
    setInterest(title);
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <header className="topbar">
        <a href="#top" className="brand">
          <img src="./images/logo.png" alt="" />
          <span>Desert <em>Firewood</em></span>
        </a>
        <nav>
          <a href="#new">New items</a>
          <a href="#contact" className="btn small">Order</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-inner">
            <img src="./images/logo.png" alt="Desert Firewood logo" className="hero-logo" />
            <div>
              <h1>Local firewood in Las Vegas</h1>
              <p>Firewood bundles and wood chunk totes for fire pits, campfires and backyard nights. Pickup or delivery in the Las Vegas Valley.</p>
              <a href="#contact" className="btn">Order or ask a question</a>
            </div>
          </div>
        </section>

        <NewItems items={items} status={status} onAsk={ask} />
        <Details />
        <ContactForm items={items} interest={interest} setInterest={setInterest} />
      </main>

      <footer>© {new Date().getFullYear()} Desert Firewood · Las Vegas, Nevada</footer>
    </>
  );
}
