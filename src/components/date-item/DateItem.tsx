import React, { useContext, useEffect, useRef } from 'react';
import { IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonNote, IonItem, IonIcon, IonTextarea, useIonRouter } from '@ionic/react';
import { calendar, checkmarkCircle } from 'ionicons/icons';
import { Timestamp } from 'firebase/firestore';

import { DateTime } from 'luxon';

import { SharedContext } from '../../providers/Shared';
import { EventModel } from '../../models/event';
import { DateShare } from '../../helpers/date-share';

export interface DateItem {
    uid: string,
    title: string,
    notes: string,
    dt: Timestamp,
}

export const DateItemComponent = ({id = null, item, onChange}: { id?: string; item: DateItem; onChange?: any }) => {

    const router = useIonRouter();
    const { toast } = useContext(SharedContext);

    const editItem = () => {
        router.push('/edit/date/' + id);
    }

    const shareItem = () => {
        DateShare.share(item).then((status) => {
            if(status == false) { toast('Oops something went wrong!'); }
        })
    }

    const deleteItem = () => {
        if(id) {
            EventModel.delete(id).then(() => {
                onChange(null);
            }).catch((error) => {
                console.log(error);
                toast('Failed to delete event!');
            });
        }
    }

    return (
        <IonItemSliding>
            <IonItemOptions side="start">
                <IonItemOption onClick={() => { deleteItem() }} color="danger">Delete</IonItemOption>
            </IonItemOptions>

            <IonItem onClick={() => { editItem(); }}>
                <IonLabel>
                    <p className="title">{item.title}</p>
                    <IonNote contentEditable={true}>
                        { DateTime.fromSeconds(item.dt.seconds).toLocaleString(DateTime.DATE_MED_WITH_WEEKDAY) } | { DateTime.fromSeconds(item.dt.seconds).toLocaleString(DateTime.TIME_SIMPLE) }
                    </IonNote>
                </IonLabel>
                <IonIcon icon={calendar} size="large" color="light"></IonIcon>
            </IonItem>

            <IonItemOptions side="end">
                <IonItemOption routerLink={'/edit/date/' + id} color="secondary">Edit</IonItemOption>
                <IonItemOption onClick={() => { shareItem() }} color="primary">Share</IonItemOption>
            </IonItemOptions>
        </IonItemSliding>
    )
}