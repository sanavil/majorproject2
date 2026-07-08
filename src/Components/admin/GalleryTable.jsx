import axios from "axios";

function GalleryTable({ images, loadGallery }) {

    const deleteImage = async (id) => {

        if (!window.confirm("Delete Image?")) return;

        try {

            const res = await axios.delete(

                `http://localhost:5000/api/gallery/${id}`

            );

            alert(res.data.message);

            loadGallery();

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="dashboard-card">

            <h2>Gallery Images</h2>

            <table>

                <thead>

                    <tr>

                        <th>Image</th>

                        <th>Title</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        images.length===0 ?

                        (

                            <tr>

                                <td colSpan="3">

                                    No Images

                                </td>

                            </tr>

                        )

                        :

                        images.map((img)=>(

                            <tr key={img._id}>

                                <td>

                                    <img

                                        src={`http://localhost:5000/uploads/${img.image}`}

                                        alt=""

                                        width="80"

                                    />

                                </td>

                                <td>

                                    {img.title}

                                </td>

                                <td>

                                    <button

                                        className="delete-btn"

                                        onClick={()=>deleteImage(img._id)}

                                    >

                                        Delete

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default GalleryTable;