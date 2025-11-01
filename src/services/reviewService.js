// src/services/reviewService.js
import { db, auth } from './firebase';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot
} from 'firebase/firestore';

const validateReview = (data) => {
  if (!data.itemId || !data.itemType || !data.rating || !data.comment)
    throw new Error('Missing required fields: itemId, itemType, rating, comment');
  if (typeof data.rating !== 'number' || data.rating < 1 || data.rating > 5)
    throw new Error('Rating must be a number between 1 and 5');
  if (typeof data.comment !== 'string' || !data.comment.trim())
    throw new Error('Comment must be a non-empty string');
};

export const addReview = async (reviewData) => {
  if (!auth.currentUser) throw new Error('User not logged in');
  validateReview(reviewData);
  return await addDoc(collection(db, 'reviews'), {
    userId: auth.currentUser.uid,
    itemId: String(reviewData.itemId), // ✅ Always save as STRING
    itemType: reviewData.itemType,
    rating: reviewData.rating,
    comment: reviewData.comment.trim(),
    timestamp: new Date()
  });
};

export const updateReview = async (id, updatedData) => {
  if (!auth.currentUser) throw new Error('User not logged in');
  validateReview(updatedData);
  await updateDoc(doc(db, 'reviews', id), {
    itemId: String(updatedData.itemId),
    itemType: updatedData.itemType,
    rating: updatedData.rating,
    comment: updatedData.comment.trim(),
    timestamp: new Date()
  });
};

export const deleteReview = async (id) => {
  if (!auth.currentUser) throw new Error('User not logged in');
  await deleteDoc(doc(db, 'reviews', id));
};

export const getReviewsByItemId = (itemId, callback) => {
  // ✅ Always query by STRING
  const idAsString = String(itemId);
  const q = query(
    collection(db, 'reviews'),
    where('itemId', '==', idAsString),
    orderBy('timestamp', 'desc')
  );
  return onSnapshot(q, (snapshot) => {
    const reviews = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(reviews);
  });
};

export const getUserReviews = (callback) => {
  if (!auth.currentUser) {
    callback([]);
    return () => {};
  }
  const q = query(
    collection(db, 'reviews'),
    where('userId', '==', auth.currentUser.uid),
    orderBy('timestamp', 'desc')
  );
  return onSnapshot(q, (snapshot) => {
    const reviews = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(reviews);
  });
};