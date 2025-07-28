// firebase-db.js - Simple version that works like point_tracker.html

// Initialize Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js";
import { 
  getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy 
} from "https://www.gstatic.com/firebasejs/9.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5SLobxVAntNw96vJlW1fv4ZXXhl_uImo",
  authDomain: "deca-website-bbdde.firebaseapp.com",
  projectId: "deca-website-bbdde",
  storageBucket: "deca-website-bbdde.firebasestorage.app",
  messagingSenderId: "250384270438",
  appId: "1:250384270438:web:f56f1e484c6c155a7"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log('Firebase initialized successfully!');

// Universal Firebase Helper
window.FirebaseDB = {
  // MEMBERS FUNCTIONS
  async getMembers() {
    console.log('Getting members...');
    try {
      const snapshot = await getDocs(collection(db, "members"));
      const members = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      console.log('Members loaded:', members);
      return members;
    } catch (error) {
      console.error('Error getting members:', error);
      return [];
    }
  },

  async addMember(memberData) {
    console.log('Adding member:', memberData);
    try {
      const docRef = await addDoc(collection(db, "members"), {
        ...memberData,
        createdAt: new Date().toISOString()
      });
      console.log('Member added with ID:', docRef.id);
      return { id: docRef.id, ...memberData };
    } catch (error) {
      console.error('Error adding member:', error);
      throw error;
    }
  },

  async updateMember(id, updatedData) {
    try {
      const memberRef = doc(db, "members", id);
      await updateDoc(memberRef, updatedData);
      console.log("Member updated:", id);
    } catch (error) {
      console.error("Error updating member:", error);
      throw error;
    }
  },

  async deleteMember(id) {
    try {
      const memberRef = doc(db, "members", id);
      await deleteDoc(memberRef);
      console.log("Member deleted:", id);
    } catch (error) {
      console.error("Error deleting member:", error);
      throw error;
    }
  },

  // MINUTES FUNCTIONS
  async getMinutes() {
    console.log('Getting minutes...');
    try {
      const q = query(collection(db, "minutes"), orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      const minutes = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      console.log('Minutes loaded:', minutes);
      return minutes;
    } catch (error) {
      console.error('Error getting minutes:', error);
      return [];
    }
  },

  async addMinutes(minutesData) {
    console.log('Adding minutes:', minutesData);
    try {
      const docRef = await addDoc(collection(db, "minutes"), {
        ...minutesData,
        timestamp: new Date().toISOString()
      });
      console.log('Minutes added with ID:', docRef.id);
      return { id: docRef.id, ...minutesData };
    } catch (error) {
      console.error('Error adding minutes:', error);
      throw error;
    }
  },

  // POINTS FUNCTIONS
  async getPointsHistory() {
    console.log('Getting points history...');
    try {
      const q = query(collection(db, "attendance"), orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      const points = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      console.log('Points history loaded:', points);
      return points;
    } catch (error) {
      console.error('Error getting points history:', error);
      return [];
    }
  }
};

console.log('FirebaseDB is ready!');
window.firebaseReady = true;
window.dispatchEvent(new Event('firebaseReady'));
