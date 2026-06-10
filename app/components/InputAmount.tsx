import { Minus, Plus } from "lucide-react";

export default function InputAmount({
  amount,
  setAmount,
}: {
  amount: number;
  setAmount: React.Dispatch<React.SetStateAction<number>>;
}) {
  const decreaseAmount = () => {
    if (amount <= 1) return;

    setAmount(amount - 1);
  };

  return (
    <>
      <div className="join">
        <button className="btn join-item" type="button" onClick={() => setAmount(amount + 1)}>
          <Plus className="size-4" />
        </button>

        <input
          type="text"
          className="border-base-300 max-w-12 border-y text-center"
          readOnly={true}
          value={amount}
        />

        <button className="btn join-item" type="button" onClick={decreaseAmount}>
          <Minus className="size-4" />
        </button>
      </div>
    </>
  );
}
