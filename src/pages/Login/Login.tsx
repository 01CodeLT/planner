import React, { useContext, useEffect, useRef } from 'react';
import { IonContent, IonPage, IonInput, IonCardTitle, IonButton, IonLoading } from '@ionic/react';
import './Login.css';

import { useIonRouter } from '@ionic/react';
import { AuthContext } from '../../providers/AuthGuard';

export const Login = () => {
  const router = useIonRouter();
  const loader = useRef<HTMLIonLoadingElement>(null);
  
  const { authLogin } = useContext(AuthContext);

  const authCheck = async() => {
    loader.current.present();
    try {
      // Check for login
      const user = await authLogin();
      loader.current.dismiss();

      // Redirect to home?
      if(user !== null) {
        router.push('/home');
      }
    } catch(err) {
      loader.current.dismiss();
      console.error(err);
    }
  }

  const login = (e: any) => {
    e.preventDefault();

    // Sign in via firebase
    authLogin({ email: e.target.username.value, password: e.target.password.value })
      .then((user) => {
        // Signed in 
        if(user !== null) {
          console.log(user);
          router.push('/home');
        }
      })
  }

  useEffect(() => {
    authCheck().then(() => { console.log('Checked for login...'); })
  }, []);

  return (
    <IonPage>
      <IonContent fullscreen>
        <div className='main center'>
          <form onSubmit={(...args) => login(...args)} className="login-card">
            <img src="/assets/images/notebook.png" alt="Notebook" />
            <IonCardTitle style={{'margin-bottom': '1.5rem'}} color='primary'>Login!</IonCardTitle>

            <div className='ion-margin-bottom'>
              <IonInput label="Username" labelPlacement="stacked" name="username"></IonInput>
            </div>
            <div className='ion-margin-bottom'>
              <IonInput label="Password" labelPlacement="stacked" name="password" type="password"></IonInput>
            </div>

            <IonButton className='w-100' type='submit'>Login</IonButton>
          </form>
        </div>
      </IonContent>
      <IonLoading ref={loader} message="One moment..."/>
    </IonPage>
  );
}