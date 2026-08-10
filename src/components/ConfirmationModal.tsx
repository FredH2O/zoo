// components/ConfirmationModal.tsx
import { FaCheckCircle, FaTimes } from "react-icons/fa";

type ModalStatus = "success" | "error";

type ConfirmationModalProps = {
  onClose: () => void;
  name?: string;
  total: number;
  status?: ModalStatus;
};

function ConfirmationModal({
  onClose,
  name = "Guest",
  total,
  status,
}: ConfirmationModalProps) {
  const isError = status === "error";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
      <div className="relative bg-primary text-background rounded-2xl p-8 w-full max-w-sm text-center shadow-xl">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-background/60 hover:text-background transition-colors"
        >
          <FaTimes />
        </button>

        <FaCheckCircle className="text-accent text-4xl mx-auto mb-4" />

        <h2 className="font-kavoon text-xl mb-2">
          {isError ? "Something went wrong" : "Booking confirmed"}
        </h2>
        <p className="text-background/70 text-sm">
          Thanks, {name}! Your tickets are booked — total paid: €{total}.
        </p>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-full bg-accent py-2.5 text-sm font-medium text-heading hover:bg-accent/90 transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
}

export default ConfirmationModal;
