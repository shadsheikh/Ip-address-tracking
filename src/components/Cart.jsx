function Cart({ label, value, showBorder }) {
  return (
    <div
      className={`flex flex-col gap-1 px-6 ${
        showBorder ? "md:border-r border-gray-200" : ""
      }`}
    >
      <span className="text-xs text-gray-400 uppercase">{label}</span>
      <span className="font-bold text-gray-950">{value || "-"}</span>
    </div>
  );
}

export default Cart;
