import { useState } from "react";
import ConfirmationModal from "../components/ConfirmationModal";

function Tickets() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    adultTickets: 0,
    childTickets: 0,
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name.includes("Tickets") ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
    setShowConfirmation(true);
    // TODO: send formData to your backend / payment provider
  };

  const adultPrice = 15;
  const childPrice = 8;

  const total =
    formData.adultTickets * adultPrice + formData.childTickets * childPrice;

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 bg-earth text-white px-6 py-32">
      {/* heading block - */}
      <div className="max-w-md text-center lg:text-left">
        <h1 className="font-kavoon text-3xl lg:text-4xl leading-tight text-background">
          Your day among the wild starts here
        </h1>
        <p className="mt-4 text-background/70 text-base leading-relaxed">
          Book your visit and get up close with over 200 species, from towering
          giraffes to the smallest tree frogs. Gates open daily at 9am.
        </p>
      </div>

      {/* form */}
      <form
        onSubmit={handleSubmit}
        className="border rounded bg-primary flex flex-col gap-4 p-6 w-full max-w-sm"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            className="border rounded p-2"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            className="border rounded p-2"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="adultTickets">Adult Ticket</label>
          <input
            type="number"
            id="adultTickets"
            name="adultTickets"
            className="border rounded p-2"
            min={0}
            value={formData.adultTickets}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="childTickets">Children Ticket</label>
          <input
            type="number"
            id="childTickets"
            name="childTickets"
            className="border rounded p-2"
            min={0}
            value={formData.childTickets}
            onChange={handleChange}
          />
        </div>

        <p className="text-sm text-white/80">Total: €{total}</p>

        <button
          type="submit"
          disabled={total === 0}
          className={`p-3 rounded-full transition-colors duration-300 ${
            total
              ? "bg-accent hover:bg-accent/90 cursor-pointer"
              : "bg-zinc-500 cursor-not-allowed"
          }`}
        >
          {total ? "Pay" : "Select a Ticket"}
        </button>
      </form>
      {showConfirmation ? (
        <ConfirmationModal
          name={formData.name}
          total={total}
          onClose={() => setShowConfirmation(false)}
        />
      ) : null}
    </section>
  );
}

export default Tickets;
