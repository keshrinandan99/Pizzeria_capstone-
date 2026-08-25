import { X } from "lucide-react";
import { useState } from "react";
import { userSchema } from "../validation/userValidation";
import toast from "react-hot-toast";

function UserModal({ onSubmit, onCancel }) {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const data = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      pincode: formData.pincode.trim(),
    };

    const result = userSchema.safeParse(data);

    if (!result.success) {
     
      const flatErrors = result.error.flatten().fieldErrors;
      const formattedErrors = {};

      for (const key in flatErrors) {
        formattedErrors[key] = flatErrors[key][0];
      }

      setErrors(formattedErrors);
      toast.error("Please fix the validation errors");
      return;
    }

    setErrors({});
    onSubmit(result.data);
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
          <div>
            <input
              name="name"
              type="text"
              placeholder="Full name"
              value={formData.name}
              onChange={handleInputChange}
              className={`w-full rounded-md border px-3 py-2 ${
                errors.name ? "border-red-500 focus:outline-red-500" : "border-gray-300"
              }`}
            />
            {errors.name && (
              <p className="mt-2 text-sm font-medium text-red-600">{errors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <input
                name="email"
                type="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full rounded-md border px-3 py-2 ${
                  errors.email ? "border-red-500 focus:outline-red-500" : "border-gray-300"
                }`}
              />
              {errors.email && (
                <p className="mt-2 text-sm font-medium text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <input
                name="phone"
                type="tel"
                placeholder="Phone number"
                value={formData.phone}
                onChange={handleInputChange}
                maxLength="10"
                className={`w-full rounded-md border px-3 py-2 ${
                  errors.phone ? "border-red-500 focus:outline-red-500" : "border-gray-300"
                }`}
              />
              {errors.phone && (
                <p className="mt-2 text-sm font-medium text-red-600">{errors.phone}</p>
              )}
            </div>
          </div>

          <div>
            <textarea
              name="address"
              placeholder="Delivery address"
              value={formData.address}
              onChange={handleInputChange}
              rows="3"
              className={`w-full rounded-md border px-3 py-2 ${
                errors.address ? "border-red-500 focus:outline-red-500" : "border-gray-300"
              }`}
            />
            {errors.address && (
              <p className="mt-2 text-sm font-medium text-red-600">{errors.address}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <input
                name="city"
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={handleInputChange}
                className={`w-full rounded-md border px-3 py-2 ${
                  errors.city ? "border-red-500 focus:outline-red-500" : "border-gray-300"
                }`}
              />
              {errors.city && (
                <p className="mt-2 text-sm font-medium text-red-600">{errors.city}</p>
              )}
            </div>

            <div>
              <input
                name="pincode"
                type="text"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleInputChange}
                maxLength="6"
                className={`w-full rounded-md border px-3 py-2 ${
                  errors.pincode ? "border-red-500 focus:outline-red-500" : "border-gray-300"
                }`}
              />
              {errors.pincode && (
                <p className="mt-2 text-sm font-medium text-red-600">{errors.pincode}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t pt-4 mt-2">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-md bg-gray-200 px-4 py-2 font-semibold text-gray-800 hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-md bg-amber-400 px-4 py-2 font-semibold text-gray-900 hover:bg-amber-500 transition-colors"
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