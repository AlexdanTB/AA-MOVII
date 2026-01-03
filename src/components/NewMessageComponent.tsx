import React, { useState } from 'react'
import { Alert, View } from 'react-native'
import { Button, Divider, IconButton, Modal, PaperProvider, Portal, Text, TextInput } from 'react-native-paper'
import { styles } from '../theme/appStyle';
import { push, ref, set } from 'firebase/database';
import { dbRealtime } from '../configs/firebaseConfig';

//Interfaz para Props
interface Props {
  visible: boolean;
  hideModal: () => void;
  email: string;
}

//Interfcae para formulario del mensaje
interface FormMessage {
  from: string;
  message: string;
}



export const NewMessageComponent = ({ visible, hideModal, email }: Props) => {

  //Hook usestate para el estado del mensaje
  const [formMessage, setformMessage] = useState<FormMessage>({
    from:email,
    message: ""
  })

  //Función para actualizar los datos de los mensajes
  const handleInputChange = (key: string, value: string) => {
    setformMessage({ ...formMessage, [key]: value })
  }

  //Funcion guardar del mensaje
  const handleSaveMessage = async () => {
    if (formMessage.message === "") {
      Alert.alert("", "Completa todos los campos")
      return;
    }
    //GUARDAR MENSAJE A BD
    //1. referencia a la base de datos - tabla mensajes 
    const dbRef = ref(dbRealtime, "messages");
    //2. Guerdar los datos en la referencia
    const saveMessage = push(dbRef);
    //3. Validar datos y establecer los datos en la tabla
    try {
      await set(saveMessage, formMessage)
      //Limpar el formulario para la proxima
      setformMessage({
        from:email,
        message: ""
      })

    } catch (error) {
      console.log(error);
      setformMessage({
        from:email,
        message: ""
      })
    }


    console.log(formMessage);
    hideModal();
  }

  return (
    <Portal>
      <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={styles.modal}>
        <View style={styles.headerModal}>
          <Text variant='headlineSmall'>Comentario al ITSQMET</Text>
          <View style={styles.icon}>
            <IconButton
              icon={"close"} size={15} mode='contained' />
          </View>

        </View>

        <Divider bold={true}></Divider>
        <TextInput
          mode='outlined'
          label="De:"
          value={email}
          disabled>
          </TextInput>
        <TextInput
          style={styles.inputMessage}
          mode='outlined'
          label="Mensaje"
          onChangeText={(value) => { handleInputChange("message", value) }} multiline>
          </TextInput>
        <Button mode='contained' onPress={handleSaveMessage}>Enviar</Button>
      </Modal>
    </Portal>
  )
}
