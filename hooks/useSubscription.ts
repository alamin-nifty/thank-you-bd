import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

export interface Subscription {
  id: string;
  packageId: string;
  packageName: string;
  purchaseDate: string;
  expiryDate: string;
  isActive: boolean;
  duration: number; // in days
  renewalPrice?: number;
}

interface SubscriptionState {
  subscription: Subscription | null;
  isLoading: boolean;
  hasSubscription: boolean;
}

export const useSubscription = () => {
  const [subscriptionState, setSubscriptionState] =
    useState<SubscriptionState>({
      subscription: null,
      isLoading: true,
      hasSubscription: false,
    });

  useEffect(() => {
    loadSubscriptionFromStorage();
  }, []);

  const loadSubscriptionFromStorage = async () => {
    try {
      const subscriptionData = await AsyncStorage.getItem("subscription");
      if (subscriptionData) {
        const subscription: Subscription = JSON.parse(subscriptionData);
        // Check if subscription is still active
        const isActive =
          new Date(subscription.expiryDate) > new Date() &&
          subscription.isActive;

        setSubscriptionState({
          subscription: { ...subscription, isActive },
          isLoading: false,
          hasSubscription: isActive,
        });
      } else {
        setSubscriptionState({
          subscription: null,
          isLoading: false,
          hasSubscription: false,
        });
      }
    } catch (error) {
      console.error("Error loading subscription from storage:", error);
      setSubscriptionState({
        subscription: null,
        isLoading: false,
        hasSubscription: false,
      });
    }
  };

  const saveSubscriptionToStorage = async (subscription: Subscription) => {
    try {
      await AsyncStorage.setItem("subscription", JSON.stringify(subscription));
      setSubscriptionState({
        subscription,
        isLoading: false,
        hasSubscription: true,
      });
    } catch (error) {
      console.error("Error saving subscription to storage:", error);
    }
  };

  const purchaseSubscription = async (
    packageId: string,
    packageName: string,
    durationDays: number,
    price: number
  ): Promise<{ success: boolean; subscription?: Subscription; error?: string }> => {
    try {
      const now = new Date();
      const expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + durationDays);

      const subscription: Subscription = {
        id: `sub_${Date.now()}`,
        packageId,
        packageName,
        purchaseDate: now.toISOString(),
        expiryDate: expiryDate.toISOString(),
        isActive: true,
        duration: durationDays,
        renewalPrice: 199, // Default renewal price from PRD
      };

      await saveSubscriptionToStorage(subscription);
      return { success: true, subscription };
    } catch (error) {
      console.error("Purchase subscription error:", error);
      return {
        success: false,
        error: "Failed to purchase subscription",
      };
    }
  };

  const cancelSubscription = async () => {
    try {
      await AsyncStorage.removeItem("subscription");
      setSubscriptionState({
        subscription: null,
        isLoading: false,
        hasSubscription: false,
      });
    } catch (error) {
      console.error("Error canceling subscription:", error);
    }
  };

  return {
    ...subscriptionState,
    purchaseSubscription,
    cancelSubscription,
    refreshSubscription: loadSubscriptionFromStorage,
  };
};















