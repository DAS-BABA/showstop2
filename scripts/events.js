import { 
  db, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  Timestamp,
  orderBy,
  limit
} from './firebase.js';
import { doc, updateDoc, increment, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

export async function addEvent(eventData) {
  try {
    // Convert date to Firestore Timestamp
    eventData.date = Timestamp.fromDate(new Date(eventData.date));
    eventData.createdAt = Timestamp.now();
    eventData.updatedAt = Timestamp.now();

    const docRef = await addDoc(collection(db, "events"), eventData);
    return docRef.id;
  } catch (error) {
    console.error("Error adding event:", error);
    throw error;
  }
}

export async function getUpcomingEvents() {
  try {
    const now = Timestamp.now();
    const q = query(
      collection(db, "events"),
      where("date", ">=", now),
      orderBy("date", "asc")
    );
    
    const querySnapshot = await getDocs(q);
    const events = [];
    
    querySnapshot.forEach(doc => {
      const data = doc.data();
      events.push({
        id: doc.id,
        name: data.name,
        date: data.date.toDate(),
        location: data.location,
        description: data.description,
        price: data.price,
        seats: data.seats,
        imageURL: data.imageURL,
        creatorId: data.creatorId,
        creatorName: data.creatorName,
        createdAt: data.createdAt?.toDate()
      });
    });
    
    return events;
  } catch (error) {
    console.error("Error getting events:", error);
    throw error;
  }
}

export async function getUserEvents(userId) {
  try {
    const now = Timestamp.now();
    const q = query(
      collection(db, "events"),
      where("creatorId", "==", userId),
      where("date", ">=", now),
      orderBy("date", "asc")
    );
    
    const querySnapshot = await getDocs(q);
    const events = [];
    
    querySnapshot.forEach(doc => {
      const data = doc.data();
      events.push({
        id: doc.id,
        name: data.name,
        date: data.date.toDate(),
        location: data.location,
        description: data.description,
        price: data.price,
        seats: data.seats,
        imageURL: data.imageURL,
        createdAt: data.createdAt?.toDate()
      });
    });
    
    return events;
  } catch (error) {
    console.error("Error getting user events:", error);
    throw error;
  }
}

export async function getAllEvents() {
  try {
    const q = query(
      collection(db, "events"),
      orderBy("date", "asc")
    );
    
    const querySnapshot = await getDocs(q);
    const events = [];
    
    querySnapshot.forEach(doc => {
      const data = doc.data();
      events.push({
        id: doc.id,
        name: data.name,
        date: data.date.toDate(),
        location: data.location,
        description: data.description,
        price: data.price,
        seats: data.seats,
        imageURL: data.imageURL,
        creatorId: data.creatorId,
        creatorName: data.creatorName,
        createdAt: data.createdAt?.toDate()
      });
    });
    
    return events;
  } catch (error) {
    console.error("Error getting all events:", error);
    throw error;
  }
}

export async function searchEvents(searchTerm) {
  try {
    const events = await getAllEvents();
    const filteredEvents = events.filter(event => 
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return filteredEvents;
  } catch (error) {
    console.error("Error searching events:", error);
    throw error;
  }
}

export async function bookEvent(eventId, user) {
  try {
    // Decrement seats atomically
    const eventRef = doc(db, "events", eventId);
    await updateDoc(eventRef, {
      seats: increment(-1),
      updatedAt: Timestamp.now()
    });
    // Record booking in a 'bookings' collection
    await addDoc(collection(db, "bookings"), {
      eventId,
      userId: user.uid,
      userName: user.name,
      userEmail: user.email,
      bookedAt: Timestamp.now()
    });
    return true;
  } catch (error) {
    console.error("Error booking event:", error);
    throw error;
  }
}

// Fetch the ticket email for a user
export async function getTicketEmail(userId) {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (userDoc.exists() && userDoc.data().ticketEmail) {
      return userDoc.data().ticketEmail;
    }
    return null;
  } catch (err) {
    console.error('Error fetching ticket email:', err);
    return null;
  }
}