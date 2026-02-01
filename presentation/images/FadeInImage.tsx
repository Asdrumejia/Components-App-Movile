import React, { useState } from "react";
import {
    ActivityIndicator,
    Animated,
    ImageStyle,
    StyleProp,
    View
} from "react-native";

import { useAnimation } from "@/hooks/useAnimation";

interface Props {
  uri: string;
  style: StyleProp<ImageStyle>;
}

const FadeInImage = ({ uri, style }: Props) => {
    
  const [isLoadng, setIsLoadng] = useState(true);
  const { animatedOpacity, fadeIn} = useAnimation();


  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {
       isLoadng && 
       <ActivityIndicator
         style={{position: 'absolute'}}
         color="grey"
         size={30}
       />
      }

      <Animated.Image 
        source={{ uri }} 
        style={[style, {opacity: animatedOpacity}]} 
        onLoadEnd={() => {
          fadeIn({})
          setIsLoadng(false)
        }} 

      />
    </View>
  );
};

export default FadeInImage;
