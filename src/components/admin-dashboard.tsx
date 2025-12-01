import { useEffect, useState } from "react";
import { useCookies } from "react-cookie"
import { Link ,useNavigate } from "react-router-dom";
import type { VideoContract } from "../cotracts/video-contracts";
import axios from "axios";



export function AdminDashboard (){

   const [cookies , ,removeCookie] =useCookies(['admin_id'])
   const [videos, setVideos] = useState<VideoContract[]>();


   let navigate = useNavigate ();

   function LoadVideos (){
    axios.get(`http://127.0.0.1:5050/get-videos`)
    .then(response =>{
        setVideos(response.data)
    })
   }

   useEffect(()=>{
       if (cookies['admin_id'] === undefined) {
         navigate('/admin-login');
      } else {
         LoadVideos();
      }
   },[])

    // function handleSignout(){
    //     removeCookie('admin_id');
    //     navigate('/')

    // }

    return(
        <div>
              <header className="my-2 mx-2 d-flex justify-content-between">
                   <h2>AdminDashboard</h2> 
                   {/* <button className=" btn btn-link" onClick={handleSignout}>SignoutAdmin</button> */}
                   <Link to="/" className="btn btn-danger" onClick={() => removeCookie('admin_id')}> Signout </Link>
              </header>
              <section>
                   <Link to="/add-video" className="bi bi-camera-video btn btn-primary mx-1">Add a new video </Link>
                   <table className="table table-hover  mx-2">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Priveiw</th>
                            <th>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                            {
                                videos?.map(video=> <tr key={video.video_id}>
                                    <td><h4>{video.title}</h4></td>
                                    <td>
                                        <iframe src={video.url} width={300} height={130} ></iframe>
                                    </td>
                                    <td>
                                        <Link to={`/edit-video/${video.video_id}`} className="btn btn-warning"> <span className="bi bi-pen-fill"></span></Link>
                                        <Link to={`/delete-video/${video.video_id}`} className="btn btn-danger mx-2"> <span className="bi bi-trash-fill "></span></Link>
                                    </td>
                                </tr>)
                            }
                        </tbody> 
                    

                   </table>
              </section>
        </div>
    )
}