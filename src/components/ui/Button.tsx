"use client";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
};

export function Button({ children, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="
        px-6 py-3
        bg-white text-black
        font-semibold
        rounded-lg
        hover:bg-gray-200
        transition
      "
    >
      {children}
    </button>
  );
}