import { createContext, useContext, useEffect, useState } from "react";
import { apiClient } from "../modules/apiClient.js";
import { mapFeedbackFromApi } from "../modules/dataMappers.js";
import { useAuth } from "./AuthContext.jsx";

const FeedbackContext = createContext(undefined);

export function FeedbackProvider({ children }) {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { currentUser } = useAuth();

  const loadFeedbacks = async () => {
    if (!currentUser) {
      setFeedbacks([]);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await apiClient("/api/v1/feedback");
      const list = Array.isArray(data.feedback)
        ? data.feedback.map(mapFeedbackFromApi)
        : [];
      setFeedbacks(list);
    } catch (err) {
      setError(err.message || "Failed to load feedback");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeedbacks();
  }, [currentUser?.id]);

  const addFeedback = async (feedbackData) => {
    const payload = {
      orderId: feedbackData.orderId || null,
      productId: feedbackData.productId || null,
      title: feedbackData.subject,
      description: feedbackData.message,
      category: feedbackData.category
    };
    await apiClient("/api/v1/feedback", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    await loadFeedbacks();
  };

  const replyToFeedback = async (feedbackId, reply) => {
    await apiClient(`/api/v1/feedback/${feedbackId}/response`, {
      method: "POST",
      body: JSON.stringify({ response: reply })
    });
    await loadFeedbacks();
  };

  const updateFeedbackStatus = async (feedbackId, status) => {
    await apiClient(`/api/v1/feedback/${feedbackId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status })
    });
    await loadFeedbacks();
  };

  const getProductFeedbacks = (productId) => {
    return feedbacks.filter((f) => f.type === "product" && f.productId === productId);
  };

  const getOrderFeedbacks = (orderId) => {
    return feedbacks.filter((f) => f.type === "order" && f.orderId === orderId);
  };

  const getUserFeedbacks = (userId) => {
    return feedbacks.filter((f) => f.userId === userId);
  };

  return (
    <FeedbackContext.Provider
      value={{
        feedbacks,
        addFeedback,
        replyToFeedback,
        updateFeedbackStatus,
        getProductFeedbacks,
        getOrderFeedbacks,
        getUserFeedbacks,
        loading,
        error,
        reload: loadFeedbacks
      }}
    >
      {children}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const context = useContext(FeedbackContext);
  if (!context) {
    throw new Error("useFeedback must be used within FeedbackProvider");
  }
  return context;
}
