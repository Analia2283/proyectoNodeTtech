import db from "../config/firebase.js";
import { collection, getDocs, getDoc, doc, addDoc, deleteDoc, updateDoc } from "firebase/firestore";

const categoriesCollection = collection(db, "categories");

export const findAll = async () => {
    const snapshot = await getDocs(categoriesCollection);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const findById = async (id) => {
    const docRef = doc(db, "categories", id);
    const snapshot = await getDoc(docRef);
    return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
};

export const create = async (data) => {
    const docRef = await addDoc(categoriesCollection, data);
    return { id: docRef.id, ...data };
};

export const update = async (id, data) => {
    const docRef = doc(db, "categories", id);
    await updateDoc(docRef, data);
    return { id, ...data };
};

export const remove = async (id) => {
    const docRef = doc(db, "categories", id);
    await deleteDoc(docRef);
    return id;
};