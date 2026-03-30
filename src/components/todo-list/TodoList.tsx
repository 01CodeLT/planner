import React, { useEffect, useState } from 'react';
import { IonNote, IonList, IonCardSubtitle, IonGrid, IonRow, IonCol } from '@ionic/react';

import { TodoItemComponent } from '../todo-item/TodoItem';
import { TodoItemAddComponent } from '../todo-item/TodoItemAdd';
import { TodoModel } from '../../models/to_do';

export const TodoListComponent = ({ filters }: { filters: any }) => {
    const [todos, setTodos]: [any, any] = useState([]);
    
    const getList = () => {
        TodoModel.getAll(filters).then((querySnapshot) => {
            setTodos(querySnapshot.docs.map((doc) => {
                return { id: doc.id, data: doc.data() }; 
            }));
        });
    }
    
    const updateList = (i: number, updatedItem: any) => {
        if(updatedItem) {
            setTodos(todos.map((item: any, mapI: number) => i == mapI ? updatedItem : item))
        } else {
            setTodos(todos.filter((item: any, mapI: number) => i != mapI));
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
                    <IonCol><IonCardSubtitle color='secondary'>Todo</IonCardSubtitle></IonCol>
                    <IonCol class="ion-text-end"><IonNote>{todos.length} items</IonNote></IonCol>
                </IonRow>
            </IonGrid>
            <IonList>
                <TodoItemAddComponent onAdded={(newItem) => { setTodos([newItem, ...todos]); }} />
                {
                todos
                    .map((item: any, i: number) => {
                    return <TodoItemComponent 
                        onChange={(updatedItem: any) => { updateList(i, updatedItem); }} 
                        id={item.id} item={item.data} key={item.id} />
                    }) 
                }
            </IonList>
        </div>
    </>);
}