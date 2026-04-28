import { useState } from "react";
import { useFeedback } from "../../context/FeedbackContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { MessageSquare, Send, CheckCircle, Clock, AlertCircle, Package, ShoppingCart } from "lucide-react";

export default function AdminFeedbackPage() {
  const { feedbacks, replyToFeedback, updateFeedbackStatus, loading, error } = useFeedback();
  const { currentUser } = useAuth();
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");

  const filteredFeedbacks = feedbacks.filter((feedback) => {
    if (filterStatus !== "all" && feedback.status !== filterStatus) return false;
    if (filterType !== "all" && feedback.type !== filterType) return false;
    return true;
  });

  const handleReply = async (feedbackId) => {
    if (!replyMessage.trim()) {
      alert("Please enter a reply message");
      return;
    }

    if (!currentUser) {
      alert("You must be logged in to reply");
      return;
    }

    await replyToFeedback(feedbackId, replyMessage);
    setReplyMessage("");
    setSelectedFeedback(null);
    alert("Reply sent successfully!");
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "reviewed":
        return <MessageSquare className="h-4 w-4" />;
      case "resolved":
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "reviewed":
        return "bg-blue-100 text-blue-700";
      case "resolved":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Feedback Management</h1>
        <div className="flex gap-3">
          <select
            value={filterType}
            onChange={(event) => setFilterType(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
          >
            <option value="all">All Types</option>
            <option value="product">Product Feedback</option>
            <option value="order">Order Feedback</option>
          </select>
          <select
            value={filterStatus}
            onChange={(event) => setFilterStatus(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white">
        {error && (
          <div className="border-b border-gray-200 bg-red-50 px-6 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {filteredFeedbacks.length === 0 ? (
          <div className="py-12 text-center">
            <MessageSquare className="mx-auto mb-3 h-12 w-12 text-gray-400" />
            <p className="text-gray-600">No feedback found</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredFeedbacks.map((feedback) => (
              <div key={feedback.id} className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-3">
                      {feedback.type === "product" ? (
                        <Package className="h-5 w-5 text-cyan-600" />
                      ) : (
                        <ShoppingCart className="h-5 w-5 text-blue-600" />
                      )}
                      <h3 className="text-lg font-semibold text-gray-900">{feedback.subject}</h3>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(feedback.status)}`}>
                        {getStatusIcon(feedback.status)}
                        {feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1)}
                      </span>
                    </div>
                    <div className="mb-3 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <span className="font-medium">{feedback.userName}</span>
                      <span>-</span>
                      <span>{feedback.category}</span>
                      <span>-</span>
                      <span>{formatDate(feedback.createdAt)}</span>
                      {feedback.productId && (
                        <>
                          <span>-</span>
                          <span>Product ID: {feedback.productId}</span>
                        </>
                      )}
                      {feedback.orderId && (
                        <>
                          <span>-</span>
                          <span>Order #{feedback.orderId}</span>
                        </>
                      )}
                    </div>
                    <p className="mb-4 rounded-lg bg-gray-50 p-4 text-gray-700">{feedback.message}</p>

                    {feedback.adminReply && (
                      <div className="mb-4 rounded-lg border border-cyan-200 bg-cyan-50 p-4">
                        <div className="mb-2 flex items-center gap-2">
                          <MessageSquare className="h-4 w-4 text-cyan-600" />
                          <span className="text-sm font-medium text-cyan-900">
                            Admin Reply by {feedback.adminReply.repliedBy}
                          </span>
                          <span className="text-xs text-cyan-600">- {formatDate(feedback.adminReply.repliedAt)}</span>
                        </div>
                        <p className="text-gray-700">{feedback.adminReply.message}</p>
                      </div>
                    )}

                    {selectedFeedback === feedback.id ? (
                      <div className="space-y-3">
                        <textarea
                          value={replyMessage}
                          onChange={(event) => setReplyMessage(event.target.value)}
                          placeholder="Write your reply to the customer..."
                          rows={4}
                          className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-cyan-500"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleReply(feedback.id)}
                            className="flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-white transition-colors hover:bg-cyan-700"
                          >
                            <Send className="h-4 w-4" />
                            Send Reply
                          </button>
                          <button
                            onClick={() => {
                              setSelectedFeedback(null);
                              setReplyMessage("");
                            }}
                            className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-50"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        {!feedback.adminReply && (
                          <button
                            onClick={() => setSelectedFeedback(feedback.id)}
                            className="flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-white transition-colors hover:bg-cyan-700"
                          >
                            <MessageSquare className="h-4 w-4" />
                            Reply
                          </button>
                        )}
                        {feedback.status === "pending" && (
                          <button
                            onClick={() => updateFeedbackStatus(feedback.id, "reviewed")}
                            className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-50"
                          >
                            Mark as Reviewed
                          </button>
                        )}
                        {feedback.status === "reviewed" && (
                          <button
                            onClick={() => updateFeedbackStatus(feedback.id, "resolved")}
                            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white transition-colors hover:bg-green-700"
                          >
                            <CheckCircle className="h-4 w-4" />
                            Mark as Resolved
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
