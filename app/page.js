import Link from "next/link";
import { SHOP, PLANS } from "@/lib/shopConfig";

const INCLUDED = [
  "Gold-trimmed leather barber chair",
  "Your own station with a lit mirror, drawers and a black counter",
  "Shared shampoo bowls and a reclining wash chair",
  "UV towel warmers",
  "Sink, waiting seats and hexagon lighting over the whole floor",
];

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="in">
          <h1>A gold chair of your own in Lansdale.</h1>
          <p>Nine barber stations under a ceiling of hexagon lights. Bring your tools, we provide the rest. Book by the hour, day, week or month and see which chairs are free before you commit.</p>
          <div className="row">
            <Link className="btn" href="/book">Book a chair</Link>
            <a className="btn alt" href="#prices">See prices</a>
          </div>
        </div>
      </div>

      <main className="wrap">
        <section id="prices">
          <h2>Chair rental prices</h2>
          <p className="lead">Hourly rentals run 1 to 3 hours. For 4 hours the half day is the better price. A full day covers the whole 10 AM to 6 PM shift.</p>
          <div className="prices">
            {["hourly", "half_day", "full_day", "weekly", "monthly"].map((k) => (
              <div className="price" key={k}><b>${PLANS[k].price}</b>{PLANS[k].label}</div>
            ))}
            <div className="price contact"><b>Yearly</b>Contact the owner</div>
          </div>
        </section>

        <section>
          <h2>Inside the shop</h2>
          <div className="gallery">
            <figure className="g1"><img src="/images/hero.jpg" alt="The shop floor with gold barber chairs, lit mirrors and hexagon ceiling lights" loading="lazy" /><figcaption>Nine stations, one open floor</figcaption></figure>
            <figure className="g2"><img src="/images/chair.jpg" alt="Black tufted leather barber chair with gold frame" loading="lazy" /><figcaption>Your chair</figcaption></figure>
            <figure className="g3"><img src="/images/station.jpg" alt="Gold barber chair facing a station with an LED mirror" loading="lazy" /><figcaption>LED mirror and drawers</figcaption></figure>
            <figure className="g4"><img src="/images/ceiling.jpg" alt="Hexagon LED lights on a black ceiling" loading="lazy" /><figcaption>Bright, even light</figcaption></figure>
            <figure className="g5"><img src="/images/wash.jpg" alt="Shampoo bowls and a black wash chair" loading="lazy" /><figcaption>Shampoo area</figcaption></figure>
          </div>
        </section>

        <section className="split">
          <div>
            <h2>Bring your tools. We cover the rest.</h2>
            <ul className="ticks">{INCLUDED.map((t) => <li key={t}>{t}</li>)}</ul>
            <Link className="btn" href="/book">Check availability</Link>
          </div>
          <img src="/images/towels.jpg" alt="Two UV towel warmers on a black shelf" loading="lazy" />
        </section>

        <section className="split">
          <img src="/images/storefront.jpg" alt="Brick storefront at 220 N Broad Street with a barber pole by the door" loading="lazy" />
          <div>
            <h2>Find us</h2>
            <p>{SHOP.address}<br />{SHOP.phone}<br />{SHOP.email}</p>
            <p>Monday to Saturday, 10:00 AM to 6:00 PM.<br />Closed Sundays.</p>
            <Link className="btn alt" href="/contact">Yearly rentals and questions</Link>
          </div>
        </section>
      </main>
    </>
  );
}
