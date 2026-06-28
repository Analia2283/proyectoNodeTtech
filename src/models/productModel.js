//src/models/productModel.js
import db from "../config/firebase.js";
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

const productosCollection = collection(db, "products");

export const findAllModels = async () => {
  const snapshot = await getDocs(productosCollection);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const findByIdModel = async (id) => {
  const docRef = doc(db, "products", id);
  const snapshot = await getDoc(docRef);
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
};

export const createProductModel = async (data) => {
  const docRef = await addDoc(productosCollection, data);
  return { id: docRef.id, ...data };
};

export const updateProductModel = async (id, data) => {
  const docRef = doc(db, "products", id);
  const snapshot = await getDoc(docRef);
  //saco la foto
  if (!snapshot.exists()) {
    return null;
    
  }
  await updateDoc(docRef, data);
  return { id, ...data };
};

export const removeProductModel = async (id) => {
  const docRef = doc(db, "products", id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) {
    return null;
  }
  const deletedProduct = { id: snapshot.id, ...snapshot.data() };
  await deleteDoc(docRef);
  return deletedProduct;
};
