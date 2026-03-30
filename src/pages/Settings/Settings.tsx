import React, { useContext, useEffect, useMemo, useState } from 'react';
import { IonButton, IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonList, IonNote, IonPage, IonTitle, IonToolbar, useIonRouter } from '@ionic/react';
import { archive, arrowForwardCircle, arrowUpCircle, reload } from 'ionicons/icons';
import { AuthContext } from '../../providers/AuthGuard';
import './Settings.scss';

export const Settings = () => {
    const router = useIonRouter();
    const { user, authLogout } = useContext(AuthContext);

    const update = () => {
        window.location.reload();
    }

    const archived = () => {
        router.push('/archived')
    }

    const logout = () => {
        authLogout().then((result) => {
            if(result == true) {
                router.push('/login')
            }
        })
    }

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar mode='md'>
                    <IonTitle>Settings</IonTitle>
                    <IonButtons slot="end">
                        <IonButton onClick={() => {router.push('/home');}} color='secondary'>Done</IonButton>
                    </IonButtons>
                </IonToolbar>
            </IonHeader>
            <IonContent className='ion-padding'>
                <IonList>
                    <IonItem onClick={() => { update() }} button detail={true} detailIcon={arrowUpCircle}>
                        <IonLabel>
                            <p className='title'>Check for updates</p>
                            <IonNote>Refresh application with latest updates</IonNote>
                        </IonLabel>
                    </IonItem>
                    <IonItem onClick={() => { archived() }} button detail={true} detailIcon={archive}>
                        <IonLabel>
                            <p className='title'>Archived Items</p>
                            <IonNote>View all past events and todos</IonNote>
                        </IonLabel>
                    </IonItem>
                    <IonItem onClick={() => { logout() }} button detail={true} detailIcon={arrowForwardCircle}>
                        <IonLabel>
                            <p className='title'>Logout</p>
                            <IonNote>Logout of account {user.email}</IonNote>
                        </IonLabel>
                    </IonItem>
                </IonList>
                <p className='ion-text-center ion-padding'>Developed by Luke Tinnion | 01coding.co.uk</p>
            </IonContent>
      </IonPage>
    );
};

export default Settings;
