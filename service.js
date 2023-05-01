import { Event } from 'react-native-track-player';
import TrackPlayer from 'react-native-track-player';
export const PlaybackService = async function() {

    TrackPlayer.addEventListener("remote-play", () => TrackPlayer.play())
    TrackPlayer.addEventListener("remote-pause", () => TrackPlayer.pause())
  
 

};