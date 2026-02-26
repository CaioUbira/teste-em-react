import React from 'react';
import {Text , View, Image , gif} from 'react-native';
const MeuprimeiroApp = () => {
return(
<View
style={{
  flex: 1,
  backgroundColor: 'gray',
  justifyContent: 'center', 
  alignItems: 'center',
}}>
<Image style={{width: 100, height:100}}
source={require('./aaa.gif')} />
<Text style = {{fontSize: 35, color:'blue'}}> Olá, Mundo!
  🌎</Text>
</View>
);
};
export default MeuprimeiroApp;