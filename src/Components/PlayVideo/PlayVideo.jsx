import React, { useEffect } from 'react'
import "./PlayVideo.css"
import video1 from "../../assets/video.mp4"
import like from "../../assets/like.png"
import dislike from "../../assets/dislike.png"
import share from "../../assets/share.png"
import save from "../../assets/save.png"
import jack from "../../assets/jack.png"
import user_profile from "../../assets/user_profile.jpg"
import { useState } from 'react'
import { API_KEY, value_converter } from '../../data'
import moment from 'moment'

const PlayVideo = ({videoId}) => {
    const [apiData, setApiData] = useState(null)

    const fetchVideoData= async() => {
        //fetching video data
        const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`
        const response = await fetch(videoDetails_url)
        const result = await response.json()
        setApiData(result.items[0])
    }

    useEffect(() => {
        fetchVideoData()
    }, [])
  return (
    <div className="play-video">
       {/*  <video src={video1} muted autoPlay controls></video> */}
       <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <h3>{apiData ? apiData.snippet.title : "Title is here"}</h3>
        <div className="play-video-info">
            <p>{apiData ? value_converter(apiData.statistics.viewCount) : "244k"} views &bull; {moment(apiData.snippet.publishedAt).fromNow()}</p>
            <span><img src={like} alt="" />{apiData? value_converter(apiData.statistics.likeCount) :"9k"}</span>
            <span><img src={dislike} alt="" /></span>
            <span><img src={share} alt="" /></span>
            <span><img src={save} alt="" /></span>
        </div>
        <hr />
        <div className="publisher">
            <img src={jack} alt="" />
            <div>
                <p>Freddie's</p>
                <span>2M Subscribers</span>
            </div>
            <button>Subscribe</button>
        </div>
        <div className="vid-description">
           <p>{apiData ? apiData.snippet.description : "description here" }</p>
            <hr />
            <h4>899 Comments</h4>
            <div className="comment">
                <img src={user_profile} alt="" />
                <div>
                    <h3>Freeman Mcder <span>1 day ago </span></h3>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores libero repellendus eius voluptas numquam, nemo distinctio! Harum architecto quaerat libero quod reiciendis, aut corrupti pariatur, sint dolorem quia, deserunt doloribus!
                    </p>
                    <div className="comment-action">
                        <img src={like} alt="" />
                        <span>244</span>
                        <img src={dislike} alt="" />
                    </div>
                </div>
            </div><div className="comment">
                <img src={user_profile} alt="" />
                <div>
                    <h3>Freeman Mcder <span>1 day ago </span></h3>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores libero repellendus eius voluptas numquam, nemo distinctio! Harum architecto quaerat libero quod reiciendis, aut corrupti pariatur, sint dolorem quia, deserunt doloribus!
                    </p>
                    <div className="comment-action">
                        <img src={like} alt="" />
                        <span>244</span>
                        <img src={dislike} alt="" />
                    </div>
                </div>
            </div>
            
            <div className="comment">
                <img src={user_profile} alt="" />
                <div>
                    <h3>Freeman Mcder <span>1 day ago </span></h3>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores libero repellendus eius voluptas numquam, nemo distinctio! Harum architecto quaerat libero quod reiciendis, aut corrupti pariatur, sint dolorem quia, deserunt doloribus!
                    </p>
                    <div className="comment-action">
                        <img src={like} alt="" />
                        <span>244</span>
                        <img src={dislike} alt="" />
                    </div>
                </div>
            </div><div className="comment">
                <img src={user_profile} alt="" />
                <div>
                    <h3>Freeman Mcder <span>1 day ago </span></h3>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores libero repellendus eius voluptas numquam, nemo distinctio! Harum architecto quaerat libero quod reiciendis, aut corrupti pariatur, sint dolorem quia, deserunt doloribus!
                    </p>
                    <div className="comment-action">
                        <img src={like} alt="" />
                        <span>244</span>
                        <img src={dislike} alt="" />
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default PlayVideo