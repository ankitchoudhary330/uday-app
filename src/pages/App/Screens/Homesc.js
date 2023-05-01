import React, {useState, useRef, useContext} from 'react';
import {View, Animated} from 'react-native';
import {FeedRow} from '../Component/FeedRow';
import {AppContext} from '../Context';
import CommonStyle from '../Theme/CommonStyle';
import {height, isIOS} from '../Utils/Constant';
import {data} from '../Utils/data';



const Homesc = (props) => {
  const {displayHeight, setDisplayHeight} = useContext(AppContext);
  const refFlatList = useRef();
  let {newdata,allvideo,ndex}=props
  const [scrollY] = useState(new Animated.Value(0));
  const [scrollInfo, setScrollInfo] = useState({isViewable: true, index: 0});


// console.log('allvideo',ndex);




const alldata=[]

if(allvideo&&allvideo.length>0){
  allvideo.map((exam,i)=>{


alldata.push({id:i ,post:{"uri":exam&&exam.videoLink?exam.videoLink:'https://www.w3schools.com/html/mov_bbb.mp4'},     user: {
  userId: 2,
  name: exam&&exam.name?exam.name:'',
  isFollowing: true,
}, postText: exam&&exam.desc?exam.desc:'',})
// alldata.push(exam.name)


 
 })
}

// console.log(alldata);
  const viewabilityConfig = {viewAreaCoveragePercentThreshold: 80};
  const onViewableItemsChanged = useRef(viewableItems => {
    const info = {
      isViewable: viewableItems.changed[0].isViewable,
      index: viewableItems.changed[0].index,
    };
    setScrollInfo(info);
  });

  const transitionAnimation = index => {
    const rowHeight = displayHeight * index;
    return {
      opacity: scrollY.interpolate({
        inputRange: [
          rowHeight,
          rowHeight + displayHeight / 2,
          rowHeight + displayHeight,
        ],
        outputRange: [1, 0.2, 0],
        useNativeDriver: true,
        extrapolate: 'clamp',
      }),
    };
  };

  const getItemLayout = (item, index) => ({
    length: displayHeight,
    offset: displayHeight * index,
    index,
  });

  const onLayout = ({nativeEvent}) => {
    setDisplayHeight((!isIOS && nativeEvent.layout.height) || height);
    // console.log('sksksksk');
  };

  const onEndReached = () => {

  };

  const keyExtractor = (item, index) => {
 
    return `${item.id}`;
    
  };
  // console.log(newdata);

  const renderItem = ({item, index}) => {
    
    const scrollIndex = scrollInfo?.index || 0;
    const isNext = index >= scrollIndex - 1 && index <= scrollIndex + 1;
    // console.log('ss',index);
    return (
      <FeedRow
        item={item}
        isNext={isNext}
        index={index}
        transitionAnimation={transitionAnimation}
        visible={scrollInfo}
        isVisible={scrollIndex === index}
      />
    );
  };

  return (
    <View style={CommonStyle.flexContainer} onLayout={onLayout}>
      <Animated.FlatList
        pagingEnabled
        showsVerticalScrollIndicator={false}
        ref={refFlatList}
        // snapToAlignment={"start"}
        // decelerationRate={"fast"}
        initialScrollIndex={ndex}
        automaticallyAdjustContentInsets={true}
        onViewableItemsChanged={onViewableItemsChanged.current}
        viewabilityConfig={viewabilityConfig}
        onScroll={Animated.event(
          [
            {
              nativeEvent: {contentOffset: {y: scrollY}},
            },
          ],
          {
            useNativeDriver: false,
          },
        )}
        data={alldata}
        
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        keyExtractor={keyExtractor}
        onEndReachedThreshold={20}
        onEndReached={onEndReached}
        removeClippedSubviews={true}
      />
    </View>
  );
};

export default Homesc;
