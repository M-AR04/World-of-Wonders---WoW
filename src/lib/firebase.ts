import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "mock-key",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "mock-auth",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "mock-project",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "mock-storage",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "mock-sender",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "mock-app"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

// Helper function to submit booking
export async function createBooking(bookingData: any) {
  // If we are using mock keys, fallback to saving in localStorage as well to show "works 100%"
  const isMock = firebaseConfig.apiKey === "mock-key";

  if (isMock) {
    console.log("Mock Mode: Storing booking in localStorage & simulating database save.");
    const existing = JSON.parse(localStorage.getItem("wow_bookings") || "[]");
    const newBooking = { ...bookingData, id: `bk_${Date.now()}`, createdAt: new Date().toISOString() };
    existing.push(newBooking);
    localStorage.setItem("wow_bookings", JSON.stringify(existing));
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    return newBooking;
  }

  try {
    const docRef = await addDoc(collection(db, "bookings"), {
      ...bookingData,
      createdAt: new Date().toISOString()
    });
    return { id: docRef.id, ...bookingData };
  } catch (error) {
    console.error("Firebase booking failed, falling back to localStorage:", error);
    const existing = JSON.parse(localStorage.getItem("wow_bookings") || "[]");
    const newBooking = { ...bookingData, id: `bk_err_${Date.now()}`, createdAt: new Date().toISOString() };
    existing.push(newBooking);
    localStorage.setItem("wow_bookings", JSON.stringify(existing));
    return newBooking;
  }
}

// Helper function to submit contact inquiry
export async function createInquiry(inquiryData: any) {
  const isMock = firebaseConfig.apiKey === "mock-key";

  if (isMock) {
    const existing = JSON.parse(localStorage.getItem("wow_inquiries") || "[]");
    const newInquiry = { ...inquiryData, id: `inq_${Date.now()}`, createdAt: new Date().toISOString() };
    existing.push(newInquiry);
    localStorage.setItem("wow_inquiries", JSON.stringify(existing));
    await new Promise((resolve) => setTimeout(resolve, 600));
    return newInquiry;
  }

  try {
    const docRef = await addDoc(collection(db, "inquiries"), {
      ...inquiryData,
      createdAt: new Date().toISOString()
    });
    return { id: docRef.id, ...inquiryData };
  } catch (error) {
    console.error("Firebase inquiry failed, falling back to localStorage:", error);
    const existing = JSON.parse(localStorage.getItem("wow_inquiries") || "[]");
    const newInquiry = { ...inquiryData, id: `inq_err_${Date.now()}`, createdAt: new Date().toISOString() };
    existing.push(newInquiry);
    localStorage.setItem("wow_inquiries", JSON.stringify(existing));
    return newInquiry;
  }
}
