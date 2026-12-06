import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ownerschema } from "../../components/ownerschema";

function OwnerDashboard() {

    const [roomData, setRoomData] = useState([]);

    const {register, handleSubmit,formState: { errors }} = useForm({
        resolver: zodResolver(ownerschema)
    });

    const onSubmit = (data) => {
        setRoomData([...roomData, data]);
        console.log(data);
    };

    return (
        <div>
            <h1>Owner Dashboard</h1>

            <form onSubmit={handleSubmit(onSubmit)}>

                <label htmlFor="location">Location</label><br></br>
                <input type="text" placeholder="Enter location" {...register("location")} /><br></br>
                <p>{errors.location?.message}</p>

                <label htmlFor="rentPerDay">Rent Per Day</label><br></br>
                <input type="number" placeholder="Rent Per Day" {...register("rentPerDay")} /><br></br>
                <p>{errors.rentPerDay?.message}</p>

                <label htmlFor="availableSpaces">Available Spaces</label><br></br>
                <input type="number" placeholder="Available Spaces" {...register("availableSpaces")} /><br></br>
                <p>{errors.availableSpaces?.message}</p>

                <button type="submit">Add Room</button>

            </form>

            <h2>Added Rooms</h2>

            {roomData.map((room, index) => (
                <div key={index}>
                    <p>Location: {room.location}</p>
                    <p>Rent Per Day: ₹{room.rentPerDay}</p>
                    <p>Available Spaces: {room.availableSpaces}</p>
                </div>
            ))}

        </div>
    );
}

export default OwnerDashboard;