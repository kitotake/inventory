import React, { useState } from "react";
import { useInventoryContext } from "./InventoryContext";
import { Slot } from "../../typings/slot";
import { InventorySlot } from "./InventorySlot";
import { fetchNui } from "../../utils/fetchNui";

export const InventoryCentral: React.FC = () => {
  const { state } = useInventoryContext();
  const [quantity, setQuantity] = useState<number>(1);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    if (value >= 0 && value <= 9999) {
      setQuantity(value);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    if (quantity < 9999) {
      setQuantity(quantity + 1);
    }
  };

  const handleTransferLeft = async () => {
    if (quantity > 0) {
      try {
        await fetchNui("transferItems", {
          from: state.rightInventory.name,
          to: "player",
          quantity: quantity,
        });
      } catch (error) {
        console.error("Erreur lors du transfert vers la gauche:", error);
      }
    }
  };

  const handleTransferRight = async () => {
    if (quantity > 0) {
      try {
        await fetchNui("transferItems", {
          from: "player",
          to: state.rightInventory.name,
          quantity: quantity,
        });
      } catch (error) {
        console.error("Erreur lors du transfert vers la droite:", error);
      }
    }
  };

  return (
    <div className="inventory-central">
      <div className="inventory-central">
        {/* === SLOT UNIQUE POUR VÊTEMENTS === */}
        <div className="inventory-clothing-slot">
          <InventorySlot
            slot={0}
            inventory="clothing"
            item={state.clothingInventory[0]} // à adapter selon ta structure
          />
        </div>

        <div className="inventory-central__layout">
          {/* === SLOTS À GAUCHE === */}
          <div className="inventory-central__left">
            {state.leftInventory.slots
              .slice(0, 9)
              .map((slot: Slot, index: number) => (
                <InventorySlot
                  key={`left-${index}`}
                  slot={index}
                  inventory={state.leftInventory.name}
                  item={slot}
                />
              ))}
          </div>

          {/* === CONTENU CENTRAL === */}
          <div className="inventory-central__container">
            {/* Boutons de transfert + infos comme avant */}
            ...
          </div>

          {/* === SLOTS À DROITE === */}
          <div className="inventory-central__right">
            {state.rightInventory.slots
              .slice(0, 9)
              .map((slot: Slot, index: number) => (
                <InventorySlot
                  key={`right-${index}`}
                  slot={index}
                  inventory={state.rightInventory.name}
                  item={slot}
                />
              ))}
          </div>
        </div>
      </div>

      <div className="inventory-central__container">
        <div className="inventory-central__controls">
          <button
            className="inventory-central__button inventory-central__button--left"
            onClick={handleTransferLeft}
            disabled={quantity === 0}
            title="Transférer vers l'inventaire de gauche"
          >
            <svg
              className="inventory-central__icon"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
            </svg>
          </button>

          <div className="inventory-central__quantity">
            <button
              className="inventory-central__quantity-btn inventory-central__quantity-btn--decrease"
              onClick={decreaseQuantity}
              disabled={quantity === 0}
            >
              <svg
                className="inventory-central__quantity-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19 13H5v-2h14v2z" />
              </svg>
            </button>

            <input
              type="number"
              className="inventory-central__quantity-input"
              value={quantity}
              onChange={handleQuantityChange}
              min="0"
              max="9999"
              placeholder="0"
            />

            <button
              className="inventory-central__quantity-btn inventory-central__quantity-btn--increase"
              onClick={increaseQuantity}
              disabled={quantity === 9999}
            >
              <svg
                className="inventory-central__quantity-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
            </button>
          </div>

          <button
            className="inventory-central__button inventory-central__button--right"
            onClick={handleTransferRight}
            disabled={quantity === 0}
            title="Transférer vers l'inventaire de droite"
          >
            <svg
              className="inventory-central__icon"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M4 11v2h12.17l-5.59 5.59L12 20l8-8-8-8-1.41 1.41L16.17 11H4z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
