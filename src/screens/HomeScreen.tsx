import React, { useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { Avatar, Button, Divider, FAB, IconButton, Modal, Portal, Text, TextInput } from 'react-native-paper'
import { styles } from '../theme/appStyle'
import { onAuthStateChanged, updateProfile } from '@firebase/auth';
import { auth, dbRealtime } from '../configs/firebaseConfig';
import firebase from 'firebase/auth';
import { MessageComponent } from '../components/MessageComponent';
import { NewMessageComponent } from '../components/NewMessageComponent';
import { onValue, ref } from 'firebase/database';

//interface para la informacion de usuario autenticado
interface User {
  name: string;
}

//Interface para los datos de los mensajes
export interface Message {
  id: string;
  from: string;
  message: string;
}

export const HomeScreen = () => {

  //Hook usestate para trabjar con la info de user eutenticado
  const [user, setuser] = useState<User>({
    name: ""
  });

  //Hook useEffect obtener info usuario autenticado
  useEffect(() => {
    setUserAuth(auth.currentUser);
    setuser({ name: userAuth?.displayName ?? "" })

    //llamar a la funciin para obtener los mensajes
    getAllMessages();
  }, [])

  //Metodo para capturar datos del teclado: Datos del usuario
  const handleInputChange = (key: string, value: string) => {
    setuser({ ...user, [key]: value })
  }

  //Hook usestate estado del modal
  const [showModal, setshowModal] = useState<boolean>(false)

  //Hook para settear estado del modal
  const handleUpdateUser = async () => {
    await updateProfile(userAuth!, { displayName: user.name })
    setshowModal(false);
  }

  //Hook useState para establecer la iterface del ususario autenticado 
  const [userAuth, setUserAuth] = useState<firebase.User | null>(null)

  //hook usestate para del estado del mensaje
  const [messages, setmessages] = useState<Message[]>([])

  //Hook usestate para el estado del modal del mensaje
  const [showModalMessage, setshowModalMessage] = useState(false)

  //fFuncion paraa acceder a las lsita de mensajes
  const getAllMessages = () => {
    const dbRef = ref(dbRealtime, "messages");
    onValue(dbRef, (snapshot) => { //Snapshot captura los datos
      const data = snapshot.val(); //.val() obtiene los valores en un formato esperado
      const getKeys = Object.keys(data); //Obtener las llaves de cada registro
      //Crear un arreglo para almacenar los mensajes
      const listMessages: Message[] = [];
      //Recorrer cada key de cada mensaje
      getKeys.forEach((key) => {
        const value = { ...data[key], id: key }
        //Agregar al arreglo
        listMessages.push(value)
      })

      //Actualizar el estado del arreglo de mense
      setmessages(listMessages);

    })
  }

  return (
    <>
      <View style={styles.containerHome}>
        <View style={styles.headerHome}>
          <Avatar.Text size={50} label='AT' />
          <View>
            <Text variant='titleSmall'>Bienvenido!</Text>
            <Text variant='titleSmall'>{userAuth?.displayName}</Text>
          </View>

          <View style={styles.icon}>
            <IconButton icon={"account-cog"} size={30} mode='contained' onPress={() => { setshowModal(!showModal) }} />
          </View>
        </View>

        <View>
          <FlatList
            data={messages}
            renderItem={({ item }) => <MessageComponent message={item} />}
            keyExtractor={item => item.id} />
        </View>


        <Portal>
          <Modal visible={showModal} contentContainerStyle={styles.modal} onDismiss={() => setshowModal(false)}>
            <View style={styles.headerModal}>
              <Text variant='headlineSmall'>Mi Perfil</Text>
              <View style={styles.icon}>
                <IconButton
                  icon={"close"} size={15} mode='contained'
                  onPress={() => setshowModal(false)} />
              </View>

            </View>

            <Divider bold={true}></Divider>
            <TextInput onChangeText={(value) => handleInputChange("name", value)}
              mode='outlined' label="Nombre" value={userAuth?.displayName!}></TextInput>
            <TextInput mode='outlined' label={"Correo electrónico"} value={userAuth?.email!} disabled></TextInput>
            <Button mode='contained' onPress={handleUpdateUser}>Actualizar</Button>
          </Modal>
        </Portal>
      </View>
      <FAB style={styles.fab}
        icon={"message"}
        onPress={() => setshowModalMessage(true)}></FAB>

      <NewMessageComponent
        visible={showModalMessage}
        hideModal={() => setshowModalMessage(false)}
        email={userAuth?.email!}
      />


    </>




  )
}
