
import React from "react";
import {
  totalRevenue,
  totalItemsSold,
  revenueByCountry,
  topSpendingUser,
  mostSoldProduct,
  averageOrderValue,
  productsWithGST,
} from "../data/data_analytics";

const AnalyticsDisplay = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>📊 E-Commerce Analytics</h2>
      <p><strong>Total Revenue:</strong> ${totalRevenue}</p>
      <p><strong>Total Items Sold:</strong> {totalItemsSold}</p>
      <p><strong>Average Order Value:</strong> ${averageOrderValue.toFixed(2)}</p>

      <h3>💰 Revenue by Country:</h3>
      <ul>
        {Object.entries(revenueByCountry).map(([country, revenue]) => (
          <li key={country}>
            {country}: ${revenue}
          </li>
        ))}
      </ul>

      <h3>🏆 Top Spending User:</h3>
      <p>{topSpendingUser?.name || "Unknown"} from {topSpendingUser?.country}</p>

      <h3>🔥 Most Sold Product:</h3>
      <p>{mostSoldProduct?.name || "Unknown"} ({mostSoldProduct?.category})</p>

      <h3>🛒 Products (with 10% GST):</h3>
      <ul>
        {productsWithGST.map((p, index) => (
          <li key={index}>
            {p.name} - {p.category} - ${p.priceWithGST}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AnalyticsDisplay;
