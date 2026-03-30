import React, { useContext, useState } from 'react';
import { IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonNote, IonItem, IonIcon } from '@ionic/react';
import { addCircle } from 'ionicons/icons';

import { TodoItem, TodoItemComponent } from './TodoItem';

export const blankTodo: TodoItem = {
    uid: '',
    title: '',
    notes: '',
    dt_from: null,
    dt_recur: false,
    done: false,
}

export const TodoItemAddComponent = ({ onAdded }: { onAdded: (item: { id: string, data: TodoItem }) => void }) => {

    const [newItem, setNewItem]: [any, any] = useState(null);
    
    const createNew = () => {
        // Copy blank template
        const newItem = JSON.parse(JSON.stringify(blankTodo));
        setNewItem(newItem);
    }

    const saveNew = ((item: { id: string, data: TodoItem }) => {
        // Emit new item
        if(newItem) { onAdded(item); } 
        setNewItem(null);
    });
    
    return (<>
        <IonItem onClick={() => { createNew() }} style={{ '--background': 'var(--ion-color-light)' }}>
            <IonLabel>
                <p className="title">New To-Do</p>
            </IonLabel>
            <IonIcon icon={addCircle} size="large" color="secondary"></IonIcon>
        </IonItem>
        { newItem && <TodoItemComponent item={newItem} onChange={saveNew} /> }
    </>)
}