import React, { useEffect, useState } from 'react';
import { IonCardHeader, IonCardTitle, IonNote, IonList, IonGrid, IonRow, IonCol, IonCardSubtitle } from '@ionic/react';

import { DateItemComponent } from '../date-item/DateItem';
import { DateItemAddComponent } from '../date-item/DateItemAdd';
import { EventModel } from '../../models/event';

export const DateListComponent = ({ filters }: { filters: any }) => {
    const [dates, setDates]: [any, any] = useState([]);
    
    const getList = () => {
        EventModel.getAll(filters).then((querySnapshot) => {
            setDates(querySnapshot.docs.map((doc) => {
                return { id: doc.id, data: doc.data() }; 
            }));
        });
    }
    
    const updateList = (i: number, updatedItem: any) => {
        if(updatedItem) {
            setDates(dates.map((item: any, mapI: number) => i == mapI ? updatedItem : item))
        } else {
            setDates(dates.filter((item: any, mapI: number) => i != mapI));
        }
    }

    useEffect(() => {
        // Get to-dos from firebase
        getList();
    }, [filters]);

    return (<>
        <div className='ion-padding-horizontal'>
            <IonGrid>
                <IonRow class="ion-align-items-center">
                    <IonCol><IonCardSubtitle color='primary'>Upcoming</IonCardSubtitle></IonCol>
                    <IonCol class="ion-text-end"><IonNote>{dates.length} events</IonNote></IonCol>
                </IonRow>
            </IonGrid>
            <IonList>
                <DateItemAddComponent />
                {
                dates
                    .map((item: any, i: number) => {
                    return <DateItemComponent 
                        onChange={(updatedItem: any) => { updateList(i, updatedItem); }} 
                        id={item.id} item={item.data} key={item.id} />
                    }) 
                }
            </IonList>
        </div>
    </>);
}