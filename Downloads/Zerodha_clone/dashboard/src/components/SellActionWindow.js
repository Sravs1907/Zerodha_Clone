import React, { useState } from "react";
import axios from "axios";

const SellActionWindow = ({ uid, onClose, onActionComplete }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [loading, setLoading] = useState(false);

  const handleSellClick = async (e) => {
    e.preventDefault();
    if (!uid) {
      alert("No stock selected!");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:3002/newOrder", {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode: "SELL",
      });

      alert("Sell successful!");
      onActionComplete?.();
      onClose?.();
    } catch (err) {
      console.error("Sell error:", err);
      alert("Error placing sell order!");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelClick = () => {
    onClose?.();
  };

  return (
    <div className="container" id="sell-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              min="1"
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              step="0.05"
              value={stockPrice}
              onChange={(e) => setStockPrice(e.target.value)}
            />
          </fieldset>
        </div>
      </div>
      <div className="buttons">
        <span>Margin released ₹{(stockQuantity * stockPrice).toFixed(2)}</span>
        <div>
          <button
            className="btn btn-red"
            onClick={handleSellClick}
            disabled={loading}
          >
            {loading ? "Selling..." : "Sell"}
          </button>
          <button className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;
