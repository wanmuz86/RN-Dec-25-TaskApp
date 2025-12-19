import React from 'react'
import { View,Text, Pressable } from 'react-native'
import { useRoute } from '@react-navigation/native';

const TaskDetails = ({navigation}) => {

    // use useRoute to retrieve the routes and params
    const {params} = useRoute();
    const {item,onDeleteTask, onMarkedTask} = params;

    // Object destruction
    const {id, title, completed} = item;

    const deleteTask = () => {
        if (onDeleteTask){
            onDeleteTask(id)
        }
        navigation.goBack();
    }

    const markAsComplete = () => {
        if (onMarkedTask) {
            onMarkedTask(id)
        }
        navigation.goBack();
    }

  return (
    <View>
        <Text>This is detail page for {id}</Text>
        <Text>This is detail page for {title}</Text>
        <Text>{ completed === true ? 'Done' : 'Not Done' }</Text>
        <Pressable onPress={deleteTask}>
            <Text>Delete Item</Text>
        </Pressable>
        <Pressable onPress={markAsComplete}>
            <Text>Mark as complete</Text>
        </Pressable>

        <Pressable onPress={()=>navigation.goBack()}>
            <Text>Go back</Text>
        </Pressable>
    </View>
  )
}

export default TaskDetails