import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      {/* BACKGROUND */}
      <div className="ambient ambient-one"></div>
      <div className="ambient ambient-two"></div>
      <div className="grid-background"></div>

      {/* HERO */}
      <main className="hero">

        <div className="background-word">
          STORIES
        </div>

        <section className="hero-copy">

          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            <span>THE DIGITAL LIBRARY</span>
          </div>

          <h1>
            Books
            <br />
            <span>change</span>
            <br />
            <i>everything.</i>
          </h1>

          <p className="hero-description">
            Discover stories that stay with you,
            ideas that change you, and worlds
            that exist between the pages.
          </p>

          <div className="hero-actions">

            <Link to="/books" className="discover-button">
              <span>ENTER THE LIBRARY</span>
              <strong>↗</strong>
            </Link>

            <div className="scroll-hint">
              <span className="scroll-circle">↓</span>
              <span>SCROLL TO EXPLORE</span>
            </div>

          </div>

        </section>

        {/* HERO ART */}
        <section className="hero-art">

          <div className="art-orbit orbit-a"></div>
          <div className="art-orbit orbit-b"></div>
          <div className="art-orbit orbit-c"></div>

          {/* MAIN BOOK */}
          <div className="floating-book book-main">

            <div className="book-spine"></div>

            <div className="book-face">

              <div className="book-face-top">
                BOOKVERSE
                <span>001</span>
              </div>

              <div className="book-title">
                THE
                <br />
                <strong>ALCHEMIST</strong>
              </div>

              <div className="book-symbol">◉</div>

              <div className="book-author">
                PAULO COELHO
              </div>

              <div className="book-decoration">
                <span></span>
                <span></span>
                <span></span>
              </div>

            </div>
          </div>

          {/* SECOND BOOK */}
          <div className="floating-book book-secondary">
            <div className="mini-cover">
              <span>HABITS</span>
              <strong>ATOMIC</strong>
              <small>JAMES CLEAR</small>
            </div>
          </div>

          {/* THIRD BOOK */}
          <div className="floating-book book-third">
            <div className="mini-cover mini-green">
              <span>IKIGAI</span>
              <strong>生き甲斐</strong>
              <small>HECTOR GARCIA</small>
            </div>
          </div>

          <div className="floating-index">
            <span>01</span>
            <div></div>
            <span>06</span>
          </div>

          <div className="rotating-text">
            <span>
              DISCOVER • READ • IMAGINE • DISCOVER • READ •
            </span>
          </div>

        </section>

      </main>

      {/* MARQUEE */}
      <section className="marquee">
        <div className="marquee-track">
          <span>STORIES</span>
          <b>✦</b>
          <span>IDEAS</span>
          <b>✦</b>
          <span>ADVENTURES</span>
          <b>✦</b>
          <span>STORIES</span>
          <b>✦</b>
          <span>IDEAS</span>
          <b>✦</b>
          <span>ADVENTURES</span>
          <b>✦</b>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section">

        <div className="section-label">
          <span>01</span>
          <span>WHY BOOKVERSE</span>
        </div>

        <div className="intro-content">

          <p className="intro-small">
            WE BELIEVE A BOOK IS NOT AN OBJECT.
          </p>

          <h2>
            It's a doorway
            <br />
            into a <i>different life.</i>
          </h2>

          <div className="intro-bottom">

            <p>
              From timeless classics to modern
              ideas, BookVerse brings together
              stories worth discovering.
            </p>

            <div className="circle-arrow">
              ↘
            </div>

          </div>

        </div>

      </section>

      {/* BOOK UNIVERSE */}
      <section className="universe">

        <div className="universe-heading">

          <div>
            <span>02 / THE UNIVERSE</span>

            <h2>
              Find your <i>world.</i>
            </h2>
          </div>

          <Link to="/books">
            VIEW COLLECTION
            <strong>↗</strong>
          </Link>

        </div>

        <div className="book-wall">

          <Link to="/books" className="wall-book wall-one">
            <div className="wall-cover">
              <small>PAULO COELHO</small>
              <h3>THE<br />ALCHEMIST</h3>
              <div className="wall-circle">✦</div>
              <span>01</span>
            </div>
          </Link>

          <Link to="/books" className="wall-book wall-two">
            <div className="wall-cover atomic">
              <small>JAMES CLEAR</small>
              <h3>ATOMIC<br />HABITS</h3>
              <div className="atomic-lines"></div>
              <span>02</span>
            </div>
          </Link>

          <Link to="/books" className="wall-book wall-three">
            <div className="wall-cover ikigai">
              <small>HECTOR GARCIA</small>
              <h3>IKIGAI</h3>
              <div className="japanese">生き甲斐</div>
              <span>03</span>
            </div>
          </Link>

          <div className="wall-center">
            <span>INFINITE</span>
            <p>
              BOOKS.
              <br />
              INFINITE
              <br />
              WORLDS.
            </p>
          </div>

          <Link to="/books" className="wall-book wall-four">
            <div className="wall-cover money">
              <small>MORGAN HOUSEL</small>
              <h3>
                THE
                <br />
                PSYCHOLOGY
                <br />
                OF MONEY
              </h3>
              <span>04</span>
            </div>
          </Link>

        </div>

      </section>

      <section className="quiz-home-promo">
          <span>03 / FIND YOUR READING PERSONALITY</span>

          <h2>
              Not sure what to read?
              <br />
              <i>Let's find your world.</i>
          </h2>

          <p>
              Answer ten simple questions and discover the genres
              and stories that match your personality.
          </p>

          <Link to="/quiz">
              DISCOVER YOUR BOOK TASTE <strong>↗</strong>
          </Link>
      </section>
    </>
  );
}

export default Home;
