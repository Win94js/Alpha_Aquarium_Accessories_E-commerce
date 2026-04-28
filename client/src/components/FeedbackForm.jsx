import { useState } from "react";
import { X, Send } from "lucide-react";
import { useFeedback } from "../context/FeedbackContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function FeedbackForm({ type, productId, orderId, onClose }) {
  const { addFeedback } = useFeedback();
  const { currentUser } = useAuth();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("");

  const productCategories = [
    "Price Issue",
    "Missing Information",
    "Incorrect Specifications",
    "Product Quality",
    "Description Mismatch",
    "Other"
  ];

  const orderCategories = [
    "Delivery Delay",
    "Order Not Received",
    "Wrong Item",
    "Damaged Item",
    "Cancellation Request",
    "Other"
  ];

  const categories = type === "product" ? productCategories : orderCategories;

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!currentUser) {
      alert("Please log in to submit feedback");
      return;
    }

    if (!subject.trim() || !message.trim() || !category) {
      alert("Please fill in all fields");
      return;
    }

    try {
      await addFeedback({
        type,
        productId,
        orderId,
        userId: currentUser.id.toString(),
        userName: currentUser.name,
        subject,
        message,
        category
      });

      alert("Feedback submitted successfully!");
      onClose();
    } catch (err) {
      alert(err.message || "Failed to submit feedback");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white">
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white p-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Submit {type === "product" ? "Product" : "Order"} Feedback
          </h2>
          <button onClick={onClose} className="text-gray-400 transition-colors hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Category *</label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Subject *</label>
            <input
              type="text"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="Brief description of your feedback"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Message *</label>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Please provide detailed information about your feedback..."
              rows={6}
              className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
              required
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-6 py-2 text-gray-700 transition-colors hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-cyan-600 px-6 py-2 text-white transition-colors hover:bg-cyan-700"
            >
              <Send className="h-4 w-4" />
              Submit Feedback
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
