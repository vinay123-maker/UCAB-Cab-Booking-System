import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      className="position-relative overflow-hidden"
      style={{
        minHeight: "92vh",
        background: "linear-gradient(135deg,#4facfe,#00f2fe)",
      }}
    >
      {/* Decorative Circles */}

      <div
        style={{
          position: "absolute",
          width: "280px",
          height: "280px",
          background: "rgba(255,255,255,0.15)",
          borderRadius: "50%",
          top: "-80px",
          left: "-80px",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "220px",
          height: "220px",
          background: "rgba(255,255,255,0.15)",
          borderRadius: "50%",
          bottom: "-70px",
          right: "-70px",
        }}
      />

      <div className="container">

        <div
          className="row justify-content-center align-items-center"
          style={{ minHeight: "90vh" }}
        >
          <div className="col-lg-8">

            <div
              className="text-center p-5"
              style={{
                background: "rgba(255,255,255,.92)",
                borderRadius: "25px",
                boxShadow: "0 20px 50px rgba(0,0,0,.2)",
              }}
            >
              <div style={{ fontSize: "90px" }}>
                🚖
              </div>

              <h1
                className="display-2 fw-bold text-dark"
              >
                UCAB
              </h1>

              <h2 className="text-primary fw-bold mt-3">
                Book Your Ride Anywhere, Anytime
              </h2>

              <p className="lead text-secondary mt-3">
                Safe • Fast • Affordable • Reliable
              </p>

              <p className="text-muted">
                Experience hassle-free cab booking with live ride
                management, instant confirmations and secure payments.
              </p>

              <div className="mt-4">

                <Link
                  className="btn btn-primary btn-lg me-3 px-5"
                  to="/book-ride"
                >
                  🚖 Book Ride
                </Link>

                <Link
                  className="btn btn-outline-primary btn-lg px-5"
                  to="/my-bookings"
                >
                  📋 My Bookings
                </Link>

              </div>

            </div>

          </div>
        </div>

        {/* Features */}

        <div className="row text-center mb-5">

          <div className="col-md-4">

            <div className="card shadow border-0 p-4 rounded-4">

              <h1>⚡</h1>

              <h4>Fast Booking</h4>

              <p className="text-muted">
                Book a cab within seconds.
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0 p-4 rounded-4">

              <h1>🛡️</h1>

              <h4>Safe Journey</h4>

              <p className="text-muted">
                Trusted drivers with secure rides.
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0 p-4 rounded-4">

              <h1>💰</h1>

              <h4>Affordable Fare</h4>

              <p className="text-muted">
                Best prices with transparent billing.
              </p>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;