import React, { useContext, useEffect, useMemo, useState } from 'react';
import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonItem, IonList, IonPage, IonPopover, IonTitle, IonToolbar } from '@ionic/react';
import { add, chevronExpand, cog, settings } from 'ionicons/icons';
import './Home.scss';

import { DateTime, Interval } from 'luxon';

import { TodoListComponent } from '../../components/todo-list/TodoList';
import { DateListComponent } from '../../components/date-list/DateList';
import { SharedContext } from '../../providers/Shared';
import { AuthContext } from '../../providers/AuthGuard';
import { Push } from '../../helpers/push';

export interface DateRange {
  [key: string]: {
    m: string, 
    d: string, 
    t: string
  }
}

export const Home = () => {

  // Get user
  const { user, deviceId } = useContext(AuthContext);

  // Get date
  const { activeDate, setActiveDate } = useContext(SharedContext); 

  // Get dates for next six months
  const dateRange: DateRange = useMemo(
    () => {
      // Get week start and interval
      const weekStart = DateTime.now().startOf('week');
      const interval = Interval.fromDateTimes(weekStart.plus({ weeks: 1 }), weekStart.plus({ months: 6 }));

      // Combine defaults with intervals
      return Object.assign({}, {
        't': { m: 'Today', d: DateTime.now().toFormat('dd'), t: DateTime.now().toMillis() },
        'w': { m: 'Days', d: '7', t: DateTime.now().startOf('day').toMillis() }
      }, 
        interval.splitBy({ weeks: 1 }).reduce((wks: any, wk: any, i: number) => { 
          wks[wk.start.toFormat('dd/LLL')] = { 
            d: wk.start.toFormat('dd'), 
            m: wk.start.toFormat('LLL') ,
            t: wk.start.toMillis()
          }
          return wks;
        }, {} as DateRange | undefined)
      )
    }, []
  );

  useEffect(() => {
    // Initialise push?
    Push.subscribe(user, deviceId).then(() => { console.log('subscribed'); });
  }, [])

  return (
    <IonPage>
      <IonHeader className='hm-header'>
        <IonToolbar mode='md'>
          <IonButtons slot='start'>
            <IonButton id="user-switch" color='base' className='switcher'>
              <IonIcon slot="icon-only" icon={chevronExpand}></IonIcon>
            </IonButton>
            <IonPopover trigger="user-switch" triggerAction="click">
              <IonList>
                <IonItem>Personal</IonItem>
              </IonList>
            </IonPopover>
          </IonButtons>
          <IonTitle>Planner</IonTitle>
          <IonButtons slot='end'>
            <IonButton color='secondary' routerLink='/settings'>
              <IonIcon slot="icon-only" icon={cog}></IonIcon>
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div className='date-nav'>
          {Object.keys(dateRange).map((id) => {
            return <div onClick={() => { setActiveDate(id) }} className={ activeDate == id ? 'item active' : 'item'} key={id}>
              <div>
                <span className='date'>{dateRange[id].d}</span>
                <span className='month'>{dateRange[id].m}</span>
              </div>
            </div>
          })}
        </div>

        <DateListComponent filters={{ uid: user.uid, dt: dateRange[activeDate].t, dtId: activeDate }}></DateListComponent>
        <div className='ion-padding-top'></div>
        <TodoListComponent filters={{ uid: user.uid, dt: dateRange[activeDate].t, dtId: activeDate }}></TodoListComponent>
      </IonContent>
    </IonPage>
  );
};

export default Home;
