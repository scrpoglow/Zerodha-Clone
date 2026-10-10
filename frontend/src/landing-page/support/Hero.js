import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-5 mt-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="#" style={{ color: "aliceblue" }}>
          Track Tickets
        </a>
      </div>
      <div className="row p-5 m-3">
        <div className="col-6 p-3">
          <h4 className="fs-3">
            Search for an answer or browse help topics to create a ticket
          </h4>
          <input placeholder="Eg: how do i activate F&O" />
          <br/>
          <a href="#" style={{ color: "aliceblue" }}>
            Track account opening
          </a>&nbsp;&nbsp; 
          <a href="#" style={{ color: "aliceblue" }}>
            Track segment activation
          </a>&nbsp;&nbsp; 
          <a href="#" style={{ color: "aliceblue" }}>
            Intraday margins
          </a> <br/>
          <a href="#" style={{ color: "aliceblue" }}>
            Kite user manual
          </a>
        </div>
        <div className="col-6 p-3" style={{lineHeight:"2.5"}}>
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li>
              <a href="#" style={{ color: "aliceblue" }}>
                Current Takeovers and Delisting - January 2024
              </a>
            </li>
            <li>
              <a href="#" style={{ color: "aliceblue" }}>
                Latest Intraday leverages - MIS & CO
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
