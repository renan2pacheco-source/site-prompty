export function PricingSpotlight() {
  return (
    <div className="pricing-spotlight" aria-hidden="true">
      <div className="spotlight-cord" />
      <img className="spotlight-lamp" src={`${import.meta.env.BASE_URL}lumi2.png`} alt="" />
      <div className="spotlight-beam" />
      <div className="spotlight-focus" />
    </div>
  );
}
