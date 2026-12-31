import { useEffect, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ArrowRight,
  Menu,
  Sunrise,
  Sun,
  Moon,
} from "lucide-react";
import {
  chapters,
  rooms,
  menus,
  experiences,
  drinks,
  treatments,
  euro,
} from "./data";
import { Photo, Gallery, Dialog, Crest, Details } from "./ui";
import { Booking } from "./Booking";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource-variable/dm-sans/index.css";
import "./style.css";

type Panel =
  | "Stay"
  | "Reserve"
  | "Table"
  | "Navigation"
  | "Chapters"
  | "Breakfast"
  | "Lunch"
  | "Dinner";
type Open = (v: Panel, room?: number) => void;

function Rooms({ open }: { open: Open }) {
  const [at, set] = useState(0);
  const r = rooms[at];
  return (
    <div className="rooms">
      <h2>
        Rooms & <i>suites</i>
      </h2>
      <div className="tabs">
        {rooms.map(({ name }, i) => (
          <button key={name} aria-pressed={at === i} onClick={() => set(i)}>
            {name.replace(/ Room| Suite/, "")}
          </button>
        ))}
      </div>
      <Gallery key={at} photos={r.photos} />
      <h3>{r.name}</h3>
      <small>
        {r.size} m² · {r.max} guests · {r.bed}
      </small>
      <p>{r.copy}</p>
      <p>
        {r.features}
        <br />
        Italian linens · Marble bath · Breakfast included
      </p>
      <button className="solid" onClick={() => open("Reserve", at)}>
        Reserve from {euro(r.rate)} / night
      </button>
    </div>
  );
}
function Carte({ menu, open }: { menu: keyof typeof menus; open: Open }) {
  const [tab, set] = useState(menu);
  return (
    <div className="carte">
      <Crest />
      <small>La Terrazza · Lake Como</small>
      <h2>{tab === "Tasting" ? "Tasting menu" : tab}</h2>
      {menu === "Dinner" && (
        <div className="tabs">
          {(["Dinner", "Tasting", "Wine"] as const).map((v) => (
            <button key={v} aria-pressed={tab === v} onClick={() => set(v)}>
              {v}
            </button>
          ))}
        </div>
      )}
      {menus[tab].map(([name, desc, price]) => (
        <div className="dish" key={name}>
          <h3>
            {name} <i>{price}</i>
          </h3>
          {desc}
        </div>
      ))}
      {menu === "Dinner" && (
        <button className="solid" onClick={() => open("Table")}>
          Reserve a table
        </button>
      )}
    </div>
  );
}
function Experiences() {
  const [at, set] = useState(0);
  return (
    <div data-chapter="2" className="spread trips">
      <Photo id={experiences[at][1]} />
      <div>
        <small>Private experiences · From the villa</small>
        {experiences.map(([name, , duration, price, copy], i) => (
          <div key={name}>
            <button
              aria-expanded={i === at}
              onMouseEnter={() => {
                if (matchMedia("(hover:hover)").matches) set(i);
              }}
              onClick={() => set(i)}
            >
              {name}
              <ArrowUpRight />
            </button>
            {at === i && (
              <p>
                {copy}
                <small>
                  {duration} · €{price} {i ? "per guest" : "per boat"}
                </small>
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
function Label({ n }: { n: number }) {
  return (
    <small className="label">
      {chapters[n][0]} <b />
      {chapters[n][1]}
    </small>
  );
}
function Chapter({ n, children }: { n: number; children: ReactNode }) {
  return (
    <section
      data-chapter={[2, 4, 6, 8].includes(n) ? undefined : n}
      id={"c" + n}
      className={chapters[n][2]}
      aria-label={chapters[n][1]}
    >
      {children}
    </section>
  );
}
function App() {
  const [panel, set] = useState<Panel | null>(null),
    [room, select] = useState(-1);
  const [active, update] = useState(0),
    [top, home] = useState(true),
    [over, cover] = useState(true);
  const open: Open = (v, i = -1) => {
    select(i);
    set(v);
  };
  const jump = (n: number) => {
    set(null);
    requestAnimationFrame(() => {
      const el = document.getElementById(n < 0 ? "sunrise" : "c" + n)!;
      el.tabIndex = -1;
      el.focus({ preventScroll: true });
      el.scrollIntoView();
    });
  };
  useEffect(() => {
    const observe = () => {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries)
            if (e.isIntersecting) {
              update(Number((e.target as HTMLElement).dataset.chapter));
              cover(e.target.classList.contains("full"));
            }
        },
        {
          rootMargin:
            "-" +
            Math.floor(innerHeight * 0.5) +
            "px 0px -" +
            Math.floor(innerHeight * 0.48) +
            "px 0px",
        },
      );
      document
        .querySelectorAll("[data-chapter]")
        .forEach((el) => io.observe(el));
      return io;
    };
    let io = observe();
    const resize = () => {
      io.disconnect();
      io = observe();
    };
    const nav = new IntersectionObserver(([e]) => home(e.intersectionRatio >= 0.92 || e.boundingClientRect.top >= -1), {
      threshold: [0, 0.92],
    });
    nav.observe(document.querySelector("main")!.firstElementChild!);
    window.addEventListener("resize", resize);
    return () => {
      nav.disconnect();
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);
  const links = (
    <>
      <button onClick={() => open("Stay")}>Stay</button>
      <button onClick={() => jump(6)}>Dine</button>
      <button onClick={() => jump(2)}>Experience</button>
    </>
  );
  const story = <button onClick={() => jump(7)}>Our story</button>;
  const reserve = (
    <button className="reserve" onClick={() => open("Reserve")}>
      Reserve <ArrowUpRight size={16} />
    </button>
  );
  const action = (name: string, v: Panel) => (
    <button className="link" onClick={() => open(v)}>
      {name} <ArrowRight />
    </button>
  );
  return (
    <>
      <header className={top ? "top" : chapters[active][2]}>
        <nav>{links}</nav>
        <button
          className="mobile"
          aria-label="Open navigation"
          onClick={() => open("Navigation")}
        >
          <Menu />
        </button>
        <button className="brand" onClick={() => jump(-1)}>
          <Crest />
          Villa Bellora
        </button>
        <div>
          {story}
          {reserve}
        </div>
      </header>
      <aside
        aria-label="Hours at the villa"
        className={(over ? "over " : " ") + chapters[active][2]}
      >
        <Sunrise />
        {chapters.map(([time, name], i) => (
          <button
            key={name}
            aria-label={time + " " + name}
            aria-current={active === i ? "step" : undefined}
            onClick={() => jump(i)}
          >
            <span>
              <em>{name}</em> {time}
            </span>
          </button>
        ))}
        <Moon />
      </aside>
      <button
        className={"clock mobile " + chapters[active][2]}
        aria-label={`Choose chapter, currently ${chapters[active][0]} ${chapters[active][1]}`}
        onClick={() => open("Chapters")}
      >
        {active < 2 ? <Sunrise /> : active < 6 ? <Sun /> : <Moon />}
        {chapters[active][0]}
      </button>
      <main>
        <div className="hero full" id="sunrise" data-chapter="0">
          <Photo id="dawn" />
          <div className="intro">
            <small className="label">
              <b />
              Lake Como, Italia
            </small>
            <h1>
              An Italian day,
              <br />
              <i>beautifully spent.</i>
            </h1>
            <p>Twenty-four hours on the shores of Lake Como.</p>
          </div>
          <button className="begin" onClick={() => jump(0)}>
            <span>
              <ArrowDown />
            </span>
            Begin at sunrise
          </button>
        </div>
        <Chapter n={0}>
          <div className="spread wake">
            <div className="pair">
              <Photo id="lake" />
              <Photo id="balcony" />
            </div>
            <div>
              <Label n={0} />
              <h2>
                Wake <i>slowly.</i>
              </h2>
              <p>
                The shutters are open. The lake is still. For once, there is
                nowhere you need to be.
              </p>
              <p>
                Each of our 24 rooms and suites has its own view of the water or
                the gardens.
              </p>
              {action("Discover the rooms", "Stay")}
            </div>
          </div>
        </Chapter>
        <Chapter n={1}>
          <div className="spread morningTable">
            <div>
              <Label n={1} />
              <h2>
                The luxury of <i>nowhere to be.</i>
              </h2>
              <p>
                Cornetti come warm from the oven. Peaches arrive from the market
                in wooden crates. We pour the last coffee on the terrace at half
                past ten.
              </p>
              {action("View breakfast menu", "Breakfast")}
              <Photo id="espresso" />
            </div>
            <Photo id="breakfast" />
          </div>
        </Chapter>
        <Chapter n={2}>
          <div className="full scene" data-chapter="2">
            <Photo id="boat" sizes="100vw" />
            <div>
              <Label n={2} />
              <h2>
                The lake is <i>yours.</i>
              </h2>
            </div>
          </div>
          <Experiences />
        </Chapter>
        <Chapter n={3}>
          <div className="center">
            <Label n={3} />
            <h2>
              Just one more <i>course.</i>
            </h2>
            <p>
              At La Terrazza, lunch follows the seasons. In July, that means
              tomatoes still warm from the garden, torn basil and ribbons of
              pasta rolled this morning.
            </p>
            {action("Explore the menu", "Lunch")}
          </div>
          <div className="duo">
            <Photo id="lunch" />
            <Photo id="pasta" />
          </div>
        </Chapter>
        <Chapter n={4}>
          <div className="full scene" data-chapter="4">
            <Photo id="pool" sizes="100vw" />
            <div>
              <Label n={4} />
              <h2>
                The art of <i>doing nothing.</i>
              </h2>
            </div>
          </div>
          <div data-chapter="4" className="spread">
            <div>
              <Label n={4} />
              <h2>
                Il <i>Giardino</i>
              </h2>
              <p>
                Swim a few lengths, then slip into the shade of a private
                cabana. A path through the lakeside gardens leads to the spa and
                its private sauna.
              </p>
              <Details rows={treatments} />
            </div>
            <Gallery photos={["spa", "loungers", "roses"]} />
          </div>
        </Chapter>
        <Chapter n={5}>
          <div className="center">
            <Label n={5} />
            <h2>
              Meet us at <i>golden hour.</i>
            </h2>
          </div>
          <Photo className="wide" id="gold" sizes="100vw" />
          <div className="spread">
            <Photo id="drink" />
            <div>
              <small>Signature cocktails</small>
              <h2>
                Bar <i>Bellora</i>
              </h2>
              <p>
                As the sun slips behind the villa, the barman sets out bowls of
                green olives and twists the first orange peel.
              </p>
              <Details rows={drinks} />
            </div>
          </div>
        </Chapter>
        <Chapter n={6}>
          <div className="full scene" data-chapter="6">
            <Photo id="dinner" sizes="100vw" />
            <div>
              <Label n={6} />
              <h2>
                An evening at <i>La Terrazza.</i>
              </h2>
            </div>
          </div>
          <div data-chapter="6" className="spread">
            <div>
              <small>Dinner · 19:00 – 21:30</small>
              <h2>
                By <i>candlelight.</i>
              </h2>
              <p>
                Over five courses, our chef traces a route from the lake to the
                alpine pastures above it. Choose the tasting menu or dine à la
                carte.
              </p>
              {action("Dinner, tasting & wine", "Dinner")}
              <br />
              {action("Reserve a table", "Table")}
            </div>
            <Photo id="restaurant" />
          </div>
        </Chapter>
        <Chapter n={7}>
          <div className="spread history">
            <Photo id="library" />
            <div>
              <Label n={7} />
              <h2>
                If these walls <i>could talk.</i>
              </h2>
              <p>
                In 1896, the Bellora family built a summer house on the western
                shore of Lake Como. For three generations, they returned each
                June with trunks of linen and books for the library.
              </p>
              <p>
                When the house became a hotel, local artisans restored the
                painted ceilings and repaired the walnut shelves. The books
                stayed exactly where they were.
              </p>
            </div>
          </div>
          <div className="triptych">
            <Photo id="hall" />
            <Photo id="bar" />
            <Photo id="sleep" />
          </div>
        </Chapter>
        <Chapter n={8}>
          <div className="full hero" data-chapter="8">
            <Photo id="night" sizes="100vw" />
            <div className="intro">
              <Label n={8} />
              <h2>
                Tomorrow, <br />
                <i>we do it all again.</i>
              </h2>
              {action("Stay a little longer", "Reserve")}
            </div>
            <button className="begin" onClick={() => jump(-1)}>
              <span>
                <ArrowUp />
              </span>
              Return to sunrise
            </button>
          </div>
        </Chapter>
      </main>
      <footer data-chapter="8" className="dark">
        <Crest />
        <div>Villa Bellora</div>
        <small>Lake Como, Italia</small>
        <p>
          <i>A day worth remembering.</i>
        </p>
        <nav>
          {links}
          {story}
          <button onClick={() => open("Table")}>La Terrazza</button>
          <button onClick={() => jump(-1)}>Return to sunrise ↑</button>
        </nav>
        <p>Via delle Rose 24, Lago di Como · ciao@villabellora.example</p>
        Fictional hotel · Portfolio concept · Demonstration reservations only
      </footer>
      {panel && (
        <Dialog key={panel} title={panel} close={() => set(null)}>
          {panel === "Navigation" ? (
            <nav className="mobileNav">
              <Crest />
              {links}
              {story}
              {reserve}
            </nav>
          ) : panel === "Chapters" ? (
            <div className="chapterList">
              <h2>24 hours</h2>
              {chapters.map(([time, name], i) => (
                <button
                  key={time}
                  aria-current={i === active ? "step" : undefined}
                  onClick={() => jump(i)}
                >
                  {time} <i>{name}</i>
                </button>
              ))}
            </div>
          ) : panel === "Stay" ? (
            <Rooms open={open} />
          ) : panel === "Reserve" || panel === "Table" ? (
            <Booking table={panel === "Table"} initial={room} />
          ) : (
            <Carte open={open} menu={panel} />
          )}
        </Dialog>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
