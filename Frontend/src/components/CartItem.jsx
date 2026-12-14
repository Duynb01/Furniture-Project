"use client";

import { faPenToSquare, faSave } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Trash2, XCircle } from "lucide-react";
import { useState } from "react";

export default function CartItem({
  item,
  isSelected,
  onSelect,
  onDelete,
  onUpdate,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [localQuantity, setLocalQuantity] = useState(item.quantity);

  const handleSave = () => {
    setIsEditing(false);
    onUpdate(item.cartItemId, localQuantity);
  };
  return (
    <div
      key={item.cartItemId}
      className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border rounded-lg"
    >
      <input type="checkbox" checked={isSelected} onChange={onSelect} />
      <img
        src={item.url}
        alt={item.name}
        className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 object-cover rounded"
      />
      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-base sm:text-lg break-words">
            {item.name}
          </h2>
          <p className="text-sm text-gray-500">
            Giá: {item.price.toLocaleString()}₫
          </p>
          <div className="text-sm text-gray-500 flex items-center gap-2">
            <p>Số lượng:</p>
            {isEditing ? (
              <input
                type="number"
                value={localQuantity}
                min={1}
                onChange={(e) => setLocalQuantity(Number(e.target.value))}
                className="w-16 border px-2 py-1 rounded"
              />
            ) : (
              <span>{item.quantity}</span>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
          <p className="font-bold whitespace-nowrap">
            {(item.price * item.quantity).toLocaleString()}₫
          </p>
          <div className="gap-3 flex items-center">
            {isEditing ? (
              <>
                <button onClick={handleSave}>
                  <FontAwesomeIcon
                    icon={faSave}
                    className="w-5 h-5 text-green-600"
                  />
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                  }}
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setIsEditing(true)}>
                  <FontAwesomeIcon icon={faPenToSquare} className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    onDelete(item.cartItemId);
                  }}
                >
                  <Trash2 />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
