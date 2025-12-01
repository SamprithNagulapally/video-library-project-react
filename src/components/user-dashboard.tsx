import { useEffect, useState } from "react";
import { useCookies } from "react-cookie"
import { Link, useNavigate } from "react-router-dom";
import type { VideoContract } from "../cotracts/video-contracts";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToSaveList } from "../slicers/video-slicer";

export function UserDashBoard() {

   const [cookies, , removeCookie] = useCookies(['userid']);
   const [videos, setVideos] = useState<VideoContract[]>([]);

   let navigate = useNavigate();
   let dispatch = useDispatch ();

   function LoadVideos() {
      axios.get(`http://127.0.0.1:5050/get-videos`)
         .then(response => {
            setVideos(response.data)

         })
   }



   useEffect(() => {
      if (cookies['userid'] === undefined) {
         navigate('/user-login');
      } else {
         LoadVideos();
      }

   }, [])


   //   function handleSignout(){
   //      removeCookie('userid');
   //      navigate('/')
   //   }

   function hnadleSaveClick(video:VideoContract){
      dispatch(addToSaveList(video))
      alert('video is saved')
   }

   return (
      <div >
         <header className=" my-3 text-center">
            <h2 className="mb-">hello-!!--{cookies['userid']} <br />Welcome to your-DashBoard</h2>
            {/* <button  onClick={handleSignout} className="btn btn-link">Signout</button> */}

            {/*Adding a Link Tag without using function */}

            <Link to="/" className="btn btn-danger" onClick={() => removeCookie("userid")}> Signout </Link>


         </header>
         <section className="mt-4  d-flex flex-wrap justify-content-center">
            {
               videos?.map(video =>
                  <div key={video.video_id} className="card mt-2  mx-4  p-1 d-flex justify-content-center" style={{ width: '250px' }}>
                     <iframe src={video.url} height="200px" width='100%' allowFullScreen />
                     <div className="card-header">
                        <h3>{video.title}</h3>

                     </div>

                     <div className="card-body">
                        {video.description}
                     </div>

                     <div className="card-footer d-flex  justify-content-between">
                        <span className="bi bi-hand-thumbs-up">{video.likes}</span>
                        <span className="bi bi-eye mx-2">{video.views}</span>
                       <button   onClick={()=>{hnadleSaveClick(video )}} className="btn btn-success bi bi-floppy"></button>

                     </div>




                  </div>
               )
            }

         </section>
      </div>
   )
}










