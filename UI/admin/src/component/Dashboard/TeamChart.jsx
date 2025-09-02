import React, { useState, Fragment, useEffect } from "react";
import { Col, Card } from "react-bootstrap";
import PieDonutChart from "./PieDonutChart";

const TeamChart = ({ showData, grpKey }) => {
  const [winscrollTop, setWinScrollTop] = useState();
  const [scrollTop, setScrollTop] = useState(1000);
  const [lazyCreate, setlazyCreate] = useState(10);

  useEffect(() => {
    const handleScroll = () => {
      setWinScrollTop(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  if (winscrollTop > scrollTop) {
    const height = 339 * 2;
    const count = lazyCreate + 10;
    setlazyCreate(count);
    setScrollTop(scrollTop + height);
  }

  return (
    <Fragment>
      {showData.length > 0 &&
        showData.map((pichart, i) => {
          let palette = `palette${i ? i + 1 : 1}`;
          if (i <= lazyCreate) {
            return (
              <Col xl="4" xs="12" key={i}>
                <Card>
                  <Card.Body>
                    <PieDonutChart
                      datasBranch={pichart.response}
                      nameBranch={pichart.requested_key}
                      colorValue={palette}
                      chartType={"pie"}
                      grpKey={grpKey}
                    />
                  </Card.Body>
                </Card>
              </Col>
            );
          } else {
            return;
          }
        })}
    </Fragment>
  );
};

export default TeamChart;
