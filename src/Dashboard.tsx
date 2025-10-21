export default function Dashboard() {
  return (
    <div className="min-h-screen bg-light">
      <nav
        className="navbar navbar-light bg-white border-bottom px-3"
        style={{ height: 64 }}
      >
        <div className="d-flex align-items-center">
          <div
            className="me-2 d-flex align-items-center justify-content-center"
            style={{
              width: 36,
              height: 36,
              backgroundColor: "#8B5CF6",
              borderRadius: 8,
            }}
          />
          <strong>LetsGo</strong>
        </div>
        <span className="text-muted">Dashboard</span>
      </nav>

      <div className="container py-4">
        <div className="row g-3">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Welcome</h5>
                <p className="card-text text-muted">
                  You're signed in. Build your dashboard widgets here.
                </p>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Getting Started</h5>
                <ul className="mb-0 text-muted">
                  <li>Add real data and charts</li>
                  <li>Protect this route with auth</li>
                  <li>Customize the layout</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
