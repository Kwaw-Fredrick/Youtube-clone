import React from 'react'
import "./PlayVideo.css"
import video1 from "../../assets/video.mp4"
import like from "../../assets/like.png"
import dislike from "../../assets/dislike.png"
import share from "../../assets/share.png"
import save from "../../assets/save.png"
import jack from "../../assets/jack.png"
import user_profile from "../../assets/user_profile.jpg"

const PlayVideo = ({videoId}) => {
  return (
    <div className="play-video">
        {/*<video src={video1} muted autoPlay controls></video>*/}
        <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}  frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        <h3>Best site ever for better movies</h3>
        <div className="play-video-info">
            <p>499.9k views &bull; 1 day ago</p>
            <span><img src={like} alt="" />9k</span>
            <span><img src={dislike} alt="" />8</span>
            <span><img src={share} alt="" />445</span>
            <span><img src={save} alt="" />700</span>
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
            <p>Easy to be learnt channel</p>
            <p>Subscribe for any update for you</p>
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