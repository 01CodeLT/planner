import { getFirestore, setDoc, addDoc, deleteDoc, doc, collection, getDoc, and, where, Timestamp } from 'firebase/firestore';
import { firebaseApp } from '../config/env';
import { BaseModel } from "./base";

export class UserSetting extends BaseModel {
    static tableName = 'user_settings';

    static store(
        { user, type, id, data } : 
        { user: string, type: string, id?: string, data: any }
    ) {
        return setDoc(doc(
            this.db, 
            this.tableName, 
            user, 
            type,
            id
        ), data);
    }
}