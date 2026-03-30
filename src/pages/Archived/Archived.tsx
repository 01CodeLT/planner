import React, { useContext, useEffect, useState } from 'react';
import { IonCardHeader, IonCardTitle, IonNote, IonList, IonGrid, IonRow, IonCol, IonCardSubtitle, IonPage, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, useIonRouter } from '@ionic/react';

import { DateItemComponent } from '../../components/date-item/DateItem';
import { EventModel } from '../../models/event';

import { TodoItemComponent } from '../../components/todo-item/TodoItem';
import { TodoModel } from '../../models/to_do';
import { AuthContext } from '../../providers/AuthGuard';

export const Archived = () => {
    const router = useIonRouter();
    const [dates, setDates]: [any, any] = useState([]);
    const [todos, setTodos]: [any, any] = useState([]);

    const { user } = useContext(AuthContext);
    
    const getList = () => {
        // Get events
        EventModel.getArchived({ uid: user.uid }).then((querySnapshot) => {
            setDates(querySnapshot.docs.map((doc) => {
                return { id: doc.id, data: doc.data() }; 
            }));
        });

        // Set todos
        TodoModel.getArchived({ uid: user.uid }).then((querySnapshot) => {
            setTodos(querySnapshot.docs.map((doc) => {
                return { id: doc.id, data: doc.data() }; 
            }));
        });
    }

    const updateList = (key: string, i: number, updatedItem: any) => {
        const setter = key == 'todos' ? setTodos : setDates;
        const items = key == 'todos' ? todos : dates;
        if(updatedItem) {
            setter(items.map((item: any, mapI: number) => i == mapI ? updatedItem : item))
        } else {
            setter(items.filter((item: any, mapI: number) => i != mapI));
        }
    }

    useEffect(() => {
        // Get archives from firebase
        getList();
    }, []);

    return (<>
        <IonPage>
            <IonHeader>
                <IonToolbar mode='md'>
                    <IonTitle>Settings</IonTitle>
                    <IonButtons slot="end">
                        <IonButton onClick={() => {router.goBack()}} color='secondary'>Back</IonButton>
                    </IonButtons>
                </IonToolbar>
            </IonHeader>
            <IonContent className='ion-padding'>
                <IonGrid>
                    <IonRow class="ion-align-items-center">
                        <IonCol><IonCardSubtitle color='primary'>Events</IonCardSubtitle></IonCol>
                        <IonCol class="ion-text-end"><IonNote>{dates.length} past events</IonNote></IonCol>
                    </IonRow>
                </IonGrid>
                <IonList>
                    {
                        dates
                            .map((item: any, i: number) => {
                                return <DateItemComponent 
                                    onChange={(updatedItem: any) => { updateList('dates', i, updatedItem); }} 
                                    id={item.id} item={item.data} key={item.id} />
                                }
                            ) 
                    }
                </IonList>
                <div className='ion-padding-top'></div>
                <IonGrid>
                    <IonRow class="ion-align-items-center">
                        <IonCol><IonCardSubtitle color='secondary'>Todo</IonCardSubtitle></IonCol>
                        <IonCol class="ion-text-end"><IonNote>{todos.length} completed items</IonNote></IonCol>
                    </IonRow>
                </IonGrid>
                <IonList>
                    {
                        todos
                            .map((item: any, i: number) => {
                                return <TodoItemComponent 
                                    onChange={(updatedItem: any) => { updateList('todos', i, updatedItem); }} 
                                    id={item.id} item={item.data} key={item.id} />
                                }
                            ) 
                    }
                </IonList>
            </IonContent>
        </IonPage>
    </>);
}