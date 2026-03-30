import { DateTime } from "luxon";
import { BaseModel } from "./base";
import { getFirestore, getDocs, collection, query, orderBy, or, where, and, Timestamp } from 'firebase/firestore';

export class TodoModel extends BaseModel {
    static tableName = 'to_dos';

    static getAll(filters: any = {}) {
        return getDocs(query(
            collection(this.db, 'to_dos'),
            and(
                or(
                    filters.dtId == 'w' ?  and(
                        // Don't ignore historic undone tasks
                        where('dt_from', '<=',  Timestamp.fromDate(DateTime.fromMillis(filters.dt).toUTC().plus({ days: 7 }).toJSDate())),
                    ) : this.getDateRangeQuery('dt_from', filters),
                    where('dt_from', '==', null), 
                ),
                where('uid', '==', filters.uid)
            ),
            orderBy('done', 'asc'),
            orderBy('dt_updated', 'desc')
        ))
    }

    static getArchived(filters: any = {}) {
        return getDocs(query(
            collection(this.db, 'to_dos'),
            where('done', '==', true),
            where('uid', '==', filters.uid),
            orderBy('dt_updated', 'desc')
        ))
    }

    static updateOrCreate(id: string, data: any) {
        // Todo: Add custom field updates
        return super.updateOrCreate(id, data)
    }
}