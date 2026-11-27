
export const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;

      if (!product || !product.id || product.stock <= 0) {
        return state;
      }

      const requestedQty = Math.max(
        1,
        Math.floor(Number(product.quantity) || 1)
      );

      const existingItem = state.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return state.map((item) => {
          if (item.id !== product.id) return item;

          const maxStock = Number(item.stock) || Infinity;

          return {
            ...item,
            quantity: Math.min(
              item.quantity + requestedQty,
              maxStock
            )
          };
        });
      }

      return [
        ...state,
        {
          ...product,
          quantity: Math.min(
            requestedQty,
            Number(product.stock) || requestedQty
          )
        }
      ];
    }

    case "REMOVE_FROM_CART":
      return state.filter(
        (item) => item.id !== action.payload
      );

    case "INCREASE_QTY":
      return state.map((item) => {
        if (item.id !== action.payload) return item;

        const maxStock = Number(item.stock) || Infinity;

        return {
          ...item,
          quantity: Math.min(
            item.quantity + 1,
            maxStock
          )
        };
      });

    case "DECREASE_QTY":
      return state.map((item) =>
        item.id === action.payload
          ? {
              ...item,
              quantity: Math.max(1, item.quantity - 1)
            }
          : item
      );

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
};
