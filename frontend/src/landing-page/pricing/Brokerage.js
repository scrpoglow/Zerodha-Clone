import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center border-top">
        <div className="col-8 p-4">
          <a href="#" style={{ textDecoration: "none" }}>
            <h3 className="fs-5">Brokerage Calculator</h3>
          </a>
          <ul style={{textAlign:"left", lineHeight:"2.5",fontSize:"12px"}} className="text-muted">
            <li>
              Call & Trade: Additional charges of ₹50 per order for orders
              placed through a dealer at Zerodha including auto square off
              orders.
            </li>
            <li>
              NRI brokerage charges: For a non-PIS account, 0.5% or ₹50 per
              executed order for equity and F&O (whichever is lower).
            </li>
            <li>Margin Trading Facility(MTF): MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount. The interest is applied from T+1 day until the day MTF stocks are sold.</li>
            <li>SEBI Charges: Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.</li>
          </ul>
        </div>
        <div className="col-4 p-4">
          <a href="#" style={{ textDecoration: "none" }}>
            <h3 className="fs-5">List of charges</h3>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
