import {StyleSheet, View ,Text} from "react-native";

function Welcome({name ,country ,style}){
    return (
        <View style={style}> 
            <Text style={styles.text}>Welcome your name is {name} ?</Text>
            <Text style={styles.text}>and your country is {country}</Text>
        </View>
    )
}

const styles =StyleSheet.create({
    text:{
    fontSize:20,
    color:"red",
    fontWeight:"bold"

    }
})

export default Welcome;