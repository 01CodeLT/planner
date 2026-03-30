import React, { useContext, useEffect, useRef, useState } from 'react';
import { RouteComponentProps } from 'react-router';

import { IonContent, IonPage, IonInput, IonList, IonItem, IonButton, IonModal, IonDatetime, IonHeader, IonToolbar, IonButtons, IonTitle, IonNote, IonTextarea } from '@ionic/react';
import { useIonRouter } from '@ionic/react';
import { SharedContext } from '../../../providers/Shared';

import { DateTime } from 'luxon';
import { EventModel } from '../../../models/event';
import { Timestamp } from 'firebase/firestore';
import { blankEvent } from '../../../components/date-item/DateItemAdd';
import { AuthContext } from '../../../providers/AuthGuard';

interface EditPageProps extends RouteComponentProps<{
    id?: string;
}> {}

export const DateEdit: React.FC<EditPageProps> = ({ match }) => {

  const router = useIonRouter();
  const datePickerModal = useRef<HTMLIonModalElement>(null);
  
  const { toast, activeDate } = useContext(SharedContext);
  const { user } = useContext(AuthContext);

  const [event, setEvent] = useState(blankEvent);

  const setProperty = (prop: string, value: any) => {
    setEvent({ 
        ...event, 
        ['uid']: user.uid,
        [prop]: value,
    })
  }

  const save = () => {
    EventModel.updateOrCreate(match.params.id || null, event).then((docRef) => {
        // Emit change
        router.goBack();
    }).catch((error) => {
        // Handle error
        console.log(error);
        toast('Failed to add event!');
    });
  }

  useEffect(() => {
    if(match.params.id) {
        EventModel.get(match.params.id)
            .then((doc: any) => { setEvent(doc.data()); })
            .catch(() => { toast('Oops something went wrong!'); })
    }

    // Todo: Possibly set date time based on active date
  }, [match])

  return (
    <IonPage>
        <IonHeader>
            <IonToolbar mode='md'>
                <IonTitle>{ match.params.id ? 'Update' : 'Create' } Event</IonTitle>
                <IonButtons slot="end">
                    <IonButton onClick={() => {router.goBack();}} color='danger'>Cancel</IonButton>
                </IonButtons>
            </IonToolbar>
        </IonHeader>
        <IonContent className='ion-padding'>
            <IonList>
                <IonItem>
                    <IonInput onIonInput={(e) => { setProperty('title', e.detail.value) }} label="Event Name" labelPlacement="floating" value={event.title}></IonInput>
                </IonItem>

                <IonItem>
                    <IonTextarea 
                        onIonInput={(e) => { setProperty('notes', e.detail.value) }}
                        value={event.notes} label='Event Notes' labelPlacement="floating" rows={6} autoGrow={true} />
                </IonItem>

                <IonItem>
                    <IonInput 
                        onClick={() => datePickerModal.current?.present()} 
                        value={ DateTime.fromMillis(event.dt.toMillis()).toLocaleString(DateTime.DATE_MED_WITH_WEEKDAY) + ' | ' + DateTime.fromMillis(event.dt.toMillis()).toLocaleString(DateTime.TIME_SIMPLE) }
                        label="Event Date" labelPlacement="floating"></IonInput>

                    <IonModal ref={datePickerModal}>
                        <IonHeader>
                            <IonToolbar mode='md'>
                                <IonTitle>Select Date</IonTitle>
                                <IonButtons slot="end">
                                    <IonButton onClick={() => datePickerModal.current.dismiss()}>Done</IonButton>
                                </IonButtons>
                            </IonToolbar>
                        </IonHeader>
                        <IonContent className='ion-padding'>
                            <IonDatetime value={DateTime.fromMillis(event.dt.toMillis()).toISO()} onIonChange={(e) => {
                                setProperty('dt', Timestamp.fromDate(new Date(e.detail.value as string)))
                            }}></IonDatetime>
                        </IonContent>
                    </IonModal>
                </IonItem>

                <IonButton onClick={() => { save(); }} color='secondary' type='submit'>Save</IonButton>
            </IonList>
        </IonContent>
    </IonPage>
  );
}