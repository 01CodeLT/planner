import React, { useContext, useEffect, useRef } from 'react';
import { IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonNote, IonItem, IonIcon, IonTextarea } from '@ionic/react';
import { checkmarkCircle } from 'ionicons/icons';
import { DateTime } from 'luxon';
import { AuthContext } from '../../providers/AuthGuard';

import { SharedContext } from '../../providers/Shared';
import { TodoModel } from '../../models/to_do';
import { Timestamp } from 'firebase/firestore';

export interface TodoItem {
    uid: string,
    title: string,
    notes: string,
    done: boolean,
    dt_from?: Timestamp|null,
    dt_recur?: any,
    // dt_recur?: boolean | {
    //     interval: number,
    //     term: string,
    // };
    dt_updated?: string
}

export const TodoItemComponent = ({id = null, item, onChange}: { id?: string; item: TodoItem; onChange?: any }) => {

    const { user } = useContext(AuthContext);
    const { toast } = useContext(SharedContext);

    const setProperty = (prop: keyof TodoItem, value: any) => {
        if(onChange instanceof Function) {
            // Create updated item
            const updatedItem = { 
                ...item, 
                [prop]: value,
                ['uid']: user.uid,
                ['dt_updated']: DateTime.now().toISO()
            }

            // Validation
            if(updatedItem.title == '' && id) { toast('Item must have title'); return; }
            if(updatedItem.title == '') {  return; }

            // Store in firebase
            TodoModel.updateOrCreate(id, updatedItem).then((docRef: any) => {
                // Emit change
                onChange({ id: docRef?.id || id, data: updatedItem });
            }).catch((error) => {
                // Handle error
                console.log(error);
                toast('Failed to add to-do!');
            });
        }
    }

    const setDone = () => {
        // Set done
        setProperty('done', !item.done);

        // Recurs?
        if(item.dt_recur !== false) {
            // Create recurrent todo
            const updatedItem = { 
                ...item, 
                ['dt_from']: Timestamp.fromDate(
                    DateTime.fromMillis(item.dt_from.toMillis()).plus({ 
                        [item.dt_recur.term]: item.dt_recur.interval 
                    }).toJSDate()
                ),
                ['dt_updated']: DateTime.now().toISO()
            }

            // Persist
            TodoModel.updateOrCreate(null, updatedItem).then((docRef) => {
                // Emit change
                console.log(docRef);
                onChange({ id: id, data: updatedItem });
            }).catch((error) => {
                // Handle error
                console.log(error);
                toast('Failed to add recurrent to-do!');
            });
        }
    }

    const deleteItem = () => {
        if(id) {
            TodoModel.delete(id).then(() => {
                onChange(null);
            }).catch((error) => {
                console.log(error);
                toast('Failed to delete to-do!');
            });
        }
    }

    return (
        <IonItemSliding onIonDrag={(e) => { if(e.detail.ratio > 1.5) { e.target.close(); setDone(); } }}>
            <IonItemOptions side="start">
                <IonItemOption onClick={() => { deleteItem() }} color="danger">Delete</IonItemOption>
            </IonItemOptions>

            <IonItem className={(item.done == true ? 'done' : '')}>
                <div className='fields'>
                    <IonTextarea
                        onBlur={(e) => { setProperty('title', e.currentTarget.textContent); }} 
                        className="title" value={item.title} autoGrow={true} />
                    <IonNote>
                        <IonTextarea 
                            onBlur={(e) => { setProperty('notes', e.currentTarget.textContent); }}  
                            placeholder='Add notes here' rows={1}
                            className="notes" value={item.notes} autoGrow={true} />
                    </IonNote>
                </div>
                <IonIcon 
                    onClick={() => { setDone() }} 
                    icon={checkmarkCircle} size="large" color={item.done == true ? 'secondary' : 'light'}></IonIcon>
            </IonItem>

            <IonItemOptions side="end">
                <IonItemOption routerLink={'/edit/todo/' + id} color="secondary">Edit</IonItemOption>
                <IonItemOption onClick={() => { setDone() }} color="primary" expandable>
                    { item.done == true ? 'Undo' : 'Done' }
                </IonItemOption>
            </IonItemOptions>
        </IonItemSliding>
    )
}