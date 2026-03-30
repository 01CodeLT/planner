import React, { useContext, useEffect, useRef, useState } from 'react';
import { RouteComponentProps } from 'react-router';

import { IonContent, IonPage, IonInput, IonList, IonItem, IonButton, IonModal, IonDatetime, IonHeader, IonToolbar, IonButtons, IonTitle, IonNote, IonTextarea, IonPicker  } from '@ionic/react';
import { useIonRouter } from '@ionic/react';
import { Timestamp } from 'firebase/firestore';
import { SharedContext } from '../../../providers/Shared';

import { DateTime } from 'luxon';
import { TodoModel } from '../../../models/to_do';
import { blankTodo } from '../../../components/todo-item/TodoItemAdd';
import { AuthContext } from '../../../providers/AuthGuard';

interface TodoPageProps extends RouteComponentProps<{
    id?: string;
}> {}

export const TodoEdit: React.FC<TodoPageProps> = ({ match }) => {

  const router = useIonRouter();
  const datePickerModal = useRef<HTMLIonModalElement>(null);
  const pickerModal = useRef<HTMLIonPickerElement>(null);

  const { toast } = useContext(SharedContext);
  const { user } = useContext(AuthContext);

  const [todo, setTodo] = useState(blankTodo);

  const setProperty = (prop: string, value: any) => {
    setTodo({ 
        ...todo,
        ['uid']: user.uid,
        ['dt_updated']: DateTime.now().toISO(),
        [prop]: value,
    })
  }

  const save = () => {
    TodoModel.updateOrCreate(match.params.id || null, todo).then((docRef) => {
        // Emit change
        console.log(docRef)
        router.goBack();
    }).catch((error) => {
        // Handle error
        console.log(error);
        toast('Failed to add to-do!');
    });
  }

  useEffect(() => {
    if(match.params.id) {
        TodoModel.get(match.params.id)
            .then((doc: any) => { setTodo(doc.data()); })
            .catch(() => { toast('Oops something went wrong!'); })
    }
  }, [match])

  return (
    <IonPage>
        <IonHeader>
            <IonToolbar mode='md'>
                <IonTitle>{ match.params.id ? 'Update' : 'Create' } Todo</IonTitle>
                <IonButtons slot="end">
                    <IonButton onClick={() => {router.goBack();}} color='danger'>Cancel</IonButton>
                </IonButtons>
            </IonToolbar>
        </IonHeader>
        <IonContent className='ion-padding'>
            <IonList>
                <IonItem>
                    <IonInput onIonInput={(e) => { setProperty('title', e.detail.value) }} label="Title" labelPlacement="floating" value={todo.title}></IonInput>
                </IonItem>

                <IonItem>
                    <IonTextarea 
                        onIonInput={(e) => { setProperty('notes', e.detail.value) }}
                        value={todo.notes} label='Notes' labelPlacement="floating" rows={6} autoGrow={true} />
                </IonItem>

                <IonItem>
                    <IonInput 
                        onClick={() => datePickerModal.current?.present()} 
                        value={
                            todo.dt_from ?
                                (DateTime.fromMillis(todo.dt_from.toMillis()).toLocaleString(DateTime.DATE_MED_WITH_WEEKDAY) + ' | ' + DateTime.fromMillis(todo.dt_from.toMillis()).toLocaleString(DateTime.TIME_SIMPLE)) :
                                'Now'
                        }
                        label="Starts From" labelPlacement="floating"></IonInput>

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
                            <IonDatetime onIonChange={(e) => {
                                setProperty('dt_from', Timestamp.fromDate(new Date(e.detail.value as string)))
                            }}></IonDatetime>
                        </IonContent>
                    </IonModal>
                </IonItem>

                <IonItem>
                    <IonInput 
                        onClick={() => pickerModal.current?.present()} 
                        value={ todo.dt_recur ? (todo.dt_recur.interval + ' ' + todo.dt_recur.term) : '' }
                        label="Repeats" labelPlacement="stacked" placeholder="Never"></IonInput>

                    <IonPicker
                        ref={pickerModal}
                        columns={[
                            {
                                name: 'interval',
                                options: Array.from(Array(31), (x, i) => {
                                    return { text: (i+1).toString(), value: i+1 }
                                })
                            },
                            {
                                name: 'term',
                                options: [
                                    {
                                        text: 'Days',
                                        value: 'days',
                                    },
                                    {
                                        text: 'Months',
                                        value: 'months',
                                    },
                                    {
                                        text: 'Years',
                                        value: 'years',
                                    },
                                ]
                            }
                        ]}
                        buttons={[
                            {
                                text: 'Cancel',
                                role: 'cancel',
                            },
                            {
                                text: 'Confirm',
                                handler: (value) => {
                                    setProperty('dt_recur', {
                                        'interval': value.interval.value,
                                        'term': value.term.value
                                    });
                                },
                            },
                        ]}
                    ></IonPicker>
                </IonItem>

                <IonButton onClick={() => { save(); }} color='secondary' type='submit'>Save</IonButton>
            </IonList>
        </IonContent>
    </IonPage>
  );
}