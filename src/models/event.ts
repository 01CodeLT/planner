import { DateTime } from "luxon";
import { BaseModel } from "./base";
import { getFirestore, getDocs, collection, query, orderBy, where, and, Timestamp } from 'firebase/firestore';

export class EventModel extends BaseModel {
    static tableName = 'events';

    static getAll(filters: any = {}) {
        return getDocs(query(
            collection(this.db, 'events'),
            and(
                this.getDateRangeQuery('dt', filters),
                where('uid', '==', filters.uid)
            ),
            orderBy('dt', 'asc')
        ))
    }

    static getArchived(filters: any = {}) {
        return getDocs(query(
            collection(this.db, 'events'),
            where('dt', '<=', Timestamp.fromDate(DateTime.now().minus({ hour: 1 }).toJSDate())),
            where('uid', '==', filters.uid),
            orderBy('dt', 'asc')
        ))
    }
}