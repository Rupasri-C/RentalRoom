import { useState } from "react";

function TenantDashboard() {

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

    const handleSearch = (e) => {
        e.preventDefault();
        console.log(searchData);
    };

    return (
        <div>
            <h1>Tenant Dashboard</h1>

            <form onSubmit={handleSearch}>
                <input type="text" name="location" placeholder="Enter Location" onChange={handleChange} required />

                <input type="number" name="stayingDays" placeholder="Number of Staying Days" onChange={handleChange} min="1" required />

                <input type="number" name="totalMembers" placeholder="Total Members" onChange={handleChange} min="1" required />

                <button type="submit">Search Rooms</button>
            </form>
        </div>
    );
}

export default TenantDashboard;