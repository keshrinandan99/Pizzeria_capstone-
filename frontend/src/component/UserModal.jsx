import { X } from "lucide-react";

function UserModal({ onSubmit, onCancel }) {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    onSubmit({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      city: formData.get("city"),
      pincode: formData.get("pincode"),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-lg bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-xl font-bold text-gray-900">Delivery Details</h2>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="text-gray-500 hover:text-gray-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <input
            name="name"
            type="text"
            placeholder="Full name"
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              name="email"
              type="email"
              placeholder="Email address"
              required
              className="w-full rounded-md border border-gray-300 px-3 py-2 mt-3"
            />

            <input
              name="phone"
              type="tel"
              placeholder="Phone number"
              required
              className="w-full rounded-md border border-gray-300 px-3 py-2 mt-3"
            />
          </div>

          <textarea
            name="address"
            placeholder="Delivery address"
            required
            rows="3"
            className="w-full rounded-md border border-gray-300 px-3 py-2"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              name="city"
              type="text"
              placeholder="City"
              required
              className="w-full rounded-md border border-gray-300 px-3 py-2"
            />

            <input
              name="pincode"
              type="text"
              placeholder="Pincode"
              required
              pattern="[0-9]{6}"
              className="w-full rounded-md border border-gray-300 px-3 py-2"
            />
          </div>

          <div className="flex justify-end gap-3 border-t pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-md bg-gray-200 px-4 py-2 font-semibold text-gray-800 hover:bg-gray-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-md bg-amber-400 px-4 py-2 font-semibold text-gray-900 hover:bg-amber-500"
            >
              Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UserModal;