import { useThemeColor } from '@/hooks/useThemeColor';
import FadeInImage from '@/presentation/images/FadeInImage';
import ThemedView from '@/presentation/shared/ThemedView';
import { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';


const InfiniteScrollScreen = () => {

  const [numbers, setNumbers] = useState([0,1,2,3,4,5]);
  const primaryColor = useThemeColor({}, 'primary');

  const loadMore = () => {
    const newArray = Array.from({length: 5}, (_, i) => numbers.length + i);

    setTimeout(() => {
      setNumbers([...numbers, ...newArray])
    }, 3000)
  };


  return (
    <ThemedView margin>
      <FlatList 
        data={numbers}
        renderItem={
          ({item}) =>( 
          // <ThemedText  className='h-[200px]'>{item}</ThemedText> 
          <ListItem number={item}/>
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.6}
        ListFooterComponent={() => (
          <View style={{height: 150, justifyContent: 'center'}}>
            <ActivityIndicator size={40} color={primaryColor} />
          </View>
        )}
      />
     
    </ThemedView>
  );
};


export default InfiniteScrollScreen;



interface ListItemsProps {
  number: number;
}

const ListItem = ({number}: ListItemsProps) => {
  return (
    <FadeInImage 
      uri={`https://picsum.photos/id/${number}/500/400`}
      style={{
        height: 400,
        width: '100%'
      }}
    />
    // <Image 
    //   source={{uri: `https://picsum.photos/id/${number}/500/400`}}
    //   style={{
    //     height: 400,
    //     width: '100%'
    //   }}
    // />
  )

}
