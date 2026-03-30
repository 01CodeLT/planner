import React from 'react';
import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import './theme/variables.scss';

import { AuthProvider, PrivateRoute } from './providers/AuthGuard';
import { SharedProvider } from './providers/Shared';

import { Home } from './pages/Home/Home';
import { Login } from './pages/Login/Login';
import { DateEdit } from './pages/Edit/Date/Date';
import { TodoEdit } from './pages/Edit/Todo/Todo';
import { Settings } from './pages/Settings/Settings';
import { Archived } from './pages/Archived/Archived';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <SharedProvider>
      <AuthProvider>
        <IonReactRouter>
          <IonRouterOutlet>
            <Route exact path="/login">
              <Login />
            </Route>
            <PrivateRoute>
              <Route exact path="/home" component={Home}></Route>
              <Route exact path="/edit/date" component={DateEdit}></Route>
              <Route exact path="/edit/date/:id" component={DateEdit}></Route>
              <Route exact path="/edit/todo/:id" component={TodoEdit}></Route>
              <Route exact path="/settings" component={Settings}></Route>
              <Route exact path="/archived" component={Archived}></Route>
            </PrivateRoute>
            <Route exact path="/">
              <Redirect to="/login" />
            </Route>
          </IonRouterOutlet>
        </IonReactRouter>
      </AuthProvider>
    </SharedProvider>
  </IonApp>
);

export default App;
