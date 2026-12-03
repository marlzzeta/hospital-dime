"use client";

export function CareOverview() {
  return (
    <section className="relative overflow-x-auto bg-white py-10">
      {/* Fixed-width container matching the Figma design (1156px) */}
      <div className="relative mx-auto" style={{ width: 1156, height: 277 }}>

        {/* ── Consultation photo (center) ───────────────────────────────── */}
        {/* Uses the hero background image cropped to the medical-consultation scene.
            Design values: container 522×277 at x=245; source image 1895×971,
            visible starting at x=615, y=694 → matched via background-size/position. */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: 245,
            top: 0,
            width: 522,
            height: 277,
            borderRadius: 20,
            backgroundImage: "url('/images/hero-section.png')",
            backgroundSize: "1895px 971px",
            backgroundPosition: "-615px -694px",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* ── Blue L-shaped stats card (left) ──────────────────────────── */}
        <div className="absolute" style={{ left: 0, top: 0, width: 366, height: 277 }}>

          {/* Top cell – "New client / 320" */}
          <div
            className="absolute flex flex-col"
            style={{
              left: 0,
              top: 0,
              width: 209,
              height: 184,
              backgroundColor: "#1d43e4",
              borderRadius: "20px 20px 20px 0",
              paddingLeft: 30,
              paddingTop: 30,
              gap: 6,
            }}
          >
            <p
              className="whitespace-nowrap"
              style={{
                fontWeight: 600,
                fontSize: 20,
                color: "#fff",
                lineHeight: "normal",
              }}
            >
              New client
            </p>
            <p
              style={{
                fontWeight: 400,
                fontSize: 68,
                color: "#fff",
                lineHeight: 1,
              }}
            >
              320
            </p>
          </div>

          {/* Bottom row – "Care with / Services" */}
          <div
            className="absolute flex items-center justify-between"
            style={{
              left: 0,
              top: 164,
              width: 366,
              height: 113,
              backgroundColor: "#1d43e4",
              borderRadius: "0 20px 20px 20px",
              paddingTop: 19,
              paddingLeft: 30,
              paddingRight: 30,
            }}
          >
            <p
              className="whitespace-nowrap"
              style={{ fontWeight: 600, fontSize: 20, color: "#fff" }}
            >
              Care with
            </p>
            <button
              className="cursor-pointer transition-colors hover:bg-white/10"
              style={{
                height: 55,
                paddingLeft: 30,
                paddingRight: 30,
                borderRadius: 100,
                border: "1.5px solid #fff",
                backgroundColor: "transparent",
                color: "#fff",
                fontSize: 16,
                fontWeight: 400,
                whiteSpace: "nowrap",
              }}
            >
              Services
            </button>
          </div>
        </div>

        {/* ── Virtual consultation card (right) ────────────────────────── */}
        <div
          className="absolute overflow-hidden"
          style={{
            left: 796,
            top: 0,
            width: 360,
            height: 277,
            backgroundColor: "#f9f9f9",
            borderRadius: 20,
            padding: 20,
          }}
        >
          <p
            className="whitespace-nowrap"
            style={{ fontWeight: 400, fontSize: 26, color: "#031047" }}
          >
            Virtual consultation
          </p>
          <p
            style={{
              marginTop: 8,
              fontWeight: 400,
              fontSize: 16,
              lineHeight: 1.5,
              color: "#747b91",
              width: 180,
            }}
          >
            Timely care with virtual consultation typically being scheduled.
          </p>

          {/* Medical cross decoration – bottom-right corner */}
          <div
            className="absolute pointer-events-none"
            style={{ right: 0, bottom: 0, width: 190, height: 200 }}
          >
            <svg
              width="190"
              height="200"
              viewBox="0 0 190 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="68" y="10" width="54" height="180" rx="16" fill="#dce4ff" />
              <rect x="5"  y="73" width="180" height="54" rx="16" fill="#dce4ff" />
            </svg>
          </div>

          {/* "View More" outline button */}
          <button
            className="absolute cursor-pointer transition-colors hover:bg-blue-50"
            style={{
              left: 20,
              top: 203,
              height: 55,
              paddingLeft: 30,
              paddingRight: 30,
              borderRadius: 100,
              border: "1.5px solid #1d43e4",
              backgroundColor: "transparent",
              color: "#031047",
              fontSize: 16,
              fontWeight: 400,
              whiteSpace: "nowrap",
            }}
          >
            View More
          </button>
        </div>
      </div>
    </section>
  );
}
