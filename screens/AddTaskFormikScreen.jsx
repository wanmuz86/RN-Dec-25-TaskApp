import React from 'react'
import { Text, View,Button } from 'react-native'
import { Formik } from 'formik';
import * as Yup from 'yup';
import { TextInput } from 'react-native-gesture-handler';
import { Picker } from '@react-native-picker/picker';

// Define validation rules with Yup
// InferType -> Typescript
const TaskSchema = Yup.object({
    title: Yup.string().required('Title is required').min(3, 'Title must be at least 3 characters'),
    description: Yup.string(),
    priority: Yup.string().oneOf(['high', 'medium', 'low']).required('Priority is required')
})

const AddTaskFormikScreen = () => {

    return (
        <Formik
            initialValues={{ title: "", decription: "", priority: "medium" }}
            validationSchema={TaskSchema}
            onSubmit={(values) => {
                console.log(values);
            }}
        >
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                <View style={{gap:10}}>
                    <TextInput
                    value={values.title}
                    onChangeText={handleChange('title')}
                    onBlur={handleBlur('title')}
                    placeholder='Task Title(required)'
                    style={{
                        borderWidth:1,
                        borderColor:'#ccc',
                        padding:12,
                        borderRadius:8
                    }}
                    />
                    {touched.title && errors.title ? (
                        <Text style={{color:'red'}}>{errors.title}</Text>
                    ) : null}

                     <TextInput
                    value={values.decription}
                    onChangeText={handleChange('description')}
                    onBlur={handleBlur('description')}
                    placeholder='Task Description(oprional)'
                    style={{
                        borderWidth:1,
                        borderColor:'#ccc',
                        padding:12,
                        borderRadius:8,
                        minHeight:80,
                        textAlignVertical:'top'
                    }}
                    />
                    <Text style={{fontWeight:'600'}}>Priority</Text>
                    <View style={{borderWidth:1, borderColor:'#ccc', borderRadius:8}}>
                        <Picker selectedValue={values.priority} onValueChange={handleChange('priority')}>
                            <Picker.Item label="High" value="high"/>
                            <Picker.Item label="Medium" value="medium"/>
                            <Picker.Item label="Low" value="low"/>
                        </Picker>
                    </View>
                    {touched.priority && errors.priority ? (
                        <Text style={{color:'red'}}>{errors.priority}</Text>
                    ) : null}

                    <Button title="Save Task" onPress={handleSubmit}/>

                </View>
            )}

        </Formik>
    )
}

export default AddTaskFormikScreen