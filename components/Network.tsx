export default function Network() {
  return (
    <section className="network-section section-padding" id="network">
      <div className="container">
        <div className="operations-grid">
          {/* Vendor Network */}
          <div className="network-column">
            <span className="text-eyebrow">The Ecosystem</span>
            <h2 className="title-section">Elite Vendor<br />Network</h2>
            <ul className="network-list">
              <li><strong>Catering:</strong> Local and continental cuisine providers.</li>
              <li><strong>Hotels &amp; Venues:</strong> For indoor/outdoor events and lodging.</li>
              <li><strong>Multimedia:</strong> Video conferencing, sound systems, photography.</li>
              <li><strong>Souvenirs:</strong> Premium branded materials and corporate gifts.</li>
              <li><strong>Decorators:</strong> Corporate-themed venue specialists.</li>
              <li><strong>Ushering:</strong> Professional agencies trained for corporate etiquette.</li>
            </ul>
          </div>
          {/* Operations Strategy */}
          <div className="strategy-column">
            <span className="text-eyebrow">The Architecture</span>
            <h2 className="title-section">Operations<br />Strategy</h2>
            <div className="strategy-item">
              <h4>Location</h4>
              <p>Abuja headquarters with remote coordination capability.</p>
            </div>
            <div className="strategy-item">
              <h4>Staffing</h4>
              <p>Lean, highly-specialized team for client relations and logistics.</p>
            </div>
            <div className="strategy-item">
              <h4>Technology</h4>
              <p>Advanced event management software for scheduling and vendor coordination.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

