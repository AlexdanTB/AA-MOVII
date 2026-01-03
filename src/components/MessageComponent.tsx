import React from 'react'
import { View } from 'react-native'
import { IconButton, Text } from 'react-native-paper'
import { styles } from '../theme/appStyle'
import { Message } from '../screens/HomeScreen';
import { CommonActions, useNavigation } from '@react-navigation/native';

//interfaz para los props
interface Props{
    message: Message;
}

export const MessageComponent = ({message}: Props) => {

    //Hook useNavigation
    const navigation = useNavigation();
    return (
        <View style={styles.containerMessage}>
            <View style={{flexDirection:"row"}}>
                <Text variant='labelLarge'>Email: </Text>
                <Text variant='bodyMedium'>{message.from}</Text>
            </View>
            <View>
                <Text variant='labelLarge'>Comentario:</Text>
                <Text variant='bodyMedium'>{message.message}</Text>
            </View>
        </View>
    )
}
