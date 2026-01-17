import React from 'react';
import axios from 'axios';
import { fetchAuthSession } from 'aws-amplify/auth';

const SubscribeButton = () => {
  const handleSubscribe = async () => {
    try {
      console.log("🔄 Fetching credentials...");
      
      // 1. Get the current session token manually
      const session = await fetchAuthSession();
      const token = session.tokens?.idToken?.toString();

      if (!token) {
        alert("Session expired. Please sign in again.");
        return;
      }

      console.log("💳 Initiating Stripe Checkout...");

      // 2. Send the Request with the Token in the Header
      const response = await axios.post('/api/checkout', {}, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      // 3. Redirect to Stripe
      if (response.data.url) {
        window.location.href = response.data.url;
      } else {
        console.error("No URL returned:", response.data);
        alert("Error: No checkout URL returned.");
      }

    } catch (error) {
      console.error("Checkout failed:", error);
      // Check if it's a 401 (Unauthorized)
      if (error.response && error.response.status === 401) {
         alert("Authentication failed. Try signing out and back in.");
      } else {
         alert("Something went wrong with the subscription process.");
      }
    }
  };

  return (
    <button
      onClick={handleSubscribe}
      className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold py-2 px-6 rounded-full shadow-lg transform transition hover:scale-105 flex items-center gap-2"
    >
      <span>💎</span> Upgrade to Premium
    </button>
  );
};

export default SubscribeButton;