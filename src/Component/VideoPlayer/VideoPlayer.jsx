import React, { useRef } from 'react'
import '../VideoPlayer/VideoPlayer.css'
import video from '../../assets/Videos/clgvideo.mp4'

const VideoPlayer = ({ playstate, setPlaystate }) => {
    const player = useRef(null);
    const closeplayer =(e)=>{
        if(e.target === player.current)
        {
            setPlaystate(false)
        }
    }

    return (
        <div className={`videoplayer ${playstate ? '' : 'hide'}`} ref={player} onClick={closeplayer}>
            <video src={video} className='video' autoPlay muted controls></video>
        </div>
    )
}

export default VideoPlayer