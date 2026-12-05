import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { tenantschema } from "../../components/tenantschema";

function TenantDashboard() {
    const {register, handleSubmit, formState: { errors }} = useForm({
        resolver: zodResolver(tenantschema)
    });

    const [searchData, setSearchData] = useState({
        location: "",
        stayingDays: "",
        totalMembers: ""
    });

    const handleChange = (e) => {
        setSearchData({
            ...searchData,
            [e.target.name]: e.target.value
        });
    };

    const onSubmit = (data) => {
        console.log(data);
   };

    return (
        <div>
            <h1>Tenant Dashboard</h1>

            <form onSubmit={handleSearch(onSubmit)}>
                <label htmlFor="location">Location</label><br></br>
                <input type="text" placeholder="Enter Location" {...register("location")} /><br></br>
                <p>{errors.location?.message}</p>

                <label htmlFor="stayingDays">Staying Days</label><br></br>
                <input type="number" placeholder="Number of Staying Days" {...register("stayingDays")} /><br></br>
                <p>{errors.stayingDays?.message}</p>

                <label htmlFor="totalMembers">Total Members</label><br></br>
                <input type="number" placeholder="Total Members" {...register("totalMembers")} /><br></br>
                <p>{errors.totalMembers?.message}</p>

                <button type="submit">Search Rooms</button>
            </form>
        </div>
    );
}

export default TenantDashboard;