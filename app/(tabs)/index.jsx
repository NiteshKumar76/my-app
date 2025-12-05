
import{View,Text,Image} from 'react-native'
import React from 'react'
import { ScrollView } from 'react-native'

const index =()=>{
    const onLayoutHandler=(event)=>{
        console.log(event?.nativeEvent)
    }
    return(
        <View 
        style={{
            flex:1,
            height:500,
            width:500,
            backgroundColor:'red',
            justifyContent:'center',
            alignItems:'center'
            }}>
            <Text  onLayout={onLayoutHandler}
                numberOfLines={3}>
                  Hello i am android developer and working in genesis. 
            </Text>
           
                
        </View>
    )
}
export default index