import React, { useEffect } from 'react';
import { IonLabel, IonItem, IonIcon } from '@ionic/react';
import { addCircle } from 'ionicons/icons';
import { useIonRouter } from '@ionic/react';

import { Timestamp } from 'firebase/firestore';
import { DateItem } from './DateItem';
import { DateTime } from 'luxon';

export const blankEvent: DateItem = {
    uid: null,
    title: '',
    notes: '',
    dt: Timestamp.fromDate(DateTime.now().startOf('hour').toJSDate())
}

export const DateItemAddComponent = () => {
    const router = useIonRouter();
    return (
        <IonItem onClick={() => { router.push('/edit/date'); }} style={{ '--background': 'var(--ion-color-light)' }}>
            <IonLabel>
                <p className="title">New Event</p>
            </IonLabel>
            <IonIcon icon={addCircle} size="large" color="primary"></IonIcon>
        </IonItem>
    )
}