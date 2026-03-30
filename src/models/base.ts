import { getFirestore, setDoc, addDoc, deleteDoc, doc, collection, getDoc, and, where, Timestamp } from 'firebase/firestore';
import { firebaseApp } from '../config/env';
import { DateTime } from 'luxon';

export class BaseModel {
    static tableName = '';
    static db = getFirestore(firebaseApp);

    static getDateRangeQuery = (fieldName: string, filters: any) => {
        const UTCDate = DateTime.fromMillis(filters.dt).toUTC();
        return filters.dtId == 't' ? and(
            where(fieldName, '>=', Timestamp.fromDate(UTCDate.minus({ hour: 1 }).toJSDate())),
            where(fieldName, '<=', Timestamp.fromDate(UTCDate.endOf('day').toJSDate()))
        ) : and(
            where(fieldName, '>=', Timestamp.fromDate(UTCDate.minus({ hour: 1 }).toJSDate())),
            where(fieldName, '<=', Timestamp.fromDate(UTCDate.plus({ days: 7 }).toUTC().toJSDate()))
        );
    }

    static get(id: string) {
        return getDoc(doc(this.db, this.tableName, id));
    }

    static updateOrCreate(id: string | null, data: any) {
        return (id ? 
            setDoc(doc(this.db, this.tableName, id), data) : 
            addDoc(collection(this.db, this.tableName), data)
        )
    }

    static delete(id: string) {
        return deleteDoc(doc(this.db, this.tableName, id));
    }
}