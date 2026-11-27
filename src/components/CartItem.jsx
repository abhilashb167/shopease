import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { dispatch } = useCart();

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <div className="row align-items-center g-3">
          <div className="col-3 col-md-2 text-center">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="img-fluid rounded"
              style={{ maxHeight: '75px', objectFit: 'contain' }}
            />
          </div>

          <div className="col-9 col-md-4">
            <h6 className="mb-1">{item.title}</h6>
            <small className="text-muted">${item.price.toFixed(2)} each</small>
          </div>

          <div className="col-6 col-md-3">
            <div className="input-group input-group-sm" style={{ maxWidth: '120px' }}>
              <button
                className="btn btn-outline-secondary"
                onClick={() => dispatch({ type: 'DECREASE_QTY', payload: item.id })}
              >
                -
              </button>
              <span className="input-group-text bg-body">{item.quantity}</span>
              <button
                className="btn btn-outline-secondary"
                onClick={() => dispatch({ type: 'INCREASE_QTY', payload: item.id })}
              >
                +
              </button>
            </div>
          </div>

          <div className="col-4 col-md-2 text-end fw-bold">
            ${(item.price * item.quantity).toFixed(2)}
          </div>

          <div className="col-2 col-md-1 text-end">
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
              title="Remove Item"
            >
              <i className="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;