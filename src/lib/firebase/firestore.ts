import {
  collection,
  getDocs,
  doc,
  addDoc,
  updateDoc,
  serverTimestamp,
  orderBy,
  query,
  type Timestamp,
} from 'firebase/firestore';
import { db } from './config';
import type { Idea, IdeaStatus } from '../types';

const IDEAS_COLLECTION = 'ideas';

type FirestoreIdea = Omit<Idea, 'id' | 'createdAt'> & {
  createdAt: Timestamp;
};

const missingConfigError = 'Firebase is not configured correctly. Please check your environment variables.';

// Function to fetch all ideas from Firestore
export async function getIdeas(): Promise<Idea[]> {
  // Gracefully handle missing Firebase config
  if (!db) {
    // We don't log an error here, because this is called on page load
    // and would show an error to the user before they've had a chance
    // to configure Firebase. The config file already logs a warning.
    return [];
  }

  try {
    const ideasCollection = collection(db, IDEAS_COLLECTION);
    const q = query(ideasCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map((doc) => {
      const data = doc.data() as FirestoreIdea;
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt.toDate().toISOString(),
      };
    });
  } catch (error) {
    console.error("Error fetching ideas from Firestore:", error);
    // In a real app, you'd want more robust error handling.
    // For this scaffold, we'll return an empty array on failure.
    return [];
  }
}

// Function to add a new idea to Firestore
export async function addIdea(
  idea: Omit<Idea, 'id' | 'createdAt' | 'status'>
) {
  // Gracefully handle missing Firebase config
  if (!db) {
    return { success: false, error: missingConfigError };
  }

  try {
    const docRef = await addDoc(collection(db, IDEAS_COLLECTION), {
      ...idea,
      status: 'Triage',
      createdAt: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding document: ', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to add idea.';
    return { success: false, error: errorMessage };
  }
}

// Function to update an existing idea in Firestore
export async function updateIdea(
  id: string,
  data: { title: string; summary: string; status: IdeaStatus }
) {
  // Gracefully handle missing Firebase config
  if (!db) {
    return { success: false, error: missingConfigError };
  }
  
  try {
    const ideaDoc = doc(db, IDEAS_COLLECTION, id);
    await updateDoc(ideaDoc, data);
    return { success: true };
  } catch (error) {
    console.error('Error updating document: ', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to update idea.';
    return { success: false, error: errorMessage };
  }
}
