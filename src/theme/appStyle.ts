import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems:"center",
        paddingVertical: 10,
        gap: 10
    },
    inputs: {
        width:"90%",
    },
    titulos: {
        fontSize:20,
        fontWeight:"bold"
    },
    btns: {
        width:"90%"
    },
    textRedirect:{
        marginTop:20,
        fontSize:12,
        textAlign:"center",
        fontWeight:"bold"
    },
    containerActivity:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },
    containerHome:{
        flex:1,
        marginVertical:50,
        marginHorizontal:20
    },
    headerHome:{
        flexDirection:"row",
        alignItems:"center",
        gap:10
    },
    icon:{
        flex:1,
        alignItems:'flex-end'
    },
    modal:{
        padding:20,
        backgroundColor:"white",
        marginHorizontal:20,
        borderRadius:5,
        gap:10
    },
    headerModal:{
        flexDirection:"row",
        alignItems:"center"
    },
    containerMessage:{
        margin:5,
        padding:8,
        paddingHorizontal:10,
        backgroundColor:"#fbfbfbff",
        borderRadius:8,
        gap:5
    },
    inputMessage:{
         minHeight:120
    },
    fab:{
        position:'absolute',
        bottom:35,
        right:30
    },
    containerDetail:{
        flex:1,
        padding:20,
        gap:10,
        backgroundColor:"#fff"
    },
    textMessage:{
        fontWeight:"bold"
    }
})